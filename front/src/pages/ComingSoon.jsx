import { Link } from 'react-router-dom';

export default function ComingSoon({ title }) {
  return (
    <main className="flex min-h-[80vh] items-center bg-foret px-6 pt-40">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-6">
        <h1 className="font-display text-[clamp(37px,5.28vw,68px)] font-bold leading-none tracking-[-0.04em]">{title}</h1>
        <p className="max-w-[34em] text-lg text-brume-claire">Cette page sera branchée sur l'API du backend Java dans la prochaine étape.</p>
        <Link to="/" className="self-start rounded-full bg-flamme-texte px-6 py-3.5 font-bold text-white">Revenir à l'accueil</Link>
      </div>
    </main>
  );
}
