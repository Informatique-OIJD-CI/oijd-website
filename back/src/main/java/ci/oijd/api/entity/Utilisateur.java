package ci.oijd.api.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

/** Compte de connexion : membre, responsable de département ou administrateur. */
@Entity
@Table(name = "utilisateur")
@Getter @Setter @NoArgsConstructor
public class Utilisateur {
    public enum Role { MEMBRE, RESPONSABLE, ADMIN }

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true, nullable = false)
    private String email;
    @Column(nullable = false)
    private String motDePasse; // empreinte BCrypt, jamais le mot de passe en clair
    private String nom;
    private String prenoms;
    @Enumerated(EnumType.STRING)
    private Role role = Role.MEMBRE;
    private String telephone;
    private boolean actif = true;
    /** Jeton du lien d'activation envoyé au nouveau membre (usage unique). */
    private String jetonActivation;
    private Instant jetonExpireLe;
    private Instant creeLe = Instant.now();
}
