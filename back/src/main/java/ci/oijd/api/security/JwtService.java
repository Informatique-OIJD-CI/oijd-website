package ci.oijd.api.security;

import ci.oijd.api.config.AppProperties;
import ci.oijd.api.entity.Utilisateur;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Date;
import java.util.Optional;

@Service
public class JwtService {

    private final SecretKey cle;
    private final long dureeMinutes;

    public JwtService(AppProperties props) {
        byte[] secret = props.jwt().secret().getBytes(StandardCharsets.UTF_8);
        if (secret.length < 32) {
            throw new IllegalStateException("JWT_SECRET doit contenir au moins 32 caractères.");
        }
        this.cle = Keys.hmacShaKeyFor(secret);
        this.dureeMinutes = props.jwt().dureeMinutes();
    }

    public String generer(Utilisateur u) {
        Instant maintenant = Instant.now();
        return Jwts.builder()
                .subject(u.getEmail())
                .claim("role", u.getRole().name())
                .issuedAt(Date.from(maintenant))
                .expiration(Date.from(maintenant.plus(dureeMinutes, ChronoUnit.MINUTES)))
                .signWith(cle)
                .compact();
    }

    public long dureeSecondes() {
        return dureeMinutes * 60;
    }

    /** Renvoie l'e-mail du jeton s'il est valide et non expiré. */
    public Optional<String> lireEmail(String jeton) {
        try {
            Claims c = Jwts.parser().verifyWith(cle).build().parseSignedClaims(jeton).getPayload();
            return Optional.ofNullable(c.getSubject());
        } catch (JwtException | IllegalArgumentException e) {
            return Optional.empty();
        }
    }
}
