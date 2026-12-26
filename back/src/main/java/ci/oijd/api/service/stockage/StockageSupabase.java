package ci.oijd.api.service.stockage;

import ci.oijd.api.config.AppProperties;
import ci.oijd.api.exception.StockageIndisponibleException;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

/**
 * Supabase Storage, par son API REST, avec la clé « service_role » (jamais exposée au navigateur).
 * Bucket public pour les images, bucket privé pour les pièces des candidatures.
 */
@Component
public class StockageSupabase implements FournisseurStockage {

    private final AppProperties.Supabase conf;
    private final RestClient client;

    public StockageSupabase(AppProperties props) {
        this.conf = props.stockage().supabase();
        this.client = disponible()
                ? RestClient.builder()
                    .baseUrl(sansBarreFinale(conf.url()) + "/storage/v1")
                    .defaultHeader("Authorization", "Bearer " + conf.cleService())
                    .defaultHeader("apikey", conf.cleService())
                    .build()
                : null;
    }

    @Override public String nom() { return "supabase"; }

    @Override
    public boolean disponible() {
        return conf != null && estRenseigne(conf.url()) && estRenseigne(conf.cleService());
    }

    @Override
    public void deposer(String cle, byte[] contenu, String type, boolean prive) {
        executer(() -> client().post()
                .uri("/object/" + bucket(prive) + "/" + cle)
                .contentType(MediaType.parseMediaType(type))
                .header("x-upsert", "true")
                .header("cache-control", "max-age=31536000")
                .body(contenu)
                .retrieve()
                .toBodilessEntity(), "l'envoi");
    }

    @Override
    public byte[] lire(String cle, boolean prive) {
        return executer(() -> client().get()
                .uri("/object/authenticated/" + bucket(prive) + "/" + cle)
                .retrieve()
                .body(byte[].class), "la lecture");
    }

    @Override
    public void supprimer(String cle, boolean prive) {
        executer(() -> client().delete()
                .uri("/object/" + bucket(prive) + "/" + cle)
                .retrieve()
                .toBodilessEntity(), "la suppression");
    }

    @Override
    public String urlPublique(String cle) {
        return sansBarreFinale(conf.url()) + "/storage/v1/object/public/" + conf.bucketMedias() + "/" + cle;
    }

    private String bucket(boolean prive) {
        return prive ? conf.bucketPieces() : conf.bucketMedias();
    }

    private RestClient client() {
        if (client == null) {
            throw new StockageIndisponibleException("Supabase Storage n'est pas configuré (SUPABASE_URL et SUPABASE_SERVICE_KEY).");
        }
        return client;
    }

    private <T> T executer(java.util.function.Supplier<T> appel, String operation) {
        try {
            return appel.get();
        } catch (RestClientException e) {
            throw new StockageIndisponibleException("Supabase Storage a refusé " + operation + " du fichier.", e);
        }
    }

    private static boolean estRenseigne(String v) {
        return v != null && !v.isBlank();
    }

    private static String sansBarreFinale(String url) {
        return url.endsWith("/") ? url.substring(0, url.length() - 1) : url;
    }
}
