package ci.oijd.api.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "actualite")
@Getter @Setter @NoArgsConstructor
public class Actualite {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String titre;
    private String categorie;
    /** Date affichée telle quelle, par exemple « 9 et 10 septembre 2026 ». */
    private String dateLibelle;
    private LocalDate datePublication;
    @Column(columnDefinition = "text")
    private String resume;
    @Column(columnDefinition = "text")
    private String contenu;
    private String image;
    /** Couleur de la carte côté front : clair, papier, flamme, foret, feuille. */
    private String theme;
    private boolean publiee = true;
    private Instant creeLe = Instant.now();
}
