package ci.oijd.api.dto;

/** Réponse à l'envoi d'une image : chemin à enregistrer et adresse pour l'afficher. */
public record MediaResponse(String chemin, String url) {}
