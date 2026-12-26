import { useRef, useState } from 'react';
import Globe from '../components/Globe.jsx';
import { lieux as lieuxLocaux } from '../data/content.js';
import { api } from '../lib/api.js';
import useApi from '../hooks/useApi.js';

export default function ActionZone() {
  const lieux = useApi('sections', api.sections, lieuxLocaux);
  const [actif, setActif] = useState(0);
  const globe = useRef(null);
  const choisir = (i) => { setActif(i); globe.current?.focus(i); };

  return (
    <section id="zone" aria-labelledby="t-zone" className="overflow-hidden border-t border-white/10 bg-foret">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-16 gap-y-14 px-6 py-20">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
          <h2 id="t-zone" className="reveal font-display text-[clamp(26px,2.99vw,41px)] font-bold leading-[1.02] tracking-[-0.04em]">Zone d'action de l'OIJD</h2>
          <p className="reveal max-w-[30em] text-[13.2px] leading-[1.65] text-brume-claire">
            Les pays où l'OIJD a une section et les lieux où nos membres ont représenté la jeunesse ivoirienne. Faites tourner le globe ou choisissez un lieu.
          </p>
          <ul className="reveal mt-2.5 flex flex-col">
            {lieux.map((p, i) => (
              <li key={p.nom} className="border-t border-white/15">
                <button type="button" aria-pressed={i === actif} onClick={() => choisir(i)} className="flex w-full items-center gap-4 px-1 py-4 text-left">
                  <span aria-hidden="true" className={`size-3 shrink-0 rounded-full ${p.section ? 'bg-flamme' : 'bg-white'}`} />
                  <span className="flex flex-1 flex-col gap-0.5">
                    <strong className="font-display text-lg font-bold tracking-tight">{p.nom}</strong>
                    <span className="text-sm text-brume">{p.detail}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="flex gap-6 text-sm text-brume">
            <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-full bg-flamme" />Section OIJD</span>
            <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-full bg-white" />Lieu d'action</span>
          </p>
        </div>
        <div className="reveal flex min-w-0 flex-[1_1_560px] justify-center">
          <Globe ref={globe} lieux={lieux} actif={actif} />
        </div>
      </div>
    </section>
  );
}
