package ci.oijd.api.service;

import ci.oijd.api.dto.LieuDto;
import ci.oijd.api.repository.SectionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class SectionService {

    private final SectionRepository sectionRepository;

    public SectionService(SectionRepository sectionRepository) {
        this.sectionRepository = sectionRepository;
    }

    public List<LieuDto> lister() {
        return sectionRepository.findAll().stream().map(LieuDto::from).toList();
    }
}
