import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSession } from '../lib/session.jsx';
import { navMenus } from '../data/content.js';

// Trois entrées seulement : deux menus déroulants et les appels
const liens = [
  { id: 'organisation', label: "L'organisation", menu: true },
  { id: 'actualites', label: 'Actualités', menu: true },
  { id: 'appels', label: 'Appels', to: '/appels' },
];

/**
 * Barre claire et légère, en pastille blanche : logo, trois entrées, espace membre et « Nous rejoindre ».
 * Se cache en descendant, revient en remontant ou dès que le défilement s'arrête.
 */
export default function Navbar() {
  const { session } = useSession();
  const espace = session ? { to: session.utilisateur.role === 'ADMIN' ? '/admin' : '/espace', label: 'Mon espace' } : { to: '/connexion', label: 'Espace membre' };
  const [hidden, setHidden] = useState(false);
  const [intro, setIntro] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const menuTimer = useRef();
  const location = useLocation();
  const navigate = useNavigate();
  const lastY = useRef(0);
  const pause = useRef();

  // Pendant l'ouverture de l'accueil (photo qui s'agrandit), la barre reste cachée.
  const introEnd = () => {
    if (location.pathname !== '/') return 0;
    const el = document.getElementById('top');
    if (!el || el.offsetHeight <= window.innerHeight * 1.2) return 0;
    return el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.8;
  };

  useEffect(() => {
    const onScroll = () => {
      setIntro(window.scrollY < introEnd());
      const y = window.scrollY - introEnd();
      const down = y > lastY.current + 2;
      const up = y < lastY.current - 2;
      lastY.current = y;
      clearTimeout(pause.current);
      if (down && y > 320) setHidden(true);
      if (up || y <= 320) setHidden(false);
      pause.current = setTimeout(() => setHidden(false), 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); clearTimeout(pause.current); };
  }, [location.pathname]);

  useEffect(() => { setOpen(false); setMenu(null); }, [location.pathname]);

  // Liens vers une section de l'accueil (#zone, #adhesion, #faq)
  const go = (e, hash) => {
    e.preventDefault();
    setOpen(false);
    const scroll = () => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    if (location.pathname !== '/') { navigate('/'); setTimeout(scroll, 80); } else scroll();
  };

  const openMenu = (id) => { clearTimeout(menuTimer.current); setMenu(navMenus[id] ? id : null); };
  const closeMenu = (delay = 140) => { clearTimeout(menuTimer.current); menuTimer.current = setTimeout(() => setMenu(null), delay); };
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenu(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => { if (hidden || intro) setMenu(null); }, [hidden, intro]);

  const actif = (l) => (l.to ? location.pathname.startsWith(l.to) : location.pathname.startsWith(`/${l.id}`));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-[22px] pt-[22px] transition-[transform,opacity] duration-[400ms] ease-[cubic-bezier(.2,.8,.2,1)] ${(hidden || intro) && !open ? 'pointer-events-none -translate-y-[130%] opacity-0' : ''}`}>
      <div className="nav-clair mx-auto flex max-w-[1120px] items-center justify-between gap-3 rounded-[14px] py-1.5 pl-3 pr-1.5 text-foret">
        <Link to="/" aria-label="OIJD, section Côte d'Ivoire, accueil" className="flex shrink-0 items-center gap-2.5 pr-1">
          <span className="flex size-10 items-center justify-center rounded-[10px] border border-foret/10 bg-white">
            <img src="/images/emblem-oijd.png" alt="" className="w-7" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-extrabold tracking-tight">OIJD</span>
            <span className="whitespace-nowrap text-[11px] font-medium text-ecorce">Section Côte d'Ivoire</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 min-[900px]:flex" onMouseLeave={() => closeMenu()}>
          {liens.map((l) => l.menu ? (
            <button
              key={l.id}
              type="button"
              onMouseEnter={() => openMenu(l.id)}
              onFocus={() => openMenu(l.id)}
              onClick={() => setMenu((m) => (m === l.id ? null : l.id))}
              aria-expanded={menu === l.id}
              aria-controls={`menu-${l.id}`}
              className={`flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-[14px] font-medium transition-colors hover:bg-foret/5 ${actif(l) ? 'text-foret' : 'text-foret/75'}`}
            >
              {l.label}<Chevron />
            </button>
          ) : (
            <Link
              key={l.id}
              to={l.to}
              onMouseEnter={() => closeMenu(0)}
              aria-current={actif(l) ? 'page' : undefined}
              className={`rounded-[10px] px-3.5 py-2 text-[14px] font-medium transition-colors hover:bg-foret/5 ${actif(l) ? 'text-foret' : 'text-foret/75'}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link to={espace.to} aria-label={espace.label} title={espace.label} className="flex size-9 items-center justify-center rounded-full border border-foret/10 bg-white text-foret/80 transition-colors hover:border-flamme-texte hover:bg-flamme-texte hover:text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
          </Link>
          <Link to="/candidature" className="group hidden items-center gap-2 whitespace-nowrap rounded-[10px] bg-flamme-texte px-4 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#A84800] min-[480px]:flex">
            Nous rejoindre
            <svg className="transition-transform group-hover:translate-x-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-9 items-center justify-center rounded-[10px] text-foret hover:bg-foret/5 min-[900px]:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><path d={open ? 'M6 6l12 12M18 6L6 18' : 'M5 9h14M5 15h14'} /></svg>
          </button>
        </div>
      </div>

      {Object.entries(navMenus).map(([id, m]) => (
        <MegaMenu key={id} id={id} m={m} isOpen={menu === id} onEnter={() => openMenu(id)} onLeave={() => closeMenu()} onPick={(e, l) => { setMenu(null); if (l.hash) go(e, l.hash); else { e.preventDefault(); navigate(l.to); } }} />
      ))}

      {open && (
        <nav aria-label="Menu mobile" className="nav-clair mx-auto mt-2 max-w-[520px] rounded-[16px] p-2 text-foret min-[900px]:hidden">
          {[
            ...Object.values(navMenus).flatMap((m) => [...m.items, m.vedette]),
            { titre: 'Nous rejoindre', to: '/candidature' },
            { titre: espace.label, to: espace.to },
          ].map((l) => (
            <a key={l.titre} href={l.hash ? `/#${l.hash}` : l.to} onClick={(e) => { if (l.hash) go(e, l.hash); else { e.preventDefault(); setOpen(false); navigate(l.to); } }} className="block rounded-[12px] px-4 py-3 text-[15px] font-semibold hover:bg-foret/5">{l.titre}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

function MegaMenu({ id, m, isOpen, onEnter, onLeave, onPick }) {
  const href = (l) => (l.hash ? `/#${l.hash}` : l.to);
  const v = m.vedette;
  return (
    <div
      id={`menu-${id}`}
      className={`drop absolute inset-x-[22px] top-full mx-auto hidden max-w-[1120px] pt-2 min-[900px]:block ${isOpen ? 'is-open' : ''}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className="grid grid-cols-[1fr_1fr_.95fr] gap-3 rounded-[22px] bg-white p-3 text-foret shadow-[0_30px_70px_-30px_rgba(14,34,18,.55)]">
        <ul className="col-span-2 m-0 grid list-none grid-cols-2 gap-1 p-2">
          {m.items.map((l, i) => (
            <li key={l.titre} className="drop-item" style={{ '--i': i }}>
              <a href={href(l)} tabIndex={isOpen ? 0 : -1} onClick={(e) => onPick(e, l)} className="group flex items-start gap-3.5 rounded-[14px] p-3.5 transition-colors hover:bg-papier">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-papier text-foret transition-colors group-hover:bg-white">
                  <Icon name={l.icon} />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-display text-[15px] font-semibold tracking-[-0.01em]">{l.titre}</span>
                  <span className="text-[13px] leading-snug text-mousse">{l.texte}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={href(v)}
          tabIndex={isOpen ? 0 : -1}
          onClick={(e) => onPick(e, v)}
          className={`drop-item group relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-[16px] p-5 text-white ${v.ton === 'flamme' ? 'bg-[linear-gradient(150deg,#E05C00,#C25400)]' : 'bg-[linear-gradient(150deg,#008D00,#1A3A1F)]'}`}
          style={{ '--i': m.items.length }}
        >
          <span className="flex size-11 items-center justify-center rounded-[12px] bg-white/15"><Icon name={v.icon} /></span>
          <span className="flex flex-col gap-1.5">
            <span className="flex items-center gap-2 font-display text-[19px] font-bold tracking-[-0.02em]">
              {v.titre}
              <svg className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
            </span>
            <span className="text-[13px] leading-snug text-white/85">{v.texte}</span>
          </span>
        </a>
      </div>
    </div>
  );
}

const icons = {
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  reseau: <><rect x="9" y="3" width="6" height="5" rx="1" /><rect x="3" y="16" width="6" height="5" rx="1" /><rect x="15" y="16" width="6" height="5" rx="1" /><path d="M12 8v4M6 16v-2h12v2" /></>,
  batiment: <><path d="M4 21V7l8-4 8 4v14M2 21h20M9 21v-5h6v5M8 10h.01M12 10h.01M16 10h.01" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  mains: <><path d="M11 17l2 2a1.4 1.4 0 0 0 2-2M14 14l2.5 2.5a1.4 1.4 0 0 0 2-2L14 10l-1.5 1.5a2 2 0 0 1-3-3L13 5h2l4 4M3 11l4-4h3M3 11l6 6a1.4 1.4 0 0 0 2-2" /></>,
  journal: <><path d="M4 5h13v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM17 9h3v10a2 2 0 0 1-2 2M8 9h5M8 13h5M8 17h3" /></>,
  calendrier: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  photo: <><rect x="3" y="5" width="18" height="15" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M21 17l-5-5-9 8" /></>,
  question: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01" /></>,
  megaphone: <><path d="M3 11v3a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12" /></>,
};
function Icon({ name }) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

function Chevron() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev opacity-75">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
