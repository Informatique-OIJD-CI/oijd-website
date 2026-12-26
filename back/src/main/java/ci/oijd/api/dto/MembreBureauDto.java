package ci.oijd.api.dto;

import ci.oijd.api.entity.MembreBureau;

public record MembreBureauDto(Long id, String nom, String titre, String attributions, MembreBureau.Categorie categorie, String photo) {

    public static MembreBureauDto from(MembreBureau m) {
        return new MembreBureauDto(m.getId(), m.getNom(), m.getTitre(), m.getAttributions(), m.getCategorie(), Medias.url(m.getPhoto()));
    }
}
