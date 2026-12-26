package ci.oijd.api.dto;

import ci.oijd.api.entity.Section;

/** Lieu du globe, même forme que « lieux » dans le front (nom, detail, lat, lon, section). */
public record LieuDto(Long id, String nom, String detail, double lat, double lon, boolean section) {

    public static LieuDto from(Section s) {
        return new LieuDto(s.getId(), s.getPays(), s.getDetail(), s.getLatitude(), s.getLongitude(), s.isEstSection());
    }
}
