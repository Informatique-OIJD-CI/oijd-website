package ci.oijd.api.dto;

import ci.oijd.api.entity.MembreBureau;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/** photo : chemin renvoyé par /api/admin/medias/bureau. */
public record MembreBureauRequest(
        @NotBlank(message = "Le nom est obligatoire.") @Size(max = 255) String nom,
        @NotBlank(message = "Le titre est obligatoire.") @Size(max = 255) String titre,
        @Size(max = 255) String attributions,
        @NotNull(message = "La catégorie est obligatoire.") MembreBureau.Categorie categorie,
        @Size(max = 255) String photo,
        int ordre) {}
