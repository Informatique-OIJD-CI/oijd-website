import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { missions, partenaires as partenairesLocaux } from '../data/content.js';
import { api } from '../lib/api.js';
import useApi from '../hooks/useApi.js';
import { ArrowRight } from '../components/Arrow.jsx';

// Un pictogramme par mission, au trait, dans l'ordre de la liste
const pictos = [
  <path key="f" d="M4 19.5V6a2 2 0 0 1 2-2h12v13H6a2 2 0 0 0-2 2.5zM6 21h12M9 8h6M9 11h4" />,
  <path key="p" d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" />,
  <path key="a" d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" />,
  <path key="c" d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z" />,
];

/**
 * Qui sommes-nous : grand énoncé centré avec l'emblème dans la phrase, le bouton pour rejoindre,
 * la barre des partenaires, puis le texte de présentation et les quatre missions en liste.
 */
export default function Missions() {
  const partenaires = useApi('partenaires', api.partenaires, partenairesLocaux);
  return (
    <section id="organisation" aria-labelledby="t-org" className="grille text-foret">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center px-6 pb-24 pt-28 text-center">
        <h2 id="t-org" className="font-display text-[clamp(26px,2.6vw,34px)] font-bold tracking-[-0.03em]">Qui sommes-nous ?</h2>

        <p className="mt-8 max-w-[17em] font-display text-[clamp(30px,4.4vw,54px)] font-medium leading-[1.1] tracking-[-0.035em]">
          Une jeunesse
          engagée pour la diplomatie et la coopération
        </p>

        <p className="mt-6 max-w-[34em] text-[16px] leading-relaxed text-ecorce">
          L'OIJD forme les jeunes à la diplomatie, au leadership et aux relations internationales, et les rapproche des institutions, des ambassades et des organisations qui font la coopération.
        </p>

        <Link to="/organisation" className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-flamme-texte px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#A84800]">
          Découvrir l'organisation <ArrowRight className="transition-transform group-hover:translate-x-1" />
        </Link>

        {/* Partenaires : une barre blanche de logos, comme une barre d'outils */}
        <div className="mt-14 flex w-full flex-col items-center gap-3">
          <h3 className="text-[13px] font-semibold text-ecorce">Ils nous accompagnent</h3>
          <ul className="m-0 flex max-w-full list-none items-center gap-2 overflow-x-auto rounded-[20px] border border-trait bg-white p-2 shadow-[0_20px_40px_-28px_rgba(14,34,18,.45)] sm:overflow-visible">
            {partenaires.map((p, i) => (
              <Fragment key={p.nom}>
                {i > 0 && partenaires[i - 1].groupe !== p.groupe && (
                  <li aria-hidden="true" className="mx-1.5 h-12 shrink-0 border-l-[1.5px] border-dashed border-brume" />
                )}
                <li className="shrink-0">
                  <span tabIndex={0} className="dock-tile relative flex h-[72px] items-center justify-center rounded-[14px] px-4 outline-none hover:bg-[#FFF4EA] focus-visible:ring-2 focus-visible:ring-flamme-texte">
                    <img src={p.logo} alt={p.nom} className="h-[52px] w-auto max-w-[220px] object-contain" />
                    <span role="tooltip" className="dock-tip pointer-events-none absolute -top-10 left-1/2 hidden whitespace-nowrap rounded-[8px] bg-nuit px-2.5 py-1.5 text-[12px] font-semibold text-white sm:block">
                      {p.nom}
                    </span>
                  </span>
                </li>
              </Fragment>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1120px] flex-col gap-14 px-6 pb-28">
        <div className="mx-auto flex max-w-[44em] flex-col items-center gap-5 text-center text-[17px] leading-[1.7] text-ecorce">
          <p className="m-0 font-display text-[clamp(24px,2.4vw,30px)] font-bold leading-[1.15] tracking-[-0.02em] text-foret">Former aujourd'hui, influencer demain.</p>
          <p className="m-0">
            La section Côte d'Ivoire réunit des jeunes de tous horizons autour d'une même ambition : faire de la jeunesse un acteur de paix, de dialogue et de développement.
          </p>
          <p className="m-0">
            Ses 14 départements organisent les formations, les simulations diplomatiques, les rencontres institutionnelles et les projets portés par les membres.
          </p>
        </div>
        {/* Les quatre missions côte à côte, sous le texte */}
        <ul className="m-0 grid list-none gap-x-8 gap-y-10 p-0 pt-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {missions.map((m, i) => (
            <li key={m.titre} className="flex flex-col gap-3">
              <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-[#FFF1E5] text-flamme-texte">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{pictos[i % pictos.length]}</svg>
              </span>
              <strong className="font-display text-[19px] font-bold leading-snug tracking-[-0.02em]">{m.titre}</strong>
              <span className="text-[15px] leading-relaxed text-ecorce">{m.texte}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
