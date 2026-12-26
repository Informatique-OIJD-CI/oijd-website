package ci.oijd.api.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import ci.oijd.api.entity.Candidature;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CandidatureRepository extends JpaRepository<Candidature, Long> {
    Optional<Candidature> findByNumero(String numero);
    boolean existsByNumero(String numero);
    boolean existsByEmailIgnoreCaseAndStatutIn(String email, java.util.Collection<Candidature.Statut> statuts);
    boolean existsByEmailIgnoreCaseAndAppel_IdAndStatutIn(String email, Long appelId, java.util.Collection<Candidature.Statut> statuts);
    Page<Candidature> findByStatut(Candidature.Statut statut, Pageable pageable);
    Page<Candidature> findByAppel_Id(Long appelId, Pageable pageable);
    Page<Candidature> findByAppel_IdAndStatut(Long appelId, Candidature.Statut statut, Pageable pageable);
}
