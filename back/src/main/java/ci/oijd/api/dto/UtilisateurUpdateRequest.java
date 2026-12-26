package ci.oijd.api.dto;

import ci.oijd.api.entity.Utilisateur;
import jakarta.validation.constraints.NotNull;

public record UtilisateurUpdateRequest(@NotNull Utilisateur.Role role, @NotNull Boolean actif) {}
