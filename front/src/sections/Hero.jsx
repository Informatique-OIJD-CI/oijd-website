import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from '../components/Arrow.jsx';
import useScrollProgress from '../hooks/useScrollProgress.js';
import useReducedMotion from '../hooks/useReducedMotion.js';

const ease = (t) => 1 - Math.pow(1 - t, 3);
const lerp = (a, b, t) => a + (b - a) * t;
const step = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

/**
 * Ouverture au défilement : la photo des drapeaux part d'une carte arrondie au centre
 * de la page blanche et s'agrandit jusqu'à remplir tout l'écran, sans contour.
 * « OIJD » en blanc et « Jeunesse diplomatique » écrit à la main en vert restent posés dessus.
 * Le slogan et les boutons apparaissent une fois la photo en plein écran.
 * La barre de navigation reste cachée pendant l'ouverture (voir Navbar).
 */
export default function Hero() {
  const section = useRef(null);
  const reduce = useReducedMotion();
  const raw = useScrollProgress(section, !reduce);
  const p = reduce ? 1 : ease(Math.min(1, raw / 0.62)); // agrandissement
  const reveal = reduce ? 1 : step(raw, 0.62, 0.86); // le bas de l'en-tête apparaît

  return (
    <section ref={section} id="top" aria-labelledby="titre" className="relative bg-white" style={{ height: reduce ? '100svh' : '260vh' }}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <div
          className="relative overflow-hidden bg-[#1d63c9]"
          style={{
            width: `${lerp(62, 100, p)}vw`,
            height: `${lerp(60, 100, p)}%`,
            borderRadius: `${lerp(28, 0, p)}px`,
          }}
        >
          <img
            src="/images/hero-drapeaux.jpg"
            alt="Drapeaux du monde, dont celui de la Côte d'Ivoire, autour d'une carte du monde dans un ciel bleu"
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{ transform: `scale(${lerp(1.18, 1, p)})` }}
            fetchPriority="high"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[44%] bg-[linear-gradient(0deg,rgba(18,14,10,.9)_4%,rgba(18,14,10,.5)_42%,rgba(18,14,10,0)_100%)]" style={{ opacity: reveal }} />
        </div>

        {/* Le titre suit la photo : petit sur la carte, à sa taille réelle en plein écran */}
        <h1 id="titre" className="pointer-events-none absolute inset-x-0 top-[44%] m-0 text-center" style={{ transform: `translateY(-50%) scale(${lerp(0.56, 1, p)})` }}>
          <span className="sr-only">OIJD, Organisation Internationale de la Jeunesse Diplomatique</span>
          <span aria-hidden="true" className="hero-mot block font-display text-[clamp(96px,23vw,340px)] font-black leading-[.8] tracking-[-0.06em] text-white [text-shadow:0_6px_30px_rgba(8,30,70,.35)]">
            OIJD
          </span>
          <span
            aria-hidden="true"
            className="hero-script absolute left-1/2 top-[-0.12em] -translate-x-1/2 whitespace-nowrap font-script text-[clamp(50px,14.5vw,224px)] leading-none text-[#16A34A] [text-shadow:0_2px_14px_rgba(255,255,255,.35)]"
          >
            Jeunesse diplomatique
          </span>
        </h1>

        <div
          className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1120px] flex-wrap items-end justify-between gap-6 px-6 pb-10 text-white"
          style={{ opacity: reveal, transform: `translateY(${(1 - reveal) * 24}px)`, visibility: reveal > 0 ? 'visible' : 'hidden' }}
        >
          <p className="m-0 max-w-[26em] text-[15px] leading-relaxed text-white/85">
            <span className="block font-display text-[clamp(20px,2vw,26px)] font-bold leading-tight tracking-[-0.02em] text-white">Former aujourd'hui, influencer demain.</span>
            La section Côte d'Ivoire forme et rassemble les jeunes engagés pour la diplomatie, la paix et la coopération.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link to="/candidature" className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-flamme-texte px-5 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#A84800]">
              Nous rejoindre <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link to="/organisation" className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/45 px-5 py-3 text-[14px] font-bold text-white transition-colors hover:border-flamme-texte hover:bg-flamme-texte">
              Découvrir l'OIJD <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
