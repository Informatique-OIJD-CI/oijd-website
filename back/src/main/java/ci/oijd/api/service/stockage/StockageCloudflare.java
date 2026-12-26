package ci.oijd.api.service.stockage;

import ci.oijd.api.config.AppProperties;
import ci.oijd.api.exception.StockageIndisponibleException;
import jakarta.annotation.PreDestroy;
import org.springframework.stereotype.Component;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.core.exception.SdkException;
import software.amazon.awssdk.core.checksums.RequestChecksumCalculation;
import software.amazon.awssdk.core.checksums.ResponseChecksumValidation;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.S3Configuration;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.GetObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.net.URI;
import java.util.function.Supplier;

/**
 * Cloudflare R2 par son API compatible S3 (sans frais de sortie).
 * Bucket des images rendu public (domaine r2.dev ou domaine personnalisé), bucket des pièces privé.
 */
@Component
public class StockageCloudflare implements FournisseurStockage {

    private final AppProperties.Cloudflare conf;
    private final S3Client client;

    public StockageCloudflare(AppProperties props) {
        this.conf = props.stockage().cloudflare();
        this.client = disponible()
                ? S3Client.builder()
                    .endpointOverride(URI.create("https://" + conf.compte() + ".r2.cloudflarestorage.com"))
                    .region(Region.of("auto"))
                    .credentialsProvider(StaticCredentialsProvider.create(AwsBasicCredentials.create(conf.cleAcces(), conf.cleSecrete())))
                    .serviceConfiguration(S3Configuration.builder().pathStyleAccessEnabled(true).build())
                    // R2 ne gère pas les sommes de contrôle ajoutées par défaut depuis le SDK 2.30
                    .requestChecksumCalculation(RequestChecksumCalculation.WHEN_REQUIRED)
                    .responseChecksumValidation(ResponseChecksumValidation.WHEN_REQUIRED)
                    .build()
                : null;
    }

    @Override public String nom() { return "cloudflare"; }

    @Override
    public boolean disponible() {
        return conf != null && estRenseigne(conf.compte()) && estRenseigne(conf.cleAcces()) && estRenseigne(conf.cleSecrete());
    }

    @Override
    public void deposer(String cle, byte[] contenu, String type, boolean prive) {
        executer(() -> client().putObject(PutObjectRequest.builder()
                .bucket(bucket(prive)).key(cle).contentType(type).cacheControl("public, max-age=31536000")
                .build(), RequestBody.fromBytes(contenu)), "l'envoi");
    }

    @Override
    public byte[] lire(String cle, boolean prive) {
        return executer(() -> client().getObjectAsBytes(GetObjectRequest.builder().bucket(bucket(prive)).key(cle).build()).asByteArray(), "la lecture");
    }

    @Override
    public void supprimer(String cle, boolean prive) {
        executer(() -> client().deleteObject(DeleteObjectRequest.builder().bucket(bucket(prive)).key(cle).build()), "la suppression");
    }

    @Override
    public String urlPublique(String cle) {
        if (!estRenseigne(conf.urlPublique())) {
            throw new StockageIndisponibleException("R2_PUBLIC_URL n'est pas renseignée : impossible de donner l'adresse publique de l'image.");
        }
        String base = conf.urlPublique().endsWith("/") ? conf.urlPublique().substring(0, conf.urlPublique().length() - 1) : conf.urlPublique();
        return base + "/" + cle;
    }

    @PreDestroy
    void fermer() {
        if (client != null) {
            client.close();
        }
    }

    private String bucket(boolean prive) {
        return prive ? conf.bucketPieces() : conf.bucketMedias();
    }

    private S3Client client() {
        if (client == null) {
            throw new StockageIndisponibleException("Cloudflare R2 n'est pas configuré (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY).");
        }
        return client;
    }

    private <T> T executer(Supplier<T> appel, String operation) {
        try {
            return appel.get();
        } catch (SdkException e) {
            throw new StockageIndisponibleException("Cloudflare R2 a refusé " + operation + " du fichier.", e);
        }
    }

    private static boolean estRenseigne(String v) {
        return v != null && !v.isBlank();
    }
}
