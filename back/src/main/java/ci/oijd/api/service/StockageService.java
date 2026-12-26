package ci.oijd.api.service;

import ci.oijd.api.config.AppProperties;
import ci.oijd.api.exception.RequeteInvalideException;
import ci.oijd.api.exception.StockageIndisponibleException;
import ci.oijd.api.service.stockage.FournisseurStockage;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * Vérifie et range les fichiers chez le bon fournisseur (local, supabase, cloudflare ou cloudinary).
 * - Images publiques (actualités, logos, portraits) : app.stockage.medias, ou le fournisseur choisi dans la route.
 * - Pièces des candidatures (CV, lettre, pièce d'identité) : app.stockage.pieces, toujours dans l'espace privé ;
 *   seul un administrateur peut les télécharger, par l'API.
 */
@Service
public class StockageService {

    private static final Map<String, String> PIECES = Map.of(
            "pdf", "application/pdf", "jpg", "image/jpeg", "jpeg", "image/jpeg", "png", "image/png");
    private static final Map<String, String> IMAGES = Map.of(
            "jpg", "image/jpeg", "jpeg", "image/jpeg", "png", "image/png", "webp", "image/webp");

    /** Résultat d'un envoi d'image : chemin ou adresse à enregistrer dans la ressource, et clé pour la supprimer. */
    public record Depot(String fournisseur, String cle, String chemin) {}

    /** État d'un fournisseur, pour l'administration. */
    public record EtatFournisseur(String nom, boolean disponible, boolean parDefautMedias, boolean parDefautPieces) {}

    private final Map<String, FournisseurStockage> fournisseurs;
    private final String defautMedias;
    private final String defautPieces;

    public StockageService(List<FournisseurStockage> liste, AppProperties props) {
        this.fournisseurs = liste.stream().collect(Collectors.toMap(FournisseurStockage::nom, Function.identity(), (a, b) -> a, LinkedHashMap::new));
        this.defautMedias = props.stockage().medias() == null ? "local" : props.stockage().medias();
        this.defautPieces = props.stockage().pieces() == null ? "local" : props.stockage().pieces();
    }

    // ---------- Pièces des candidatures (privées) ----------

    /** Range une pièce et renvoie la référence à enregistrer en base (« supabase://… », « cloudflare://… » ou chemin local). */
    public String enregistrer(MultipartFile fichier, String sousDossier, String libelle) {
        String ext = extension(fichier, libelle, PIECES, "« " + libelle + " » doit être un fichier PDF, JPG ou PNG.");
        if (!sousDossier.matches("[a-z0-9/-]+") || sousDossier.contains("..")) {
            throw new RequeteInvalideException("Dossier de stockage invalide.");
        }
        String cle = sousDossier + "/" + UUID.randomUUID() + "." + ext;
        FournisseurStockage f = fournisseur(defautPieces);
        f.deposer(cle, contenu(fichier), PIECES.get(ext), true);
        return f.nom().equals("local") ? cle : f.nom() + "://" + cle;
    }

    /** Lit une pièce à partir de sa référence. */
    public Resource lire(String reference) {
        if (reference == null || reference.isBlank()) {
            throw new RequeteInvalideException("Fichier introuvable.");
        }
        int i = reference.indexOf("://");
        String nom = i > 0 ? reference.substring(0, i) : "local";
        String cle = i > 0 ? reference.substring(i + 3) : reference;
        return ressource(fournisseur(nom).lire(cle, true), cle);
    }

    // ---------- Images publiques ----------

    /** Range une image chez le fournisseur demandé (null = celui par défaut). */
    public Depot enregistrerMedia(MultipartFile fichier, String dossier, String nomFournisseur) {
        if (!dossier.matches("[a-z-]+")) {
            throw new RequeteInvalideException("Dossier de médias invalide.");
        }
        String ext = extension(fichier, "Image", IMAGES, "L'image doit être un fichier JPG, PNG ou WEBP.");
        String cle = dossier + "/" + UUID.randomUUID() + "." + ext;
        FournisseurStockage f = fournisseur(nomFournisseur == null ? defautMedias : nomFournisseur);
        f.deposer(cle, contenu(fichier), IMAGES.get(ext), false);
        // En local, on garde le chemin relatif (l'adresse dépend du domaine de l'API) ; ailleurs, l'adresse publique.
        String chemin = f.nom().equals("local") ? "medias/" + cle : f.urlPublique(cle);
        return new Depot(f.nom(), cle, chemin);
    }

    public void supprimerMedia(String nomFournisseur, String cle) {
        if (cle == null || !cle.matches("[a-z-]+/[a-f0-9-]+\\.(jpg|jpeg|png|webp)")) {
            throw new RequeteInvalideException("Clé d'image invalide (ex. actualites/3f2a….jpg).");
        }
        fournisseur(nomFournisseur).supprimer(cle, false);
    }

    /** Image servie par l'API (fournisseur local) ; refuse tout ce qui n'est pas sous medias/. */
    public Resource lireMedia(String cheminRelatif) {
        if (!cheminRelatif.startsWith("medias/") || cheminRelatif.contains("..")) {
            throw new RequeteInvalideException("Fichier introuvable.");
        }
        String cle = cheminRelatif.substring("medias/".length());
        return ressource(fournisseur("local").lire(cle, false), cle);
    }

    public List<EtatFournisseur> etat() {
        return fournisseurs.values().stream()
                .map(f -> new EtatFournisseur(f.nom(), f.disponible(), f.nom().equals(defautMedias), f.nom().equals(defautPieces)))
                .toList();
    }

    // ---------- Outils ----------

    private FournisseurStockage fournisseur(String nom) {
        FournisseurStockage f = fournisseurs.get(nom);
        if (f == null) {
            throw new RequeteInvalideException("Fournisseur de stockage inconnu : " + nom + " (local, supabase, cloudflare ou cloudinary).");
        }
        if (!f.disponible()) {
            throw new StockageIndisponibleException("Le stockage « " + nom + " » n'est pas configuré sur le serveur.");
        }
        return f;
    }

    private String extension(MultipartFile fichier, String libelle, Map<String, String> formats, String erreur) {
        if (fichier == null || fichier.isEmpty()) {
            throw new RequeteInvalideException("Le fichier « " + libelle + " » est obligatoire.");
        }
        String nom = fichier.getOriginalFilename() == null ? "" : fichier.getOriginalFilename();
        String ext = nom.contains(".") ? nom.substring(nom.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT) : "";
        if (!formats.containsKey(ext) || !estDuBonType(fichier, ext)) {
            throw new RequeteInvalideException(erreur);
        }
        return ext;
    }

    private static byte[] contenu(MultipartFile fichier) {
        try {
            return fichier.getBytes();
        } catch (IOException e) {
            throw new UncheckedIOException("Lecture du fichier impossible.", e);
        }
    }

    private static Resource ressource(byte[] octets, String cle) {
        String nom = cle.substring(cle.lastIndexOf('/') + 1);
        return new ByteArrayResource(octets) {
            @Override
            public String getFilename() {
                return nom;
            }
        };
    }

    /** Vérifie la signature réelle du fichier, pas seulement son extension. */
    private static boolean estDuBonType(MultipartFile f, String ext) {
        try (var in = f.getInputStream()) {
            byte[] t = in.readNBytes(12);
            return switch (ext) {
                case "pdf" -> t.length >= 4 && t[0] == '%' && t[1] == 'P' && t[2] == 'D' && t[3] == 'F';
                case "png" -> t.length >= 4 && (t[0] & 0xFF) == 0x89 && t[1] == 'P' && t[2] == 'N' && t[3] == 'G';
                case "jpg", "jpeg" -> t.length >= 3 && (t[0] & 0xFF) == 0xFF && (t[1] & 0xFF) == 0xD8 && (t[2] & 0xFF) == 0xFF;
                case "webp" -> t.length >= 12 && t[0] == 'R' && t[1] == 'I' && t[2] == 'F' && t[3] == 'F'
                        && t[8] == 'W' && t[9] == 'E' && t[10] == 'B' && t[11] == 'P';
                default -> false;
            };
        } catch (IOException e) {
            return false;
        }
    }
}
