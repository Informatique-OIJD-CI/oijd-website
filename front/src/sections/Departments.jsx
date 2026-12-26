import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { departements as departementsLocaux } from '../data/content.js';
import { api } from '../lib/api.js';
import useApi from '../hooks/useApi.js';
import { ArrowRight } from '../components/Arrow.jsx';
import useScrollProgress from '../hooks/useScrollProgress.js';
import useReducedMotion from '../hooks/useReducedMotion.js';

/**
 * Départements en défilement horizontal : la section se fige et les cartes
 * glissent de droite à gauche pendant qu'on fait défiler la page.
 * Avec le mouvement réduit, ou sur petit écran, la rangée se fait défiler au doigt.
 */
export default function Departments() {
  const departements = useApi('departements', api.departements, departementsLocaux);
  const section = useRef(null);
  const track = useRef(null);
  const reduce = useReducedMotion();
  const [shift, setShift] = useState(0);
  const [wide, setWide] = useState(true);
  const pinned = !reduce && wide && shift > 0;
  const p = useScrollProgress(section, pinned);

  useEffect(() => {
    const measure = () => {
      setWide(window.innerWidth >= 900);
      const t = track.current;
      if (t) setShift(Math.max(0, t.scrollWidth - t.parentElement.clientWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [departements]); // remesurer quand la liste arrive de l'API

  const head = (
    <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-end justify-between gap-x-12 gap-y-5 px-6">
      <h2 id="t-dep" className="flex flex-wrap items-baseline gap-4">
        <span className="font-cond text-[96px] font-extrabold leading-[.8] text-feuille">{departements.length}</span>
        <span className="font-display text-[clamp(24px,2.6vw,34px)] font-bold leading-none tracking-[-0.035em]">départements</span>
      </h2>
      <div className="flex max-w-[30em] flex-col items-start gap-4">
        <p className="text-[14px] leading-relaxed text-ecorce">Une organisation structurée autour de départements et de responsables identifiés, pour porter chaque mission de l'OIJD avec rigueur et engagement.</p>
        <Link to="/organisation/departements" className="group inline-flex items-center gap-2 rounded-[10px] bg-foret px-4 py-2.5 text-[13px] font-bold text-white">
          Voir tous les départements <ArrowRight className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );

  const cards = (
    <div ref={track} className="flex w-max gap-4 px-6 [padding-inline:max(24px,calc((100vw-1120px)/2+24px))]" style={pinned ? { transform: `translateX(${-p * shift}px)` } : undefined}>
      {departements.filter((d) => d.texte).slice(0, 4).map((d, i) => {
        const actif = i === 0; // une seule carte en aplat orange, les autres cernées
        return (
          <Link to={`/organisation/departements/${d.slug}`} key={d.nom} className={`group flex h-[280px] w-[340px] shrink-0 snap-start flex-col gap-3 rounded-[22px] border p-6 transition-colors duration-300 ${actif ? 'border-flamme-texte bg-flamme-texte text-white' : 'border-foret bg-white hover:border-flamme-texte hover:bg-flamme-texte hover:text-white'}`}>
            <span aria-hidden="true" className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${actif ? 'bg-white text-flamme-texte' : 'bg-flamme-texte text-white group-hover:bg-white group-hover:text-flamme-texte'}`}><ArrowRight /></span>
            <h3 className="mb-auto mt-2 font-display text-[22px] font-bold leading-tight tracking-tight">{d.nom}</h3>
            <p className={`text-[14px] leading-normal ${actif ? 'text-white' : 'text-ecorce group-hover:text-white'}`}>{d.texte}</p>
          </Link>
        );
      })}
      <Link to="/organisation/departements" className="group flex h-[280px] w-[280px] shrink-0 snap-start flex-col justify-between rounded-[22px] bg-foret p-6 text-white">
        <span className="font-cond text-[64px] font-extrabold leading-none text-flamme">+{departements.length - Math.min(4, departements.filter((d) => d.texte).length)}</span>
        <span className="flex items-center justify-between font-display text-[18px] font-bold">Voir tous les départements <ArrowRight className="transition-transform group-hover:translate-x-1" /></span>
      </Link>
    </div>
  );

  return (
    <section ref={section} id="departements" aria-labelledby="t-dep" className="relative bg-papier text-foret" style={pinned ? { height: `calc(100vh + ${shift}px)` } : undefined}>
      <div className={pinned ? 'sticky top-0 flex h-screen flex-col justify-center gap-12 overflow-hidden' : 'flex flex-col gap-10 py-20'}>
        {head}
        <div className={pinned ? '' : 'snap-x snap-mandatory overflow-x-auto pb-4'}>{cards}</div>
      </div>
    </section>
  );
}
