package ci.oijd.api.controller;

import ci.oijd.api.dto.LieuDto;
import ci.oijd.api.dto.SectionRequest;
import ci.oijd.api.service.SectionService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Lieux du globe : création, modification et suppression (rôle ADMIN). */
@RestController
@RequestMapping("/api/admin/sections")
@Tag(name = "Administration : lieux du globe")
@SecurityRequirement(name = "jwt")
public class AdminSectionController {

    private final SectionService sectionService;

    public AdminSectionController(SectionService sectionService) {
        this.sectionService = sectionService;
    }

    @GetMapping
    public List<LieuDto> lister() {
        return sectionService.lister();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public LieuDto creer(@Valid @RequestBody SectionRequest requete) {
        return sectionService.creer(requete);
    }

    @PutMapping("/{id}")
    public LieuDto modifier(@PathVariable Long id, @Valid @RequestBody SectionRequest requete) {
        return sectionService.modifier(id, requete);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) {
        sectionService.supprimer(id);
    }
}
