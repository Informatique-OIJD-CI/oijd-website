package ci.oijd.api.controller;

import ci.oijd.api.dto.PartenaireDto;
import ci.oijd.api.service.PartenaireService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/partenaires")
@Tag(name = "Partenaires")
public class PartenaireController {

    private final PartenaireService partenaireService;

    public PartenaireController(PartenaireService partenaireService) {
        this.partenaireService = partenaireService;
    }

    @GetMapping
    public List<PartenaireDto> lister() {
        return partenaireService.lister();
    }
}
