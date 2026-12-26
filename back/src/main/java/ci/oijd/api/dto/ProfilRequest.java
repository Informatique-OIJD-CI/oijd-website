package ci.oijd.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ProfilRequest(
        @NotBlank(message = "Le nom est obligatoire.") @Size(max = 80) String nom,
        @NotBlank(message = "Les prénoms sont obligatoires.") @Size(max = 120) String prenoms,
        @Pattern(regexp = "^$|^[+0-9 ().-]{8,20}$", message = "Numéro de téléphone invalide.") String telephone) {}
