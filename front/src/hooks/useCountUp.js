import { useEffect, useRef, useState } from 'react';
import useReducedMotion from './useReducedMotion.js';

/**
 * Compte de 0 jusqu'à la valeur quand l'élément entre à l'écran.
 * Accepte « 320+ » : le nombre s'anime, le suffixe reste.
 */
export default function useCountUp(valeur, duree = 1600) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const m = String(valeur).match(/^(\d+)(.*)$/);
  const cible = m ? Number(m[1]) : 0;
  const suffixe = m ? m[2] : '';
  const [n, setN] = useState(reduce || !m ? cible : 0);

  useEffect(() => {
    if (reduce || !m) { setN(cible); return; }
    const el = ref.current;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duree);
        setN(Math.round(cible * (1 - Math.pow(1 - p, 4))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    if (el) io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [cible, duree, reduce]); // eslint-disable-line react-hooks/exhaustive-deps

  return [ref, m ? `${n}${suffixe}` : valeur];
}
