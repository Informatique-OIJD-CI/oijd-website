package ci.oijd.api.controller;

import ci.oijd.api.dto.ActivationRequest;
import ci.oijd.api.dto.LoginRequest;
import ci.oijd.api.dto.LoginResponse;
import ci.oijd.api.dto.ProfilDto;
import ci.oijd.api.service.AuthService;
import ci.oijd.api.service.CompteService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentification")
public class AuthController {

    private final AuthService authService;
    private final CompteService compteService;

    public AuthController(AuthService authService, CompteService compteService) {
        this.authService = authService;
        this.compteService = compteService;
    }

    /** Connexion : renvoie un jeton à envoyer dans « Authorization: Bearer … ». */
    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest requete) {
        return authService.login(requete);
    }

    /** Activation du compte membre : choix du mot de passe avec le jeton du lien reçu. */
    @PostMapping("/activation")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void activer(@Valid @RequestBody ActivationRequest requete) {
        compteService.activer(requete);
    }

    @GetMapping("/me")
    @SecurityRequirement(name = "jwt")
    public ProfilDto moi(@AuthenticationPrincipal UserDetails principal) {
        return authService.profil(principal.getUsername());
    }
}
