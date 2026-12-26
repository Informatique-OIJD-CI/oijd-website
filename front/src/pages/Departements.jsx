import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import useCharger, { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Chargement, Erreur } from '../components/Page.jsx';
import { ArrowRight } from '../components/Arrow.jsx';

/** Les départements (GET /api/departements). */
export default function Departements() {
  const { donnees, chargement, erreur, recharger } = useCharger(() => api.departements());
  return (
    <>
      <PageHeader surtitre="L'organisation" titre="Nos départements" intro="Chaque département porte une partie des missions de l'OIJD, sous la responsabilité d'un directeur ou d'un vice-président." />
      <PageCorps>
        {chargement && <Chargement />}
        <Erreur message={messageErreur(erreur)} onReessayer={recharger} />
        {donnees && (
          <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {donnees.map((d) => (
              <li key={d.id}>
                <Link to={`/organisation/departements/${d.slug}`} className="group flex h-full flex-col gap-3 rounded-[18px] bg-white p-6 transition-colors hover:bg-foret hover:text-white">
                  <h2 className="font-display text-[19px] font-bold leading-tight tracking-[-0.02em]">{d.nom}</h2>
                  <p className="text-[14px] leading-relaxed text-ecorce group-hover:text-brume-claire">{d.texte || 'Présentation à venir.'}</p>
                  {d.responsable && <p className="mt-auto text-[13px] font-semibold text-feuille-texte group-hover:text-pousse">{d.responsable}</p>}
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold">Voir le département <ArrowRight className="transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </PageCorps>
    </>
  );
}
