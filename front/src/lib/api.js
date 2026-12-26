/**
 * Client HTTP vers le backend Java (Spring Boot).
 * Adresse de l'API : voir BASE_URL ci-dessous.
 */
// Production (Vercel) : l'API Java hébergée sur Render. Développement : /api, relayé par Vite.
// Une variable VITE_API_URL (fichier .env ou réglages Vercel) remplace ces valeurs.
const API_PRODUCTION = 'https://oijd-api.onrender.com/api';
const BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? API_PRODUCTION : '/api');

async function request(path, { method = 'GET', body, token } = {}) {
  const multipart = body instanceof FormData;
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      ...(body && !multipart ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? (multipart ? body : JSON.stringify(body)) : undefined,
  });
  if (!res.ok) {
    // L'API renvoie { detail, champs? } (ProblemDetail) : on garde le message et les champs en erreur.
    const data = await res.json().catch(() => null);
    const err = new Error(data?.detail || `Erreur ${res.status}`);
    err.status = res.status;
    err.champs = data?.champs;
    throw err;
  }
  return res.status === 204 ? null : res.json();
}

/** Points d'accès prévus ; à aligner sur les contrôleurs du backend. */
export const api = {
  actualites: () => request('/actualites'),
  appels: () => request('/appels'),
  departements: () => request('/departements'),
  partenaires: () => request('/partenaires'),
  sections: () => request('/sections'),
  /**
   * Dépôt de candidature : champs texte (nom, prenoms, email, telephone, ville, departementId, motivation)
   * et fichiers { cv, lettre, pieceIdentite } (PDF, JPG ou PNG, 5 Mo maximum chacun).
   */
  deposerCandidature: (champs, fichiers) => {
    const fd = new FormData();
    Object.entries(champs).forEach(([k, v]) => v != null && v !== '' && fd.append(k, v));
    Object.entries(fichiers).forEach(([k, f]) => f && fd.append(k, f));
    return request('/candidatures', { method: 'POST', body: fd });
  },
  suivreDossier: (numero, email) => request(`/candidatures/${encodeURIComponent(numero)}?email=${encodeURIComponent(email)}`),
  connexion: (email, motDePasse) => request('/auth/login', { method: 'POST', body: { email, motDePasse } }),
  moi: (token) => request('/auth/me', { token }),
  actualite: (id) => request(`/actualites/${id}`),
};
