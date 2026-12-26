package ci.oijd.api.controller;

import ci.oijd.api.dto.LoginRequest;
import ci.oijd.api.dto.LoginResponse;
import ci.oijd.api.dto.ProfilDto;
import ci.oijd.api.service.AuthService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentification")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /** Connexion : renvoie un jeton à envoyer dans « Authorization: Bearer … ». */
    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest requete) {
        return authService.login(requete);
    }

    @GetMapping("/me")
    @SecurityRequirement(name = "jwt")
    public ProfilDto moi(@AuthenticationPrincipal UserDetails principal) {
        return authService.profil(principal.getUsername());
    }
}
