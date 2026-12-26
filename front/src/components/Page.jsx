import { Link } from 'react-router-dom';

/** En-tête sombre commun aux pages intérieures, sous la barre de navigation. */
export function PageHeader({ surtitre, titre, intro, children }) {
  return (
    <header className="bg-foret px-6 pb-14 pt-36 text-white">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4">
        {surtitre && <p className="text-[13px] font-semibold text-braise">{surtitre}</p>}
        <h1 className="max-w-[18em] font-display text-[clamp(30px,4.4vw,56px)] font-bold leading-[1.02] tracking-[-0.04em]">{titre}</h1>
        {intro && <p className="max-w-[40em] text-[15px] leading-relaxed text-brume-claire">{intro}</p>}
        {children}
      </div>
    </header>
  );
}

/** Corps clair d'une page intérieure. */
export function PageCorps({ children, etroit = false }) {
  return (
    <main className="bg-papier px-6 py-14 text-foret">
      <div className={`mx-auto flex flex-col gap-8 ${etroit ? 'max-w-[720px]' : 'max-w-[1120px]'}`}>{children}</div>
    </main>
  );
}

export function Chargement({ texte = 'Chargement…' }) {
  return <p role="status" className="py-10 text-center text-[14px] text-mousse">{texte}</p>;
}

export function Erreur({ message, onReessayer }) {
  if (!message) return null;
  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E7B8A0] bg-[#FFF3EC] px-4 py-3 text-[14px] text-[#8A3B10]">
      <span>{message}</span>
      {onReessayer && <button type="button" onClick={onReessayer} className="font-bold underline">Réessayer</button>}
    </div>
  );
}

export function Succes({ children }) {
  return <div role="status" className="rounded-[12px] border border-[#B9D9B0] bg-[#EEF7EA] px-4 py-3 text-[14px] text-feuille-texte">{children}</div>;
}

export function Vide({ texte, lien, libelle }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-[16px] border border-dashed border-brume bg-white px-6 py-10">
      <p className="text-[15px] text-ecorce">{texte}</p>
      {lien && <Link to={lien} className="text-[14px] font-bold text-flamme-texte underline">{libelle}</Link>}
    </div>
  );
}

/** Champ de formulaire avec libellé visible, aide et erreur sous le champ. */
export function Champ({ label, nom, erreur, aide, requis, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={nom} className="text-[13px] font-semibold text-foret">
        {label}{requis && <span className="text-flamme-texte"> *</span>}
      </label>
      {children}
      {aide && !erreur && <p className="text-[12.5px] text-mousse">{aide}</p>}
      {erreur && <p className="text-[12.5px] font-semibold text-[#B23A0E]">{erreur}</p>}
    </div>
  );
}

export const champClasse = 'w-full rounded-[10px] border border-brume bg-white px-3.5 py-2.5 text-[14px] text-foret outline-none transition-colors placeholder:text-mousse/70 focus:border-feuille focus:ring-2 focus:ring-feuille/20';

export function Bouton({ children, charge, variante = 'plein', className = '', ...props }) {
  const v = variante === 'plein'
    ? 'bg-flamme-texte text-white hover:bg-[#A84800]'
    : variante === 'sombre' ? 'bg-foret text-white hover:bg-sous-bois' : 'border-[1.5px] border-foret text-foret hover:bg-white';
  return (
    <button {...props} disabled={charge || props.disabled} className={`inline-flex items-center justify-center gap-2 rounded-[10px] px-5 py-3 text-[13px] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${v} ${className}`}>
      {charge ? 'Patientez…' : children}
    </button>
  );
}

/** Formatage des dates de l'API (ISO) en français. */
export function dateFr(valeur, avecHeure = false) {
  if (!valeur) return '';
  const d = new Date(valeur);
  if (Number.isNaN(d.getTime())) return valeur;
  return d.toLocaleDateString('fr-FR', avecHeure
    ? { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }
    : { day: 'numeric', month: 'long', year: 'numeric' });
}
