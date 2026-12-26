package ci.oijd.api.dto;

import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

/** Transforme un chemin de média stocké (medias/…) en adresse complète servie par l'API. */
public final class Medias {
    private Medias() {}

    public static String url(String chemin) {
        if (chemin == null || !chemin.startsWith("medias/")) {
            return chemin; // image du site (/images/…) ou adresse déjà complète
        }
        return ServletUriComponentsBuilder.fromCurrentContextPath().path("/api/" + chemin).toUriString();
    }
}
