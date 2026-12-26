import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import useCharger, { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Chargement, Erreur } from '../components/Page.jsx';

/** Une actualité complète (GET /api/actualites/{id}). */
export default function ActualiteDetail() {
  const { id } = useParams();
  const { donnees: a, chargement, erreur, recharger } = useCharger(() => api.actualite(id), [id]);
  return (
    <>
      <PageHeader surtitre={a ? `${a.categorie} · ${a.date}` : 'Actualité'} titre={a?.titre ?? 'Actualité'} />
      <PageCorps etroit>
        {chargement && <Chargement />}
        <Erreur message={messageErreur(erreur)} onReessayer={recharger} />
        {a && (
          <article className="flex flex-col gap-6">
            {a.image && <img src={a.image} alt="" className="w-full rounded-[18px] object-cover" />}
            <p className="font-serif text-[20px] italic leading-snug text-foret">{a.resume}</p>
            {a.contenu && a.contenu.split(/\n{2,}/).map((p, i) => <p key={i} className="text-[15px] leading-relaxed text-ecorce">{p}</p>)}
          </article>
        )}
        <Link to="/actualites" className="text-[14px] font-bold text-flamme-texte underline">Toutes les actualités</Link>
      </PageCorps>
    </>
  );
}
