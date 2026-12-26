import { useEffect, useState } from 'react';

// Réponses déjà reçues, partagées entre les composants pour ne pas rappeler l'API.
const cache = new Map();

/**
 * Charge une liste depuis l'API Java.
 * Affiche tout de suite les données locales (secours), puis les remplace par celles de
 * l'API dès qu'elles arrivent. Si l'API ne répond pas (par exemple pendant le réveil
 * du serveur Render), le site garde simplement les données locales.
 */
export default function useApi(cle, charger, secours) {
  const [donnees, setDonnees] = useState(() => cache.get(cle) ?? secours);

  useEffect(() => {
    if (cache.has(cle)) return;
    let actif = true;
    charger()
      .then((res) => {
        if (!Array.isArray(res) || res.length === 0) return;
        cache.set(cle, res);
        if (actif) setDonnees(res);
      })
      .catch((err) => console.warn(`API indisponible (${cle}), données locales affichées.`, err.message));
    return () => { actif = false; };
  }, [cle]); // eslint-disable-line react-hooks/exhaustive-deps

  return donnees;
}
