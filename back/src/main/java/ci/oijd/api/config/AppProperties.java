package ci.oijd.api.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

/** Réglages propres à l'application (bloc « app » de application.yml). */
@ConfigurationProperties(prefix = "app")
public record AppProperties(String frontUrl, Cors cors, Jwt jwt, Stockage stockage, Admin admin) {
    public record Cors(List<String> origines) {}
    public record Jwt(String secret, long dureeMinutes) {}
    public record Stockage(String dossier) {}
    public record Admin(String email, String motDePasse) {}
}
