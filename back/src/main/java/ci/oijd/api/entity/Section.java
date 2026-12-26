package ci.oijd.api.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Lieu affiché sur le globe : une section de l'OIJD ou un lieu d'action. */
@Entity
@Table(name = "section")
@Getter @Setter @NoArgsConstructor
public class Section {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String pays;
    private String detail;
    private double latitude;
    private double longitude;
    /** true : section de l'OIJD ; false : lieu d'action ou d'événement. */
    private boolean estSection;
}
