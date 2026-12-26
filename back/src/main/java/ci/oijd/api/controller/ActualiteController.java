package ci.oijd.api.controller;

import ci.oijd.api.dto.ActualiteDto;
import ci.oijd.api.service.ActualiteService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/actualites")
@Tag(name = "Actualités")
public class ActualiteController {

    private final ActualiteService actualiteService;

    public ActualiteController(ActualiteService actualiteService) {
        this.actualiteService = actualiteService;
    }

    @GetMapping
    public List<ActualiteDto> lister() {
        return actualiteService.listerPubliees();
    }

    @GetMapping("/{id}")
    public ActualiteDto detail(@PathVariable Long id) {
        return actualiteService.detail(id);
    }
}
