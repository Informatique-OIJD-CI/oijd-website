package ci.oijd.api.service;

import ci.oijd.api.dto.PartenaireDto;
import ci.oijd.api.repository.PartenaireRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class PartenaireService {

    private final PartenaireRepository partenaireRepository;

    public PartenaireService(PartenaireRepository partenaireRepository) {
        this.partenaireRepository = partenaireRepository;
    }

    public List<PartenaireDto> lister() {
        return partenaireRepository.findAllByOrderByOrdreAsc().stream().map(PartenaireDto::from).toList();
    }
}
