package ci.oijd.api.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Membre du bureau exécutif : présidence, vice-présidence ou direction. */
@Entity
@Table(name = "membre_bureau")
@Getter @Setter @NoArgsConstructor
public class MembreBureau {
    public enum Categorie { PRESIDENCE, VICE_PRESIDENCE, DIRECTION }

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nom;
    /** Président, 1er Vice-Président, Directrice… */
    private String titre;
    private String attributions;
    @Enumerated(EnumType.STRING)
    private Categorie categorie;
    private String photo;
    private int ordre;
}
