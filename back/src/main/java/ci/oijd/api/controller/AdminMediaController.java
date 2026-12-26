package ci.oijd.api.controller;

import ci.oijd.api.dto.MediaResponse;
import ci.oijd.api.dto.Medias;
import ci.oijd.api.exception.RequeteInvalideException;
import ci.oijd.api.service.StockageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Set;

/**
 * Images du site (JPG, PNG ou WEBP, 5 Mo maximum). Le champ « chemin » de la réponse se met ensuite
 * dans l'image, le logo ou la photo de l'actualité, du partenaire ou du membre du bureau.
 * dossier : actualites, partenaires ou bureau.
 */
@RestController
@RequestMapping("/api/admin/medias")
@Tag(name = "Administration : médias")
@SecurityRequirement(name = "jwt")
public class AdminMediaController {

    private static final Set<String> DOSSIERS = Set.of("actualites", "partenaires", "bureau");

    private final StockageService stockageService;

    public AdminMediaController(StockageService stockageService) {
        this.stockageService = stockageService;
    }

    @GetMapping("/fournisseurs")
    @Operation(summary = "Fournisseurs de stockage configurés et ceux utilisés par défaut")
    public List<StockageService.EtatFournisseur> fournisseurs() {
        return stockageService.etat();
    }

    @PostMapping(value = "/{dossier}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Envoyer une image chez le fournisseur par défaut (STOCKAGE_MEDIAS)")
    public MediaResponse envoyer(@PathVariable String dossier, @RequestPart("fichier") MultipartFile fichier) {
        return envoyerChez(null, dossier, fichier);
    }

    @PostMapping(value = "/cloudflare/{dossier}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Envoyer une image dans Cloudflare R2")
    public MediaResponse envoyerCloudflare(@PathVariable String dossier, @RequestPart("fichier") MultipartFile fichier) {
        return envoyerChez("cloudflare", dossier, fichier);
    }

    @PostMapping(value = "/supabase/{dossier}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Envoyer une image dans Supabase Storage")
    public MediaResponse envoyerSupabase(@PathVariable String dossier, @RequestPart("fichier") MultipartFile fichier) {
        return envoyerChez("supabase", dossier, fichier);
    }

    @PostMapping(value = "/cloudinary/{dossier}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Envoyer une image dans Cloudinary")
    public MediaResponse envoyerCloudinary(@PathVariable String dossier, @RequestPart("fichier") MultipartFile fichier) {
        return envoyerChez("cloudinary", dossier, fichier);
    }

    @DeleteMapping("/cloudflare")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Supprimer une image de Cloudflare R2 (cle renvoyée à l'envoi)")
    public void supprimerCloudflare(@RequestParam String cle) {
        stockageService.supprimerMedia("cloudflare", cle);
    }

    @DeleteMapping("/supabase")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Supprimer une image de Supabase Storage (cle renvoyée à l'envoi)")
    public void supprimerSupabase(@RequestParam String cle) {
        stockageService.supprimerMedia("supabase", cle);
    }

    @DeleteMapping("/cloudinary")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Supprimer une image de Cloudinary (cle renvoyée à l'envoi)")
    public void supprimerCloudinary(@RequestParam String cle) {
        stockageService.supprimerMedia("cloudinary", cle);
    }

    private MediaResponse envoyerChez(String fournisseur, String dossier, MultipartFile fichier) {
        if (!DOSSIERS.contains(dossier)) {
            throw new RequeteInvalideException("Dossier inconnu : actualites, partenaires ou bureau.");
        }
        StockageService.Depot d = stockageService.enregistrerMedia(fichier, dossier, fournisseur);
        return new MediaResponse(d.chemin(), Medias.url(d.chemin()), d.fournisseur(), d.cle());
    }
}
