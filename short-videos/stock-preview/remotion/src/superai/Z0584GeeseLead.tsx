import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** angsa terbang formasi V bertukar ketua; sayap mengepak, ketua berganti. Teknik: woodblock. */
const IK = '#1c2f4a', CRM = '#f4e6c8', BL = '#3f6f9a', ORG = '#e8803a';
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#27507c', [0.55, '#7aa4bc'], [0.8, '#f0d8b0'], '#f0b88a')); hatchL(c); circ(c, 1330, 400, 250, CRM); circ(c, 1330, 400, 250, null, al(IK, 0.5), 4); for (let i = 0; i < 9; i++) line(c, [[1330 - Math.sqrt(250 ** 2 - (i * 26) ** 2), 400 + i * 26], [1330 + Math.sqrt(250 ** 2 - (i * 26) ** 2), 400 + i * 26]], al(ORG, 0.1 + i * 0.02), 9); };
const hatchL = (c: any) => { for (let i = 0; i < 108; i++) line(c, [[0, i * 10], [W, i * 10 + 2 * Math.sin(i)]], al(IK, 0.06), 3); };
const gse = (c: any, x: number, y: number, s: number, f: number, ld: number) => at(c, x, y, -0.06, s, () => { const u = 0.95 * Math.sin(f), w2 = 0.75 * Math.sin(f - 0.9); const wing = (k: string, d: number) => at(c, -6, -8, 0, 1, () => { const e = [-30 + d, -78 * u], tp = [-70 + d, e[1] - 88 * (u * 0.55 + w2 * 0.6)]; poly(c, [[34, 0], [e[0] + 34, e[1] - 8], [tp[0] - 10, tp[1]], [tp[0] - 26, tp[1] + 16], [e[0] - 42, e[1] + 26], [-46, 8]], k, IK, 4); for (let m = 0; m < 5; m++) line(c, [[lerp(20, -40, m / 4), 2], [lerp(e[0] + 16, tp[0] - 20, m / 5), lerp(e[1], tp[1] + 8, m / 5)]], al(IK, 0.6), 2.5); }); wing(mix(BL, IK, 0.3), 16); path(c, 'M-86 6 Q-60 -18 0 -20 Q40 -20 66 -14 Q104 -12 128 -22 Q140 -30 152 -24 L178 -15 L152 -12 Q130 0 90 4 Q50 24 0 24 Q-54 24 -86 6Z', CRM, IK, 4); path(c, 'M70 -14 Q104 -12 128 -22 Q140 -30 152 -24 L154 -13 Q130 0 92 3 Q82 -4 70 -14Z', IK); path(c, 'M134 -16 q9 -3 13 2 q-4 6 -13 4Z', CRM); poly(c, [[152, -24], [180, -15], [152, -12]], ORG, IK, 3); poly(c, [[-80, 4], [-116, -4], [-110, 12], [-76, 14]], IK); circ(c, 143, -20, 3, '#ffffff'); wing(BL, 0); if (ld > 0.01) { circ(c, 143, -20, 40, null, al(ORG, ld), 5); } });
const DR = (c: any, t: number) => {
  for (let i = 0; i < 9; i++) { const r = mulberry32(i + 4), v = 1 + (i % 2), u = fr(r() - t * v), x = u * (W + 900) - 450, y = 130 + r() * 560; for (let m = 0; m < 4; m++) rr(c, x + m * 40 - 20 * (m % 2), y + m * 19, 330 - m * 60, 11, 5, al(CRM, 0.72)); }
  for (const [y, h, a, n, v] of [[820, '#4f7f9e', 46, 2, 1], [890, '#345f86', 40, 3, 2], [970, IK, 26, 4, 3]] as any[]) { const p: any[] = [[0, H]]; for (let x = 0; x <= W; x += 16) { const q = ((x / W) * n + t * v) * TAU; p.push([x, y - a * Math.sin(q) - a * 0.3 * Math.sin(q * 2 + 1)]); } p.push([W, H]); poly(c, p, h, CRM, 3); }
  // V: slot 0 ketua, 1..6; setiap 1/7 pusingan ketua jatuh ke ekor, semua maju
  const SL = [[1330, 400], [1100, 290], [1070, 505], [840, 190], [800, 610], [580, 95], [530, 715]], q = t * 7, k = Math.floor(q), e = ss(0.25, 0.95, q - k); for (let i = 6; i >= 0; i--) { const s0 = ((i - k) % 7 + 7) % 7, s1 = (s0 + 6) % 7, A = SL[s0], B = SL[s1]; let x = lerp(A[0], B[0], e), y = lerp(A[1], B[1], e), sc = 1.0; if (s0 === 0) { const arc = Math.sin(e * Math.PI); y += arc * 190; x += arc * 30; sc = 1.0 - 0.1 * arc; } else if (s0 % 2 === 1 && s1 % 2 === 0 || s0 % 2 === 0) { y += Math.sin(e * Math.PI) * (s0 % 2 ? 1 : -1) * 20; } x += 9 * wave(t, 2, i / 7); y += 11 * wave(t, 3, i / 5); const ld = s0 === 0 ? 1 - ss(0, 0.3, e) : s0 === 1 ? ss(0.7, 1, e) : 0; gse(c, x, y, sc, TAU * (t * 14 + i * 0.13), ld); }
};
export const Z0584GeeseLead: React.FC = () => <Scene bg={BG} draw={DR} />;
