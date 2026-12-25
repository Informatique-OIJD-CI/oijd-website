import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="contact" className="overflow-hidden bg-foret text-brume-claire">
      <div className="mx-auto max-w-[1120px] px-6 pb-8 pt-14">
        <div className="grid gap-10 [grid-template-columns:repeat(auto-fit,minmax(210px,1fr))]">
          <div className="flex flex-col gap-4">
            <span className="flex items-center gap-3">
              <span className="flex size-[52px] items-center justify-center rounded-full bg-white"><img src="/images/emblem-oijd.png" alt="Emblème de l'OIJD" className="w-9" /></span>
              <span className="flex flex-col leading-tight"><strong className="font-display text-xl font-extrabold text-white">OIJD</strong><span className="text-sm">Section Côte d'Ivoire</span></span>
            </span>
            <p className="max-w-[26em] text-[13.2px] leading-relaxed">Jeunesse, diplomatie et engagement pour un avenir responsable.</p>
          </div>
          <FooterCol title="L'organisation" links={[["Qui sommes-nous", '/#organisation'], ['Actualités', '/#actualites'], ['Appels et opportunités', '/appels']]} />
          <FooterCol title="Démarches" links={[['Déposer une candidature', '/candidature'], ['Suivre mon dossier', '/suivi'], ['Espace membre', '/connexion']]} />
          <div className="flex flex-col gap-3 text-[13.2px]">
            <strong className="mb-1 font-semibold text-white">Contact</strong>
            <span>Abidjan, Côte d'Ivoire</span>
            <span>[TÉLÉPHONE]</span>
            <a href="mailto:contact@oijd-civ.org" className="hover:text-white">contact@oijd-civ.org</a>
          </div>
        </div>
        <p aria-hidden="true" className="mt-16 whitespace-nowrap font-display text-[clamp(48px,7.92vw,109px)] font-extrabold leading-[.85] tracking-[-0.05em] text-[#16301B]">jeunesse diplomatique</p>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11.9px] text-[#9AAA96]">
          <span className="flex items-center gap-3">
            <span className="flex h-1 w-12 overflow-hidden rounded-full"><span className="flex-1 bg-flamme" /><span className="flex-1 bg-white" /><span className="flex-1 bg-feuille" /></span>
            © {new Date().getFullYear()} OIJD, Section Côte d'Ivoire
          </span>
          <span className="flex gap-5"><a href="#" className="hover:text-white">Mentions légales</a><a href="#" className="hover:text-white">Confidentialité</a></span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-3 text-[13.2px]">
      <strong className="mb-1 font-semibold text-white">{title}</strong>
      {links.map(([label, to]) => <Link key={label} to={to} className="hover:text-white">{label}</Link>)}
    </nav>
  );
}
