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
              <section className="flex flex-col gap-5 rounded-[28px] bg-white p-3 shadow-[0_30px_60px_-40px_rgba(28,25,22,.5)] sm:flex-row">
                <div className="h-[280px] shrink-0 overflow-hidden rounded-[20px] sm:h-auto sm:min-h-[300px] sm:w-[240px]">
                  {d.responsablePhoto
                    ? <img src={d.responsablePhoto} alt={`${d.responsable}, ${d.responsableFonction ?? ''}`} className="h-full w-full object-cover" />
                    : <span aria-hidden="true" className="flex h-full w-full items-center justify-center bg-[#FFE9D6] font-display text-[48px] font-bold text-flamme-texte">{d.responsable.split(' ').map((m) => m[0]).slice(0, 2).join('')}</span>}
                </div>
                <div className="flex flex-col gap-3 p-4">
                  <h2 className="m-0 font-display text-[24px] font-bold tracking-[-0.02em]">{d.responsable}</h2>
                  {d.responsableFonction && <p className="m-0 text-[14px] font-semibold text-flamme-texte">{d.responsableFonction}</p>}
                  {d.responsableBio && d.responsableBio.split(/\n{2,}/).map((p, k) => <p key={k} className="m-0 text-[15px] leading-relaxed text-ecorce">{p}</p>)}
                  {d.responsableLinkedin && <a href={d.responsableLinkedin} target="_blank" rel="noreferrer" className="text-[14px] font-bold text-flamme-texte underline underline-offset-4">Voir son profil LinkedIn</a>}
                </div>
              </section>
            )}
            {d.missions?.length > 0 && (
              <section className="flex flex-col gap-3">
                <h2 className="font-display text-[22px] font-bold tracking-[-0.02em]">Missions principales</h2>
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {d.missions.map((m) => (
                    <li key={m} className="flex gap-3 rounded-[16px] bg-white px-5 py-4 text-[15px] text-ecorce ring-1 ring-trait">
                      <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-flamme-texte" />{m}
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
