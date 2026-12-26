package ci.oijd.api.controller;

import ci.oijd.api.dto.MembreBureauDto;
import ci.oijd.api.service.BureauService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/bureau")
@Tag(name = "Gouvernance")
public class BureauController {

    private final BureauService bureauService;

    public BureauController(BureauService bureauService) {
        this.bureauService = bureauService;
    }

    @GetMapping
    public List<MembreBureauDto> lister() {
        return bureauService.lister();
    }
}
