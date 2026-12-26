import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import useCharger, { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Chargement, Erreur } from '../components/Page.jsx';

/** Un département (GET /api/departements/{slug}). */
export default function DepartementDetail() {
  const { slug } = useParams();
  const { donnees: d, chargement, erreur, recharger } = useCharger(() => api.departement(slug), [slug]);
  return (
    <>
      <PageHeader surtitre="Département" titre={d?.nom ?? 'Département'} intro={d?.texte} />
      <PageCorps etroit>
        {chargement && <Chargement />}
        <Erreur message={messageErreur(erreur)} onReessayer={recharger} />
        {d && (
          <>
            {d.responsable && (
              <section className="rounded-[18px] bg-white p-6">
                <h2 className="text-[13px] font-bold text-flamme-texte">Responsable</h2>
                <p className="mt-2 font-display text-[20px] font-bold">{d.responsable}</p>
                {d.responsableFonction && <p className="text-[14px] text-ecorce">{d.responsableFonction}</p>}
              </section>
            )}
            {d.missions?.length > 0 && (
              <section className="flex flex-col gap-3">
                <h2 className="font-display text-[22px] font-bold tracking-[-0.02em]">Missions principales</h2>
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {d.missions.map((m) => (
                    <li key={m} className="flex gap-3 rounded-[12px] bg-white px-4 py-3 text-[14px] text-ecorce">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-flamme" />{m}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {!d.texte && !d.missions?.length && <p className="text-[14px] text-ecorce">La présentation de ce département sera bientôt disponible.</p>}
          </>
        )}
        <Link to="/organisation/departements" className="text-[14px] font-bold text-flamme-texte underline">Tous les départements</Link>
      </PageCorps>
    </>
  );
}
