package ci.oijd.api.dto;

import ci.oijd.api.entity.Partenaire;

public record PartenaireDto(Long id, String nom, String type, String groupe, String logo, String siteWeb) {

    public static PartenaireDto from(Partenaire p) {
        return new PartenaireDto(p.getId(), p.getNom(), p.getType(), p.getGroupe(), Medias.url(p.getLogo()), p.getSiteWeb());
    }
}
