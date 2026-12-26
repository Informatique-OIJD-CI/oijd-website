package ci.oijd.api.exception;

/** Le fournisseur de stockage n'est pas configuré ou a refusé l'opération (renvoie 503). */
public class StockageIndisponibleException extends RuntimeException {
    public StockageIndisponibleException(String message) {
        super(message);
    }

    public StockageIndisponibleException(String message, Throwable cause) {
        super(message, cause);
    }
}
