package ci.oijd.api.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "departement")
@Getter @Setter @NoArgsConstructor
public class Departement {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    /** Identifiant lisible utilisé dans l'adresse : /organisation/departements/{slug}. */
    @Column(unique = true, nullable = false)
    private String slug;
    private String nom;
    @Column(columnDefinition = "text")
    private String description;
    private String responsable;
    private String responsableFonction;
    @Column(length = 500)
    private String responsablePhoto;
    @Column(columnDefinition = "text")
    private String responsableBio;
    @Column(length = 500)
    private String responsableLinkedin;
    /** Missions principales, dans l'ordre d'affichage (peu nombreuses : chargées avec le département). */
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "departement_mission", joinColumns = @JoinColumn(name = "departement_id"))
    @OrderColumn(name = "ordre")
    @Column(name = "mission")
    private List<String> missions = new ArrayList<>();
    private int ordre;
}
