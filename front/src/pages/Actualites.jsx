import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import useCharger, { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Chargement, Erreur, Vide } from '../components/Page.jsx';
import Photo from '../components/Photo.jsx';

/** Actualités publiées (GET /api/actualites). */
export default function Actualites() {
  const { donnees, chargement, erreur, recharger } = useCharger(() => api.actualites());
  return (
    <>
      <PageHeader surtitre="Actualités & activités" titre="Dernières nouvelles" intro="Communiqués, événements et vie de la section Côte d'Ivoire." />
      <PageCorps>
        {chargement && <Chargement />}
        <Erreur message={messageErreur(erreur)} onReessayer={recharger} />
        {donnees?.length === 0 && <Vide texte="Aucune actualité publiée pour le moment." />}
        {donnees?.length > 0 && (
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {donnees.map((a) => (
              <li key={a.id}>
                <Link to={`/actualites/${a.id}`} className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-white">
                  <div className="aspect-[16/10] overflow-hidden">
                    <Photo src={a.image} alt="" label={a.titre} className="transition-transform duration-500 group-hover:scale-[1.04]" />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <p className="text-[12.5px] font-semibold text-flamme-texte">{a.categorie} · {a.date}</p>
                    <h2 className="font-display text-[18px] font-bold leading-tight tracking-[-0.02em] group-hover:underline">{a.titre}</h2>
                    <p className="line-clamp-3 text-[14px] leading-relaxed text-ecorce">{a.resume}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </PageCorps>
    </>
  );
}
