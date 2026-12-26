import { Link } from 'react-router-dom';

export default function ComingSoon({ title }) {
  return (
    <main className="flex min-h-[80vh] items-center bg-[linear-gradient(180deg,#C25400_0%,#E07A2E_55%,#FBF8F4_100%)] px-6 pt-40 text-white">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center gap-6 text-center">
        <h1 className="font-display text-[clamp(37px,5.28vw,68px)] font-bold leading-none tracking-[-0.04em]">{title}</h1>
        <p className="max-w-[34em] text-lg text-white/90">Cette page sera bientôt disponible.</p>
        <Link to="/" className="rounded-full bg-white px-6 py-3.5 font-bold text-foret transition-colors hover:bg-flamme-texte hover:text-white">Revenir à l'accueil</Link>
      </div>
    </main>
  );
}
