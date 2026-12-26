package ci.oijd.api.service;

import ci.oijd.api.dto.AppelDto;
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

    public AppelDto detail(Long id) {
        return appelRepository.findById(id).map(AppelDto::from)
                .orElseThrow(() -> new RessourceIntrouvableException("Appel introuvable."));
    }
}
