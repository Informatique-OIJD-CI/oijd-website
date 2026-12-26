package ci.oijd.api.service;

import ci.oijd.api.dto.LoginRequest;
import ci.oijd.api.dto.LoginResponse;
import ci.oijd.api.dto.ProfilDto;
import ci.oijd.api.entity.Utilisateur;
import ci.oijd.api.exception.RessourceIntrouvableException;
import ci.oijd.api.repository.UtilisateurRepository;
import ci.oijd.api.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UtilisateurRepository utilisateurRepository;

    public AuthService(AuthenticationManager authenticationManager, JwtService jwtService, UtilisateurRepository utilisateurRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.utilisateurRepository = utilisateurRepository;
    }

    /** Vérifie e-mail et mot de passe (exception 401 sinon) et renvoie un jeton JWT. */
    public LoginResponse login(LoginRequest requete) {
        String email = requete.email().trim();
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, requete.motDePasse()));
        Utilisateur u = utilisateurRepository.findByEmailIgnoreCase(email).orElseThrow();
        return new LoginResponse(jwtService.generer(u), jwtService.dureeSecondes(), ProfilDto.from(u));
    }

    public ProfilDto profil(String email) {
        return utilisateurRepository.findByEmailIgnoreCase(email).map(ProfilDto::from)
                .orElseThrow(() -> new RessourceIntrouvableException("Compte introuvable."));
    }
}
