package ci.oijd.api.service;

import ci.oijd.api.dto.ActivationLien;
import ci.oijd.api.dto.CandidatureAdminDto;
import ci.oijd.api.dto.CandidatureDepotResponse;
import ci.oijd.api.dto.CandidatureRequest;
import ci.oijd.api.dto.CandidatureSuiviResponse;
import ci.oijd.api.dto.ChangementStatutRequest;
import ci.oijd.api.entity.Appel;
import ci.oijd.api.entity.Candidature;
import ci.oijd.api.repository.AppelRepository;
import ci.oijd.api.exception.RequeteInvalideException;
import ci.oijd.api.exception.RessourceIntrouvableException;
import ci.oijd.api.repository.CandidatureRepository;
import ci.oijd.api.repository.DepartementRepository;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Year;
import java.util.EnumSet;
import java.util.Locale;

@Service
public class CandidatureService {

    private static final String ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sans 0/O ni 1/I
    private static final SecureRandom HASARD = new SecureRandom();

    private final CandidatureRepository depot;
    private final AppelRepository appels;
    private final DepartementRepository departements;
    private final StockageService stockage;
    private final CompteService compteService;

    public CandidatureService(CandidatureRepository depot, AppelRepository appels, DepartementRepository departements,
                              StockageService stockage, CompteService compteService) {
        this.depot = depot;
        this.appels = appels;
        this.departements = departements;
        this.stockage = stockage;
        this.compteService = compteService;
    }

    @Transactional
    public CandidatureDepotResponse deposer(CandidatureRequest f, MultipartFile cv, MultipartFile lettre, MultipartFile piece) {
        // On ne rejoint l'OIJD que lors d'un recrutement ouvert
        Appel appel = appels.findById(f.appelId())
                .orElseThrow(() -> new RequeteInvalideException("Ce recrutement n'existe pas."));
        if (appel.getType() != Appel.Type.CANDIDATURE || appel.getStatut() != Appel.Statut.OUVERT
                || (appel.getDateLimite() != null && appel.getDateLimite().isBefore(LocalDate.now()))) {
            throw new RequeteInvalideException("Ce recrutement est clôturé. Consultez les recrutements ouverts.");
        }
        String email = f.email().trim().toLowerCase(Locale.ROOT);
        if (depot.existsByEmailIgnoreCaseAndAppel_IdAndStatutIn(email, appel.getId(),
                EnumSet.of(Candidature.Statut.RECUE, Candidature.Statut.EN_ETUDE, Candidature.Statut.ACCEPTEE))) {
            throw new RequeteInvalideException("Vous avez déjà postulé à ce recrutement. Suivez votre dossier avec votre numéro.");
        }
        Candidature c = new Candidature();
        c.setAppel(appel);
        c.setNumero(nouveauNumero());
        c.setNom(f.nom().trim());
        c.setPrenoms(f.prenoms().trim());
        c.setEmail(email);
        c.setTelephone(f.telephone().trim());
        c.setVille(f.ville());
        c.setMotivation(f.motivation());
        if (f.departementId() != null) {
            c.setDepartementSouhaite(departements.findById(f.departementId())
                    .orElseThrow(() -> new RequeteInvalideException("Département inconnu.")));
        }
        String dossier = "candidatures/" + c.getNumero();
        c.setCvChemin(stockage.enregistrer(cv, dossier, "CV"));
        c.setLettreChemin(stockage.enregistrer(lettre, dossier, "Lettre de motivation"));
        c.setPieceIdentiteChemin(stockage.enregistrer(piece, dossier, "Pièce d'identité"));
        depot.save(c);
        return new CandidatureDepotResponse(c.getNumero(), c.getStatut().libelle(),
                "Candidature reçue. Conservez votre numéro de dossier pour suivre son avancement.");
    }

    /** Le suivi exige le numéro ET l'e-mail du dépôt ; sinon, réponse identique à « introuvable ». */
    @Transactional(readOnly = true)
    public CandidatureSuiviResponse suivre(String numero, String email) {
        return depot.findByNumero(numero.trim().toUpperCase(Locale.ROOT))
                .filter(c -> email != null && c.getEmail().equalsIgnoreCase(email.trim()))
                .map(CandidatureSuiviResponse::from)
                .orElseThrow(() -> new RessourceIntrouvableException("Aucun dossier ne correspond à ce numéro et cet e-mail."));
    }

    @Transactional(readOnly = true)
    public Page<CandidatureAdminDto> lister(Candidature.Statut statut, Long appelId, Pageable page) {
        Page<Candidature> res = appelId == null
                ? (statut == null ? depot.findAll(page) : depot.findByStatut(statut, page))
                : (statut == null ? depot.findByAppel_Id(appelId, page) : depot.findByAppel_IdAndStatut(appelId, statut, page));
        return res.map(CandidatureAdminDto::from);
    }

    @Transactional
    public CandidatureAdminDto changerStatut(Long id, ChangementStatutRequest ch) {
        Candidature c = trouver(id);
        c.setStatut(ch.statut());
        c.setCommentaire(ch.commentaire());
        c.setMajLe(Instant.now());
        // Adhésion réglée : création du compte membre et lien d'activation à lui transmettre
        ActivationLien lien = ch.statut() == Candidature.Statut.PAYEE ? compteService.creerPourCandidature(c) : null;
        return CandidatureAdminDto.from(c, lien);
    }

    @Transactional(readOnly = true)
    public Resource piece(Long id, String type) {
        Candidature c = trouver(id);
        String chemin = switch (type) {
            case "cv" -> c.getCvChemin();
            case "lettre" -> c.getLettreChemin();
            case "piece-identite" -> c.getPieceIdentiteChemin();
            default -> throw new RequeteInvalideException("Pièce inconnue : cv, lettre ou piece-identite.");
        };
        return stockage.lire(chemin);
    }

    private Candidature trouver(Long id) {
        return depot.findById(id).orElseThrow(() -> new RessourceIntrouvableException("Candidature introuvable."));
    }

    private String nouveauNumero() {
        String numero;
        do {
            StringBuilder sb = new StringBuilder("OIJD-").append(Year.now().getValue()).append('-');
            for (int i = 0; i < 6; i++) sb.append(ALPHABET.charAt(HASARD.nextInt(ALPHABET.length())));
            numero = sb.toString();
        } while (depot.existsByNumero(numero));
        return numero;
    }
}
