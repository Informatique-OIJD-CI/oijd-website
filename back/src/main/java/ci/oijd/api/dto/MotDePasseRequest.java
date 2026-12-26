package ci.oijd.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record MotDePasseRequest(
        @NotBlank String ancien,
        @NotBlank @Size(min = 8, max = 100, message = "Le mot de passe doit faire entre 8 et 100 caractères.") String nouveau) {}
