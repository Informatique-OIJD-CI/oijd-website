package ci.oijd.api.controller;

import ci.oijd.api.dto.DepartementDto;
import ci.oijd.api.service.DepartementService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departements")
@Tag(name = "Départements")
public class DepartementController {

    private final DepartementService departementService;

    public DepartementController(DepartementService departementService) {
        this.departementService = departementService;
    }

    @GetMapping
    public List<DepartementDto> lister() {
        return departementService.lister();
    }

    @GetMapping("/{slug}")
    public DepartementDto detail(@PathVariable String slug) {
        return departementService.detail(slug);
    }
}
