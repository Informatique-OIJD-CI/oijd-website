import { useCallback, useEffect, useState } from 'react';

/** Appelle l'API au montage et à chaque changement de dépendances ; expose chargement, erreur et recharger. */
export default function useCharger(appel, deps = []) {
  const [etat, setEtat] = useState({ donnees: null, chargement: true, erreur: null });

  const charger = useCallback(() => {
    let actif = true;
    setEtat((e) => ({ ...e, chargement: true, erreur: null }));
    appel()
      .then((donnees) => actif && setEtat({ donnees, chargement: false, erreur: null }))
      .catch((err) => actif && setEtat({ donnees: null, chargement: false, erreur: err }));
    return () => { actif = false; };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => charger(), [charger]);
  return { ...etat, recharger: charger };
}

/** Message d'erreur lisible, y compris quand le serveur Render se réveille. */
export function messageErreur(err) {
  if (!err) return null;
  if (err.status === 404) return err.message;
  if (!err.status) return "Le serveur ne répond pas encore (il peut mettre jusqu'à une minute à se réveiller). Réessayez dans un instant.";
  return err.message;
}
