package ci.oijd.api.repository;

import ci.oijd.api.entity.Partenaire;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PartenaireRepository extends JpaRepository<Partenaire, Long> {
    List<Partenaire> findAllByOrderByOrdreAsc();
}
