package ci.oijd.api.repository;

import ci.oijd.api.entity.Section;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SectionRepository extends JpaRepository<Section, Long> {
    boolean existsByEstSectionTrue();
}
