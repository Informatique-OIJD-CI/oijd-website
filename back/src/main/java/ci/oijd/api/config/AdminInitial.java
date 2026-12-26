package ci.oijd.api.config;

import ci.oijd.api.entity.Utilisateur;
import ci.oijd.api.repository.UtilisateurRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Locale;

/** Crée le premier administrateur à partir de ADMIN_EMAIL et ADMIN_MOT_DE_PASSE, s'il n'existe pas. */
@Component
public class AdminInitial implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminInitial.class);

    private final UtilisateurRepository depot;
    private final PasswordEncoder encodeur;
    private final AppProperties props;

    public AdminInitial(UtilisateurRepository depot, PasswordEncoder encodeur, AppProperties props) {
        this.depot = depot;
        this.encodeur = encodeur;
        this.props = props;
    }

    @Override
    public void run(ApplicationArguments args) {
        String email = props.admin().email();
        String mdp = props.admin().motDePasse();
        if (email == null || email.isBlank() || mdp == null || mdp.isBlank()) {
            log.info("ADMIN_EMAIL ou ADMIN_MOT_DE_PASSE non défini : aucun administrateur créé.");
            return;
        }
        if (mdp.length() < 12) {
            log.warn("ADMIN_MOT_DE_PASSE doit faire au moins 12 caractères : administrateur non créé.");
            return;
        }
        if (depot.existsByEmailIgnoreCase(email)) return;
        Utilisateur u = new Utilisateur();
        u.setEmail(email.trim().toLowerCase(Locale.ROOT));
        u.setMotDePasse(encodeur.encode(mdp));
        u.setNom("Administrateur");
        u.setPrenoms("OIJD");
        u.setRole(Utilisateur.Role.ADMIN);
        depot.save(u);
        log.info("Administrateur créé : {}", u.getEmail());
    }
}
