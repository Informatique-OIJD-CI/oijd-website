package ci.oijd.api.dto;

import ci.oijd.api.entity.Appel;

import java.time.LocalDate;

public record AppelDto(Long id, String titre, Appel.Type type, String description, LocalDate dateLimite,
                       Appel.Statut statut, String lien) {

    public static AppelDto from(Appel a) {
        return new AppelDto(a.getId(), a.getTitre(), a.getType(), a.getDescription(), a.getDateLimite(), a.getStatut(), a.getLien());
    }
}
