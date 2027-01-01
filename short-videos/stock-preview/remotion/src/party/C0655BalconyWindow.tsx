import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Tingkap bertirai, kucing tidur, letupan di luar. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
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

const K = '#1b1a2e';
const bg = (c: C) => { c.fillStyle = '#1f5a4c'; c.fillRect(0, 0, W, H); for (let i = 0; i < 20; i++) rr(c, i * 104, 0, 46, H, 0, '#225f51'); rr(c, 0, 880, W, 200, 0, '#8a4a2c'); rr(c, 0, 868, W, 22, 0, '#c97a45', K, 7); };
const draw = (c: C, t: number) => {
  c.save(); c.beginPath(); c.rect(330, 120, 840, 640); c.clip(); c.fillStyle = lg(c, 0, 120, 0, 760, '#15123e', '#3a2470', '#8a3f7a'); c.fillRect(330, 120, 840, 640); const F: [number, number, number, number, string[]][] = [[560, 300, 190, 0, ['#ffb23f', '#ffe08a']], [900, 260, 220, 0.3, ['#ff5f7a', '#ffb0b8']], [740, 380, 160, 0.55, ['#4fe0c0', '#d0fff0']], [1040, 400, 150, 0.8, ['#8fa0ff', '#e0e4ff']]];
  F.forEach(([x, y, R, o, q], k) => { const u = fr(t * 2 - o) / 0.85; if (u > 1) return; const e = 1 - (1 - u) ** 3, fd = (1 - ss(0.55, 1, u)) * ss(0, 0.06, u); for (let L = 0; L < 3; L++) for (let i = 0; i < 14; i++) { const a = i * TAU / 14 + L * 0.22 + k, r0 = R * e * (0.45 + L * 0.27), l = 26 * (1 - u) + 6, X = x + Math.cos(a) * r0, Y = y + Math.sin(a) * r0 + 50 * u * u; ln(c, X, Y, X + Math.cos(a) * l, Y + Math.sin(a) * l, al(q[L % 2], fd), 9 - L * 1.5); } gl(c, x, y, R * 1.5, q[0], 0.3 * fd, false); });
  for (let i = 0; i < 12; i++) { const h = 90 + ((i * 67) % 150); rr(c, 320 + i * 74, 760 - h, 70, h + 10, 0, i % 2 ? '#1b1444' : '#241a58'); for (let a = 0; a < 2; a++) for (let b = 0; b < 5; b++) if (b * 34 < h - 30 && (i * 3 + a * 5 + b * 7) % 3) rr(c, 334 + i * 74 + a * 26, 774 - h + b * 34, 13, 16, 2, (i + b + a) % 4 ? '#ffcf6a' : '#5a4a9a'); } c.restore();
  rr(c, 318, 108, 864, 664, 8, null, K, 34); rr(c, 318, 108, 864, 664, 8, null, '#f3e3c4', 20); ln(c, 750, 120, 750, 760, K, 26); ln(c, 750, 120, 750, 760, '#f3e3c4', 13); ln(c, 330, 330, 1170, 330, K, 24); ln(c, 330, 330, 1170, 330, '#f3e3c4', 11); rr(c, 280, 766, 940, 44, 8, '#f3e3c4', K, 9);
  [-1, 1].forEach((s) => { const x0 = s < 0 ? 300 : 1200, p: number[][] = [], n = 7; const edge = (v: number) => x0 - s * (150 + 60 * Math.sin(v * 3 - TAU * 2 * t + (s > 0 ? 1 : 0)) * v + 40 * v * (1 + wave(t, 1, s * 0.1))); for (let i = 0; i <= 14; i++) p.push([edge(i / 14), 80 + i * 56]); const d = `M${x0 + s * 50} 70L${p.map((q) => q.join(' ')).join('L')}L${x0 + s * 50} 864Z`; P(c, d, '#ff8a3f', K, 9); for (let k = 1; k < 5; k++) { const u = k / 5; cv(c, p.map(([X, Y]) => [lp(x0 + s * 50, X, u), Y]), k % 2 ? '#e06a28' : '#ffab6a', 10); } void n; }); ln(c, 210, 74, 1290, 74, K, 24); ln(c, 210, 74, 1290, 74, '#c97a45', 12); [210, 1290].forEach((x) => el(c, x, 74, 20, 20, '#ffcf6a', K, 8));
  const br = 1 + 0.03 * wave(t, 3); at(c, 590, 768, 0, [1, br], () => { const tw = 12 * wave(t, 2); P(c, `M130 -30C220 -20 230 ${26 + tw * 0.3} 170 20Q120 10 60 -6`, null, K, 50); P(c, `M130 -30C220 -20 230 ${26 + tw * 0.3} 170 20Q120 10 60 -6`, null, '#f5b45a', 32); P(c, 'M-130 0C-140 -90 -40 -130 50 -116C130 -104 160 -50 150 0Z', '#f5b45a', K, 9); [[-10, -112], [40, -114], [88, -100]].forEach(([x, y]) => P(c, `M${x} ${y}q14 30 4 52`, null, '#d98a30', 12)); P(c, 'M-190 -4C-206 -40 -196 -76 -180 -84L-164 -62H-112L-94 -84C-78 -72 -72 -30 -88 -4Z', '#f5b45a', K, 9); P(c, 'M-166 -34q11 10 22 0M-130 -34q11 10 22 0', null, K, 6); P(c, 'M-144 -20l7 6l7 -6', '#ff7a7a', K, 4); }); for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3), s = 14 + 18 * u; c.globalAlpha = Math.sin(PI * u); at(c, 430 - u * 60, 650 - u * 110, 0.2, 1, () => { el(c, 0, 0, s * 0.8, s * 0.8, null, '#f3e3c4', 7); }); c.globalAlpha = 1; }
  P(c, 'M960 690H1080L1064 768H976Z', '#3fb8a8', K, 9); for (let i = 0; i < 7; i++) { const a = -PI / 2 + (i - 3) * 0.36 + 0.04 * wave(t, 2, i * 0.1); at(c, 1020, 692, a + PI / 2, 1, () => { P(c, `M0 0C-34 -50 -30 -120 0 ${-160 + Math.abs(i - 3) * 14}C30 -120 34 -50 0 0Z`, i % 2 ? '#5fc86a' : '#3fa85a', K, 7); ln(c, 0, -14, 0, -110, '#2a7a44', 5); }); }
  gl(c, 750, 450, 760, '#ffb06a', 0.1 + 0.05 * wave(t, 2)); 
};
export const C0655BalconyWindow: React.FC = stage(bg, draw);
