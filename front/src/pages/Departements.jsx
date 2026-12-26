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
                <Link to={`/organisation/departements/${d.slug}`} className="group flex h-full flex-col gap-3 rounded-[24px] bg-white p-6 shadow-[0_20px_40px_-34px_rgba(28,25,22,.5)] ring-1 ring-trait transition-colors hover:bg-flamme-texte hover:text-white hover:ring-flamme-texte">
                  <h2 className="font-display text-[19px] font-bold leading-tight tracking-[-0.02em]">{d.nom}</h2>
                  <p className="text-[14px] leading-relaxed text-ecorce group-hover:text-white/90">{d.texte || 'Présentation à venir.'}</p>
                  {d.responsable && (
                    <p className="mt-auto flex items-center gap-3 pt-2 text-[13px] font-semibold">
                      {d.responsablePhoto
                        ? <img src={d.responsablePhoto} alt="" className="size-11 rounded-full object-cover ring-2 ring-white" loading="lazy" />
                        : <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-[#FFE9D6] font-display text-[14px] font-bold text-flamme-texte">{d.responsable.split(' ').map((m) => m[0]).slice(0, 2).join('')}</span>}
                      <span className="flex flex-col">
                        <span>{d.responsable}</span>
                        {d.responsableFonction && <span className="text-[12px] font-normal text-ecorce group-hover:text-white/85">{d.responsableFonction}</span>}
                      </span>
                    </p>
                  )}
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
