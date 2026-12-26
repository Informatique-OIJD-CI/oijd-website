package ci.oijd.api.dto;

import ci.oijd.api.entity.Candidature;

import java.time.Instant;

/** Réponse au suivi : rien de personnel au-delà du statut. */
public record CandidatureSuiviResponse(String numero, Candidature.Statut statut, String libelle, Instant deposeeLe, Instant majLe) {

    public static CandidatureSuiviResponse from(Candidature c) {
        return new CandidatureSuiviResponse(c.getNumero(), c.getStatut(), c.getStatut().libelle(), c.getDeposeeLe(), c.getMajLe());
    }
}
