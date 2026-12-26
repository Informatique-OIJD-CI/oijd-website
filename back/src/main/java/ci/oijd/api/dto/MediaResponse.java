package ci.oijd.api.dto;

/**
 * Réponse à l'envoi d'une image.
 * chemin : à mettre dans le champ image, logo ou photo (adresse complète si l'image est chez Supabase ou Cloudflare).
 * url : adresse pour l'afficher tout de suite. fournisseur et cle : pour la supprimer plus tard.
 */
public record MediaResponse(String chemin, String url, String fournisseur, String cle) {}
