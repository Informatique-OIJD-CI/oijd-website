import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../lib/api.js';
import { missions } from '../data/content.js';
import useCharger, { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Chargement, Erreur } from '../components/Page.jsx';
import { ArrowRight } from '../components/Arrow.jsx';
import VideoPresentation from '../components/VideoPresentation.jsx';

const groupes = [
  { cle: 'PRESIDENCE', titre: 'Présidence' },
  { cle: 'VICE_PRESIDENCE', titre: 'Vice-présidence' },
  { cle: 'DIRECTION', titre: 'Direction' },
];

function initiales(nom) {
  return nom.split(/[\s-]+/).filter(Boolean).slice(0, 2).map((m) => m[0]).join('').toUpperCase();
}

/** L'organisation : missions (contenu fixe) et bureau exécutif (GET /api/bureau). */
export default function Organisation() {
  const { donnees: bureau, chargement, erreur, recharger } = useCharger(() => api.bureau());
  const { hash } = useLocation();
  // Lien « Gouvernance » du menu (/organisation#bureau) : descendre au bureau une fois chargé
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash, bureau]);

  return (
    <>
      <PageHeader
        surtitre="L'organisation"
        titre="Organisation Internationale de la Jeunesse Diplomatique, section Côte d'Ivoire"
        intro="Une organisation de jeunes engagés autour de la diplomatie, de la coopération et du leadership responsable."
      >
        <VideoPresentation className="mt-6" />
      </PageHeader>
      <PageCorps>
        <section aria-labelledby="t-missions" className="flex flex-col gap-6">
          <h2 id="t-missions" className="font-display text-[28px] font-bold tracking-[-0.03em]">Nos missions</h2>
          <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
            {missions.map((m) => (
              <li key={m.titre} className="rounded-[18px] bg-white p-6">
                <h3 className="font-display text-[19px] font-bold tracking-[-0.02em]">{m.titre}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ecorce">{m.texte}</p>
              </li>
            ))}
          </ul>
          <Link to="/organisation/departements" className="group inline-flex items-center gap-2 self-start text-[14px] font-bold text-flamme-texte">
            Découvrir les 14 départements <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </section>

        <section id="bureau" aria-labelledby="t-bureau" className="flex scroll-mt-28 flex-col gap-8 pt-6">
          <h2 id="t-bureau" className="font-display text-[28px] font-bold tracking-[-0.03em]">Gouvernance : le bureau exécutif</h2>
          {chargement && <Chargement />}
          <Erreur message={messageErreur(erreur)} onReessayer={recharger} />
          {bureau && groupes.map((g) => {
            const membres = bureau.filter((m) => m.categorie === g.cle);
            if (!membres.length) return null;
            return (
              <div key={g.cle} className="flex flex-col gap-4">
                <h3 className="text-[13px] font-bold text-flamme-texte">{g.titre}</h3>
                <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {membres.map((m) => (
                    <li key={m.id} className="flex items-center gap-4 rounded-[18px] bg-white p-4">
                      {m.photo
                        ? <img src={m.photo} alt="" className="size-16 shrink-0 rounded-full object-cover object-top" loading="lazy" />
                        : <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#FFE9D6] font-display text-[18px] font-bold text-flamme-texte">{initiales(m.nom)}</span>}
                      <div className="flex min-w-0 flex-col">
                        <p className="font-display text-[16px] font-bold leading-tight">{m.nom}</p>
                        <p className="text-[13px] font-semibold text-flamme-texte">{m.titre}</p>
                        {m.attributions && <p className="mt-1 text-[12.5px] leading-snug text-ecorce">{m.attributions}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>
      </PageCorps>
    </>
  );
}
