package ci.oijd.api.dto;

import ci.oijd.api.entity.Departement;

import java.util.List;

public record DepartementDto(Long id, String slug, String nom, String texte, String responsable,
                             String responsableFonction, String responsablePhoto, String responsableBio,
                             String responsableLinkedin, List<String> missions) {

    public static DepartementDto from(Departement d) {
        return new DepartementDto(d.getId(), d.getSlug(), d.getNom(), d.getDescription(), d.getResponsable(),
                d.getResponsableFonction(), Medias.url(d.getResponsablePhoto()),
                d.getResponsableBio(), d.getResponsableLinkedin(), List.copyOf(d.getMissions()));
    }
}
