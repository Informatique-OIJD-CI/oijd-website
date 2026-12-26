import { Fragment } from 'react';
import { partenaires as partenairesLocaux } from '../data/content.js';
import { api } from '../lib/api.js';
import useApi from '../hooks/useApi.js';

/**
 * Partenaires présentés comme un dock : chaque logo a sa tuile, qui se soulève
 * au survol et affiche le nom complet. Un trait pointillé sépare les institutions
 * de la société civile.
 */
export default function Partners() {
  const partenaires = useApi('partenaires', api.partenaires, partenairesLocaux);
  return (
    <section aria-labelledby="t-part" className="bg-papier px-6 pb-16 pt-14 text-foret">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-7 text-center">
        <div className="flex flex-col gap-2">
          <h2 id="t-part" className="font-display text-[22px] font-bold tracking-[-0.025em]">Ils nous accompagnent</h2>
          <p className="text-[14px] text-ecorce">Institutions, ONG et organisations qui soutiennent la jeunesse diplomatique.</p>
        </div>
        <ul className="m-0 flex max-w-full list-none items-center gap-2.5 overflow-x-auto rounded-[24px] border border-trait bg-white p-2.5 shadow-[0_24px_50px_-30px_rgba(14,34,18,.4)] sm:overflow-visible">
          {partenaires.map((p, i) => (
            <Fragment key={p.nom}>
              {i > 0 && partenaires[i - 1].groupe !== p.groupe && (
                <li aria-hidden="true" className="mx-2 h-14 shrink-0 border-l-[1.5px] border-dashed border-brume" />
              )}
              <li className="shrink-0">
                <span tabIndex={0} className="dock-tile relative flex h-[92px] items-center justify-center rounded-[18px] bg-papier px-5 outline-none">
                  <img src={p.logo} alt={p.nom} className="h-[64px] w-auto max-w-[280px] object-contain" />
                  <span role="tooltip" className="dock-tip pointer-events-none absolute -top-11 left-1/2 hidden whitespace-nowrap rounded-[8px] bg-foret px-2.5 py-1.5 text-[12px] font-semibold text-white sm:block">
                    {p.nom}
                  </span>
                </span>
              </li>
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}
