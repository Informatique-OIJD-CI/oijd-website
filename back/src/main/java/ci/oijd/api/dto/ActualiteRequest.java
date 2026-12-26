package ci.oijd.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

/** Création ou modification d'une actualité. image : chemin renvoyé par /api/admin/medias/actualites. */
public record ActualiteRequest(
        @NotBlank(message = "Le titre est obligatoire.") @Size(max = 255) String titre,
        @NotBlank(message = "La catégorie est obligatoire.") @Size(max = 255) String categorie,
        @Size(max = 255) String dateLibelle,
        @NotNull(message = "La date de publication est obligatoire.") LocalDate datePublication,
        @NotBlank(message = "Le résumé est obligatoire.") @Size(max = 2000) String resume,
        String contenu,
        @Size(max = 255) String image,
        @Pattern(regexp = "clair|papier|flamme|foret|feuille", message = "Thème : clair, papier, flamme, foret ou feuille.") String theme,
        boolean publiee) {}
