package ci.oijd.api.service.stockage;

/**
 * Un endroit où ranger les fichiers : disque local, Supabase Storage, Cloudflare R2 ou Cloudinary (images seulement).
 * Chaque fournisseur a deux espaces : public (images du site) et privé (pièces des candidatures).
 */
public interface FournisseurStockage {

    /** Nom utilisé dans la configuration et les routes : local, supabase, cloudflare ou cloudinary. */
    String nom();

    /** Vrai si les réglages nécessaires sont renseignés. */
    boolean disponible();

    /** Range le fichier sous la clé donnée (ex. actualites/3f2a….jpg). */
    void deposer(String cle, byte[] contenu, String type, boolean prive);

    /** Contenu d'un fichier rangé. */
    byte[] lire(String cle, boolean prive);

    void supprimer(String cle, boolean prive);

    /** Adresse publique d'une image rangée dans l'espace public. */
    String urlPublique(String cle);
}
