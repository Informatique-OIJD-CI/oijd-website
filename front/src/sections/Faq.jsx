import { useState } from 'react';
import { faq } from '../data/content.js';

/** Questions fréquentes en accordéon accessible (une réponse ouverte à la fois). */
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" aria-labelledby="t-faq" className="bg-white text-foret">
      <div className="mx-auto flex max-w-[1120px] flex-wrap gap-x-16 gap-y-10 px-6 py-20">
        <div className="flex flex-[0_1_380px] flex-col gap-4">
          <h2 id="t-faq" className="reveal font-display text-[clamp(26px,2.99vw,41px)] font-bold leading-[1.02] tracking-[-0.04em]">Questions fréquentes</h2>
          <p className="reveal text-[13.2px] leading-relaxed text-ecorce">
            Une autre question ? Écrivez-nous à{' '}
            <a href="mailto:contact@oijd-civ.org" className="font-semibold text-feuille-texte underline underline-offset-4">contact@oijd-civ.org</a>.
          </p>
        </div>
        <div className="min-w-0 flex-[1_1_560px] border-t-[3px] border-foret">
          {faq.map((item, i) => {
            const on = open === i;
            return (
              <div key={item.q} className="border-b border-trait">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-r-${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-bold tracking-tight"
                  >
                    {item.q}
                    <span aria-hidden="true" className={`flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-all duration-300 ${on ? 'rotate-45 border-flamme-profonde bg-flamme-profonde text-white' : 'border-[#D3DCCF]'}`}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </button>
                </h3>
                <div id={`faq-r-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden text-[13.2px] leading-relaxed text-ecorce">
                    <span className="block max-w-[40em] pb-6">{item.r}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
