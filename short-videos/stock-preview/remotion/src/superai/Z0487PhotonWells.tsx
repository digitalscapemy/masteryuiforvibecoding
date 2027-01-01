import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** foton jatuh ke telaga piksel sensor; foton jatuh, telaga terisi. Teknik: isometrik. */
const KC = ['#ff5a7a', '#3ae0a8', '#3ae0a8', '#5a8aff'];
const BG = (c: any) => { fill(c, rad(c, 960, 420, 1300, '#3a2f8a', [0.6, '#1d1656'], '#0c0830')); };
const DR = (c: any, t: number) => {
  const I = iso(90, 960, 330), n = 6, D: any[] = []; box(c, I, -0.3, -0.3, -2.4, n + 0.6, n + 0.6, 0.5, '#f0b84a'); for (let k = 0; k < 13; k++) { box(c, I, -0.2 + k * 0.5, n + 0.3, -2.3, 0.2, 0.5, 0.16, '#ffd98a'); box(c, I, n + 0.3, -0.2 + k * 0.5, -2.3, 0.5, 0.2, 0.16, '#ffd98a'); }
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) D.push([x + y, x, y]); D.sort((a, b) => a[0] - b[0]).forEach(([, x, y]) => { const h = KC[(x % 2) + (y % 2) * 2], sd = fr(x * 0.37 + y * 0.61), cy = fr(t + sd), lv = cy < 0.8 ? Math.floor((cy / 0.8) * 6) / 6 + ss(0, 0.5, fr((cy / 0.8) * 6)) / 6 : 1 - ss(0.82, 0.97, cy), w = 0.84, z0 = -1.8, ht = 1.5, a = x + 0.08, b = y + 0.08;
    // telaga kaca: belakang, isi, depan
    poly(c, [I(a, b, z0), I(a + w, b, z0), I(a + w, b, z0 + ht), I(a, b, z0 + ht)], al('#a8a0ff', 0.14)); poly(c, [I(a, b, z0), I(a, b + w, z0), I(a, b + w, z0 + ht), I(a, b, z0 + ht)], al('#a8a0ff', 0.1)); if (lv > 0.01) box(c, I, a + 0.04, b + 0.04, z0, w - 0.08, w - 0.08, lv * (ht - 0.2), mix(h, '#ffffff', 0.08)); poly(c, [I(a, b + w, z0), I(a + w, b + w, z0), I(a + w, b + w, z0 + ht), I(a, b + w, z0 + ht)], al('#c8c0ff', 0.13), al('#d8d4ff', 0.5), 2); poly(c, [I(a + w, b, z0), I(a + w, b + w, z0), I(a + w, b + w, z0 + ht), I(a + w, b, z0 + ht)], al('#a8a0ff', 0.1), al('#d8d4ff', 0.5), 2);
    // kanta mikro
    const q = I(a + w / 2, b + w / 2, z0 + ht + 0.16); ell(c, q[0], q[1] + 8, 66, 38, 0, al('#1a1450', 0.4)); ell(c, q[0], q[1], 64, 40, 0, rad(c, q[0] - 18, q[1] - 16, 80, al('#ffffff', 0.85), [0.4, al(h, 0.62)], al(h, 0.28)), al('#ffffff', 0.5), 2); });
  D.forEach(([, x, y]) => { const h = KC[(x % 2) + (y % 2) * 2], sd = fr(x * 0.37 + y * 0.61), cy = fr(t + sd); if (cy < 0.8) { const u = fr((cy / 0.8) * 6), top = I(x + 0.5, y + 0.5, 0), yy = lerp(top[1] - 760, top[1] - 20, u); const al_ = Math.min(1, u * 4) * Math.min(1, (1 - u) * 10); line(c, [[top[0], yy - 46], [top[0], yy]], al(h, 0.5 * al_), 7); circ(c, top[0], yy, 9 * al_, '#ffffff'); glow(c, top[0], yy, 34, h, 0.8 * al_); } });
};
export const Z0487PhotonWells: React.FC = () => <Scene bg={BG} draw={DR} />;
