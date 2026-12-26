import { Link } from 'react-router-dom';
import { useState } from 'react';
import { missions } from '../data/content.js';
import { ArrowRight } from '../components/Arrow.jsx';

/** Quatre missions en panneaux : celui qu'on survole ou qu'on sélectionne s'ouvre. */
export default function Missions() {
  const [open, setOpen] = useState(0);
  return (
    <section id="organisation" aria-labelledby="t-org" className="bg-white text-foret">
      <div className="mx-auto max-w-[1120px] px-6 pb-20 pt-20">
        <h2 id="t-org" className="reveal max-w-[14em] font-display text-[clamp(24px,2.82vw,37px)] font-bold leading-[1.04] tracking-[-0.04em]">
          Nous fédérons une jeunesse engagée autour de la diplomatie, de la coopération et du leadership responsable.
        </h2>
        <Link to="/organisation" className="group mt-8 inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-foret px-5 py-3.5 font-bold">
          En savoir plus sur l'OIJD <ArrowRight className="transition-transform group-hover:translate-x-1" />
        </Link>
        <div className="reveal mt-12 flex flex-col gap-3.5 md:flex-row">
          {missions.map((m, i) => {
            const on = open === i;
            return (
              <button
                key={m.titre}
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(i)}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                style={{ flexGrow: on ? 5 : 1 }}
                className={`relative min-h-[300px] basis-0 overflow-hidden rounded-[28px] text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] md:h-[420px] md:min-w-24 ${m.fond} ${on ? '!text-white' : ''}`}
              >
                {/* Photo : voilée de la couleur du panneau quand il est fermé, assombrie en bas quand il est ouvert */}
                <img src={m.image} alt={m.alt} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ${m.haut ? 'object-top' : ''} ${on ? 'scale-[1.04]' : ''}`} />
                <span aria-hidden="true" className="absolute inset-0 transition-opacity duration-700" style={{ background: `rgb(${m.teinte})`, opacity: on ? 0 : 0.9 }} />
                <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(14,34,18,.92)_0%,rgba(14,34,18,.55)_35%,rgba(14,34,18,0)_65%)] transition-opacity duration-700" style={{ opacity: on ? 1 : 0 }} />
                <span className={`absolute bottom-8 left-8 hidden whitespace-nowrap font-display text-lg font-bold tracking-tight transition-opacity [writing-mode:vertical-rl] rotate-180 md:block ${on ? 'opacity-0' : ''}`}>
                  {m.titre}
                </span>
                <span className={`absolute inset-x-0 bottom-0 flex max-w-[34em] flex-col gap-3 p-7 transition-all duration-500 ${on ? 'opacity-100' : 'md:pointer-events-none md:translate-y-4 md:opacity-0'}`}>
                  <span className="font-display text-[24.6px] font-bold leading-[1.08] tracking-[-0.03em]">{m.titre}</span>
                  <span className="max-w-[26em] text-[13.2px] font-semibold leading-normal opacity-95">{m.texte}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
