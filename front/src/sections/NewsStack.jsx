import { useEffect, useRef } from 'react';
import { actualites as actualitesLocaux } from '../data/content.js';
import { api } from '../lib/api.js';
import useApi from '../hooks/useApi.js';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { ArrowRight } from '../components/Arrow.jsx';
import useReducedMotion from '../hooks/useReducedMotion.js';

const themes = {
  clair: { carte: 'bg-white text-foret ring-1 ring-trait', meta: 'text-flamme-texte', texte: 'text-ecorce', photo: 'clair' },
  papier: { carte: 'bg-[#FFF6EE] text-foret ring-1 ring-[#F6DFC9]', meta: 'text-flamme-texte', texte: 'text-ecorce', photo: 'clair' },
  flamme: { carte: 'bg-flamme-texte text-white', meta: 'text-white', texte: 'text-white', photo: 'sombre' },
  foret: { carte: 'bg-nuit text-white', meta: 'text-[#FFB27A]', texte: 'text-white/80', photo: 'sombre' },
  feuille: { carte: 'bg-feuille-texte text-white', meta: 'text-white', texte: 'text-white', photo: 'sombre' },
};

const HAUT = 110; // où les cartes se posent (px depuis le haut de l'écran)
const PAS = 14; // léger décalage entre cartes empilées
const RETRAIT = 0.05; // une carte recouverte rétrécit de 5 % par carte posée dessus
const MAX = 6; // nombre d'actualités montrées sur l'accueil

/**
 * Pile de cartes au défilement : chaque carte se pose en haut de l'écran,
 * la suivante vient la recouvrir et la carte du dessous recule légèrement.
 */
export default function NewsStack() {
  const actualites = useApi('actualites', api.actualites, actualitesLocaux).slice(0, MAX);
  const reduce = useReducedMotion();
  const cards = useRef([]);

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const els = cards.current.slice(0, actualites.length).filter(Boolean);
      els.forEach((el, i) => {
        // Nombre de cartes suivantes déjà posées sur celle-ci (avec progression)
        let depth = 0;
        for (let j = i + 1; j < els.length; j++) {
          const top = els[j].parentElement.getBoundingClientRect().top;
          const target = HAUT + j * PAS;
          const h = el.offsetHeight;
          depth += Math.min(1, Math.max(0, (target + h - top) / h));
        }
        el.style.transform = `scale(${1 - depth * RETRAIT})`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [reduce, actualites.length]);

  return (
    <section id="actualites" aria-labelledby="t-act" className="grille text-foret">
      <div className="mx-auto max-w-[1120px] px-6 pb-24 pt-24">
        <div className="mb-14 flex flex-col items-center gap-4 text-center">
          <h2 id="t-act" className="font-display text-[clamp(26px,2.6vw,34px)] font-bold tracking-[-0.03em]">Actualités</h2>
          <p className="m-0 max-w-[30em] text-[16px] leading-relaxed text-ecorce">Audiences, événements et vie de la section, tels que publiés sur notre page LinkedIn.</p>
          <Link to="/actualites" className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-nuit px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-black">
            Toutes les actualités <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <ol className="m-0 list-none p-0">
          {actualites.map((a, i) => {
            const t = themes[a.theme] ?? themes.clair;
            return (
              <li key={a.id ?? a.titre} className="mb-8 md:sticky md:mb-[18vh] md:last:mb-0" style={{ top: HAUT + i * PAS }}>
                <Link
                  to={a.id ? `/actualites/${a.id}` : '/actualites'}
                  ref={(el) => (cards.current[i] = el)}
                  className={`flex origin-top flex-col gap-6 overflow-hidden rounded-[26px] p-4 shadow-[0_30px_60px_-30px_rgba(14,34,18,.45)] will-change-transform md:h-[min(400px,calc(100vh-150px))] md:flex-row ${t.carte}`}
                >
                  <div className="h-52 shrink-0 overflow-hidden rounded-[18px] md:h-auto md:flex-[1_1_56%]">
                    <Photo src={a.image} alt={a.titre} label={`Photo : ${a.titre}`} tone={t.photo} />
                  </div>
                  <div className="flex min-h-0 flex-col gap-3 px-2 pb-2 md:flex-[1_1_44%] md:py-4 md:pr-4">
                    <span className={`text-[12.5px] font-semibold ${t.meta}`}>{a.categorie} · {a.date}</span>
                    <h3 className="font-display text-[clamp(20px,2vw,26px)] font-bold leading-tight tracking-[-0.02em]">{a.titre}</h3>
                    <p className={`text-[14px] leading-relaxed md:line-clamp-5 ${t.texte}`}>{a.resume}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[13px] font-bold">Lire la suite <ArrowRight /></span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
