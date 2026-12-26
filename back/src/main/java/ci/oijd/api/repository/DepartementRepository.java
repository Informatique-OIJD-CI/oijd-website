package ci.oijd.api.repository;

import ci.oijd.api.entity.Departement;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DepartementRepository extends JpaRepository<Departement, Long> {
    List<Departement> findAllByOrderByOrdreAsc();
    Optional<Departement> findBySlug(String slug);
    boolean existsBySlug(String slug);
}
