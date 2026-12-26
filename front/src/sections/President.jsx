import { chiffres } from '../data/content.js';
import useCountUp from '../hooks/useCountUp.js';

function Chiffre({ c }) {
  const [ref, texte] = useCountUp(c.valeur);
  return (
    <div className="flex flex-col-reverse gap-2 pt-7">
      <dt className="text-[14px] text-ecorce">{c.libelle}</dt>
      <dd ref={ref} aria-label={c.valeur} className="m-0 font-display text-[clamp(52px,5.4vw,72px)] font-extrabold leading-[.9] tracking-[-0.04em] text-flamme-profonde tabular-nums">{texte}</dd>
    </div>
  );
}

/** Le mot du Président, sur fond blanc : portrait, citation et chiffres clés en orange. */
export default function President() {
  return (
    <section id="president" aria-labelledby="t-pres" className="bg-white text-foret">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-[72px] gap-y-12 px-6 pb-16 pt-24">
        <div className="relative flex-[0_1_380px]">
          <img src="/images/president.jpeg" alt="Abdoul-Amid Gnelbin, Président international de l'OIJD"
            className="aspect-[842/1080] w-full rounded-[28px] bg-[#F4EFEA] object-cover" />
          <span aria-hidden="true" className="absolute -right-4 top-8 flex size-[84px] items-center justify-center rounded-full bg-flamme-texte shadow-[0_14px_30px_-12px_rgba(194,84,0,.7)]">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="#fff"><path d="M9.5 6C6.5 7.2 5 9.6 5 13v5h5.5v-5.5H8c0-2 .9-3.5 2.6-4.4zM18.5 6c-3 1.2-4.5 3.6-4.5 7v5h5.5v-5.5H17c0-2 .9-3.5 2.6-4.4z" /></svg>
          </span>
        </div>
        <div className="flex min-w-0 flex-[1_1_500px] flex-col gap-6">
          <h2 id="t-pres" className="font-display text-[clamp(26px,2.6vw,34px)] font-bold tracking-[-0.03em]">Le mot du Président</h2>
          <blockquote className="m-0 font-serif text-[clamp(21px,2.2vw,28px)] italic leading-[1.3]">
            « Notre Section Côte d'Ivoire porte une ambition claire : faire de la jeunesse un acteur de paix, de dialogue et de développement durable. »
          </blockquote>
          <p className="m-0 max-w-[36em] text-[16px] leading-[1.7] text-ecorce">
            À travers nos départements, nos activités et nos appels, nous offrons à chaque jeune un espace pour s'engager, se former et contribuer à une diplomatie responsable, ouverte sur le monde et ancrée dans nos valeurs.
          </p>
          <p className="m-0 flex flex-col gap-0.5">
            <strong className="font-display text-lg font-bold">Abdoul-Amid Gnelbin</strong>
            <span className="text-[14px] text-ecorce">Président international de l'OIJD</span>
          </p>
        </div>
      </div>
      <dl className="mx-auto grid max-w-[1120px] gap-x-8 px-6 pb-24 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
        {chiffres.map((c) => <Chiffre key={c.libelle} c={c} />)}
      </dl>
    </section>
  );
}
