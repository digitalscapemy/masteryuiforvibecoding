import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Butang berkumpul membentuk muka beruang. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
/** Kanvas 4K deterministik; lapisan pegun bg dilukis sekali sahaja. */
const stage = (bg: ((c: C) => void) | null, draw: (c: C, t: number) => void): React.FC => {
  let still: HTMLCanvasElement | null = null;
  return () => {
    const t = useT() % 1, ref = React.useRef<HTMLCanvasElement>(null);
    React.useLayoutEffect(() => {
      const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
      if (bg && !still) { const [e, g] = mk(W * 2, H * 2); g.scale(2, 2); g.lineCap = g.lineJoin = 'round'; bg(g); still = e; }
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (still) c.drawImage(still, 0, 0); else c.clearRect(0, 0, W * 2, H * 2);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = c.lineJoin = 'round';
      draw(c, t);
    });
    return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
  };
};

const bg = (c: C) => { c.fillStyle = '#ece0cc'; c.fillRect(0, 0, W, H); for (let i = 0; i < 480; i++) ln(c, i * 4, 0, i * 4, H, i % 2 ? '#ffffff40' : '#a8906a24', 2); for (let i = 0; i < 270; i++) ln(c, 0, i * 4, W, i * 4, i % 2 ? '#ffffff34' : '#a8906a24', 2); nz(c, 0.13, 5, 2); c.fillStyle = lg(c, 0, 0, W, H, '#ffffff33', '#ffffff00', '#8a6a4a33'); c.fillRect(0, 0, W, H); };
const QB = ['#8a5a3c', '#a8704a', '#c48e62', '#74482e', '#b87e56'], QC = ['#f4dcc0', '#fbeedd', '#e8c8a4'], QR = ['#e08a98', '#f0acb4', '#c86a7c'];
const SPB: Record<string, HTMLCanvasElement> = {};
const but = (q: string, k: number) => { const id = q + k; if (SPB[id]) return SPB[id]; const [e, c] = mk(200, 200); SPB[id] = e; c.translate(100, 100); c.lineCap = 'round'; el(c, 7, 11, 82, 82, '#4a301a22'); el(c, 4, 7, 82, 82, '#4a301a44'); el(c, 0, 0, 82, 82, lg(c, -70, -70, 70, 70, mix(q, '#ffffff', 0.5), q, mix(q, '#3a1a10', 0.35))); el(c, 0, 0, 62, 62, lg(c, -50, -50, 50, 50, mix(q, '#3a1a10', 0.3), q, mix(q, '#ffffff', 0.35))); el(c, 0, 0, 55, 55, q); if (k === 1) for (let i = 0; i < 20; i++) el(c, Math.cos(i * TAU / 20) * 72, Math.sin(i * TAU / 20) * 72, 4, 4, mix(q, '#ffffff', 0.5)); const h = k === 2 ? [[-15, 0], [15, 0]] : [[-15, -15], [15, -15], [-15, 15], [15, 15]]; h.forEach(([x, y]) => { el(c, x + 1, y + 2, 8.6, 8.6, mix(q, '#ffffff', 0.4)); el(c, x, y, 8, 8, '#3a2014'); }); const th = k === 0 ? '#f4e4d0' : '#f0acb4'; if (k === 2) ln(c, -15, 0, 15, 0, th, 6); else { ln(c, -15, -15, 15, 15, th, 5); ln(c, 15, -15, -15, 15, th, 5); } at(c, -40, -46, -0.7, 1, () => el(c, 0, 0, 22, 7, '#ffffff99')); return e; };
const BT = (() => { const o: {x: number; y: number; r: number; q: string; k: number; sx: number; sy: number; p: number}[] = [], X = 720, Y = 570, rg0 = mulberry32(12), zone = (x: number, y: number) => { const e1 = Math.hypot(x - (X - 318), y - (Y - 335)), e2 = Math.hypot(x - (X + 318), y - (Y - 335)); if (Math.hypot((x - X) / 200, (y - Y - 120) / 150) < 1) return 'm'; if (Math.hypot((x - X) / 390, (y - Y) / 360) < 1) return 'b'; if (Math.min(e1, e2) < 74) return 'r'; if (Math.min(e1, e2) < 142) return 'b'; return ''; }; for (let tr = 0; tr < 60000 && o.length < 520; tr++) { const x = X - 440 + rg0() * 880, y = Y - 440 + rg0() * 820, z = zone(x, y); if (!z) continue; const mx = tr < 5000 ? 44 : tr < 14000 ? 31 : tr < 30000 ? 21 : 13; let r = mx; const spec = [[X - 150, Y - 60, 52], [X + 150, Y - 60, 52], [X, Y + 54, 62], [X - 230, Y + 76, 46], [X + 230, Y + 76, 46]]; let ok = true; for (const [a, b, d] of spec) if (Math.hypot(a - x, b - y) < d + r + 2) ok = false; if (!ok) continue; for (const q of o) if (Math.hypot(q.x - x, q.y - y) < q.r + r + 1) { ok = false; break; } if (!ok) continue; const S0 = z === 'm' ? QC : z === 'r' ? QR : QB, a = rg0() * TAU, D = 860 + rg0() * 560; o.push({x, y, r, q: S0[Math.floor(rg0() * S0.length)], k: Math.floor(rg0() * 3), sx: X + Math.cos(a) * D * 1.3, sy: Y + Math.sin(a) * D, p: rg0()}); } [[X - 150, Y - 60, 50, '#2f1e18', 0], [X + 150, Y - 60, 50, '#2f1e18', 0], [X, Y + 54, 60, '#4a2c20', 1], [X - 230, Y + 76, 44, '#f0acb4', 1], [X + 230, Y + 76, 44, '#f0acb4', 1]].forEach(([x, y, r, q, k], i) => o.push({x: x as number, y: y as number, r: r as number, q: q as string, k: k as number, sx: [-160, 2080, 720, -160, 2080][i], sy: [200, 200, 1260, 900, 900][i], p: 0.9})); return o; })();
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.5);
  BT.forEach((b) => { const s = 0.02 + b.p * 0.2, e = 0.72 + (1 - b.p) * 0.12, g = ss(s, s + 0.2, t) * (1 - ss(e - 0.02, e + 0.14, t)), w = Math.sin(PI * g), x = lp(b.sx, b.x, g) + w * 120 * Math.cos(b.p * 20), y = lp(b.sy, b.y, g) + w * 120 * Math.sin(b.p * 20); if (x < -90 || x > 2010 || y < -90 || y > 1170) return; const im = but(b.q, b.k), R = b.r / 82 * 100 * (1 + 0.3 * w), a = (1 - g) * (6 + b.p * 8) + b.p * 9; if (w > 0.02) el(c, x + 26 * w, y + 40 * w, b.r, b.r, al('#4a301a', 0.18)); at(c, x, y, a, 1, () => c.drawImage(im, -R, -R, R * 2, R * 2)); }); const sm = ss(0.46, 0.54, t) * (1 - ss(0.68, 0.72, t)); if (sm > 0) { c.setLineDash([17, 11]); const p = (d: number) => `M720 ${642}V${664}Q${720 + d * 30 * sm} ${700} ${720 + d * 76 * sm} ${676}`; [-1, 1].forEach((d) => { c.globalAlpha = sm; P(c, p(d), null, '#c8485c', 9); c.globalAlpha = 1; }); c.setLineDash([]); } [[1600, 860, '#e08a98'], [1740, 940, '#a8704a']].forEach(([x, y, q], i) => at(c, x as number, y as number, i * 0.5 - 0.2, 1, () => { el(c, 12, 18, 66, 50, '#4a301a33'); rr(c, -34, -62, 68, 124, 6, q as string); for (let k = 0; k < 12; k++) ln(c, -34, -54 + k * 10 + wave(t, 1, k * 0.1), 34, -50 + k * 10, mix(q as string, k % 2 ? '#ffffff' : '#3a1a10', 0.24), 4); rr(c, -44, -78, 88, 20, 8, '#e0bc8c'); rr(c, -44, 58, 88, 20, 8, '#c89a64'); })); P(c, `M1560 880C1480 ${820 + 20 * wave(t, 1)} 1440 ${960 + 16 * wave(t, 1, 0.3)} 1320 ${1000 + 10 * wave(t, 1)}S1160 1010 1100 1100`, null, '#4a301a22', 7); P(c, `M1560 874C1480 ${814 + 20 * wave(t, 1)} 1440 ${954 + 16 * wave(t, 1, 0.3)} 1320 ${994 + 10 * wave(t, 1)}S1160 1004 1100 1094`, null, '#e08a98', 5);
};
export const C0788ButtonBear: React.FC = stage(bg, draw);
