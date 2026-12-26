package ci.oijd.api.service;

import ci.oijd.api.dto.LieuDto;
import ci.oijd.api.dto.SectionRequest;
import ci.oijd.api.entity.Section;
import ci.oijd.api.exception.RessourceIntrouvableException;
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

    @Transactional
    public LieuDto creer(SectionRequest r) {
        return LieuDto.from(sectionRepository.save(appliquer(new Section(), r)));
    }

    @Transactional
    public LieuDto modifier(Long id, SectionRequest r) {
        return LieuDto.from(appliquer(trouver(id), r));
    }

    @Transactional
    public void supprimer(Long id) {
        sectionRepository.delete(trouver(id));
    }

    private Section trouver(Long id) {
        return sectionRepository.findById(id).orElseThrow(() -> new RessourceIntrouvableException("Lieu introuvable."));
    }

    private Section appliquer(Section s, SectionRequest r) {
        s.setPays(r.pays().trim());
        s.setDetail(r.detail());
        s.setLatitude(r.latitude());
        s.setLongitude(r.longitude());
        s.setEstSection(r.estSection());
        return s;
    }

    public List<LieuDto> lister() {
        return sectionRepository.findAll().stream().map(LieuDto::from).toList();
    }
}
