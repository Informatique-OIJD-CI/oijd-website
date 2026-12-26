package ci.oijd.api.controller;

import ci.oijd.api.dto.PartenaireDto;
import ci.oijd.api.dto.PartenaireRequest;
import ci.oijd.api.service.PartenaireService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Partenaires : création, modification et suppression (rôle ADMIN). */
@RestController
@RequestMapping("/api/admin/partenaires")
@Tag(name = "Administration : partenaires")
@SecurityRequirement(name = "jwt")
public class AdminPartenaireController {

    private final PartenaireService partenaireService;

    public AdminPartenaireController(PartenaireService partenaireService) {
        this.partenaireService = partenaireService;
    }

    @GetMapping
    public List<PartenaireDto> lister() {
        return partenaireService.lister();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PartenaireDto creer(@Valid @RequestBody PartenaireRequest requete) {
        return partenaireService.creer(requete);
    }

    @PutMapping("/{id}")
    public PartenaireDto modifier(@PathVariable Long id, @Valid @RequestBody PartenaireRequest requete) {
        return partenaireService.modifier(id, requete);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) {
        partenaireService.supprimer(id);
    }
}
