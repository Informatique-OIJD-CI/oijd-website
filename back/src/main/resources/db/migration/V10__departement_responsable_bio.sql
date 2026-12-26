-- Biographie du responsable de département (fournie par la personne) et lien vers son profil LinkedIn.
ALTER TABLE departement ADD COLUMN responsable_bio TEXT;
ALTER TABLE departement ADD COLUMN responsable_linkedin VARCHAR(500);
