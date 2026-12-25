import { chiffres } from '../data/content.js';
import useCountUp from '../hooks/useCountUp.js';

function Chiffre({ c }) {
  const [ref, texte] = useCountUp(c.valeur);
  return (
    <div className="reveal flex flex-col-reverse gap-2.5 border-t border-white/15 pr-6 pt-9">
      <dt className="text-[13.2px] text-brume">{c.libelle}</dt>
      <dd ref={ref} aria-label={c.valeur} className={`font-cond text-[77.4px] font-extrabold leading-[.85] tabular-nums ${c.couleur}`}>{texte}</dd>
    </div>
  );
}

export default function President() {
  return (
    <section id="president" aria-labelledby="t-pres" className="overflow-hidden bg-foret">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-[72px] gap-y-14 px-6 pb-20 pt-20">
        <div className="reveal relative flex-[0_1_400px]">
          <img src="/images/president.jpeg" alt="Abdoul-Amid Gnelbin, Président de l'OIJD, section Côte d'Ivoire"
            className="aspect-[842/1080] w-full rounded-t-[220px] rounded-b-[28px] bg-sous-bois object-cover" />
          <span aria-hidden="true" className="absolute -right-4 top-10 flex size-[92px] items-center justify-center rounded-full bg-flamme">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#0E2212"><path d="M9.5 6C6.5 7.2 5 9.6 5 13v5h5.5v-5.5H8c0-2 .9-3.5 2.6-4.4zM18.5 6c-3 1.2-4.5 3.6-4.5 7v5h5.5v-5.5H17c0-2 .9-3.5 2.6-4.4z" /></svg>
          </span>
        </div>
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <h2 id="t-pres" className="reveal text-[13.2px] font-semibold text-braise">Le mot du Président</h2>
          <blockquote className="reveal font-serif text-[clamp(18px,1.94vw,24px)] italic leading-[1.28]">
            « Notre Section Côte d'Ivoire porte une ambition claire : faire de la jeunesse un acteur de paix, de dialogue et de développement durable. »
          </blockquote>
          <p className="reveal max-w-[36em] text-[13.2px] leading-[1.7] text-brume-claire">
            À travers nos départements, nos activités et notre centre des appels, nous offrons à chaque jeune un espace pour s'engager, se former et contribuer à une diplomatie responsable, ouverte sur le monde et ancrée dans nos valeurs.
          </p>
          <p className="reveal flex flex-col gap-0.5">
            <strong className="font-display text-lg font-bold">Abdoul-Amid Gnelbin</strong>
            <span className="text-[13.2px] text-brume">Président de l'OIJD, section Côte d'Ivoire</span>
          </p>
        </div>
      </div>
      <dl className="mx-auto grid max-w-[1120px] px-6 pb-20 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
        {chiffres.map((c) => <Chiffre key={c.libelle} c={c} />)}
      </dl>
    </section>
  );
}
