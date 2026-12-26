package ci.oijd.api.controller;

import ci.oijd.api.dto.ActualiteDto;
import ci.oijd.api.dto.ActualiteRequest;
import ci.oijd.api.service.ActualiteService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Actualités : création, modification et suppression (rôle ADMIN). */
@RestController
@RequestMapping("/api/admin/actualites")
@Tag(name = "Administration : actualités")
@SecurityRequirement(name = "jwt")
public class AdminActualiteController {

    private final ActualiteService actualiteService;

    public AdminActualiteController(ActualiteService actualiteService) {
        this.actualiteService = actualiteService;
    }

    @GetMapping
    public List<ActualiteDto> lister() {
        return actualiteService.listerTout();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ActualiteDto creer(@Valid @RequestBody ActualiteRequest requete) {
        return actualiteService.creer(requete);
    }

    @PutMapping("/{id}")
    public ActualiteDto modifier(@PathVariable Long id, @Valid @RequestBody ActualiteRequest requete) {
        return actualiteService.modifier(id, requete);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) {
        actualiteService.supprimer(id);
    }
}
