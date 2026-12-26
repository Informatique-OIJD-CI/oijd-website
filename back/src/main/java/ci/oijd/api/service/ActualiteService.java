package ci.oijd.api.service;

import ci.oijd.api.dto.ActualiteDto;
import ci.oijd.api.entity.Actualite;
import ci.oijd.api.exception.RessourceIntrouvableException;
import ci.oijd.api.repository.ActualiteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ActualiteService {

    private final ActualiteRepository actualiteRepository;

    public ActualiteService(ActualiteRepository actualiteRepository) {
        this.actualiteRepository = actualiteRepository;
    }

    public List<ActualiteDto> listerPubliees() {
        return actualiteRepository.findByPublieeTrueOrderByDatePublicationDesc().stream()
                .map(a -> ActualiteDto.from(a, false)).toList();
    }

    public ActualiteDto detail(Long id) {
        return actualiteRepository.findById(id).filter(Actualite::isPubliee)
                .map(a -> ActualiteDto.from(a, true))
                .orElseThrow(() -> new RessourceIntrouvableException("Actualité introuvable."));
    }
}
