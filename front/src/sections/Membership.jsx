import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { etapesAdhesion } from '../data/content.js';
import { ArrowUpRight } from '../components/Arrow.jsx';

const pictos = [
  <path key="0" d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16zM13.5 6.5l4 4" />,
  <path key="1" d="M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14zM20 20l-4-4" />,
  <path key="2" d="M3 7h15a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l12-3v3M17 14h.01" />,
  <path key="3" d="M15 7a4 4 0 1 1-3.9 4.9L4 19v-3h3v-3h3l1.1-1.1A4 4 0 0 1 15 7zM16 9h.01" />,
];

// Points de passage de la vague (repère 1000 × 300) : bas, haut, bas, haut
const points = [[120, 228], [375, 70], [625, 228], [880, 70]];
const VAGUE = 'M0 214 C50 230 80 232 120 228 S300 70 375 70 S560 228 625 228 S810 70 880 70 S960 86 1000 104';

function Picto({ i }) {
  return (
    <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-[14px] bg-white text-flamme-texte shadow-[0_14px_28px_-10px_rgba(194,84,0,.45)] ring-1 ring-[#F6DFC9]">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{pictos[i % pictos.length]}</svg>
    </span>
  );
}

function Texte({ e, i, className = '' }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <span aria-hidden="true" className="pointer-events-none absolute -top-10 right-0 font-display text-[110px] font-extrabold leading-none text-[#F1ECE6] tabular-nums">{i + 1}</span>
      <h3 className="relative m-0 font-display text-[20px] font-bold leading-tight tracking-[-0.02em]">
        <span className="sr-only">Étape {i + 1} : </span>{e.titre}
      </h3>
      <p className="relative m-0 text-[14.5px] leading-relaxed text-ecorce">{e.texte}</p>
    </div>
  );
}

/**
 * Devenir membre : une ligne orange en vague relie les quatre étapes.
 * Chaque étape a son pictogramme posé sur la vague, son grand numéro en filigrane, son titre et son texte.
 * La ligne se trace quand la section arrive à l'écran ; sur mobile, les étapes se suivent le long d'un trait.
 */
export default function Membership() {
  const ref = useRef(null);
  const [vu, setVu] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { setVu(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="adhesion" aria-labelledby="t-adh" className="bg-white text-foret">
      <div className="mx-auto max-w-[1120px] px-6 py-24">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 id="t-adh" className="font-display text-[clamp(30px,3.4vw,44px)] font-bold leading-[1.05] tracking-[-0.035em]">Devenir membre en 4 étapes</h2>
          <p className="m-0 max-w-[30em] text-[16px] leading-relaxed text-ecorce">
            On rejoint l'OIJD par un recrutement. Adhésion <strong className="text-foret">15 000 FCFA</strong>, puis <strong className="text-foret">2 000 FCFA</strong> par mois.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Link to="/candidature" className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-flamme-texte px-6 py-3 text-[14px] font-bold text-white shadow-[0_14px_28px_-12px_rgba(194,84,0,.7)] hover:bg-[#A84800]">
              Postuler <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/suivi" className="inline-flex min-h-11 items-center rounded-full border border-trait bg-white px-6 py-3 text-[14px] font-semibold transition-colors hover:border-flamme-texte hover:bg-flamme-texte hover:text-white">
              Suivre mon dossier
            </Link>
          </div>
        </div>

        {/* Grand écran : la vague */}
        <ol ref={ref} className={`relative m-0 mt-20 hidden h-[440px] list-none p-0 lg:block ${vu ? 'vague-vue' : ''}`}>
          <svg aria-hidden="true" viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-x-0 top-[70px] h-[300px] w-full overflow-visible">
            <path d={VAGUE} pathLength="1" fill="none" stroke="#C25400" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="vague" />
          </svg>
          {etapesAdhesion.map((e, i) => {
            const [x, y] = points[i];
            const bas = y > 150;
            return (
              <li key={e.titre} className="absolute" style={{ left: `${x / 10}%`, top: `calc(70px + ${(y / 300) * 300}px)`, '--i': i }}>
                <div className="vague-etape -translate-x-1/2 -translate-y-1/2"><Picto i={i} /></div>
                <Texte e={e} i={i} className={`vague-etape absolute w-[250px] -translate-x-1/2 rounded-[14px] bg-white/95 px-3 py-2 ${bas ? 'bottom-[104px]' : 'top-[52px]'}`} />
              </li>
            );
          })}
        </ol>

        {/* Mobile et tablette : les étapes le long d'un trait orange */}
        <ol className="m-0 mt-14 flex list-none flex-col gap-10 border-l-[3px] border-flamme-texte p-0 pl-7 lg:hidden">
          {etapesAdhesion.map((e, i) => (
            <li key={e.titre} className="relative flex flex-col gap-4">
              <span className="absolute -left-[58px] top-0"><Picto i={i} /></span>
              <Texte e={e} i={i} className="relative pl-6" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
