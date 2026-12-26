package ci.oijd.api.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "partenaire")
@Getter @Setter @NoArgsConstructor
public class Partenaire {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nom;
    /** Libellé affiché : Institution publique, Organisation internationale… */
    private String type;
    /** Regroupement dans le dock du front : institutions ou societe-civile. */
    private String groupe;
    private String logo;
    private String siteWeb;
    private int ordre;
}
