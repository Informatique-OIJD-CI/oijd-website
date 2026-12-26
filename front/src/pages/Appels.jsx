import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import useCharger, { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Chargement, Erreur, Vide, dateFr } from '../components/Page.jsx';
import { ArrowRight } from '../components/Arrow.jsx';

export const typesAppel = { PROJET: 'Appel à projets', CANDIDATURE: 'Appel à candidatures', OFFRE: 'Offre', OPPORTUNITE: 'Opportunité' };

/** Appels et opportunités (GET /api/appels?statut=). */
export default function Appels() {
  const [ouverts, setOuverts] = useState(true);
  const { donnees, chargement, erreur, recharger } = useCharger(() => api.appels(ouverts ? 'OUVERT' : ''), [ouverts]);
  return (
    <>
      <PageHeader surtitre="Appels & opportunités" titre="Projets, candidatures et offres ouvertes aux jeunes">
        <div role="tablist" aria-label="Filtrer les appels" className="mt-2 flex gap-2">
          {[[true, 'Ouverts'], [false, 'Tous']].map(([v, l]) => (
            <button key={l} role="tab" aria-selected={ouverts === v} onClick={() => setOuverts(v)}
              className={`rounded-full px-4 py-2 text-[13px] font-bold ${ouverts === v ? 'bg-white text-foret' : 'border border-white/30 text-white'}`}>{l}</button>
          ))}
        </div>
      </PageHeader>
      <PageCorps>
        {chargement && <Chargement />}
        <Erreur message={messageErreur(erreur)} onReessayer={recharger} />
        {donnees?.length === 0 && <Vide texte={ouverts ? "Aucun appel n'est ouvert en ce moment. Revenez bientôt !" : "Aucun appel publié pour le moment."} />}
        {donnees?.length > 0 && (
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {donnees.map((a) => (
              <li key={a.id}>
                <Link to={`/appels/${a.id}`} className="group flex flex-wrap items-center gap-x-6 gap-y-2 rounded-[16px] bg-white p-5 hover:ring-2 hover:ring-feuille/30">
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <p className="text-[12.5px] font-semibold text-flamme-texte">{typesAppel[a.type] ?? a.type}</p>
                    <h2 className="font-display text-[18px] font-bold leading-tight tracking-[-0.02em]">{a.titre}</h2>
                  </div>
                  <p className="text-[13px] text-ecorce">
                    {a.statut === 'OUVERT' ? (a.dateLimite ? `Jusqu'au ${dateFr(a.dateLimite)}` : 'Ouvert') : 'Clôturé'}
                  </p>
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </PageCorps>
    </>
  );
}
