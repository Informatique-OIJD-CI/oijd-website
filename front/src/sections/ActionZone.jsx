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
    <section id="zone" aria-labelledby="t-zone" className="bg-white px-3 py-6 sm:px-6">
      {/* Panneau sombre posé dans la page, comme un écran */}
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-16 gap-y-14 overflow-hidden rounded-[28px] bg-nuit px-6 py-16 text-white sm:px-12 lg:px-16">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
          <h2 id="t-zone" className="reveal font-display text-[clamp(26px,2.99vw,41px)] font-bold leading-[1.02] tracking-[-0.04em]">Zone d'action de l'OIJD</h2>
          <p className="reveal max-w-[30em] text-[15px] leading-[1.65] text-white/75">
            Les pays où l'OIJD a une section et les lieux où nos membres ont représenté la jeunesse ivoirienne. Faites tourner le globe ou choisissez un lieu.
          </p>
          <ul className="reveal mt-2.5 flex flex-col">
            {lieux.map((p, i) => (
              <li key={p.nom}>
                <button type="button" aria-pressed={i === actif} onClick={() => choisir(i)} className={`flex w-full items-center gap-4 rounded-[12px] px-3 py-4 text-left transition-colors hover:bg-white/5 ${i === actif ? 'bg-white/[.07]' : ''}`}>
                  <span aria-hidden="true" className={`size-3 shrink-0 rounded-full ${p.section ? 'bg-flamme' : 'bg-white'}`} />
                  <span className="flex flex-1 flex-col gap-0.5">
                    <strong className="font-display text-lg font-bold tracking-tight">{p.nom}</strong>
                    <span className="text-sm text-white/65">{p.detail}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="flex gap-6 text-sm text-white/70">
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
