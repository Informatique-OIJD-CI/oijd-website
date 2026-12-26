package ci.oijd.api.controller;

import ci.oijd.api.dto.MotDePasseRequest;
import ci.oijd.api.dto.ProfilDto;
import ci.oijd.api.dto.ProfilRequest;
import ci.oijd.api.service.AuthService;
import ci.oijd.api.service.CompteService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

/** Espace membre : son profil et son mot de passe (tout compte connecté). */
@RestController
@RequestMapping("/api/membre")
@Tag(name = "Espace membre")
@SecurityRequirement(name = "jwt")
public class MembreController {

    private final AuthService authService;
    private final CompteService compteService;

    public MembreController(AuthService authService, CompteService compteService) {
        this.authService = authService;
        this.compteService = compteService;
    }

    @GetMapping("/profil")
    public ProfilDto profil(@AuthenticationPrincipal UserDetails moi) {
        return authService.profil(moi.getUsername());
    }

    @PutMapping("/profil")
    public ProfilDto modifierProfil(@AuthenticationPrincipal UserDetails moi, @Valid @RequestBody ProfilRequest requete) {
        return compteService.modifierProfil(moi.getUsername(), requete);
    }

    @PutMapping("/mot-de-passe")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void changerMotDePasse(@AuthenticationPrincipal UserDetails moi, @Valid @RequestBody MotDePasseRequest requete) {
        compteService.changerMotDePasse(moi.getUsername(), requete);
    }
}
