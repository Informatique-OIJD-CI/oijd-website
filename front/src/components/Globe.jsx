import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { LAND } from '../data/land.js';
import useReducedMotion from '../hooks/useReducedMotion.js';

/**
 * Globe 3D en pointillés, dessiné sur un canvas (projection orthographique).
 * Glisser pour le tourner ; ref.focus(i) l'oriente vers un lieu.
 */
const Globe = forwardRef(function Globe({ lieux, actif = 0 }, ref) {
  const canvas = useRef(null);
  const rot = useRef({ lon: 4, lat: -12 });
  const target = useRef(null);
  const drag = useRef(null);
  const reduce = useReducedMotion();
  const pts = useRef(LAND.split(';').map((p) => p.split(',').map(Number)));
  const actifRef = useRef(actif);
  actifRef.current = actif;

  useImperativeHandle(ref, () => ({
    focus(i) {
      const p = lieux[i];
      if (p) target.current = { lon: p.lon, lat: Math.max(-50, Math.min(50, p.lat)) };
    },
  }));

  useEffect(() => {
    const c = canvas.current;
    const g = c.getContext('2d');
    let raf;

    const proj = (lat, lon) => {
      const r = Math.PI / 180, l0 = rot.current.lon * r, p0 = -rot.current.lat * r, la = lat * r, lo = lon * r;
      return [
        Math.cos(la) * Math.sin(lo - l0),
        Math.cos(p0) * Math.sin(la) - Math.sin(p0) * Math.cos(la) * Math.cos(lo - l0),
        Math.sin(p0) * Math.sin(la) + Math.cos(p0) * Math.cos(la) * Math.cos(lo - l0),
      ];
    };

    const draw = (t) => {
      const W = c.width, R = W * 0.44, cx = W / 2, cy = W / 2;
      g.clearRect(0, 0, W, W);
      const grd = g.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      grd.addColorStop(0, '#1F4826');
      grd.addColorStop(1, '#0B1C0E');
      g.fillStyle = grd;
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 2; g.stroke();

      for (const [la, lo] of pts.current) {
        const [x, y, z] = proj(la, lo);
        if (z < 0) continue;
        g.fillStyle = `rgba(200,212,197,${(0.25 + 0.6 * z).toFixed(2)})`;
        g.beginPath(); g.arc(cx + x * R, cy - y * R, 3.4, 0, Math.PI * 2); g.fill();
      }

      const home = lieux[0];
      lieux.slice(1).forEach((p) => {
        const a = proj(home.lat, home.lon), b = proj(p.lat, p.lon);
        if (a[2] < 0 && b[2] < 0) return;
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, mz = (a[2] + b[2]) / 2, k = 1.35 / Math.hypot(mx, my, mz);
        g.strokeStyle = 'rgba(254,135,0,0.85)'; g.lineWidth = 3; g.setLineDash([10, 12]); g.lineDashOffset = reduce ? 0 : -t * 30;
        g.beginPath(); g.moveTo(cx + a[0] * R, cy - a[1] * R); g.quadraticCurveTo(cx + mx * k * R, cy - my * k * R, cx + b[0] * R, cy - b[1] * R); g.stroke();
        g.setLineDash([]);
      });

      lieux.forEach((p, i) => {
        const [x, y, z] = proj(p.lat, p.lon);
        if (z < 0.05) return;
        const px = cx + x * R, py = cy - y * R, col = p.section ? '#FD6F00' : '#FFFFFF';
        const pulse = reduce ? 0 : (t * 0.8 + i * 0.5) % 1;
        g.strokeStyle = col; g.globalAlpha = 1 - pulse; g.lineWidth = 3;
        g.beginPath(); g.arc(px, py, 10 + pulse * 34, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1;
        g.fillStyle = col; g.beginPath(); g.arc(px, py, i === actifRef.current ? 13 : 10, 0, Math.PI * 2); g.fill();
        g.font = '600 30px Inter, sans-serif'; g.fillStyle = '#FFFFFF'; g.fillText(p.nom, px + 22, py + 10);
      });
    };

    const loop = (ms) => {
      const tg = target.current;
      if (tg) {
        const d = ((tg.lon - rot.current.lon + 540) % 360) - 180;
        rot.current.lon += d * 0.08;
        rot.current.lat += (tg.lat - rot.current.lat) * 0.08;
        if (Math.abs(d) < 0.2) target.current = null;
      } else if (!reduce && !drag.current) {
        rot.current.lon += 0.06;
      }
      draw(ms / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const down = (e) => { drag.current = { x: e.clientX, y: e.clientY, ...rot.current }; target.current = null; c.setPointerCapture(e.pointerId); };
    const move = (e) => {
      const d = drag.current; if (!d) return;
      rot.current.lon = d.lon - (e.clientX - d.x) * 0.35;
      rot.current.lat = Math.max(-60, Math.min(60, d.lat + (e.clientY - d.y) * 0.3));
    };
    const up = () => { drag.current = null; };
    c.addEventListener('pointerdown', down);
    c.addEventListener('pointermove', move);
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    return () => {
      cancelAnimationFrame(raf);
      c.removeEventListener('pointerdown', down);
      c.removeEventListener('pointermove', move);
      c.removeEventListener('pointerup', up);
      c.removeEventListener('pointercancel', up);
    };
  }, [lieux, reduce]);

  return (
    <canvas
      ref={canvas}
      width={1120}
      height={1120}
      role="img"
      aria-label="Globe interactif des pays où l'OIJD agit"
      className="aspect-square w-[min(560px,100%)] cursor-grab touch-none active:cursor-grabbing"
    />
  );
});

export default Globe;
