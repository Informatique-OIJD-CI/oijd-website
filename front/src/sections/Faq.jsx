import { useState } from 'react';
import { faq } from '../data/content.js';

/** Questions fréquentes : titre centré, chaque question dans sa carte blanche (une réponse ouverte à la fois). */
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" aria-labelledby="t-faq" className="grille text-foret">
      <div className="mx-auto flex max-w-[780px] flex-col gap-12 px-6 py-24">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 id="t-faq" className="font-display text-[clamp(26px,2.6vw,34px)] font-bold tracking-[-0.03em]">Questions fréquentes</h2>
          <p className="m-0 text-[16px] leading-relaxed text-ecorce">
            Une autre question ? Écrivez-nous à{' '}
            <a href="mailto:oijdciv@gmail.com" className="font-semibold text-flamme-texte underline underline-offset-4">oijdciv@gmail.com</a>.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {faq.map((item, i) => {
            const on = open === i;
            return (
              <div key={item.q} className={`rounded-[18px] border bg-white transition-colors ${on ? 'border-[#F3C9A6] shadow-[0_20px_40px_-30px_rgba(194,84,0,.6)]' : 'border-trait'}`}>
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-r-${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="flex min-h-11 w-full items-center justify-between gap-6 rounded-[18px] px-6 py-5 text-left font-display text-[17px] font-semibold tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flamme-texte"
                  >
                    {item.q}
                    <span aria-hidden="true" className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${on ? 'rotate-45 bg-flamme-texte text-white' : 'bg-[#F5F1EC] text-foret'}`}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </button>
                </h3>
                <div id={`faq-r-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <p className="m-0 overflow-hidden text-[15px] leading-relaxed text-ecorce">
                    <span className="block max-w-[40em] px-6 pb-6">{item.r}</span>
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
