package ci.oijd.api.dto;

import ci.oijd.api.entity.Utilisateur;

import java.time.Instant;

public record UtilisateurAdminDto(Long id, String email, String nom, String prenoms, String telephone,
                                  Utilisateur.Role role, boolean actif, boolean activationEnAttente, Instant creeLe) {

    public static UtilisateurAdminDto from(Utilisateur u) {
        return new UtilisateurAdminDto(u.getId(), u.getEmail(), u.getNom(), u.getPrenoms(), u.getTelephone(),
                u.getRole(), u.isActif(), u.getJetonActivation() != null, u.getCreeLe());
    }
}
