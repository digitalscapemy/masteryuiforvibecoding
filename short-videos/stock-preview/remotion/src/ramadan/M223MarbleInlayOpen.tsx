import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {css, Ctx, Cv, mixc, P2, pol, poly, rgb, smooth, starPts, trace} from './M201CompassConstruct';

/** Lantai marmar: 16 kepingan inlay bergeser keluar seperti iris, mendedahkan medalion emas, kemudian tutup. */
const C: P2 = [770, 548];
const marble = (seed: number, base: string, vein: string, n: number, wd: number) => {
  const c = document.createElement('canvas'); c.width = 1400; c.height = 1400; const g = c.getContext('2d')!, r = mulberry32(seed); g.fillStyle = base; g.fillRect(0, 0, 1400, 1400);
  for (let i = 0; i < 40; i++) { const x = r() * 1400, y = r() * 1400, R = 120 + r() * 300, l = g.createRadialGradient(x, y, 0, x, y, R), k = r() > 0.5; l.addColorStop(0, k ? 'rgba(255,255,255,0.16)' : css(rgb(vein), 0.13)); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, 1400, 1400); }
  for (let i = 0; i < n; i++) { let x = r() * 1400, y = r() * 1400, a = 0.7 + (r() - 0.5) * 1.1; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 60; k++) { a += (r() - 0.5) * 0.6; a += (0.75 - a) * 0.08; x += Math.cos(a) * 17; y += Math.sin(a) * 17; g.lineTo(x, y); } g.strokeStyle = css(rgb(vein), 0.12 + r() * 0.36); g.lineWidth = wd * (0.4 + r() ** 3 * 4); g.stroke(); }
  return c;
};
const useMarble = () => useMemo(() => [marble(1, '#f1ede6', '#9b948c', 60, 1.6), marble(2, '#14543f', '#8fd0ae', 70, 1.2), marble(3, '#7e2f2b', '#e8b8a0', 60, 1.2), marble(4, '#23262c', '#b9b2a4', 34, 1.2)], []);
type Pc = {p: P2[]; m: number; a: number; d: number; w: number};
const PCS: Pc[] = (() => { const o: Pc[] = [], S = TAU / 8;
  for (let i = 0; i < 8; i++) { const a = i * S - TAU / 4; o.push({p: [pol(0, a), pol(158, a - S / 2), pol(300, a), pol(158, a + S / 2)], m: i % 2 ? 1 : 2, a, d: 150, w: 0}); }
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) * S - TAU / 4; o.push({p: [pol(158, a), pol(300, a + S / 2), pol(392, a), pol(300, a - S / 2)], m: 0, a, d: 96, w: 0.08}); } return o; })();
const Base: React.FC<{m: HTMLCanvasElement[]}> = React.memo(({m}) => <canvas width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} ref={(el) => {
  if (!el) return; const g = el.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#bdb6aa'; g.fillRect(0, 0, W, H); const r = mulberry32(5);
  const slab = (p: P2[], k: number, sx: number, sy: number, rt: number) => { g.save(); g.beginPath(); trace(g, p); g.clip(); g.translate(sx, sy); g.rotate(rt); g.drawImage(m[k], -700, -700); g.restore(); poly(g, p, undefined, 'rgba(60,50,40,0.5)', 2); };
  const Z = 330; for (let j = -1; j < 5; j++) for (let i = -1; i < 7; i++) { const x = C[0] - Z / 2 + (i - 2) * Z, y = C[1] - Z / 2 + (j - 1) * Z; slab([[x, y], [x + Z, y], [x + Z, y + Z], [x, y + Z]], 0, x + r() * 200, y + r() * 200, Math.floor(r() * 4) * 1.57); }
  for (let j = -1; j < 5; j++) for (let i = -1; i < 7; i++) { const x = C[0] - Z / 2 + (i - 2) * Z, y = C[1] - Z / 2 + (j - 1) * Z; slab(starPts(4, 40, 28.3, 0, x, y), 1, x, y, 1); }
  // cincin bingkai medalion
  for (const [R, k] of [[506, 1], [478, 0], [464, 3], [452, 0]]) slab(Array.from({length: 96}, (_, i) => pol(R, (i * TAU) / 96, ...C)), k, C[0], C[1], R);
}} />);
const draw = (m: HTMLCanvasElement[]) => (g: Ctx, t: number) => {
  const open = (w: number) => smooth(0.5 + 0.62 * wave(t - w, 1, 0.12));
  // medalion emas di bawah
  g.save(); g.beginPath(); g.arc(...C, 440, 0, TAU); g.clip(); const gd = g.createConicGradient(t * TAU, ...C); for (let i = 0; i <= 16; i++) gd.addColorStop(i / 16, i % 2 ? '#8f5c14' : i % 4 ? '#e9b948' : '#fff0b4'); g.fillStyle = gd; g.fillRect(C[0] - 440, C[1] - 440, 880, 880);
  for (let q = 0; q < 6; q++) { const R = 420 - q * 66; poly(g, starPts(16, R, R * 0.8, (q % 2 ? 1 : -1) * ((t * TAU) / 16), ...C), q % 2 ? 'rgba(255,226,140,0.5)' : 'rgba(130,78,12,0.42)', 'rgba(90,48,4,0.55)', 2); }
  g.beginPath(); g.arc(...C, 46, 0, TAU); g.fillStyle = '#fff3c4'; g.fill(); const sh = g.createRadialGradient(...C, 300, ...C, 440); sh.addColorStop(0, 'rgba(40,16,0,0)'); sh.addColorStop(1, 'rgba(40,16,0,0.7)'); g.fillStyle = sh; g.fillRect(C[0] - 440, C[1] - 440, 880, 880); g.restore();
  // kepingan (disembunyi di bawah bingkai bila keluar)
  g.save(); g.beginPath(); g.arc(...C, 446, 0, TAU); g.clip();
  const parts = [...PCS.slice(8), ...PCS.slice(0, 8)];
  for (const q of parts) {
    const o = open(q.w), dx = Math.cos(q.a) * q.d * o, dy = Math.sin(q.a) * q.d * o, P = q.p.map(([x, y]) => [C[0] + x + dx, C[1] + y + dy] as P2);
    for (const s of [6, 13, 20]) poly(g, P.map(([x, y]) => [x + s * (0.3 + o), y + s * 1.2 * (0.3 + o)] as P2), 'rgba(30,12,0,0.17)');
    g.save(); g.beginPath(); trace(g, P); g.clip(); g.translate(C[0] + dx + q.p[2][0] * 0.7, C[1] + dy + q.p[2][1] * 0.7); g.rotate(q.a * 1.7); g.drawImage(m[q.m], -700, -700); g.restore();
    P.forEach((a, i) => { const b = P[(i + 1) % 4], cx = (P[0][0] + P[2][0]) / 2, cy = (P[0][1] + P[2][1]) / 2, mx = (a[0] + b[0]) / 2 - cx, my = (a[1] + b[1]) / 2 - cy, l = -(mx + my) / (Math.hypot(mx, my) * 1.42); g.strokeStyle = l > 0 ? css(mixc([200, 200, 200], [255, 255, 255], l), 0.35 + 0.5 * l) : `rgba(20,8,0,${0.2 - 0.4 * l})`; g.lineWidth = 3.4; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); });
  }
  g.restore(); g.beginPath(); g.arc(...C, 446, 0, TAU); g.strokeStyle = '#c99a3a'; g.lineWidth = 9; g.stroke(); g.strokeStyle = '#fff0c0'; g.lineWidth = 2.4; g.stroke();
  // kilat lantai
  const x = 1500 + 200 * wave(t, 1), l = g.createLinearGradient(x - 500, 0, x + 300, 500); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(0.5, 'rgba(255,252,240,0.42)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, W, H);
};
export const M223MarbleInlayOpen: React.FC = () => {
  const m = useMarble(), d = useMemo(() => draw(m), [m]);
  return <AbsoluteFill><Base m={m} /><Cv draw={d} /><AbsoluteFill style={{background: 'radial-gradient(circle at 42% 40%, rgba(255,240,210,0.1) 0%, rgba(0,0,0,0) 50%, rgba(50,34,20,0.36) 110%)'}} /></AbsoluteFill>;
};
