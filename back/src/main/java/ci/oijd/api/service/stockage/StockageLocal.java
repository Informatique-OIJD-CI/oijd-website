package ci.oijd.api.service.stockage;

import ci.oijd.api.config.AppProperties;
import ci.oijd.api.exception.RequeteInvalideException;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * Disque du serveur. Pratique en local ; sur Render le disque est effacé à chaque redéploiement.
 * Images sous medias/, pièces sous la racine ; les images sont servies par GET /api/medias/**.
 */
@Component
public class StockageLocal implements FournisseurStockage {

    private final Path racine;

    public StockageLocal(AppProperties props) {
        this.racine = Path.of(props.stockage().dossier()).toAbsolutePath().normalize();
        try {
            Files.createDirectories(racine);
        } catch (IOException e) {
            throw new UncheckedIOException("Impossible de créer le dossier de stockage " + racine, e);
        }
    }

    @Override public String nom() { return "local"; }

    @Override public boolean disponible() { return true; }

    @Override
    public void deposer(String cle, byte[] contenu, String type, boolean prive) {
        Path cible = chemin(cle, prive);
        try {
            Files.createDirectories(cible.getParent());
            Files.write(cible, contenu);
        } catch (IOException e) {
            throw new UncheckedIOException("Échec de l'enregistrement du fichier.", e);
        }
    }

    @Override
    public byte[] lire(String cle, boolean prive) {
        Path fichier = chemin(cle, prive);
        if (!Files.exists(fichier)) {
            throw new RequeteInvalideException("Fichier introuvable.");
        }
        try {
            return Files.readAllBytes(fichier);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    @Override
    public void supprimer(String cle, boolean prive) {
        try {
            Files.deleteIfExists(chemin(cle, prive));
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    @Override
    public String urlPublique(String cle) {
        return ServletUriComponentsBuilder.fromCurrentContextPath().path("/api/medias/" + cle).toUriString();
    }

    private Path chemin(String cle, boolean prive) {
        Path p = racine.resolve(prive ? cle : "medias/" + cle).normalize();
        if (!p.startsWith(racine)) {
            throw new RequeteInvalideException("Chemin de fichier invalide.");
        }
        return p;
    }
}
