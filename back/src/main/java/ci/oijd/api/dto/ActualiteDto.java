package ci.oijd.api.dto;

import ci.oijd.api.entity.Actualite;

import java.time.LocalDate;

/** Actualité telle que renvoyée au site (contenu complet seulement dans le détail). */
public record ActualiteDto(Long id, String titre, String categorie, String date, LocalDate datePublication,
                           String resume, String contenu, String image, String theme, Boolean publiee) {

    public static ActualiteDto from(Actualite a, boolean avecContenu) {
        return new ActualiteDto(a.getId(), a.getTitre(), a.getCategorie(), a.getDateLibelle(), a.getDatePublication(),
                a.getResume(), avecContenu ? a.getContenu() : null, Medias.url(a.getImage()), a.getTheme(), null);
    }

    /** Vue administration : contenu complet et état de publication. */
    public static ActualiteDto admin(Actualite a) {
        return new ActualiteDto(a.getId(), a.getTitre(), a.getCategorie(), a.getDateLibelle(), a.getDatePublication(),
                a.getResume(), a.getContenu(), Medias.url(a.getImage()), a.getTheme(), a.isPubliee());
    }
}
