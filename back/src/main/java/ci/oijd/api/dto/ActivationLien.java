package ci.oijd.api.dto;

import java.time.Instant;

/** Lien à transmettre au nouveau membre pour choisir son mot de passe (valable 7 jours). */
public record ActivationLien(String email, String lien, Instant expireLe) {}
