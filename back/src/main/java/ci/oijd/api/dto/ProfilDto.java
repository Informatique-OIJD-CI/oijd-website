package ci.oijd.api.dto;

import ci.oijd.api.entity.Utilisateur;

public record ProfilDto(Long id, String email, String nom, String prenoms, String telephone, Utilisateur.Role role) {

    public static ProfilDto from(Utilisateur u) {
        return new ProfilDto(u.getId(), u.getEmail(), u.getNom(), u.getPrenoms(), u.getTelephone(), u.getRole());
    }
}
