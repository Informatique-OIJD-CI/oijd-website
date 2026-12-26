package ci.oijd.api.service;

import ci.oijd.api.dto.PartenaireDto;
import ci.oijd.api.dto.PartenaireRequest;
import ci.oijd.api.entity.Partenaire;
import ci.oijd.api.exception.RessourceIntrouvableException;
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

    @Transactional
    public PartenaireDto creer(PartenaireRequest r) {
        return PartenaireDto.from(partenaireRepository.save(appliquer(new Partenaire(), r)));
    }

    @Transactional
    public PartenaireDto modifier(Long id, PartenaireRequest r) {
        return PartenaireDto.from(appliquer(trouver(id), r));
    }

    @Transactional
    public void supprimer(Long id) {
        partenaireRepository.delete(trouver(id));
    }

    private Partenaire trouver(Long id) {
        return partenaireRepository.findById(id).orElseThrow(() -> new RessourceIntrouvableException("Partenaire introuvable."));
    }

    private Partenaire appliquer(Partenaire p, PartenaireRequest r) {
        p.setNom(r.nom().trim());
        p.setType(r.type());
        p.setGroupe(r.groupe() == null ? "institutions" : r.groupe());
        p.setLogo(r.logo());
        p.setSiteWeb(r.siteWeb() == null || r.siteWeb().isBlank() ? null : r.siteWeb());
        p.setOrdre(r.ordre());
        return p;
    }

    public List<PartenaireDto> lister() {
        return partenaireRepository.findAllByOrderByOrdreAsc().stream().map(PartenaireDto::from).toList();
    }
}
