import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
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
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** pokok gergasi berongga dengan rak lingkaran; daun gugur, lampu turun naik. Teknik: buku cerita. */
const BG = (c: any) => {
  fill(c, lin(c, 0, 0, 0, H, '#1f4a3c', [0.5, '#4f8a5a'], '#c8c878')); for (let i = 0; i < 7; i++) poly(c, [[300 + i * 190, -20], [420 + i * 190, -20], [60 + i * 190, H], [-180 + i * 190, H]], al('#fff6c0', 0.07)); const r = mulberry32(6);
  for (let l = 0; l < 3; l++) for (let i = 0; i < 9 - l * 2; i++) { const x = (i * W) / (8 - l * 2) + (r() - 0.5) * 120, w = 34 + l * 26, k = ['#3a7556', '#2c5f48', '#1f4a3a'][l]; if (l > 0 && Math.abs(x - 1240) < 420) continue; path(c, `M${x - w} ${H} Q${x - w * 0.5} 700 ${x - w * 0.5} -20 L${x + w * 0.5} -20 Q${x + w * 0.5} 700 ${x + w} ${H}Z`, k); } for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * 220 - 40; ell(c, x, y, 70 + r() * 90, 36 + r() * 40, r(), mix('#1a4232', '#4f9a5a', r() * 0.7)); }
  path(c, `M0 930 Q500 860 960 920 Q1500 980 ${W} 900 L${W} ${H} L0 ${H}Z`, '#2c5a3a'); path(c, `M0 1000 Q700 930 ${W} 1010 L${W} ${H} L0 ${H}Z`, '#1f452e');
  // batang gergasi
  path(c, 'M900 -20 Q930 520 820 800 Q760 930 620 985 L1870 985 Q1720 930 1660 800 Q1550 520 1580 -20Z', lin(c, 800, 0, 1680, 0, '#5a3a2a', [0.3, '#8f6240'], [0.7, '#7a5034'], '#40281c')); for (let i = 0; i < 46; i++) { const u = r(), x = 930 + u * 620; path(c, `M${x} -20 Q${x + (u - 0.5) * 40} 500 ${x + (u - 0.5) * 420} ${900 + r() * 60}`, null, al(r() > 0.5 ? '#2f1c12' : '#b98a5c', 0.28), 3 + r() * 5); }
  path(c, 'M1000 985 L1000 330 Q1000 90 1240 84 Q1480 90 1480 330 L1480 985Z', '#2a1830', '#c89a64', 14); c.fillStyle = rad(c, 1240, 560, 560, al('#ffb84a', 0.5), al('#ffb84a', 0)); c.fillRect(1006, 90, 468, 890);
};
const DR = (c: any, t: number) => {
  const CB = ['#e0664a', '#f2c65a', '#4fa08a', '#8a6ac0', '#f0e4c8', '#3f6fa8'];
  for (let j = 0; j < 7; j++) { const y = 240 + j * 122, w = j === 0 ? 180 : 222; ell(c, 1240, y, w, 20, 0, '#7a4f30'); ell(c, 1240, y - 5, w, 18, 0, '#b98250'); const r = mulberry32(j + 2); let x = 1240 - w + 14; while (x < 1240 + w - 30) { const bw = 13 + r() * 13, h = 42 + r() * 34, cu = Math.sqrt(Math.max(0, 1 - ((x + bw / 2 - 1240) / w) ** 2)) * 11; if (r() > 0.1) { const g = pulse(t * 2, fr(j / 7 + r() * 0.2), 0.05); rr(c, x, y - h + cu - 8, bw - 1, h, 2, mix(CB[(r() * 6) | 0], '#fff6d0', g * 0.6)); rr(c, x + 2, y - h + cu + 2, bw - 5, 3, 1, al('#ffffff', 0.5)); } x += bw; } path(c, `M${1240 - w} ${y - 6} Q1240 ${y + 32} ${1240 + w} ${y - 6} L${1240 + w} ${y + 6} Q1240 ${y + 46} ${1240 - w} ${y + 6}Z`, '#8f5f38'); }
  // tangga lingkaran dan tanglung naik turun
  for (let i = 0; i < 3; i++) { const u = 0.5 - 0.5 * Math.cos(TAU * (t + i / 3)), x = 1090 + i * 150, y = 200 + u * 620; line(c, [[x, 90], [x, y - 34]], '#d9b25f', 3); glow(c, x, y, 150, '#ffd070', 0.9); rr(c, x - 20, y - 30, 40, 56, 10, '#fff0b0', '#8a5a20', 5); poly(c, [[x - 26, y - 28], [x + 26, y - 28], [x, y - 50]], '#8a5a20'); }
  path(c, 'M1000 985 L1000 330 Q1000 90 1240 84 Q1480 90 1480 330 L1480 985', null, '#c89a64', 12); for (let i = 0; i < 7; i++) { const y = 930 - i * 0; rr(c, 1130 - i * 16, 958 + i * 12, 220 + i * 32, 13, 4, mix('#c89a64', '#5a3a2a', i / 8)); void y; }
  for (let i = 0; i < 22; i++) { const r = mulberry32(i + 20), u = fr(t + r()), x = r() * W + 60 * Math.sin(u * 6 + i), y = -40 + u * 1160; at(c, x, y, Math.sin(u * 9 + i) * 1.4, 0.7 + r() * 0.7, () => { path(c, 'M0 -20 Q20 0 0 22 Q-20 0 0 -20Z', ['#f2b83a', '#e0863a', '#a8c04a'][i % 3]); line(c, [[0, -14], [0, 26]], '#8a5a20', 2); }); }
  for (let i = 0; i < 18; i++) { const r = mulberry32(i + 70), a = TAU * (t + r()), x = 120 + r() * 740 + Math.cos(a) * 50, y = 420 + r() * 500 + Math.sin(a * 2) * 30, g = 0.5 + 0.5 * wave(t, 3, r()); glow(c, x, y, 34 * g + 6, '#fff29a', 0.9 * g); circ(c, x, y, 3.5, '#fffbd0'); }
  // kancil kecil membaca
  at(c, 690, 940, 0, 1, () => { sh(c, 0, 30, 90, 14, 0.4); ell(c, 0, 0, 62, 34, 0, '#c07a4a'); for (const x of [-38, -18, 26, 44]) rr(c, x - 4, 10, 8, 24, 3, '#8a5230'); at(c, 54, -30, 0.06 * wave(t, 2), 1, () => { ell(c, 0, 0, 30, 20, 0.3, '#c07a4a'); ell(c, -14, -24, 9, 20, -0.4 + 0.1 * wave(t, 4), '#c07a4a'); ell(c, 2, -26, 9, 20, 0.1, '#a8663a'); circ(c, 8, -4, 4.5, '#2a1810'); circ(c, 28, 8, 4, '#2a1810'); }); for (let i = 0; i < 4; i++) circ(c, -30 + i * 14, -14 + (i % 2) * 8, 4, '#f0d8b8'); poly(c, [[88, 26], [120, 16], [152, 26], [152, 2], [120, -8], [88, 2]], '#fff6e0', '#a0522f', 4); });
};
export const Z0449ForestLibrary: React.FC = () => <Scene bg={BG} draw={DR} />;
