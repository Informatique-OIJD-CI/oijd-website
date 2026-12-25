import { Link } from 'react-router-dom';
import { etapesAdhesion } from '../data/content.js';
import { ArrowUpRight } from '../components/Arrow.jsx';

// Les colonnes se foncent d'une étape à l'autre : du dépôt à l'accès au compte.
const tons = [
  { fond: 'bg-white', texte: 'text-foret', doux: 'text-ecorce', trait: 'border-foret/15', chiffre: 'text-foret' },
  { fond: 'bg-[#E4EDDD]', texte: 'text-foret', doux: 'text-ecorce', trait: 'border-foret/15', chiffre: 'text-foret' },
  { fond: 'bg-flamme-texte', texte: 'text-white', doux: 'text-white/90', trait: 'border-white/30', chiffre: 'text-white' },
  { fond: 'bg-foret', texte: 'text-white', doux: 'text-brume-claire', trait: 'border-white/20', chiffre: 'text-white' },
];

const icones = [
  <path key="0" d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h4" />,
  <path key="1" d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15zM21 21l-5.2-5.2M7.5 10.5l2 2 4-4" />,
  <path key="2" d="M3 7h15a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l11-4 2 4M16.5 13.5h.01" />,
  <path key="3" d="M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM5 21a7 7 0 0 1 14 0M17 3.5l1.5 1.5L21 2.5" />,
];

/** Les quatre étapes d'adhésion, en bandeau de colonnes de plus en plus foncées. */
export default function Membership() {
  return (
    <section id="adhesion" aria-labelledby="t-adh" className="bg-papier text-foret">
      <div className="mx-auto max-w-[1120px] px-6 py-20">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 id="t-adh" className="reveal font-display text-[clamp(26px,2.99vw,41px)] font-bold leading-[1.02] tracking-[-0.04em]">Devenir membre en quatre étapes</h2>
          <span aria-hidden="true" className="h-px w-full max-w-[340px] bg-foret/25" />
        </div>

        <ol className="reveal mt-14 grid list-none p-0 shadow-[0_40px_80px_-50px_rgba(14,34,18,.55)] md:grid-cols-4 md:pt-4">
          {etapesAdhesion.map((e, i) => {
            const t = tons[i];
            const releve = i >= 2; // les deux dernières colonnes montent d'un cran, coin biseauté
            return (
              <li
                key={e.titre}
                className={`relative flex min-h-[380px] flex-col px-6 pb-7 pt-10 ${t.fond} ${t.texte} ${releve ? 'md:-mt-4 md:pt-14 md:[clip-path:polygon(18px_0,100%_0,100%_100%,0_100%,0_18px)]' : ''}`}
              >
                <span aria-hidden="true" className={`block h-[58px] overflow-hidden font-display text-[92px] font-extrabold leading-[.82] tracking-[-0.06em] ${t.chiffre}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-[19px] font-bold leading-tight tracking-[-0.02em]">
                  <span className="sr-only">Étape {i + 1} : </span>{e.titre}
                </h3>
                <hr className={`my-5 border-0 border-t ${t.trait}`} />
                <p className={`text-[14px] leading-relaxed ${t.doux}`}>{e.texte}</p>
                <svg className="mt-auto pt-8" width="30" height="62" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icones[i]}</svg>
              </li>
            );
          })}
        </ol>

        <div className="reveal mt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="text-[14px] text-ecorce">Adhésion <strong className="text-foret">15 000 FCFA</strong>, puis cotisation de <strong className="text-foret">2 000 FCFA</strong> par mois.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/candidature" className="group inline-flex items-center gap-2 rounded-[10px] bg-flamme-texte px-5 py-3 text-[13px] font-bold text-white hover:bg-[#A84800]">
              Déposer ma candidature <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/suivi" className="inline-flex items-center rounded-[10px] border-[1.5px] border-foret px-5 py-3 text-[13px] font-semibold">Suivre mon dossier</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
