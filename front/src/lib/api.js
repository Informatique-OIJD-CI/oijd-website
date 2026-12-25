/**
 * Client HTTP vers le backend Java (Spring Boot).
 * L'URL de base vient de VITE_API_URL (voir .env.example). En développement,
 * Vite redirige /api vers http://localhost:8080 (voir vite.config.js).
 */
const BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

async function request(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const message = await res.text().catch(() => '');
    throw new Error(message || `Erreur ${res.status}`);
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
  deposerCandidature: (data) => request('/candidatures', { method: 'POST', body: data }),
  suivreDossier: (numero, email) => request(`/candidatures/${encodeURIComponent(numero)}?email=${encodeURIComponent(email)}`),
  connexion: (email, motDePasse) => request('/auth/login', { method: 'POST', body: { email, motDePasse } }),
};
