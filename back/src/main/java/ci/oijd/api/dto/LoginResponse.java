package ci.oijd.api.dto;

/** Jeton à envoyer ensuite dans « Authorization: Bearer … ». */
public record LoginResponse(String token, long expireDans, ProfilDto utilisateur) {}
