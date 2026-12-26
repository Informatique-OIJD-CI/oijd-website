package ci.oijd.api.controller;

import ci.oijd.api.dto.LieuDto;
import ci.oijd.api.service.SectionService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/sections")
@Tag(name = "Zone d'action")
public class SectionController {

    private final SectionService sectionService;

    public SectionController(SectionService sectionService) {
        this.sectionService = sectionService;
    }

    @GetMapping
    public List<LieuDto> lister() {
        return sectionService.lister();
    }
}
