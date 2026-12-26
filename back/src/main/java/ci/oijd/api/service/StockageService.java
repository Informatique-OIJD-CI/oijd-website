package ci.oijd.api.service;

import ci.oijd.api.exception.RequeteInvalideException;
import ci.oijd.api.config.AppProperties;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

/**
 * Enregistre les pièces jointes (CV, lettre, pièce d'identité) sur le disque.
 * Les fichiers ne sont jamais servis publiquement : seul un administrateur peut les télécharger.
 */
@Service
public class StockageService {

    /** Formats acceptés : extension → type MIME attendu. */
    private static final Map<String, String> FORMATS = Map.of(
            "pdf", "application/pdf",
            "jpg", "image/jpeg",
            "jpeg", "image/jpeg",
            "png", "image/png");

    private final Path racine;

    public StockageService(AppProperties props) {
        this.racine = Path.of(props.stockage().dossier()).toAbsolutePath().normalize();
        try {
            Files.createDirectories(racine);
        } catch (IOException e) {
            throw new UncheckedIOException("Impossible de créer le dossier de stockage " + racine, e);
        }
    }

    /** Enregistre le fichier dans sousDossier et renvoie son chemin relatif. */
    public String enregistrer(MultipartFile fichier, String sousDossier, String libelle) {
        if (fichier == null || fichier.isEmpty()) {
            throw new RequeteInvalideException("Le fichier « " + libelle + " » est obligatoire.");
        }
        String nom = fichier.getOriginalFilename() == null ? "" : fichier.getOriginalFilename();
        String ext = nom.contains(".") ? nom.substring(nom.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT) : "";
        if (!FORMATS.containsKey(ext) || !estDuBonType(fichier, ext)) {
            throw new RequeteInvalideException("« " + libelle + " » doit être un fichier PDF, JPG ou PNG.");
        }
        Path dossier = racine.resolve(sousDossier).normalize();
        if (!dossier.startsWith(racine)) {
            throw new RequeteInvalideException("Dossier de stockage invalide.");
        }
        Path cible = dossier.resolve(UUID.randomUUID() + "." + ext);
        try (InputStream in = fichier.getInputStream()) {
            Files.createDirectories(dossier);
            Files.copy(in, cible, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new UncheckedIOException("Échec de l'enregistrement du fichier.", e);
        }
        return racine.relativize(cible).toString().replace('\\', '/');
    }

    /** Images publiques (photos d'actualités, logos, portraits) : JPG ou PNG, servies par /api/medias/**. */
    public String enregistrerMedia(MultipartFile fichier, String dossier) {
        if (!dossier.matches("[a-z-]+")) {
            throw new RequeteInvalideException("Dossier de médias invalide.");
        }
        String nom = fichier == null || fichier.getOriginalFilename() == null ? "" : fichier.getOriginalFilename().toLowerCase(Locale.ROOT);
        if (nom.endsWith(".pdf")) {
            throw new RequeteInvalideException("L'image doit être un fichier JPG ou PNG.");
        }
        return enregistrer(fichier, "medias/" + dossier, "Image");
    }

    /** Lit un média public ; refuse tout ce qui n'est pas sous medias/. */
    public Resource lireMedia(String cheminRelatif) {
        if (!cheminRelatif.startsWith("medias/") || cheminRelatif.contains("..")) {
            throw new RequeteInvalideException("Fichier introuvable.");
        }
        return lire(cheminRelatif);
    }

    public Resource lire(String cheminRelatif) {
        Path chemin = racine.resolve(cheminRelatif).normalize();
        if (!chemin.startsWith(racine) || !Files.exists(chemin)) {
            throw new RequeteInvalideException("Fichier introuvable.");
        }
        try {
            return new UrlResource(chemin.toUri());
        } catch (MalformedURLException e) {
            throw new UncheckedIOException(e);
        }
    }

    /** Vérifie la signature réelle du fichier, pas seulement son extension. */
    private boolean estDuBonType(MultipartFile f, String ext) {
        try (InputStream in = f.getInputStream()) {
            byte[] t = in.readNBytes(8);
            return switch (ext) {
                case "pdf" -> t.length >= 4 && t[0] == '%' && t[1] == 'P' && t[2] == 'D' && t[3] == 'F';
                case "png" -> t.length >= 4 && (t[0] & 0xFF) == 0x89 && t[1] == 'P' && t[2] == 'N' && t[3] == 'G';
                case "jpg", "jpeg" -> t.length >= 3 && (t[0] & 0xFF) == 0xFF && (t[1] & 0xFF) == 0xD8 && (t[2] & 0xFF) == 0xFF;
                default -> false;
            };
        } catch (IOException e) {
            return false;
        }
    }
}
