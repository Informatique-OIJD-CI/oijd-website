package ci.oijd.api.repository;

import ci.oijd.api.entity.Appel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AppelRepository extends JpaRepository<Appel, Long> {
    List<Appel> findAllByOrderByStatutAscDateLimiteAsc();
    List<Appel> findByStatutOrderByDateLimiteAsc(Appel.Statut statut);
}
