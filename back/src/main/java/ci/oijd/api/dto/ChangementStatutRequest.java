package ci.oijd.api.dto;

import ci.oijd.api.entity.Candidature;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ChangementStatutRequest(@NotNull Candidature.Statut statut, @Size(max = 1000) String commentaire) {}
