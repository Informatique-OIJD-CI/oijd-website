package ci.oijd.api.service;

import ci.oijd.api.dto.DepartementDto;
import ci.oijd.api.exception.RessourceIntrouvableException;
import ci.oijd.api.repository.DepartementRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class DepartementService {

    private final DepartementRepository departementRepository;

    public DepartementService(DepartementRepository departementRepository) {
        this.departementRepository = departementRepository;
    }

    public List<DepartementDto> lister() {
        return departementRepository.findAllByOrderByOrdreAsc().stream().map(DepartementDto::from).toList();
    }

    public DepartementDto detail(String slug) {
        return departementRepository.findBySlug(slug).map(DepartementDto::from)
                .orElseThrow(() -> new RessourceIntrouvableException("Département introuvable."));
    }
}
