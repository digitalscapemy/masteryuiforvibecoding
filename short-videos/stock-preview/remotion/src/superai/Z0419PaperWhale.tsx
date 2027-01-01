import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** ikan paus lipatan halaman buku berenang; ekor dan sirip melambai. Teknik: origami. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#dfeaf5', '#a9c4e2')); drop(c, 0.18, 20, 0, -4, '#2a4a78'); for (let i = 0; i < 4; i++) { const p: any[] = [[-10, H]]; for (let k = 0; k <= 16; k++) p.push([k * 125 - 40, 760 + i * 84 + (k % 2 ? 46 : -20) - i * 4]); p.push([W + 40, H]); poly(c, p, ['#8fb2d8', '#739cca', '#5883b6', '#3f6a9f'][i]); } };
const DR = (c: any, t: number) => {
  const y = 20 * wave(t, 1), Tx = (x: number) => 46 * Math.sin(TAU * (t * 2) - (x - 300) * 0.0035) * ss(1100, 250, x);
  const P = (x: number, yy: number) => [x, yy + y + Tx(x)], tri = (a: any, b: any, d: any, L: number) => poly(c, [P(...(a as [number, number])), P(...(b as [number, number])), P(...(d as [number, number]))], mix('#7f9cc4', '#ffffff', L), al('#ffffff', 0.6), 1.5);
  drop(c, 0.3, 26, 10, 30, '#1f3c68'); const body = [[300, 470], [520, 400], [760, 330], [1020, 290], [1260, 330], [1420, 430], [1440, 510], [1300, 610], [1020, 650], [760, 610], [520, 530]]; poly(c, body.map((b) => P(b[0], b[1])), '#dbe7f5'); undrop(c);
  const top = body.slice(0, 7), mid = [[420, 480], [640, 470], [880, 470], [1120, 480], [1320, 500]], bot = [[1440, 510], [1300, 610], [1020, 650], [760, 610], [520, 530], [300, 470]];
  const M = [[300, 470], ...mid, [1440, 510]]; for (let i = 0; i < 6; i++) { tri(top[i], top[i + 1], M[i], 0.62 + (i % 2) * 0.3); tri(top[i + 1], M[i], M[i + 1], 0.9 - (i % 2) * 0.22); } const Bt = bot.slice().reverse(); for (let i = 0; i < 5; i++) { tri(Bt[i], Bt[i + 1], M[i], 0.2 + (i % 2) * 0.16); tri(Bt[i + 1], M[i], M[i + 1], 0.42 - (i % 2) * 0.14); } tri(M[5], M[6], Bt[5], 0.3); tri(M[5], Bt[4], Bt[5], 0.46);
  // baris teks pada lipatan
  for (let i = 0; i < 5; i++) for (let k = 0; k < 4; k++) { const x = 660 + i * 130 + k * 4, yy = 395 + k * 18; line(c, [P(x, yy), P(x + 84 - k * 10, yy - 5)], al('#4f74a8', 0.3), 3); }
  // perut berlipat
  for (let i = 0; i < 6; i++) line(c, [P(1400 - i * 10, 540 + i * 12), P(1090 - i * 30, 590 + i * 9)], al('#4f74a8', 0.5), 3);
  const f = 60 * wave(t, 2, 0.2); drop(c, 0.3, 14, 6, 14, '#1f3c68'); poly(c, [P(1120, 560), P(1230, 590), [1000, 770 + y + f]], '#bcd0ea'); undrop(c); poly(c, [P(1175, 575), P(1230, 590), [1000, 770 + y + f]], '#8fabd2');
  const s = TAU * t * 2 + 0.35, tw = 70 * Math.sin(s); const a = P(310, 470); drop(c, 0.28, 14, 6, 16, '#1f3c68'); poly(c, [a, [120, 330 + y + tw], [210, 440 + y + tw * 0.7]], '#eef5fc'); poly(c, [a, [90, 560 + y + tw], [205, 490 + y + tw * 0.7]], '#a9c0e0'); undrop(c); poly(c, [a, [165, 385 + y + tw * 0.85], [210, 440 + y + tw * 0.7]], '#c6d8ee');
  const e = P(1310, 470); circ(c, e[0], e[1], 11, '#223a60'); circ(c, e[0] + 3, e[1] - 4, 3.5, '#ffffff');
  // semburan kertas
  for (let i = 0; i < 14; i++) { const r = mulberry32(i + 4), u = fr(t * 2 + r()), q = (r() - 0.5) * 300; at(c, 1130 + q * u, 285 + y - Math.sin(u * Math.PI * 0.75) * (170 + r() * 90), u * 7 + r() * 6, 0.5 + 0.7 * Math.sin(u * Math.PI), () => poly(c, [[-18, -12], [18, -12], [18, 12], [-18, 12]], al(i % 2 ? '#ffffff' : '#d3e2f4', Math.min(1, u * 8, (1 - u) * 4)))); }
  drop(c, 0.2, 16, 0, -4, '#2a4a78'); for (let l = 0; l < 2; l++) { const p: any[] = [[-300, H + 20]]; const o = (l ? -1 : 1) * t * 240; for (let k = -2; k <= 20; k++) p.push([k * 120 + o - 60, 900 + l * 80 + (((k % 2) + 2) % 2 ? 42 : -14)]); p.push([W + 400, H + 20]); poly(c, p, l ? '#2f578b' : '#4a77ad'); } undrop(c);
};
export const Z0419PaperWhale: React.FC = () => <Scene bg={BG} draw={DR} />;
