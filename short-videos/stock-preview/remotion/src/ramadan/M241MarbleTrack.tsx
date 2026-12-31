import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W} from '../lib';
import {css, Ctx, Cv, mixc, P2, P3, pol, rgb} from './M201CompassConstruct';

/** Lapan guli kaca bergolek serentak dalam alur bintang {8/3} yang diukir pada papan walnut. */
const C: P2 = [700, 540], R = 430, RD = 62, NP = 1600;
const PATH: P2[] = (() => { // garis bintang dengan bucu bulat
  const v = Array.from({length: 8}, (_, i) => pol(R, (i * 3 * TAU) / 8 - TAU / 4, ...C)), o: P2[] = [];
  v.forEach((p, i) => { const a = v[(i + 7) % 8], b = v[(i + 1) % 8], q = (m: P2, k: number): P2 => { const d = Math.hypot(m[0] - p[0], m[1] - p[1]); return [p[0] + ((m[0] - p[0]) * k) / d, p[1] + ((m[1] - p[1]) * k) / d]; }, s = q(a, RD), e = q(b, RD); for (let k = 0; k <= 14; k++) { const u = k / 14, w = 1 - u; o.push([w * w * s[0] + 2 * w * u * p[0] + u * u * e[0], w * w * s[1] + 2 * w * u * p[1] + u * u * e[1]]); } }); return o;
})();
const LEN = (() => { const l = [0]; for (let i = 0; i < PATH.length; i++) { const a = PATH[i], b = PATH[(i + 1) % PATH.length]; l.push(l[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); } return l; })(), TL = LEN[LEN.length - 1];
const at = (u: number): P2 => { const s = (((u % 1) + 1) % 1) * TL; let lo = 0, hi = LEN.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (LEN[m] <= s) lo = m; else hi = m; } const a = PATH[lo], b = PATH[(lo + 1) % PATH.length], k = (s - LEN[lo]) / (LEN[hi] - LEN[lo] || 1); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
const Board: React.FC = React.memo(() => <canvas width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} ref={(el) => {
  if (!el) return; const g = el.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); const r = mulberry32(41);
  const b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#8d5a36'); b.addColorStop(0.5, '#6d4226'); b.addColorStop(1, '#472815'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 260; i++) { const y0 = r() * H * 1.2 - 100, k = r(); g.beginPath(); for (let x = -20; x <= W + 20; x += 24) { const kn = 90 * Math.exp(-(((x - 1520) / 230) ** 2 + ((y0 - 330) / 170) ** 2)) * (y0 > 330 ? 1 : -1), y = y0 + 16 * Math.sin(x / 330 + y0 / 210) + 5 * Math.sin(x / 90 + y0 / 40) + kn; x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.strokeStyle = k > 0.6 ? `rgba(224,164,110,${0.08 + r() * 0.12})` : `rgba(40,18,8,${0.1 + r() * 0.22})`; g.lineWidth = 0.8 + r() * 3.4; g.stroke(); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = 'rgba(30,12,4,0.3)'; g.fillRect(r() * W, r() * H, 8 + r() * 26, 1.1); }
  const line = (w: number, c: string, dx: number, dy: number) => { g.beginPath(); PATH.forEach(([x, y], i) => (i ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy))); g.closePath(); g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); };
  // gelang bingkai ukiran
  for (const [q, w] of [[R + 58, 12], [R + 34, 5]]) for (const [d, c] of [[2.4, 'rgba(255,214,160,0.5)'], [-1.8, 'rgba(24,8,0,0.75)'], [0, '#4c2a15']] as const) { g.beginPath(); g.arc(C[0] + d, C[1] + d, q, 0, TAU); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
  line(47, 'rgba(255,218,166,0.55)', 2.6, 3); line(47, 'rgba(20,6,0,0.6)', -1.6, -2); line(44, '#4a2813', 0, 0); line(36, '#5b3319', 2, 2.6); line(26, '#6f4224', 4, 5); line(12, '#8a5732', 6, 7.4);
  for (let i = 0; i < 8; i++) { const p = pol(R * 0.2, (i * TAU) / 8, ...C); void p; } g.beginPath(); g.arc(...C, 20, 0, TAU); const m = g.createRadialGradient(C[0] - 6, C[1] - 7, 1, ...C, 20); m.addColorStop(0, '#fff2c0'); m.addColorStop(0.5, '#d49b3c'); m.addColorStop(1, '#6b430f'); g.fillStyle = m; g.fill();
}} />);
const MC = ['#1f7ae0', '#19b5a5', '#f0a020', '#e2453c', '#1f7ae0', '#19b5a5', '#f0a020', '#e2453c'].map(rgb);
const marble = (g: Ctx, p: P2, q: P2, c: P3, roll: number) => {
  const r = 25, an = Math.atan2(q[1] - p[1], q[0] - p[0]);
  g.beginPath(); g.ellipse(p[0] + 12, p[1] + 15, 27, 22, 0.7, 0, TAU); g.fillStyle = 'rgba(14,4,0,0.5)'; g.fill();
  const l = g.createRadialGradient(p[0] + 8, p[1] + 10, 2, p[0], p[1], r); l.addColorStop(0, css(mixc(c, [255, 255, 255], 0.5))); l.addColorStop(0.55, css(c)); l.addColorStop(1, css(mixc(c, [6, 6, 30], 0.62))); g.fillStyle = l; g.beginPath(); g.arc(...p, r, 0, TAU); g.fill();
  // pilin dalam guli ikut golekan
  g.save(); g.beginPath(); g.arc(...p, r - 2, 0, TAU); g.clip(); g.translate(...p); g.rotate(an); for (let k = 0; k < 3; k++) { const f = roll + (k * TAU) / 3, x = Math.sin(f) * r * 0.9, z = Math.cos(f); if (z < -0.2) continue; g.beginPath(); g.moveTo(x * 0.3, -r); g.quadraticCurveTo(x * 1.25, 0, x * 0.3, r); g.strokeStyle = `rgba(255,255,255,${0.16 + 0.5 * Math.max(0, z)})`; g.lineWidth = 5 * Math.max(0.25, z); g.stroke(); } g.restore();
  g.beginPath(); g.ellipse(p[0] - 9, p[1] - 11, 7, 4.4, -0.75, 0, TAU); g.fillStyle = 'rgba(255,255,255,0.95)'; g.fill(); g.beginPath(); g.arc(...p, r - 3, 0.3, 1.5); g.strokeStyle = 'rgba(255,240,214,0.55)'; g.lineWidth = 2.6; g.stroke();
};
const draw = (g: Ctx, t: number) => { for (let i = 0; i < 8; i++) { const u = (i + t * 4) / 8; marble(g, at(u), at(u + 0.001), MC[Math.floor(i) % 8], (t * 4 * TL) / 8 / 25 * (Math.round((TL * 4) / 8 / 25 / TAU) * TAU) / ((TL * 4) / 8 / 25)); } void NP; };
export const M241MarbleTrack: React.FC = () => <AbsoluteFill><Board /><Cv draw={draw} /><AbsoluteFill style={{background: 'radial-gradient(circle at 30% 26%, rgba(255,226,176,0.3) 0%, rgba(0,0,0,0) 48%, rgba(18,6,0,0.5) 112%)'}} /></AbsoluteFill>;
