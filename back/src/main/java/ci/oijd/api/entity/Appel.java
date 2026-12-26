package ci.oijd.api.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.time.LocalDate;

/** Appel ou opportunité publié par l'OIJD (projet, candidature, offre). */
@Entity
@Table(name = "appel")
@Getter @Setter @NoArgsConstructor
public class Appel {
    public enum Type { PROJET, CANDIDATURE, OFFRE, OPPORTUNITE }
    public enum Statut { OUVERT, FERME }

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String titre;
    @Enumerated(EnumType.STRING)
    private Type type;
    @Column(columnDefinition = "text")
    private String description;
    private LocalDate dateLimite;
    @Enumerated(EnumType.STRING)
    private Statut statut = Statut.OUVERT;
    private String lien;
    private Instant creeLe = Instant.now();
}
