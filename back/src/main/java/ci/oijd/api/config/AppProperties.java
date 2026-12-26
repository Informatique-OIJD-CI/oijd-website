package ci.oijd.api.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

/** Réglages propres à l'application (bloc « app » de application.yml). */
@ConfigurationProperties(prefix = "app")
public record AppProperties(String frontUrl, Cors cors, Jwt jwt, Stockage stockage, Admin admin) {
    public record Cors(List<String> origines) {}
    public record Jwt(String secret, long dureeMinutes) {}
    /**
     * Stockage des fichiers.
     * medias : où vont les images publiques (local, supabase, cloudflare ou cloudinary).
     * pieces : où vont les pièces des candidatures, toujours privées (local, supabase ou cloudflare).
     */
    public record Stockage(String dossier, String medias, String pieces, Supabase supabase, Cloudflare cloudflare, Cloudinary cloudinary) {}
    /** Supabase Storage : un bucket public pour les images, un bucket privé pour les pièces. */
    public record Supabase(String url, String cleService, String bucketMedias, String bucketPieces) {}
    /** Cloudflare R2 : un bucket public (servi par urlPublique) pour les images, un bucket privé pour les pièces. */
    public record Cloudflare(String compte, String cleAcces, String cleSecrete, String bucketMedias, String bucketPieces, String urlPublique) {}
    /** Cloudinary : images publiques seulement. url = cloudinary://cle:secret@cloud ; dossier = préfixe des images. */
    public record Cloudinary(String url, String dossier) {}
    public record Admin(String email, String motDePasse) {}
}
