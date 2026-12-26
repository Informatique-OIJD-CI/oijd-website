-- On rejoint l'OIJD uniquement lors d'un recrutement : chaque candidature est rattachée à un appel.
-- (Les candidatures déjà déposées gardent appel_id vide.)
ALTER TABLE candidature ADD COLUMN appel_id BIGINT REFERENCES appel (id);
CREATE INDEX idx_candidature_appel ON candidature (appel_id);
