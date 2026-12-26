package ci.oijd.api.service;

import ci.oijd.api.dto.AppelDto;
import ci.oijd.api.dto.AppelRequest;
import ci.oijd.api.entity.Appel;
import ci.oijd.api.exception.RessourceIntrouvableException;
import ci.oijd.api.repository.AppelRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class AppelService {

    private final AppelRepository appelRepository;

    public AppelService(AppelRepository appelRepository) {
        this.appelRepository = appelRepository;
    }

    /** Tous les appels (les ouverts d'abord), ou seulement ceux du statut demandé. */
    public List<AppelDto> lister(Appel.Statut statut) {
        List<Appel> appels = statut == null
                ? appelRepository.findAllByOrderByStatutAscDateLimiteAsc()
                : appelRepository.findByStatutOrderByDateLimiteAsc(statut);
        return appels.stream().map(AppelDto::from).toList();
    }

    // ---- Administration ----

    @Transactional
    public AppelDto creer(AppelRequest r) {
        return AppelDto.from(appelRepository.save(appliquer(new Appel(), r)));
    }

    @Transactional
    public AppelDto modifier(Long id, AppelRequest r) {
        return AppelDto.from(appliquer(trouver(id), r));
    }

    @Transactional
    public void supprimer(Long id) {
        appelRepository.delete(trouver(id));
    }

    private Appel trouver(Long id) {
        return appelRepository.findById(id).orElseThrow(() -> new RessourceIntrouvableException("Appel introuvable."));
    }

    private Appel appliquer(Appel a, AppelRequest r) {
        a.setTitre(r.titre().trim());
        a.setType(r.type());
        a.setDescription(r.description());
        a.setDateLimite(r.dateLimite());
        a.setStatut(r.statut());
        a.setLien(r.lien());
        return a;
    }

    public AppelDto detail(Long id) {
        return appelRepository.findById(id).map(AppelDto::from)
                .orElseThrow(() -> new RessourceIntrouvableException("Appel introuvable."));
    }
}
