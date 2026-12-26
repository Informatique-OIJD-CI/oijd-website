package ci.oijd.api.service;

import ci.oijd.api.dto.MembreBureauDto;
import ci.oijd.api.dto.MembreBureauRequest;
import ci.oijd.api.entity.MembreBureau;
import ci.oijd.api.exception.RessourceIntrouvableException;
import ci.oijd.api.repository.MembreBureauRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class BureauService {

    private final MembreBureauRepository membreBureauRepository;

    public BureauService(MembreBureauRepository membreBureauRepository) {
        this.membreBureauRepository = membreBureauRepository;
    }

    @Transactional
    public MembreBureauDto creer(MembreBureauRequest r) {
        return MembreBureauDto.from(membreBureauRepository.save(appliquer(new MembreBureau(), r)));
    }

    @Transactional
    public MembreBureauDto modifier(Long id, MembreBureauRequest r) {
        return MembreBureauDto.from(appliquer(trouver(id), r));
    }

    @Transactional
    public void supprimer(Long id) {
        membreBureauRepository.delete(trouver(id));
    }

    private MembreBureau trouver(Long id) {
        return membreBureauRepository.findById(id).orElseThrow(() -> new RessourceIntrouvableException("Membre du bureau introuvable."));
    }

    private MembreBureau appliquer(MembreBureau m, MembreBureauRequest r) {
        m.setNom(r.nom().trim());
        m.setTitre(r.titre().trim());
        m.setAttributions(r.attributions());
        m.setCategorie(r.categorie());
        m.setPhoto(r.photo());
        m.setOrdre(r.ordre());
        return m;
    }

    /** Le bureau exécutif dans l'ordre protocolaire. */
    public List<MembreBureauDto> lister() {
        return membreBureauRepository.findAllByOrderByOrdreAsc().stream().map(MembreBureauDto::from).toList();
    }
}
