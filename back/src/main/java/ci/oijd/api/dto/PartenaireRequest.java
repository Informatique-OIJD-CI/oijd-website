package ci.oijd.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** logo : chemin renvoyé par /api/admin/medias/partenaires. */
public record PartenaireRequest(
        @NotBlank(message = "Le nom est obligatoire.") @Size(max = 255) String nom,
        @Size(max = 255) String type,
        @Pattern(regexp = "institutions|societe-civile", message = "Groupe : institutions ou societe-civile.") String groupe,
        @Size(max = 255) String logo,
        @Size(max = 255) @Pattern(regexp = "^$|https?://.+", message = "Le site doit commencer par http:// ou https://.") String siteWeb,
        int ordre) {}
