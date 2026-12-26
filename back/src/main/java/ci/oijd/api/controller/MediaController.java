package ci.oijd.api.controller;

import ci.oijd.api.service.StockageService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.core.io.Resource;
import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.http.MediaTypeFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.concurrent.TimeUnit;

/** Sert les images publiques envoyées par l'administration (actualités, logos, portraits). */
@RestController
@RequestMapping("/api/medias")
@Tag(name = "Médias")
public class MediaController {

    private final StockageService stockageService;

    public MediaController(StockageService stockageService) {
        this.stockageService = stockageService;
    }

    @GetMapping("/**")
    public ResponseEntity<Resource> lire(HttpServletRequest requete) {
        String chemin = requete.getRequestURI().substring(requete.getContextPath().length() + "/api/".length());
        Resource fichier = stockageService.lireMedia(chemin);
        MediaType type = MediaTypeFactory.getMediaType(fichier).orElse(MediaType.APPLICATION_OCTET_STREAM);
        return ResponseEntity.ok()
                .contentType(type)
                .cacheControl(CacheControl.maxAge(30, TimeUnit.DAYS).cachePublic())
                .body(fichier);
    }
}
