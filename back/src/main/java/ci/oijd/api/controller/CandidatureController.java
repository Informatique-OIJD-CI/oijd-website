package ci.oijd.api.controller;

import ci.oijd.api.dto.CandidatureDepotResponse;
import ci.oijd.api.dto.CandidatureRequest;
import ci.oijd.api.dto.CandidatureSuiviResponse;
import ci.oijd.api.service.CandidatureService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

/** Dépôt et suivi de candidature : public, sans compte. */
@RestController
@RequestMapping("/api/candidatures")
@Tag(name = "Candidatures")
public class CandidatureController {

    private final CandidatureService candidatureService;

    public CandidatureController(CandidatureService candidatureService) {
        this.candidatureService = candidatureService;
    }

    /**
     * Candidature à un recrutement ouvert. Formulaire multipart : appelId (obligatoire), champs texte
     * (nom, prenoms, email, telephone, ville, departementId, motivation)
     * et trois fichiers cv, lettre, pieceIdentite (PDF, JPG ou PNG, 5 Mo maximum chacun).
     */
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public CandidatureDepotResponse deposer(@Valid @ModelAttribute CandidatureRequest requete,
                                            @RequestPart("cv") MultipartFile cv,
                                            @RequestPart("lettre") MultipartFile lettre,
                                            @RequestPart("pieceIdentite") MultipartFile pieceIdentite) {
        return candidatureService.deposer(requete, cv, lettre, pieceIdentite);
    }

    @GetMapping("/{numero}")
    public CandidatureSuiviResponse suivre(@PathVariable String numero, @RequestParam String email) {
        return candidatureService.suivre(numero, email);
    }
}
