import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSession } from '../lib/session.jsx';
import { navLinks, navMenus } from '../data/content.js';

/**
 * Barre en pastille de verre, identique à la maquette.
 * - Au-delà de 140 px de défilement : réduite au logo et au lien Accueil.
 * - En descendant : se cache. En remontant ou dès que le défilement s'arrête : réapparaît.
 */
export default function Navbar() {
  const { session } = useSession();
  const espace = session ? { to: session.utilisateur.role === 'ADMIN' ? '/admin' : '/espace', label: 'Mon espace' } : { to: '/connexion', label: 'Espace membre' };
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  // Barre réduite dépliée temporairement par le bouton « + » (survol, clic ou clavier)
  const [deplie, setDeplie] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [intro, setIntro] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('accueil');
  const [hover, setHover] = useState(null);
  const [menu, setMenu] = useState(null);
  const menuTimer = useRef();
  const [mark, setMark] = useState({ left: 0, width: 0, visible: false });
  const linkRefs = useRef({});
  const navRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const lastY = useRef(0);
  const pause = useRef();

  // Fin de l'ouverture de l'accueil (agrandissement de la photo). Avant ce point,
  // la barre reste cachée ; ensuite, tous les seuils se comptent à partir de là.
  const introEnd = () => {
    if (location.pathname !== '/') return 0;
    const el = document.getElementById('top');
    if (!el || el.offsetHeight <= window.innerHeight * 1.2) return 0;
    return el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.85;
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY - introEnd();
      const down = window.scrollY > lastY.current + 2;
      const up = window.scrollY < lastY.current - 2;
      lastY.current = window.scrollY;
      clearTimeout(pause.current);
      if (y < 0) { setIntro(true); setScrolled(false); setCompact(false); return; }
      setIntro(false);
      setScrolled(y > 10);
      setCompact(y > 140);
      if (down && y > 320) setHidden(true);
      if (up || y <= 320) setHidden(false);
      pause.current = setTimeout(() => setHidden(false), 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearTimeout(pause.current);
    };
  }, [location.pathname]);

  // Section visible à l'écran : met à jour le lien actif (page d'accueil seulement).
  useEffect(() => {
    if (location.pathname !== '/') { setActive(location.pathname === '/appels' ? 'appels' : ''); return; }
    const ids = navLinks.filter((l) => l.hash).map((l) => l.hash);
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = 'top';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      const link = navLinks.find((l) => l.hash === current);
      if (link) setActive(link.id);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // Le trait orange glisse sous le lien survolé, sinon sous le lien actif.
  useLayoutEffect(() => {
    const id = hover ?? active;
    const el = linkRefs.current[id];
    const nav = navRef.current;
    if (!el || !nav) { setMark((m) => ({ ...m, visible: false })); return; }
    const a = el.getBoundingClientRect(), b = nav.getBoundingClientRect();
    setMark({ left: a.left - b.left + 12, width: a.width - 24, visible: true });
  }, [hover, active, compact, open, deplie]);

  const go = (e, l) => {
    setActive(l.id);
    if (!l.hash) return;
    e.preventDefault();
    setOpen(false);
    const scroll = () => {
      if (l.hash === 'top') window.scrollTo({ top: introEnd() + 2, behavior: 'smooth' });
      else document.getElementById(l.hash)?.scrollIntoView({ behavior: 'smooth' });
    };
    if (location.pathname !== '/') { navigate('/'); setTimeout(scroll, 60); } else scroll();
  };

  // Menus déroulants : s'ouvrent au survol ou au clavier, se ferment en sortant ou avec Échap.
  const openMenu = (id) => { clearTimeout(menuTimer.current); setMenu(navMenus[id] ? id : null); };
  const closeMenu = (delay = 140) => { clearTimeout(menuTimer.current); menuTimer.current = setTimeout(() => setMenu(null), delay); };
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenu(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => { if (hidden || intro || (compact && !deplie)) setMenu(null); }, [hidden, intro, compact, deplie]);
  useEffect(() => { if (!compact || hidden) setDeplie(false); }, [compact, hidden]);

  const small = compact && !open && !deplie;

  return (
    <header
      onMouseLeave={() => setDeplie(false)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDeplie(false); }}
      className={`fixed inset-x-0 top-0 z-50 px-6 transition-[transform,opacity,padding] duration-[400ms] ease-[cubic-bezier(.2,.8,.2,1)] ${scrolled ? 'is-scrolled pt-2.5' : 'pt-5'} ${(hidden || intro) && !open ? 'pointer-events-none -translate-y-[130%] opacity-0' : ''}`}>
      <div className={`nav-glass mx-auto flex items-center justify-between gap-3 rounded-[14px] py-1.5 pl-2 pr-1.5 ${small ? 'max-w-[280px]' : 'max-w-[1120px]'}`}>
        <Link to="/" aria-label="OIJD, section Côte d'Ivoire, accueil" className="flex shrink-0 items-center gap-2.5 pr-1.5">
          <span className="flex size-10 items-center justify-center rounded-[10px] bg-white">
            <img src="/images/emblem-oijd.png" alt="" className="w-7" />
          </span>
          {!small && (
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-extrabold tracking-tight">OIJD</span>
              <span className="whitespace-nowrap text-[9.7px] font-medium text-brume-claire">Section Côte d'Ivoire</span>
            </span>
          )}
        </Link>

        {small ? (
          <div className="flex items-center gap-1">
            <a href="/" onClick={(e) => go(e, navLinks[0])} className="nav-link px-4 text-[13px] font-semibold text-white" aria-current="page">
              Accueil<span className="nav-mark" aria-hidden="true" />
            </a>
            <button
              type="button"
              aria-label="Afficher tout le menu"
              aria-expanded="false"
              onMouseEnter={() => setDeplie(true)}
              onClick={() => setDeplie(true)}
              className="flex size-9 items-center justify-center rounded-[10px] border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
            </button>
          </div>
        ) : (
          <>
            <nav ref={navRef} aria-label="Navigation principale" className="relative hidden items-center min-[1100px]:flex" onMouseLeave={() => { setHover(null); closeMenu(); }}>
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  ref={(el) => { linkRefs.current[l.id] = el; }}
                  href={l.hash ? (l.hash === 'top' ? '/' : `/#${l.hash}`) : l.to}
                  onClick={(e) => { if (!l.hash) { e.preventDefault(); setActive(l.id); navigate(l.to); } else go(e, l); }}
                  onMouseEnter={() => { setHover(l.id); openMenu(l.id); }}
                  onFocus={() => { setHover(l.id); openMenu(l.id); }}
                  aria-expanded={l.menu ? menu === l.id : undefined}
                  aria-controls={l.menu ? `menu-${l.id}` : undefined}
                  onBlur={() => setHover(null)}
                  aria-current={active === l.id ? 'page' : undefined}
                  className="nav-link"
                >
                  {l.label}
                  {l.menu && <Chevron />}
                </a>
              ))}
              <span aria-hidden="true" className="nav-slider" style={{ transform: `translateX(${mark.left}px)`, width: mark.width, opacity: mark.visible ? 1 : 0 }} />
            </nav>
            <div className="flex items-center gap-1">
              <button type="button" aria-label="Langue : français" className="nav-link hidden text-[11.4px] font-semibold text-white min-[1100px]:flex">
                FR <Chevron />
              </button>
              <Link to={espace.to} className="nav-link hidden text-[11.4px] font-semibold text-white min-[1100px]:flex">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" /></svg>
                {espace.label}
              </Link>
              <Link to="/candidature" className="group flex items-center gap-2 whitespace-nowrap rounded-[10px] bg-flamme-texte px-4 py-2.5 text-[11.9px] font-bold text-white transition-colors hover:bg-[#A84800]">
                Nous rejoindre
                <svg className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </Link>
              <button
                type="button"
                aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="flex size-10 items-center justify-center rounded-[10px] border border-white/20 bg-white/10 min-[1100px]:hidden"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d={open ? 'M6 6l12 12M18 6L6 18' : 'M5 9h14M5 15h14'} /></svg>
              </button>
            </div>
          </>
        )}
      </div>

      {/* Panneaux déroulants (grand écran) */}
      {!small && Object.entries(navMenus).map(([id, m]) => (
        <MegaMenu key={id} id={id} m={m} isOpen={menu === id} onEnter={() => openMenu(id)} onLeave={() => closeMenu()} onPick={(e, l) => { setMenu(null); if (l.hash) go(e, { id, hash: l.hash }); else { e.preventDefault(); navigate(l.to); } }} />
      ))}

      {open && (
        <nav aria-label="Menu mobile" className="nav-menu mx-auto mt-2.5 max-w-[520px] rounded-[16px] p-2 min-[1100px]:hidden">
          {[...navLinks, { id: 'membre', label: espace.label, to: espace.to }].map((l) => (
            <a key={l.id} href={l.hash ? `/#${l.hash}` : l.to} onClick={(e) => { if (l.hash) go(e, l); else { e.preventDefault(); setOpen(false); navigate(l.to); } }} className="block rounded-[12px] px-5 py-3.5 text-[15px] font-semibold hover:bg-white/10">{l.label}</a>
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
      className={`drop absolute inset-x-6 top-full mx-auto hidden max-w-[1120px] pt-2.5 min-[1100px]:block ${isOpen ? 'is-open' : ''}`}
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
