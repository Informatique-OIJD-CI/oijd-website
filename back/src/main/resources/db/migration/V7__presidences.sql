-- Deux présidences distinctes :
--  - Abdoul-Amid Gnelbin : Président international de l'OIJD ;
--  - Motherson Fredy Abolou : Président de la section Côte d'Ivoire (auparavant 1er Vice-Président).
-- Kevin Koutouan est désormais 1er Vice-Président de la section (page LinkedIn de l'OIJD-CIV).

UPDATE membre_bureau
SET titre = 'Président international', attributions = 'Président international de l''OIJD', ordre = 1
WHERE nom = 'Abdoul-Amid Gnelbin';

UPDATE membre_bureau
SET titre = 'Président', attributions = 'Président de l''OIJD, section Côte d''Ivoire', categorie = 'PRESIDENCE', ordre = 2
WHERE nom = 'Motherson Fredy Abolou';

INSERT INTO membre_bureau (nom, titre, attributions, categorie, photo, ordre)
SELECT 'Kevin Koutouan', '1er Vice-Président', NULL, 'VICE_PRESIDENCE', NULL, 2
WHERE NOT EXISTS (SELECT 1 FROM membre_bureau WHERE nom = 'Kevin Koutouan');

-- Le département Administration était rattaché au 1er Vice-Président
UPDATE departement
SET responsable_fonction = 'Président de l''OIJD, section Côte d''Ivoire'
WHERE slug = 'administration' AND responsable = 'Motherson Fredy Abolou';
