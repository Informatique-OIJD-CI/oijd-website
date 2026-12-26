package ci.oijd.api.dto;

import ci.oijd.api.entity.Actualite;

import java.time.LocalDate;

/** Actualité telle que renvoyée au site (contenu complet seulement dans le détail). */
public record ActualiteDto(Long id, String titre, String categorie, String date, LocalDate datePublication,
                           String resume, String contenu, String image, String theme) {

    public static ActualiteDto from(Actualite a, boolean avecContenu) {
        return new ActualiteDto(a.getId(), a.getTitre(), a.getCategorie(), a.getDateLibelle(), a.getDatePublication(),
                a.getResume(), avecContenu ? a.getContenu() : null, a.getImage(), a.getTheme());
    }
}
