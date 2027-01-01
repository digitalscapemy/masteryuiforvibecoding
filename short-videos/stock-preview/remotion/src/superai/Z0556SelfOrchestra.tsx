import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** alat muzik bermain sendiri dipandu cahaya; busur bergerak, gelombang emas. Teknik: art deco. */
const GD = '#e8c05a', GL = '#fff0b8', BK = '#0c0f0e', GN = '#0f4a3c';
const BG = (c: any) => { fill(c, BK); for (let i = 0; i < 36; i++) { const a = Math.PI + (i / 35) * Math.PI, b = a + Math.PI / 70; poly(c, [[960, 900], [960 + Math.cos(a) * 1400, 900 + Math.sin(a) * 1400], [960 + Math.cos(b) * 1400, 900 + Math.sin(b) * 1400]], i % 2 ? '#123a30' : '#0e2a24'); } for (const [R, w] of [[330, 9], [360, 4], [620, 7], [650, 3]] as any[]) arc(c, 960, 900, R, Math.PI, 0, GD, w); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = 960 + s * (700 + i * 46); rr(c, x - 19, 250 + i * 70, 38, 800, 0, i % 2 ? GN : '#0a1f1a', GD, 4); } rr(c, 0, 900, W, 200, 0, '#0a1412'); for (let i = 0; i < 3; i++) line(c, [[0, 906 + i * 14], [W, 906 + i * 14]], GD, 5 - i * 1.5); for (let i = 0; i < 25; i++) poly(c, [[i * 80, 964], [i * 80 + 40, 1040], [i * 80 - 40, 1040]], null, al(GD, 0.5), 3); };
const DR = (c: any, t: number) => {
  // gelombang emas dari setiap alat, naik bertemu baton
  const bt = [960 + 110 * Math.sin(TAU * t * 2), 270 + 60 * Math.sin(TAU * t * 4)], INS = [[330, 620], [620, 560], [960, 640], [1300, 560], [1590, 620]]; INS.forEach(([x, y], i) => { for (let k = 0; k < 4; k++) { const p: any[] = []; for (let m = 0; m <= 50; m++) { const u = m / 50; p.push([lerp(x, bt[0], u) + Math.sin(u * 11 - TAU * t * 4 + i + k * 0.5) * (20 + k * 9) * Math.sin(u * Math.PI), lerp(y, bt[1], u * u * 0.35 + u * 0.65)]); } line(c, p, al(k % 2 ? GL : GD, 0.5 - k * 0.09), 4 - k * 0.6); } for (let k = 0; k < 3; k++) { const u = fr(t * 2 + k / 3 + i * 0.13), px = lerp(x, bt[0], u) + Math.sin(u * 11 - TAU * t * 4 + i) * 20 * Math.sin(u * Math.PI), py = lerp(y, bt[1], u * u * 0.35 + u * 0.65); circ(c, px, py, 8 * Math.sin(u * Math.PI), GL); } });
  glow(c, bt[0], bt[1], 190, GL, 0.9); at(c, bt[0], bt[1], 0.7 * Math.sin(TAU * t * 2 + 0.6), 1, () => { rr(c, -5, -130, 10, 190, 5, '#ffffff'); ell(c, 0, 66, 13, 25, 0, GD); poly(c, star(0, -134, 4, 40, 7), GL); });
  const bow = Math.sin(TAU * t * 4); const vio = (x: number, y: number, s: number, r: number, d: number) => at(c, x, y, r, s, () => { path(c, 'M0 -120 C46 -120 56 -76 40 -46 C26 -24 30 -6 46 18 C74 62 54 128 0 128 C-54 128 -74 62 -46 18 C-30 -6 -26 -24 -40 -46 C-56 -76 -46 -120 0 -120Z', GN, GD, 7); for (const q of [-1, 1]) path(c, `M${q * 22} -6 q${q * 12} 22 0 46`, null, GD, 5); rr(c, -9, -280, 18, 200, 3, BK, GD, 4); circ(c, 0, -292, 17, GD); for (let i = 0; i < 4; i++) line(c, [[-5 + i * 3.4, -276], [-5 + i * 3.4, 88]], GL, 1.5); poly(c, [[-22, 84], [22, 84], [13, 124], [-13, 124]], BK, GD, 3); at(c, 0, 24, d * 0.3, 1, () => { line(c, [[-170 + bow * d * 90, 0], [170 + bow * d * 90, 0]], GL, 5); line(c, [[-170 + bow * d * 90, -11], [170 + bow * d * 90, -11]], GD, 4); rr(c, (d > 0 ? 150 : -176) + bow * d * 90, -16, 26, 20, 3, GD); }); }); vio(330, 740, 1.05, -0.24, 1); vio(1590, 740, 1.05, 0.24, -1);
  for (const [x, s] of [[620, 1], [1300, -1]] as any[]) at(c, x, 700, s * -0.28, [s, 1], () => { const v = 1 + 0.03 * Math.sin(TAU * t * 16); rr(c, -150, -11, 230, 22, 9, GD, BK, 3); path(c, 'M76 -13 Q150 -18 204 -70 Q228 0 204 70 Q150 18 76 13Z', GD, BK, 4); ell(c, 206, 0, 17 * v, 72 * v, 0, GN, GL, 5); rr(c, -60, 10, 116, 62, 30, null, GD, 13); for (let i = 0; i < 3; i++) { const p = 9 * Math.max(0, wave(t, 4, i / 3 + (s > 0 ? 0 : 0.5))); rr(c, -36 + i * 28, -46 + p, 17, 62, 5, GL, BK, 3); circ(c, -27.5 + i * 28, -48 + p, 11, GD); } rr(c, -172, -7, 26, 14, 5, GL); });
  const k1 = Math.abs(Math.sin(TAU * t * 4)), hit = Math.exp(-fr(t * 8) * 5); at(c, 960, 770, 0, 1, () => { path(c, 'M-170 -60 L170 -60 Q160 110 0 116 Q-160 110 -170 -60Z', GN, GD, 8); for (let i = 0; i < 5; i++) poly(c, [[-130 + i * 65, -52], [-104 + i * 65, 20], [-156 + i * 65, 20]], null, GD, 4); ell(c, 0, -60, 172 + 3 * hit, 42 + 3 * hit, 0, '#f4ead0', GD, 8); for (const s of [-1, 1]) { const a = s > 0 ? k1 : Math.abs(Math.cos(TAU * t * 4)); at(c, s * 210, -190, s * (-0.8 - 0.4 * a), 1, () => { line(c, [[0, 0], [0, 150]], GD, 8); circ(c, 0, 154, 20, GL); }); } for (let i = 0; i < 2; i++) { const u = fr(t * 8 + i / 2); ell(c, 0, -60, 172 * u, 42 * u, 0, null, al(GD, 0.8 * (1 - u)), 4); } for (const s of [-1, 1]) line(c, [[s * 110, 80], [s * 150, 134]], GD, 11); });
};
export const Z0556SelfOrchestra: React.FC = () => <Scene bg={BG} draw={DR} />;
