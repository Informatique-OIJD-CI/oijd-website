package ci.oijd.api.controller;

import ci.oijd.api.dto.ActivationLien;
import ci.oijd.api.dto.UtilisateurAdminDto;
import ci.oijd.api.dto.UtilisateurUpdateRequest;
import ci.oijd.api.service.CompteService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Comptes : liste, rôle (MEMBRE, RESPONSABLE, ADMIN), désactivation, nouveau lien d'activation. */
@RestController
@RequestMapping("/api/admin/utilisateurs")
@Tag(name = "Administration : comptes")
@SecurityRequirement(name = "jwt")
public class AdminUtilisateurController {

    private final CompteService compteService;

    public AdminUtilisateurController(CompteService compteService) {
        this.compteService = compteService;
    }

    @GetMapping
    public List<UtilisateurAdminDto> lister() {
        return compteService.lister();
    }

    @PatchMapping("/{id}")
    public UtilisateurAdminDto modifier(@PathVariable Long id, @Valid @RequestBody UtilisateurUpdateRequest requete,
                                        @AuthenticationPrincipal UserDetails admin) {
        return compteService.modifier(id, requete, admin.getUsername());
    }

    @PostMapping("/{id}/activation")
    public ActivationLien nouveauLien(@PathVariable Long id) {
        return compteService.regenererLien(id);
    }
}
