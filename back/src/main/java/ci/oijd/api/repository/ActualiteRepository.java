package ci.oijd.api.repository;

import ci.oijd.api.entity.Actualite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ActualiteRepository extends JpaRepository<Actualite, Long> {
    List<Actualite> findByPublieeTrueOrderByDatePublicationDesc();
    List<Actualite> findAllByOrderByDatePublicationDesc();
}
