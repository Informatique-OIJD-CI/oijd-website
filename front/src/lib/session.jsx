import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CLE = 'oijd-session';
const SessionContext = createContext(null);

function lire() {
  try {
    const s = JSON.parse(localStorage.getItem(CLE));
    return s && s.expireLe > Date.now() ? s : null;
  } catch {
    return null;
  }
}

/** Session de connexion (jeton JWT et profil), gardée dans le navigateur jusqu'à expiration. */
export function SessionProvider({ children }) {
  const [session, setSession] = useState(lire);

  const connecter = useCallback((reponse) => {
    const s = { token: reponse.token, utilisateur: reponse.utilisateur, expireLe: Date.now() + reponse.expireDans * 1000 };
    try { localStorage.setItem(CLE, JSON.stringify(s)); } catch { /* navigation privée */ }
    setSession(s);
  }, []);

  const deconnecter = useCallback(() => {
    try { localStorage.removeItem(CLE); } catch { /* rien */ }
    setSession(null);
  }, []);

  const majProfil = useCallback((utilisateur) => {
    setSession((s) => {
      if (!s) return s;
      const n = { ...s, utilisateur };
      try { localStorage.setItem(CLE, JSON.stringify(n)); } catch { /* rien */ }
      return n;
    });
  }, []);

  const valeur = useMemo(() => ({ session, connecter, deconnecter, majProfil }), [session, connecter, deconnecter, majProfil]);
  return <SessionContext.Provider value={valeur}>{children}</SessionContext.Provider>;
}

export function useSession() {
  return useContext(SessionContext);
}
