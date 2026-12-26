package ci.oijd.api.service;

import ci.oijd.api.dto.ActualiteDto;
import ci.oijd.api.dto.ActualiteRequest;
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

    // ---- Administration ----

    public List<ActualiteDto> listerTout() {
        return actualiteRepository.findAllByOrderByDatePublicationDesc().stream().map(ActualiteDto::admin).toList();
    }

    @Transactional
    public ActualiteDto creer(ActualiteRequest r) {
        return ActualiteDto.admin(actualiteRepository.save(appliquer(new Actualite(), r)));
    }

    @Transactional
    public ActualiteDto modifier(Long id, ActualiteRequest r) {
        return ActualiteDto.admin(appliquer(trouver(id), r));
    }

    @Transactional
    public void supprimer(Long id) {
        actualiteRepository.delete(trouver(id));
    }

    private Actualite trouver(Long id) {
        return actualiteRepository.findById(id).orElseThrow(() -> new RessourceIntrouvableException("Actualité introuvable."));
    }

    private Actualite appliquer(Actualite a, ActualiteRequest r) {
        a.setTitre(r.titre().trim());
        a.setCategorie(r.categorie().trim());
        a.setDateLibelle(r.dateLibelle());
        a.setDatePublication(r.datePublication());
        a.setResume(r.resume());
        a.setContenu(r.contenu());
        a.setImage(r.image());
        a.setTheme(r.theme() == null ? "clair" : r.theme());
        a.setPubliee(r.publiee());
        return a;
    }

    public ActualiteDto detail(Long id) {
        return actualiteRepository.findById(id).filter(Actualite::isPubliee)
                .map(a -> ActualiteDto.from(a, true))
                .orElseThrow(() -> new RessourceIntrouvableException("Actualité introuvable."));
    }
}
