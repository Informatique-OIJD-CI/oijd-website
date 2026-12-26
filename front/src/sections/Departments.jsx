import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { departements as departementsLocaux } from '../data/content.js';
import { api } from '../lib/api.js';
import useApi from '../hooks/useApi.js';
import { ArrowRight } from '../components/Arrow.jsx';

function initiales(nom = '') {
  return nom.split(/[\s-]+/).filter(Boolean).slice(0, 2).map((m) => m[0]).join('').toUpperCase();
}

/** Photo du responsable ; à défaut, ses initiales sur fond orange pâle. */
function Photo({ d, alt = '', taille = 'text-[15px]' }) {
  if (d.responsablePhoto) return <img src={d.responsablePhoto} alt={alt} className="h-full w-full object-cover" loading="lazy" />;
  return (
    <span aria-hidden="true" className={`flex h-full w-full items-center justify-center bg-[#FFE9D6] font-display font-bold text-flamme-texte ${taille}`}>
      {initiales(d.responsable || d.nom)}
    </span>
  );
}

const DUREE = 10000; // 10 s par département

/** Vignette d'un département voisin : photo dans un cadre blanc, plus petite en s'éloignant du centre. */
function Vignette({ d, loin, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${d.nom}${d.responsable ? `, ${d.responsable}` : ''}`}
      className={`shrink-0 overflow-hidden bg-white shadow-[0_18px_40px_-20px_rgba(28,25,22,.45)] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${loin ? 'h-[150px] w-[66px] rounded-[16px] p-[5px]' : 'h-[250px] w-[112px] rounded-[20px] p-[6px]'}`}
    >
      <span className={`block h-full w-full overflow-hidden ${loin ? 'rounded-[11px]' : 'rounded-[14px]'}`}><Photo d={d} /></span>
    </button>
  );
}

/**
 * Départements en carrousel, sur le modèle de Calendly : une grande carte au centre
 * (le département et sa description à gauche, la photo du responsable à droite avec son nom posé dessus),
 * deux vignettes de chaque côté qui rapetissent vers les bords, et des points pour naviguer.
 */
export default function Departments() {
  const tous = useApi('departements', api.departements, departementsLocaux);
  const liste = tous.filter((d) => d.texte);
  const [actif, setActif] = useState(0);
  const [bio, setBio] = useState(false);
  const [enPause, setEnPause] = useState(false); // pause choisie par le visiteur
  const [focus, setFocus] = useState(false); // le clavier est dans le carrousel
  const [visible, setVisible] = useState(false);
  const section = useRef(null);
  const n = liste.length;
  // Défilement automatique toutes les 10 s, seulement quand la section est à l'écran,
  // hors pause, biographie fermée et sans focus clavier dedans. Un clic relance les 10 s.
  const defile = n > 1 && visible && !enPause && !bio && !focus;

  useEffect(() => {
    const el = section.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [n]);

  useEffect(() => {
    if (!defile) return undefined;
    const t = setTimeout(() => setActif((a) => (Math.min(a, n - 1) + 1) % n), DUREE);
    return () => clearTimeout(t);
  }, [defile, actif, n]);

  if (!n) return null;
  const i = Math.min(actif, n - 1);
  const d = liste[i];
  const at = (k) => liste[((k % n) + n) % n];
  const choisir = (k) => { setActif(((k % n) + n) % n); setBio(false); };

  return (
    <section
      ref={section}
      onFocus={(e) => e.target.matches(':focus-visible') && setFocus(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocus(false)}
      id="departements"
      aria-labelledby="t-dep"
      className="overflow-hidden bg-[linear-gradient(180deg,#C25400_0%,#E9873F_38%,#F8D2B2_72%,#FFF7F0_100%)] pb-16 pt-24"
    >
      <div className="mx-auto mb-12 flex max-w-[1120px] flex-col items-center gap-3 px-6 text-center">
        <h2 id="t-dep" className="max-w-[14em] font-display text-[clamp(30px,3.6vw,48px)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
          Nos départements. Leurs responsables.
        </h2>
      </div>

      <div className="mx-auto flex max-w-[1240px] items-center justify-center gap-4 px-4">
        {/* Vignettes de gauche : départements précédents */}
        {n > 2 && <div className="hidden lg:block"><Vignette d={at(i - 2)} loin onClick={() => choisir(i - 2)} /></div>}
        {n > 1 && <div className="hidden md:block"><Vignette d={at(i - 1)} onClick={() => choisir(i - 1)} /></div>}

        {/* Carte centrale, cadre blanc */}
        <article key={d.slug} aria-live={defile ? 'off' : 'polite'} className="dep-entree w-full max-w-[780px] rounded-[28px] bg-white p-3 shadow-[0_40px_80px_-40px_rgba(28,25,22,.55)]">
          <div className="flex flex-col-reverse gap-3 md:flex-row">
            <div className="flex min-w-0 flex-1 flex-col gap-5 p-5 md:p-6">
              {bio ? (
                <>
                  <h3 className="m-0 font-display text-[clamp(22px,2.2vw,28px)] font-semibold leading-[1.15] tracking-[-0.02em] text-foret">{d.responsable}</h3>
                  <div className="flex flex-col gap-3 text-[14.5px] leading-relaxed text-ecorce">
                    {d.responsableBio
                      ? d.responsableBio.split(/\n{2,}/).map((para, k) => <p key={k} className="m-0">{para}</p>)
                      : <p className="m-0">Sa biographie sera bientôt publiée.</p>}
                  </div>
                  {d.responsableLinkedin && (
                    <a href={d.responsableLinkedin} target="_blank" rel="noreferrer" className="text-[13px] font-semibold text-flamme-texte underline underline-offset-4">Voir son profil LinkedIn</a>
                  )}
                </>
              ) : (
                <>
                  <h3 className="m-0 font-display text-[clamp(22px,2.2vw,28px)] font-semibold leading-[1.15] tracking-[-0.02em] text-foret">{d.nom}</h3>
                  <p className="m-0 font-serif text-[clamp(19px,1.9vw,24px)] leading-[1.3] text-foret">“{d.texte}”</p>
                </>
              )}
              <div className="mt-auto flex flex-col items-start gap-1.5">
                {d.responsable && <span className="rounded-[6px] bg-[#F4EFEA] px-2 py-1 text-[11.5px] font-medium text-ecorce">{d.responsable}</span>}
                {d.responsableFonction && <span className="rounded-[6px] bg-[#F4EFEA] px-2 py-1 text-[11.5px] font-medium text-ecorce">{d.responsableFonction}</span>}
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {d.responsable && (
                    <button type="button" onClick={() => setBio((v) => !v)} aria-expanded={bio} className="text-[13px] font-semibold text-flamme-texte underline decoration-[#F3C9A6] underline-offset-4 hover:decoration-flamme-texte">
                      {bio ? 'Revenir au département' : 'En savoir plus sur le directeur'}
                    </button>
                  )}
                  <Link to={`/organisation/departements/${d.slug}`} className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-foret">
                    Voir le département <ArrowRight className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative h-[300px] overflow-hidden rounded-[20px] md:h-[400px] md:w-[52%] md:shrink-0">
              <Photo d={d} alt={d.responsable ? `${d.responsable}, ${d.responsableFonction ?? ''}` : ''} taille="text-[56px]" />
              {d.responsable && (
                <span className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-0.5 bg-[linear-gradient(0deg,rgba(18,14,10,.7)_0%,rgba(18,14,10,0)_100%)] px-4 pb-4 pt-14 text-center text-white">
                  <span className="font-script text-[30px] leading-none">{d.responsable}</span>
                  <span className="text-[11.5px] text-white/85">{d.nom}</span>
                </span>
              )}
            </div>
          </div>
        </article>

        {/* Vignettes de droite : départements suivants */}
        {n > 1 && <div className="hidden md:block"><Vignette d={at(i + 1)} onClick={() => choisir(i + 1)} /></div>}
        {n > 2 && <div className="hidden lg:block"><Vignette d={at(i + 2)} loin onClick={() => choisir(i + 2)} /></div>}
      </div>

      {/* Points de navigation : le point actif se remplit pendant les 10 s, bouton pause à côté */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <div className="flex items-center gap-1.5" role="group" aria-label="Choisir un département">
          {liste.map((x, k) => (
            <button
              key={x.slug}
              type="button"
              onClick={() => choisir(k)}
              aria-label={x.nom}
              aria-current={k === i ? 'true' : undefined}
              className="flex h-6 items-center"
            >
              {k === i ? (
                <span className="block h-[5px] w-10 overflow-hidden rounded-full bg-flamme-texte/30">
                  <span key={`${i}-${actif}`} className="dep-progres block h-full rounded-full bg-flamme-texte" style={{ animationPlayState: defile ? 'running' : 'paused' }} />
                </span>
              ) : (
                <span className="block h-[5px] w-[5px] rounded-full bg-flamme-texte/30 transition-colors hover:bg-flamme-texte/60" />
              )}
            </button>
          ))}
        </div>
        {n > 1 && (
          <button
            type="button"
            onClick={() => setEnPause((v) => !v)}
            aria-label={enPause ? 'Reprendre le défilement' : 'Mettre le défilement en pause'}
            className="grid h-8 w-8 place-items-center rounded-full bg-white text-flamme-texte shadow-[0_6px_16px_-8px_rgba(28,25,22,.4)] transition-colors hover:bg-flamme-texte hover:text-white"
          >
            {enPause ? (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /></svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor" /></svg>
            )}
          </button>
        )}
      </div>
      <div className="mt-6 flex justify-center">
        <Link to="/organisation/departements" className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-trait bg-white px-5 py-2.5 text-[14px] font-bold text-foret transition-colors hover:border-flamme-texte hover:bg-flamme-texte hover:text-white">
          Voir les {tous.length} départements <ArrowRight className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
