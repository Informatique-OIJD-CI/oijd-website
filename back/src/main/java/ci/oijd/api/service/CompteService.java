package ci.oijd.api.service;

import ci.oijd.api.config.AppProperties;
import ci.oijd.api.dto.ActivationLien;
import ci.oijd.api.dto.ActivationRequest;
import ci.oijd.api.dto.MotDePasseRequest;
import ci.oijd.api.dto.ProfilDto;
import ci.oijd.api.dto.ProfilRequest;
import ci.oijd.api.dto.UtilisateurAdminDto;
import ci.oijd.api.dto.UtilisateurUpdateRequest;
import ci.oijd.api.entity.Candidature;
import ci.oijd.api.entity.Utilisateur;
import ci.oijd.api.exception.RequeteInvalideException;
import ci.oijd.api.exception.RessourceIntrouvableException;
import ci.oijd.api.repository.UtilisateurRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.List;
import java.util.Locale;

/** Comptes membres : création après paiement, activation par lien, profil, mot de passe, gestion par l'admin. */
@Service
@Transactional
public class CompteService {

    private static final SecureRandom HASARD = new SecureRandom();
    private static final long JOURS_VALIDITE = 7;

    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;
    private final AppProperties props;

    public CompteService(UtilisateurRepository utilisateurRepository, PasswordEncoder passwordEncoder, AppProperties props) {
        this.utilisateurRepository = utilisateurRepository;
        this.passwordEncoder = passwordEncoder;
        this.props = props;
    }

    /**
     * Crée (ou retrouve) le compte membre d'une candidature réglée, inactif tant que le membre
     * n'a pas choisi son mot de passe, et renvoie le lien d'activation à lui transmettre.
     */
    public ActivationLien creerPourCandidature(Candidature c) {
        Utilisateur u = utilisateurRepository.findByEmailIgnoreCase(c.getEmail()).orElseGet(() -> {
            Utilisateur nouveau = new Utilisateur();
            nouveau.setEmail(c.getEmail().toLowerCase(Locale.ROOT));
            nouveau.setNom(c.getNom());
            nouveau.setPrenoms(c.getPrenoms());
            nouveau.setTelephone(c.getTelephone());
            nouveau.setRole(Utilisateur.Role.MEMBRE);
            nouveau.setActif(false);
            nouveau.setMotDePasse(passwordEncoder.encode(jeton())); // inutilisable : remplacé à l'activation
            return utilisateurRepository.save(nouveau);
        });
        c.setUtilisateur(u);
        return u.isActif() && u.getJetonActivation() == null ? null : nouveauLien(u);
    }

    /** Le membre choisit son mot de passe grâce au lien reçu ; le compte devient actif. */
    public void activer(ActivationRequest r) {
        Utilisateur u = utilisateurRepository.findByJetonActivation(r.jeton())
                .filter(x -> x.getJetonExpireLe() != null && x.getJetonExpireLe().isAfter(Instant.now()))
                .orElseThrow(() -> new RequeteInvalideException("Ce lien d'activation est invalide ou a expiré. Demandez-en un nouveau à l'OIJD."));
        u.setMotDePasse(passwordEncoder.encode(r.motDePasse()));
        u.setActif(true);
        u.setJetonActivation(null);
        u.setJetonExpireLe(null);
    }

    // ---- Espace membre ----

    public ProfilDto modifierProfil(String email, ProfilRequest r) {
        Utilisateur u = parEmail(email);
        u.setNom(r.nom().trim());
        u.setPrenoms(r.prenoms().trim());
        u.setTelephone(r.telephone() == null || r.telephone().isBlank() ? null : r.telephone().trim());
        return ProfilDto.from(u);
    }

    public void changerMotDePasse(String email, MotDePasseRequest r) {
        Utilisateur u = parEmail(email);
        if (!passwordEncoder.matches(r.ancien(), u.getMotDePasse())) {
            throw new RequeteInvalideException("L'ancien mot de passe est incorrect.");
        }
        u.setMotDePasse(passwordEncoder.encode(r.nouveau()));
    }

    // ---- Administration ----

    @Transactional(readOnly = true)
    public List<UtilisateurAdminDto> lister() {
        return utilisateurRepository.findAllByOrderByCreeLeDesc().stream().map(UtilisateurAdminDto::from).toList();
    }

    /** Changer le rôle ou désactiver un compte. Un administrateur ne peut pas se retirer ses propres droits. */
    public UtilisateurAdminDto modifier(Long id, UtilisateurUpdateRequest r, String emailAdmin) {
        Utilisateur u = utilisateurRepository.findById(id).orElseThrow(() -> new RessourceIntrouvableException("Compte introuvable."));
        if (u.getEmail().equalsIgnoreCase(emailAdmin) && (r.role() != Utilisateur.Role.ADMIN || !r.actif())) {
            throw new RequeteInvalideException("Vous ne pouvez pas retirer vos propres droits d'administrateur.");
        }
        u.setRole(r.role());
        u.setActif(r.actif());
        return UtilisateurAdminDto.from(u);
    }

    /** Nouveau lien d'activation (lien perdu ou expiré). */
    public ActivationLien regenererLien(Long id) {
        Utilisateur u = utilisateurRepository.findById(id).orElseThrow(() -> new RessourceIntrouvableException("Compte introuvable."));
        if (u.isActif() && u.getJetonActivation() == null) {
            throw new RequeteInvalideException("Ce compte est déjà activé.");
        }
        return nouveauLien(u);
    }

    private ActivationLien nouveauLien(Utilisateur u) {
        u.setJetonActivation(jeton());
        u.setJetonExpireLe(Instant.now().plus(JOURS_VALIDITE, ChronoUnit.DAYS));
        String base = props.frontUrl().endsWith("/") ? props.frontUrl() : props.frontUrl() + "/";
        return new ActivationLien(u.getEmail(), base + "activation?jeton=" + u.getJetonActivation(), u.getJetonExpireLe());
    }

    private Utilisateur parEmail(String email) {
        return utilisateurRepository.findByEmailIgnoreCase(email).orElseThrow(() -> new RessourceIntrouvableException("Compte introuvable."));
    }

    private static String jeton() {
        byte[] b = new byte[32];
        HASARD.nextBytes(b);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(b);
    }
}
