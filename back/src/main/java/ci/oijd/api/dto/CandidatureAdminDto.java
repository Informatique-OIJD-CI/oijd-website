package ci.oijd.api.dto;

import ci.oijd.api.entity.Candidature;

import java.time.Instant;

/** Vue complète d'une candidature pour l'administration. */
public record CandidatureAdminDto(Long id, String numero, String recrutement, String nom, String prenoms, String email, String telephone,
                                  String ville, String departement, String motivation, Candidature.Statut statut,
                                  String commentaire, Instant deposeeLe, Instant majLe, ActivationLien activation) {

    public static CandidatureAdminDto from(Candidature c) {
        return from(c, null);
    }

    /** activation : lien du compte membre, renvoyé quand le statut passe à PAYEE. */
    public static CandidatureAdminDto from(Candidature c, ActivationLien activation) {
        return new CandidatureAdminDto(c.getId(), c.getNumero(), c.getAppel() == null ? null : c.getAppel().getTitre(), c.getNom(), c.getPrenoms(), c.getEmail(), c.getTelephone(),
                c.getVille(), c.getDepartementSouhaite() == null ? null : c.getDepartementSouhaite().getNom(),
                c.getMotivation(), c.getStatut(), c.getCommentaire(), c.getDeposeeLe(), c.getMajLe(), activation);
    }
}
