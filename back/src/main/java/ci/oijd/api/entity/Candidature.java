package ci.oijd.api.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

/** Candidature d'adhésion déposée depuis le site, sans compte. */
@Entity
@Table(name = "candidature")
@Getter @Setter @NoArgsConstructor
public class Candidature {

    public enum Statut {
        RECUE("Reçue"),
        EN_ETUDE("En cours d'étude"),
        ACCEPTEE("Acceptée, en attente du paiement"),
        REFUSEE("Non retenue"),
        PAYEE("Adhésion réglée, compte activé");

        private final String libelle;
        Statut(String libelle) { this.libelle = libelle; }
        public String libelle() { return libelle; }
    }

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    /** Numéro de dossier communiqué au candidat, par exemple OIJD-2026-K7P2QX. */
    @Column(unique = true, nullable = false)
    private String numero;
    private String nom;
    private String prenoms;
    private String email;
    private String telephone;
    private String ville;
    /** Recrutement (appel à candidatures) auquel répond cette candidature. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "appel_id")
    private Appel appel;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "departement_id")
    private Departement departementSouhaite;
    @Column(columnDefinition = "text")
    private String motivation;
    private String cvChemin;
    private String lettreChemin;
    private String pieceIdentiteChemin;
    @Enumerated(EnumType.STRING)
    private Statut statut = Statut.RECUE;
    @Column(columnDefinition = "text")
    private String commentaire;
    /** Compte membre créé quand l'adhésion est réglée. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "utilisateur_id")
    private Utilisateur utilisateur;
    private Instant deposeeLe = Instant.now();
    private Instant majLe = Instant.now();
}
