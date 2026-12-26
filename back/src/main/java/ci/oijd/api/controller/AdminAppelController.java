package ci.oijd.api.controller;

import ci.oijd.api.dto.AppelDto;
import ci.oijd.api.dto.AppelRequest;
import ci.oijd.api.service.AppelService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Appels : création, modification et suppression (rôle ADMIN). */
@RestController
@RequestMapping("/api/admin/appels")
@Tag(name = "Administration : appels")
@SecurityRequirement(name = "jwt")
public class AdminAppelController {

    private final AppelService appelService;

    public AdminAppelController(AppelService appelService) {
        this.appelService = appelService;
    }

    @GetMapping
    public List<AppelDto> lister() {
        return appelService.lister(null);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AppelDto creer(@Valid @RequestBody AppelRequest requete) {
        return appelService.creer(requete);
    }

    @PutMapping("/{id}")
    public AppelDto modifier(@PathVariable Long id, @Valid @RequestBody AppelRequest requete) {
        return appelService.modifier(id, requete);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) {
        appelService.supprimer(id);
    }
}
