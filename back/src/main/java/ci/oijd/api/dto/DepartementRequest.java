package ci.oijd.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

public record DepartementRequest(
        @NotBlank @Pattern(regexp = "[a-z0-9-]+", message = "Slug : lettres minuscules, chiffres et tirets.") String slug,
        @NotBlank(message = "Le nom est obligatoire.") @Size(max = 255) String nom,
        String description,
        @Size(max = 255) String responsable,
        @Size(max = 255) String responsableFonction,
        @Size(max = 500) String responsablePhoto,
        @Size(max = 4000, message = "Biographie : 4 000 caractères au maximum.") String responsableBio,
        @Size(max = 500) @Pattern(regexp = "^$|https://([a-z]{2,3}\\.)?linkedin\\.com/.*", message = "Lien LinkedIn : une adresse https://www.linkedin.com/…") String responsableLinkedin,
        @Size(max = 10, message = "10 missions au maximum.") List<@NotBlank @Size(max = 255) String> missions,
        int ordre) {}
