package ci.oijd.api.controller;

import ci.oijd.api.dto.CandidatureAdminDto;
import ci.oijd.api.dto.ChangementStatutRequest;
import ci.oijd.api.entity.Candidature;
import ci.oijd.api.service.CandidatureService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** Gestion des candidatures par l'administration (rôle ADMIN). */
@RestController
@RequestMapping("/api/admin/candidatures")
@Tag(name = "Administration : candidatures")
@SecurityRequirement(name = "jwt")
public class AdminCandidatureController {

    private final CandidatureService candidatureService;

    public AdminCandidatureController(CandidatureService candidatureService) {
        this.candidatureService = candidatureService;
    }

    @GetMapping
    public Page<CandidatureAdminDto> lister(@RequestParam(required = false) Candidature.Statut statut,
                                            @RequestParam(required = false) Long appel,
                                            @PageableDefault(size = 20, sort = "deposeeLe", direction = Sort.Direction.DESC) Pageable page) {
        return candidatureService.lister(statut, appel, page);
    }

    @PatchMapping("/{id}/statut")
    public CandidatureAdminDto changerStatut(@PathVariable Long id, @Valid @RequestBody ChangementStatutRequest requete) {
        return candidatureService.changerStatut(id, requete);
    }

    /** Télécharge une pièce : type = cv, lettre ou piece-identite. */
    @GetMapping("/{id}/pieces/{type}")
    public ResponseEntity<Resource> piece(@PathVariable Long id, @PathVariable String type) {
        Resource fichier = candidatureService.piece(id, type);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + type + "-" + fichier.getFilename() + "\"")
                .body(fichier);
    }
}
