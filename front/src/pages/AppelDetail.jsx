import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import useCharger, { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Chargement, Erreur, dateFr } from '../components/Page.jsx';
import { typesAppel } from './Appels.jsx';

/** Un appel (GET /api/appels/{id}). */
export default function AppelDetail() {
  const { id } = useParams();
  const { donnees: a, chargement, erreur, recharger } = useCharger(() => api.appel(id), [id]);
  return (
    <>
      <PageHeader surtitre={a ? typesAppel[a.type] ?? a.type : 'Appel'} titre={a?.titre ?? 'Appel'}
        intro={a && (a.statut === 'OUVERT' ? (a.dateLimite ? `Ouvert jusqu'au ${dateFr(a.dateLimite)}.` : 'Ouvert.') : 'Cet appel est clôturé.')} />
      <PageCorps etroit>
        {chargement && <Chargement />}
        <Erreur message={messageErreur(erreur)} onReessayer={recharger} />
        {a && (
          <>
            {a.description.split(/\n{2,}/).map((p, i) => <p key={i} className="text-[15px] leading-relaxed text-ecorce">{p}</p>)}
            {a.statut === 'OUVERT' && a.type === 'CANDIDATURE' && (
              <Link to={`/candidature?appel=${a.id}`} className="self-start rounded-[10px] bg-flamme-texte px-5 py-3 text-[13px] font-bold text-white">Postuler en ligne</Link>
            )}
            {a.statut === 'OUVERT' && a.type !== 'CANDIDATURE' && a.lien && (
              <a href={a.lien} target="_blank" rel="noopener noreferrer" className="self-start rounded-[10px] bg-flamme-texte px-5 py-3 text-[13px] font-bold text-white">Participer</a>
            )}
          </>
        )}
        <Link to="/appels" className="text-[14px] font-bold text-flamme-texte underline">Tous les appels</Link>
      </PageCorps>
    </>
  );
}
