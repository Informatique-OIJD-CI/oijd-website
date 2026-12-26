package ci.oijd.api.controller;

import ci.oijd.api.dto.MembreBureauDto;
import ci.oijd.api.dto.MembreBureauRequest;
import ci.oijd.api.service.BureauService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Bureau : création, modification et suppression (rôle ADMIN). */
@RestController
@RequestMapping("/api/admin/bureau")
@Tag(name = "Administration : bureau")
@SecurityRequirement(name = "jwt")
public class AdminBureauController {

    private final BureauService bureauService;

    public AdminBureauController(BureauService bureauService) {
        this.bureauService = bureauService;
    }

    @GetMapping
    public List<MembreBureauDto> lister() {
        return bureauService.lister();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MembreBureauDto creer(@Valid @RequestBody MembreBureauRequest requete) {
        return bureauService.creer(requete);
    }

    @PutMapping("/{id}")
    public MembreBureauDto modifier(@PathVariable Long id, @Valid @RequestBody MembreBureauRequest requete) {
        return bureauService.modifier(id, requete);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) {
        bureauService.supprimer(id);
    }
}
