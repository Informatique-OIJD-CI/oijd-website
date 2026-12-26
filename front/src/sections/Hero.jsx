import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from '../components/Arrow.jsx';
import useScrollProgress from '../hooks/useScrollProgress.js';
import useReducedMotion from '../hooks/useReducedMotion.js';

const ease = (t) => 1 - Math.pow(1 - t, 3);
const lerp = (a, b, t) => a + (b - a) * t;
const step = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

/**
 * Ouverture au défilement : la photo part d'une carte arrondie au centre,
 * « Jeunesse diplomatique » posé dessus, et s'agrandit jusqu'au plein écran.
 * Le titre s'efface, puis l'en-tête (texte, boutons, citation) apparaît.
 * La barre de navigation reste cachée pendant toute l'ouverture (voir Navbar).
 */
export default function Hero() {
  const section = useRef(null);
  const reduce = useReducedMotion();
  const raw = useScrollProgress(section, !reduce);
  const p = ease(Math.min(1, raw / 0.6)); // agrandissement
  const out = step(raw, 0.5, 0.68); // le titre s'efface
  const reveal = step(raw, 0.66, 0.88); // l'en-tête apparaît

  return (
    <section ref={section} id="top" aria-labelledby="titre" className="relative bg-foret text-white" style={{ height: reduce ? '100vh' : '300vh' }}>
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            width: `${lerp(46, 100, p)}vw`,
            height: `${lerp(50, 100, p)}vh`,
            borderRadius: `${lerp(28, 0, p)}px`,
            boxShadow: `0 50px 100px -40px rgba(0,0,0,${0.75 * (1 - p)})`,
          }}
        >
          <img
            src="/images/hero-drapeau.jpg"
            alt="Jeune membre de l'OIJD en costume, bras croisés, devant le drapeau ivoirien"
            className="absolute inset-0 h-full w-full object-cover object-[58%_20%]"
            style={{ transform: `scale(${lerp(1.12, 1, p)})` }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[rgba(14,34,18,.3)]" style={{ opacity: 1 - reveal }} />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,34,18,.88)_0%,rgba(14,34,18,.6)_30%,rgba(14,34,18,0)_52%)]" style={{ opacity: reveal }} />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(0deg,#0E2212_6%,rgba(14,34,18,0)_100%)]" style={{ opacity: reveal }} />
          <p aria-hidden="true" className="absolute inset-x-0 -bottom-3 m-0 whitespace-nowrap text-center font-display text-[clamp(84px,12vw,160px)] font-extrabold uppercase leading-[.86] tracking-[-0.045em] text-white/15" style={{ opacity: reveal, transform: `translateY(${(1 - reveal) * 20}%)` }}>
            Diplomatie
          </p>

          <div className="absolute inset-0 mx-auto flex max-w-[1120px] flex-wrap items-end gap-x-10 gap-y-8 px-6 pb-[12vh]" style={{ opacity: reveal, transform: `translateY(${(1 - reveal) * 24}px)`, visibility: reveal > 0 ? 'visible' : 'hidden' }}>
            <div className="mr-auto flex min-w-0 flex-[0_1_440px] flex-col gap-4">
              <p className="flex items-center gap-2.5 text-[13px] font-semibold text-[#DCE4D9]">
                <span aria-hidden="true" className="flex h-1 w-[24px] overflow-hidden rounded"><span className="flex-1 bg-flamme" /><span className="flex-1 bg-white" /><span className="flex-1 bg-feuille" /></span>
                Section Côte d'Ivoire
              </p>
              <h1 id="titre" className="max-w-[9em] font-display text-[clamp(28px,3.2vw,44px)] font-bold leading-[1.02] tracking-[-0.04em]">
                Organisation Internationale de la Jeunesse Diplomatique
              </h1>
              <p className="max-w-[28em] text-[14px] leading-relaxed">
                Nous rassemblons une nouvelle génération de jeunes engagés, formés et ouverts sur le monde pour promouvoir le dialogue, le leadership et l'engagement citoyen.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <Link to="/candidature" className="group inline-flex items-center gap-2 rounded-[10px] bg-flamme-texte px-5 py-3 text-[13px] font-bold text-white transition-colors hover:bg-[#A84800]">
                  Nous rejoindre <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <a href="#organisation" className="group inline-flex items-center gap-2 rounded-[10px] border-[1.5px] border-white/55 bg-white/10 px-4 py-2.5 text-[13px] font-semibold backdrop-blur-[10px]">
                  Découvrir l'OIJD <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
            <figure className="m-0 hidden flex-[0_1_270px] rounded-[16px] border border-white/20 bg-foret/55 px-5 py-4 backdrop-blur-[18px] md:block">
              <blockquote className="font-serif text-[17px] italic leading-snug">« Faire de la jeunesse un acteur de paix, de dialogue et de développement durable. »</blockquote>
              <figcaption className="mt-2.5 text-[12px] text-[#DCE4D9]"><strong className="font-semibold text-white">Abdoul-Amid Gnelbin</strong>, Président international de l'OIJD</figcaption>
            </figure>
          </div>
        </div>

        {/* « Jeunesse diplomatique » posé sur la photo */}
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 m-0 px-6 text-center font-display text-[clamp(40px,7.2vw,112px)] font-bold leading-[.92] tracking-[-0.045em] text-white [text-shadow:0_6px_40px_rgba(0,0,0,.35)]"
          style={{ opacity: reduce ? 0 : 1 - out, transform: `translateY(calc(-50% - ${out * 40}px))` }}
        >
          Jeunesse diplomatique
        </p>

        <p aria-hidden="true" className="absolute bottom-8 left-1/2 m-0 -translate-x-1/2 text-[13px] text-brume" style={{ opacity: reduce ? 0 : 1 - Math.min(1, p * 2) }}>
          Faites défiler pour ouvrir
        </p>
      </div>
    </section>
  );
}
