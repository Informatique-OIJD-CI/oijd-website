package ci.oijd.api.controller;

import ci.oijd.api.dto.DepartementDto;
import ci.oijd.api.dto.DepartementRequest;
import ci.oijd.api.service.DepartementService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Départements : création, modification et suppression (rôle ADMIN). */
@RestController
@RequestMapping("/api/admin/departements")
@Tag(name = "Administration : départements")
@SecurityRequirement(name = "jwt")
public class AdminDepartementController {

    private final DepartementService departementService;

    public AdminDepartementController(DepartementService departementService) {
        this.departementService = departementService;
    }

    @GetMapping
    public List<DepartementDto> lister() {
        return departementService.lister();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public DepartementDto creer(@Valid @RequestBody DepartementRequest requete) {
        return departementService.creer(requete);
    }

    @PutMapping("/{id}")
    public DepartementDto modifier(@PathVariable Long id, @Valid @RequestBody DepartementRequest requete) {
        return departementService.modifier(id, requete);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) {
        departementService.supprimer(id);
    }
}
