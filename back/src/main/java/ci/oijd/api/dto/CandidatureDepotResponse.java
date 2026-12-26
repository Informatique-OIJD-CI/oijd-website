package ci.oijd.api.dto;

/** Réponse au dépôt : le numéro à conserver pour suivre son dossier. */
public record CandidatureDepotResponse(String numero, String statut, String message) {}
