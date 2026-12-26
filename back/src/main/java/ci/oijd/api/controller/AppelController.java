package ci.oijd.api.controller;

import ci.oijd.api.dto.AppelDto;
import ci.oijd.api.entity.Appel;
import ci.oijd.api.service.AppelService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appels")
@Tag(name = "Appels et opportunités")
public class AppelController {

    private final AppelService appelService;

    public AppelController(AppelService appelService) {
        this.appelService = appelService;
    }

    /** ?statut=OUVERT pour ne garder que les appels ouverts. */
    @GetMapping
    public List<AppelDto> lister(@RequestParam(required = false) Appel.Statut statut) {
        return appelService.lister(statut);
    }

    @GetMapping("/{id}")
    public AppelDto detail(@PathVariable Long id) {
        return appelService.detail(id);
    }
}
