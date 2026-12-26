package ci.oijd.api.dto;

import ci.oijd.api.entity.Appel;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record AppelRequest(
        @NotBlank(message = "Le titre est obligatoire.") @Size(max = 255) String titre,
        @NotNull(message = "Le type est obligatoire.") Appel.Type type,
        @NotBlank(message = "La description est obligatoire.") String description,
        LocalDate dateLimite,
        @NotNull(message = "Le statut est obligatoire.") Appel.Statut statut,
        @Size(max = 255) String lien) {}
