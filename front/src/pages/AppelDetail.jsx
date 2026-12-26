import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import useCharger, { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Chargement, Erreur, dateFr } from '../components/Page.jsx';
import { typesAppel } from './Appels.jsx';
import { appelsSecours } from '../data/content.js';

/** Un appel (GET /api/appels/{id}). */
export default function AppelDetail() {
  const { id } = useParams();
  const etat = useCharger(() => api.appel(id), [id]);
  const secours = etat.erreur ? appelsSecours.find((x) => x.id === id) : null;
  const a = secours ?? etat.donnees;
  const { chargement, recharger } = etat;
  const erreur = secours ? null : etat.erreur;
  const bouton = 'inline-flex min-h-11 items-center rounded-full bg-flamme-texte px-5 text-[14px] font-bold text-white transition-colors hover:bg-flamme-profonde';
  return (
    <>
      <PageHeader surtitre={a ? typesAppel[a.type] ?? a.type : 'Appel'} titre={a?.titre ?? 'Appel'}
        intro={a && (a.statut === 'OUVERT' ? (a.dateLimite ? `Ouvert jusqu'au ${dateFr(a.dateLimite)}.` : 'Ouvert.') : 'Cet appel est clôturé.')} />
      <PageCorps etroit>
        {chargement && <Chargement />}
        <Erreur message={messageErreur(erreur)} onReessayer={recharger} />
        {a && (
          <div className="flex flex-col gap-4 rounded-[24px] bg-white p-7 shadow-[0_30px_60px_-44px_rgba(28,25,22,.55)] ring-1 ring-trait">
            {(a.description ?? '').split(/\n{2,}/).map((p, i) => <p key={i} className="m-0 text-[15px] leading-relaxed text-ecorce">{p}</p>)}
            <div className="mt-2 flex flex-wrap items-center gap-3">
            {a.statut === 'OUVERT' && a.type === 'CANDIDATURE' && (
              <Link to={`/candidature?appel=${a.id}`} className={bouton}>Postuler en ligne</Link>
            )}
            {a.statut === 'OUVERT' && a.type !== 'CANDIDATURE' && a.lien && (
              <a href={a.lien} target="_blank" rel="noopener noreferrer" className={bouton}>Participer</a>
            )}
            {a.lien?.includes('linkedin.com') && (
              <a href={a.lien} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full px-4 text-[14px] font-bold text-flamme-texte ring-1 ring-trait hover:ring-flamme-texte/50">Voir la publication LinkedIn</a>
            )}
            </div>
          </div>
        )}
        <Link to="/appels" className="text-[14px] font-bold text-flamme-texte underline">Tous les appels</Link>
      </PageCorps>
    </>
  );
}
