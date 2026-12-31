import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {css, Ctx, Cv, Grain, mixc, P2, P3, poly, rgb} from './M201CompassConstruct';

/** Kaca patri abstrak: 58 sel Voronoi bernafas mengelilingi satu sel besar yang tenang. */
const Q: P2 = [820, 540];
const SITES = (() => {
  const r = mulberry32(52), o: {x: number; y: number; a: number; k: number; ph: number; s: number}[] = [{x: Q[0], y: Q[1], a: 26, k: 1, ph: 0.2, s: 0.5}];
  let guard = 0; while (o.length < 58 && guard++ < 9000) { const x = -120 + r() * (W + 240), y = -120 + r() * (H + 240); if (Math.hypot((x - Q[0]) / 1.35, y - Q[1]) < 560 || o.slice(1).some((q) => Math.hypot(q.x - x, q.y - y) < 142)) continue; o.push({x, y, a: 22 + r() * 34, k: r() > 0.5 ? 1 : -1, ph: r(), s: r()}); }
  return o;
})();
const COL = ['#ffe3a1', '#ffb93d', '#f08a24', '#c94b2b', '#1c7f8c', '#0d5a70', '#0a3c56'].map(rgb);
const ramp = (x: number): P3 => { const s = Math.min(5.999, Math.max(0, x * 6)), i = Math.floor(s); return mixc(COL[i], COL[i + 1], s - i); };
const draw = (g: Ctx, t: number) => {
  g.fillStyle = '#17110f'; g.fillRect(0, 0, W, H);
  const P = SITES.map((s) => [s.x + s.a * wave(t, s.k, s.ph), s.y + s.a * wave(t, 1, s.ph + 0.25)] as P2);
  P.forEach((p, i) => {
    let c: P2[] = [[-200, -200], [W + 200, -200], [W + 200, H + 200], [-200, H + 200]];
    P.forEach((q, j) => {
      if (i === j) return; const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = q[0] - p[0], ny = q[1] - p[1], f = (v: P2) => (v[0] - mx) * nx + (v[1] - my) * ny, o: P2[] = [];
      c.forEach((a, k) => { const b = c[(k + 1) % c.length], fa = f(a), fb = f(b); if (fa <= 0) o.push(a); if (fa <= 0 !== fb <= 0) { const u = fa / (fa - fb); o.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } }); c = o;
    });
    if (c.length < 3) return;
    const s = SITES[i], big = i === 0, d = Math.hypot(p[0] - Q[0], p[1] - Q[1]) / 1250, lum = 0.5 + 0.5 * wave(t, 1, -p[0] / 1900 + p[1] / 2600), base = big ? rgb('#fff1cf') : ramp(Math.min(1, Math.max(0, d * 1.05 - 0.3 + (s.s - 0.5) * 0.46))), R = big ? 640 : 330;
    const gr = g.createRadialGradient(p[0] - R * 0.25, p[1] - R * 0.3, 4, p[0], p[1], R); gr.addColorStop(0, css(mixc(base, [255, 255, 250], big ? 0.6 : 0.26 + 0.4 * lum))); gr.addColorStop(0.55, css(base)); gr.addColorStop(1, css(mixc(base, [20, 14, 20], big ? 0.12 : 0.34)));
    poly(g, c, gr);
    // urat kaca + kilau
    g.save(); g.beginPath(); c.forEach((v, k) => (k ? g.lineTo(...v) : g.moveTo(...v))); g.clip(); const an = s.s * 3; g.translate(...p); g.rotate(an);
    for (let k = -6; k < 7; k++) { g.strokeStyle = k % 2 ? 'rgba(255,255,255,0.13)' : 'rgba(40,10,0,0.07)'; g.lineWidth = 5 + ((k * k) % 5) * 3; g.beginPath(); g.moveTo(-R * 2, k * R * 0.22); g.bezierCurveTo(-R * 0.4, k * R * 0.22 + 26, R * 0.3, k * R * 0.22 - 30, R * 2, k * R * 0.22 + 8); g.stroke(); }
    g.restore();
    g.save(); g.beginPath(); c.forEach((v, k) => (k ? g.lineTo(...v) : g.moveTo(...v))); g.closePath(); g.clip(); g.lineJoin = 'round'; g.lineWidth = 34; g.strokeStyle = css(mixc(base, [30, 10, 10], 0.6), 0.28); g.stroke(); g.restore();
    g.lineJoin = 'round'; g.beginPath(); c.forEach((v, k) => (k ? g.lineTo(...v) : g.moveTo(...v))); g.closePath(); g.lineWidth = 15; g.strokeStyle = '#1c1614'; g.stroke(); g.lineWidth = 3; g.strokeStyle = 'rgba(214,186,150,0.42)'; g.stroke();
    // butang timah di bucu
    c.forEach((v) => { g.beginPath(); g.arc(...v, 10, 0, TAU); g.fillStyle = '#241c19'; g.fill(); g.beginPath(); g.arc(v[0] - 2, v[1] - 3, 4, 0, TAU); g.fillStyle = 'rgba(226,200,168,0.5)'; g.fill(); });
  });
};
export const M214VoronoiGlass: React.FC = () => (
  <AbsoluteFill><Cv draw={draw} /><AbsoluteFill style={{background: 'radial-gradient(circle at 42% 44%, rgba(255,240,200,0.3) 0%, rgba(255,240,200,0) 45%, rgba(4,10,20,0.45) 112%)'}} /><Grain o={0.08} /></AbsoluteFill>
);
