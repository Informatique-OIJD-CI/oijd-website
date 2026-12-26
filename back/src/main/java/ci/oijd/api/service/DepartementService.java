package ci.oijd.api.service;

import ci.oijd.api.dto.DepartementDto;
import ci.oijd.api.dto.DepartementRequest;
import ci.oijd.api.entity.Departement;
import ci.oijd.api.exception.RequeteInvalideException;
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

    // ---- Administration ----

    @Transactional
    public DepartementDto creer(DepartementRequest r) {
        if (departementRepository.existsBySlug(r.slug())) {
            throw new RequeteInvalideException("Un département utilise déjà le slug « " + r.slug() + " ».");
        }
        return DepartementDto.from(departementRepository.save(appliquer(new Departement(), r)));
    }

    @Transactional
    public DepartementDto modifier(Long id, DepartementRequest r) {
        Departement d = trouver(id);
        if (!d.getSlug().equals(r.slug()) && departementRepository.existsBySlug(r.slug())) {
            throw new RequeteInvalideException("Un département utilise déjà le slug « " + r.slug() + " ».");
        }
        return DepartementDto.from(appliquer(d, r));
    }

    /** Refusé (409) si des candidatures visent ce département. */
    @Transactional
    public void supprimer(Long id) {
        departementRepository.delete(trouver(id));
        departementRepository.flush();
    }

    private Departement trouver(Long id) {
        return departementRepository.findById(id).orElseThrow(() -> new RessourceIntrouvableException("Département introuvable."));
    }

    private Departement appliquer(Departement d, DepartementRequest r) {
        d.setSlug(r.slug());
        d.setNom(r.nom().trim());
        d.setDescription(r.description());
        d.setResponsable(r.responsable());
        d.setResponsableFonction(r.responsableFonction());
        d.setResponsableBio(vide(r.responsableBio()));
        d.setResponsableLinkedin(vide(r.responsableLinkedin()));
        d.setResponsablePhoto(r.responsablePhoto() == null || r.responsablePhoto().isBlank() ? null : r.responsablePhoto());
        d.getMissions().clear();
        if (r.missions() != null) d.getMissions().addAll(r.missions());
        d.setOrdre(r.ordre());
        return d;
    }

    public DepartementDto detail(String slug) {
        return departementRepository.findBySlug(slug).map(DepartementDto::from)
                .orElseThrow(() -> new RessourceIntrouvableException("Département introuvable."));
    }

    private static String vide(String v) {
        return v == null || v.isBlank() ? null : v.trim();
    }
}
