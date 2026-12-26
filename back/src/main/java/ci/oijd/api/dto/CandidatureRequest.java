package ci.oijd.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Champs texte du formulaire de candidature (les fichiers arrivent à part, en multipart). */
public record CandidatureRequest(
        @NotNull(message = "Choisissez le recrutement auquel vous postulez.") Long appelId,
        @NotBlank(message = "Le nom est obligatoire.") @Size(max = 80) String nom,
        @NotBlank(message = "Les prénoms sont obligatoires.") @Size(max = 120) String prenoms,
        @NotBlank(message = "L'e-mail est obligatoire.") @Email(message = "E-mail invalide.") String email,
        @NotBlank(message = "Le téléphone est obligatoire.")
        @Pattern(regexp = "^[+0-9 ().-]{8,20}$", message = "Numéro de téléphone invalide.") String telephone,
        @Size(max = 80) String ville,
        Long departementId,
        @Size(max = 2000, message = "2000 caractères au maximum.") String motivation) {}
