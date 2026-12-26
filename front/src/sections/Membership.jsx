import { Link } from 'react-router-dom';
import { etapesAdhesion } from '../data/content.js';
import { ArrowUpRight } from '../components/Arrow.jsx';

/** Anneau décoratif en arrière-plan : deux arcs et un disque, aux couleurs du logo, très pâles. */
function Anneau() {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 300" className="pointer-events-none absolute -top-6 right-[4%] hidden w-[300px] md:block">
      <circle cx="150" cy="150" r="118" fill="none" stroke="#E2E8DE" strokeWidth="2" />
      <path d="M150 32 A118 118 0 0 1 268 150" fill="none" stroke="#FFE9D6" strokeWidth="34" />
      <path d="M32 150 A118 118 0 0 0 98 256" fill="none" stroke="#E4EDDD" strokeWidth="34" />
      <circle cx="150" cy="150" r="46" fill="#F3F6EF" />
    </svg>
  );
}

/** Les quatre étapes d'adhésion, reliées par des flèches, de gauche à droite. */
export default function Membership() {
  return (
    <section id="adhesion" aria-labelledby="t-adh" className="relative overflow-hidden bg-white text-foret">
      <div className="relative mx-auto max-w-[1120px] px-6 py-24">
        <Anneau />

        <div className="relative flex max-w-[32em] flex-col gap-4">
          <h2 id="t-adh" className="reveal font-display text-[clamp(32px,4vw,52px)] font-extrabold leading-[1] tracking-[-0.04em]">
            Devenir membre
          </h2>
          <p className="reveal text-[15px] leading-relaxed text-ecorce">
            Quatre étapes, du dépôt de votre dossier à l'accès à votre espace membre.
          </p>
        </div>

        <ol className="relative mt-16 grid list-none gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {etapesAdhesion.map((e, i) => (
            <li key={e.titre} className="reveal flex flex-col gap-3">
              <div className="flex items-center gap-5">
                <span aria-hidden="true" className="font-display text-[52px] font-bold leading-none tracking-[-0.04em] text-flamme-profonde tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {i < etapesAdhesion.length - 1 && (
                  <svg aria-hidden="true" className="hidden h-3 flex-1 text-flamme lg:block" viewBox="0 0 120 12" preserveAspectRatio="none" fill="none">
                    <path d="M0 6 H116 M110 1 L116 6 L110 11" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <h3 className="max-w-[11em] font-display text-[20px] font-bold leading-[1.2] tracking-[-0.02em]">
                <span className="sr-only">Étape {i + 1} : </span>{e.titre}
              </h3>
              <p className="max-w-[24em] text-[14px] leading-relaxed text-ecorce">{e.texte}</p>
            </li>
          ))}
        </ol>

        <div className="relative mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-trait pt-8">
          <p className="text-[14px] text-ecorce">
            Adhésion <strong className="text-foret">15 000 FCFA</strong>, puis cotisation de <strong className="text-foret">2 000 FCFA</strong> par mois.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/candidature" className="group inline-flex items-center gap-2 rounded-[10px] bg-flamme-texte px-5 py-3 text-[13px] font-bold text-white hover:bg-[#A84800]">
              Déposer ma candidature <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/suivi" className="inline-flex items-center rounded-[10px] border-[1.5px] border-foret px-5 py-3 text-[13px] font-semibold">
              Suivre mon dossier
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
