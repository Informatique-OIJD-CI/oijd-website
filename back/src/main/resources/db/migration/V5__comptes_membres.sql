-- Comptes membres : activation par lien après le paiement de l'adhésion, téléphone.

ALTER TABLE utilisateur ADD COLUMN telephone VARCHAR(255);
ALTER TABLE utilisateur ADD COLUMN jeton_activation VARCHAR(255);
ALTER TABLE utilisateur ADD COLUMN jeton_expire_le TIMESTAMP(6) WITH TIME ZONE;
ALTER TABLE utilisateur ADD CONSTRAINT uk_utilisateur_jeton UNIQUE (jeton_activation);

-- Lien entre une candidature réglée et le compte membre créé pour elle
ALTER TABLE candidature ADD COLUMN utilisateur_id BIGINT REFERENCES utilisateur (id);
