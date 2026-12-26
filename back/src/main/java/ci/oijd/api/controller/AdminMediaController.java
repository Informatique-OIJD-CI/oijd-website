package ci.oijd.api.controller;

import ci.oijd.api.dto.MediaResponse;
import ci.oijd.api.dto.Medias;
import ci.oijd.api.service.StockageService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

/**
 * Envoi d'une image (JPG ou PNG, 5 Mo maximum). Le chemin renvoyé se met ensuite dans le champ
 * image, logo ou photo de l'actualité, du partenaire ou du membre du bureau.
 */
@RestController
@RequestMapping("/api/admin/medias")
@Tag(name = "Administration : médias")
@SecurityRequirement(name = "jwt")
public class AdminMediaController {

    private final StockageService stockageService;

    public AdminMediaController(StockageService stockageService) {
        this.stockageService = stockageService;
    }

    /** dossier : actualites, partenaires ou bureau. */
    @PostMapping(value = "/{dossier}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public MediaResponse envoyer(@PathVariable String dossier, @RequestPart("fichier") MultipartFile fichier) {
        if (!dossier.equals("actualites") && !dossier.equals("partenaires") && !dossier.equals("bureau")) {
            throw new ci.oijd.api.exception.RequeteInvalideException("Dossier inconnu : actualites, partenaires ou bureau.");
        }
        String chemin = stockageService.enregistrerMedia(fichier, dossier);
        return new MediaResponse(chemin, Medias.url(chemin));
    }
}
