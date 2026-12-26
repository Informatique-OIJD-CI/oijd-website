import { Link } from 'react-router-dom';
import { ArrowUpRight } from './Arrow.jsx';

/** Pied de page en carte photo (les drapeaux de l'accueil), posée avec une marge sur le fond blanc. */
export default function Footer() {
  return (
    <footer id="contact" className="bg-white p-[9px]">
      <div className="relative overflow-hidden rounded-[22px] text-white">
        <img src="/images/hero-drapeaux.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" loading="lazy" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,14,10,.45)_0%,rgba(18,14,10,.82)_55%,rgba(18,14,10,.94)_100%)]" />

        <div className="relative mx-auto max-w-[1120px] px-6 pb-8 pt-24">
          <div className="grid gap-10 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
            <div className="flex flex-col items-start gap-5">
              <p className="m-0 font-display text-[clamp(24px,2.4vw,30px)] font-bold leading-[1.15] tracking-[-0.02em]">
                Envie de vous engager ? Rejoignez la jeunesse diplomatique.
              </p>
              <Link to="/candidature" className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-flamme-texte px-5 py-3 text-[14px] font-bold text-white hover:bg-[#A84800]">
                Nous rejoindre <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
            <FooterCol title="L'organisation" links={[["Qui sommes-nous", '/organisation'], ['Départements', '/organisation/departements'], ['Actualités', '/actualites'], ['Appels et opportunités', '/appels']]} />
            <FooterCol title="Démarches" links={[['Déposer une candidature', '/candidature'], ['Suivre mon dossier', '/suivi'], ['Espace membre', '/connexion']]} />
            <div className="flex flex-col gap-3 text-[15px] text-white/80">
              <strong className="mb-1 text-[13px] font-semibold text-white/60">Contact</strong>
              <span>Abidjan, Côte d'Ivoire</span>
              <a href="mailto:oijdciv@gmail.com" className="hover:text-white">oijdciv@gmail.com</a>
              <a href="https://ci.linkedin.com/company/organisation-internationale-de-la-jeunesse-diplomatique-section-c%C3%B4te-d%E2%80%99ivoire" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
            </div>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 pt-6 text-[13px] text-white/65">
            <span className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-[9px] bg-white"><img src="/images/emblem-oijd.png" alt="" className="w-6" /></span>
              © {new Date().getFullYear()} OIJD, Section Côte d'Ivoire
            </span>
            <span className="flex gap-5"><a href="#" className="hover:text-white">Mentions légales</a><a href="#" className="hover:text-white">Confidentialité</a></span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-3 text-[15px] text-white/80">
      <strong className="mb-1 text-[13px] font-semibold text-white/60">{title}</strong>
      {links.map(([label, to]) => <Link key={label} to={to} className="hover:text-white">{label}</Link>)}
    </nav>
  );
}
