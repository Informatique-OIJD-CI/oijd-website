package ci.oijd.api.repository;

import ci.oijd.api.entity.MembreBureau;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MembreBureauRepository extends JpaRepository<MembreBureau, Long> {
    List<MembreBureau> findAllByOrderByOrdreAsc();
}
