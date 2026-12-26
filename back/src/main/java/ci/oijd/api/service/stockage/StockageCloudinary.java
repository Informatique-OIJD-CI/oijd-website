package ci.oijd.api.service.stockage;

import ci.oijd.api.config.AppProperties;
import ci.oijd.api.exception.StockageIndisponibleException;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;
import java.util.Map;
import java.util.TreeMap;

/**
 * Cloudinary, pour les images publiques du site uniquement (actualités, logos, portraits).
 * Appels signés à l'API REST (upload et destroy) avec la clé secrète, qui reste sur le serveur.
 * Les pièces des candidatures (privées) vont chez un autre fournisseur : STOCKAGE_PIECES=supabase.
 *
 * Réglage : CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>
 * (la valeur « API environment variable » du tableau de bord Cloudinary).
 */
@Component
public class StockageCloudinary implements FournisseurStockage {

    private final String cloud;
    private final String cle;
    private final String secret;
    private final String dossier;
    private final RestClient client = RestClient.create("https://api.cloudinary.com/v1_1");

    public StockageCloudinary(AppProperties props) {
        AppProperties.Cloudinary conf = props.stockage().cloudinary();
        String[] acces = analyser(conf == null ? null : conf.url());
        this.cle = acces[0];
        this.secret = acces[1];
        this.cloud = acces[2];
        String d = conf == null || conf.dossier() == null ? "" : conf.dossier().replaceAll("^/+|/+$", "");
        this.dossier = d.isBlank() ? "" : d + "/";
    }

    @Override public String nom() { return "cloudinary"; }

    @Override
    public boolean disponible() {
        return cle != null && secret != null && cloud != null;
    }

    @Override
    public void deposer(String cleFichier, byte[] contenu, String type, boolean prive) {
        refuserPrive(prive);
        Map<String, String> params = new TreeMap<>();
        params.put("public_id", idPublic(cleFichier));
        params.put("overwrite", "true");
        MultiValueMap<String, Object> corps = signer(params);
        corps.add("file", new ByteArrayResource(contenu) {
            @Override public String getFilename() { return cleFichier.substring(cleFichier.lastIndexOf('/') + 1); }
        });
        executer(() -> client.post()
                .uri("/{cloud}/image/upload", cloud)
                .contentType(MediaType.MULTIPART_FORM_DATA)
                .body(corps)
                .retrieve()
                .toBodilessEntity(), "l'envoi");
    }

    @Override
    public byte[] lire(String cleFichier, boolean prive) {
        refuserPrive(prive);
        return executer(() -> RestClient.create().get()
                .uri(URI.create(adresse(cleFichier, false)))
                .retrieve()
                .body(byte[].class), "la lecture");
    }

    @Override
    public void supprimer(String cleFichier, boolean prive) {
        refuserPrive(prive);
        Map<String, String> params = new TreeMap<>();
        params.put("public_id", idPublic(cleFichier));
        params.put("invalidate", "true");
        MultiValueMap<String, Object> corps = signer(params);
        executer(() -> client.post()
                .uri("/{cloud}/image/destroy", cloud)
                .contentType(MediaType.MULTIPART_FORM_DATA)
                .body(corps)
                .retrieve()
                .toBodilessEntity(), "la suppression");
    }

    /** Adresse publique, avec format et qualité choisis par Cloudinary selon le navigateur (f_auto, q_auto). */
    @Override
    public String urlPublique(String cleFichier) {
        return adresse(cleFichier, true);
    }

    // ---------- Outils ----------

    private String adresse(String cleFichier, boolean optimisee) {
        return "https://res.cloudinary.com/" + cloud + "/image/upload/" + (optimisee ? "f_auto,q_auto/" : "") + idPublic(cleFichier);
    }

    /** actualites/3f2a….jpg → oijd/actualites/3f2a… (Cloudinary garde le format à part). */
    private String idPublic(String cleFichier) {
        int point = cleFichier.lastIndexOf('.');
        return dossier + (point > 0 ? cleFichier.substring(0, point) : cleFichier);
    }

    /** Ajoute timestamp, api_key et signature SHA-1 (paramètres triés + secret), comme le demande Cloudinary. */
    private MultiValueMap<String, Object> signer(Map<String, String> params) {
        if (!disponible()) {
            throw new StockageIndisponibleException("Cloudinary n'est pas configuré (CLOUDINARY_URL).");
        }
        params.put("timestamp", String.valueOf(System.currentTimeMillis() / 1000));
        StringBuilder aSigner = new StringBuilder();
        params.forEach((k, v) -> aSigner.append(aSigner.isEmpty() ? "" : "&").append(k).append('=').append(v));
        aSigner.append(secret);
        MultiValueMap<String, Object> corps = new LinkedMultiValueMap<>();
        params.forEach(corps::add);
        corps.add("api_key", cle);
        corps.add("signature", sha1(aSigner.toString()));
        return corps;
    }

    private static String sha1(String texte) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-1").digest(texte.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    private static void refuserPrive(boolean prive) {
        if (prive) {
            throw new StockageIndisponibleException(
                    "Cloudinary ne sert qu'aux images publiques ; les pièces des candidatures vont sur Supabase (STOCKAGE_PIECES=supabase).");
        }
    }

    /** cloudinary://cle:secret@cloud → [cle, secret, cloud] (null partout si la valeur est absente ou mal formée). */
    private static String[] analyser(String url) {
        if (url == null || !url.startsWith("cloudinary://")) {
            return new String[3];
        }
        String reste = url.substring("cloudinary://".length());
        int arobase = reste.lastIndexOf('@');
        int deuxPoints = reste.indexOf(':');
        if (arobase < 0 || deuxPoints < 0 || deuxPoints > arobase) {
            return new String[3];
        }
        String nuage = reste.substring(arobase + 1).replaceAll("[/?].*$", "");
        return new String[] {
                URLDecoder.decode(reste.substring(0, deuxPoints), StandardCharsets.UTF_8),
                URLDecoder.decode(reste.substring(deuxPoints + 1, arobase), StandardCharsets.UTF_8),
                nuage.isBlank() ? null : nuage };
    }

    private <T> T executer(java.util.function.Supplier<T> appel, String operation) {
        try {
            return appel.get();
        } catch (RestClientException e) {
            throw new StockageIndisponibleException("Cloudinary a refusé " + operation + " de l'image.", e);
        }
    }
}
