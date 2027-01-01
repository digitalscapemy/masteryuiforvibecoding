import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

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
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** tatasusunan mikrofon mengesan jangkrik berpindah; alur berpusing mengikut sumber. Teknik: isometrik. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#dcebf7', '#a9c6e0')); };
const DR = (c: any, t: number) => {
  const I = iso(64, 800, 250), n = 6, a = TAU * t, src = [5 + 6.6 * Math.cos(a), 5 + 6.6 * Math.sin(a)], cn = [5, 5]; box(c, I, -4.5, -4.5, -1.2, 19, 19, 1, '#c3d8ea'); for (let i = -4; i < 15; i += 2) { line(c, [I(i, -4.5, -0.2), I(i, 14.5, -0.2)], al('#ffffff', 0.4), 2); line(c, [I(-4.5, i, -0.2), I(14.5, i, -0.2)], al('#ffffff', 0.4), 2); }
  // gelombang bulat dari sumber
  for (let k = 0; k < 6; k++) { const u = fr(t * 6 + k / 6), R = 0.5 + u * 9, p: any[] = []; for (let i = 0; i <= 60; i++) { const q = (i / 60) * TAU, x = src[0] + Math.cos(q) * R, y = src[1] + Math.sin(q) * R; p.push(I(clamp(x, -4.5, 14.5), clamp(y, -4.5, 14.5), -0.18)); } line(c, p, al('#f0684a', 0.7 * (1 - u)), 5); }
  box(c, I, -0.3, -0.3, -0.2, 10.6, 10.6, 0.5, '#f4f8fc'); const an = Math.atan2(src[1] - 5, src[0] - 5), fan = [I(cn[0], cn[1], 0.34)]; for (let i = -6; i <= 6; i++) { const q = an + i * 0.035; fan.push(I(cn[0] + Math.cos(q) * 6.1, cn[1] + Math.sin(q) * 6.1, 0.34)); } 
  const M: any[] = []; for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) M.push([x + y, x, y]); poly(c, fan, al('#f0684a', 0.28)); M.sort((p, q) => p[0] - q[0]).forEach(([, x, y]) => { const px = 0.3 + x * 1.72, py = 0.3 + y * 1.72, d = Math.hypot(px + 0.4 - src[0], py + 0.4 - src[1]), v = 0.5 + 0.5 * Math.sin(TAU * (t * 6 - (d - 0.5) / 9 * 6)), h = 0.35 + v * 0.55; box(c, I, px, py, 0.3, 0.86, 0.86, 0.3, '#3f6f9a'); const q = I(px + 0.43, py + 0.43, 0.6), e = I(px + 0.43, py + 0.43, 0.6 + h); c.fillStyle = lin(c, q[0] - 20, 0, q[0] + 20, 0, '#dfe9f2', '#7f9ab4'); c.beginPath(); c.ellipse(q[0], q[1], 20, 11, 0, 0, Math.PI); c.ellipse(e[0], e[1], 20, 11, 0, Math.PI, 0, true); c.fill(); ell(c, e[0], e[1], 20, 11, 0, mix('#dfe9f2', '#f0684a', v)); ell(c, e[0], e[1], 9, 5, 0, '#2a4a6a'); });
  // jangkrik
  const s = I(src[0], src[1], -0.15), dir = -Math.sin(a) - Math.cos(a) > 0 ? 1 : -1, hop = Math.abs(Math.sin(TAU * t * 8)) * 26; sh(c, s[0], s[1], 60, 20, 0.35); at(c, s[0], s[1] - 30 - hop, 0, [dir * 1.15, 1.15], () => { for (const o of [0, 10]) { line(c, [[-14 + o, 6], [-46 + o, -36], [-64 + o, 26]], '#3a5a2a', 7); line(c, [[14 + o, 8], [26 + o, 28]], '#3a5a2a', 5); line(c, [[0 + o, 8], [4 + o, 28]], '#3a5a2a', 5); } ell(c, 0, 0, 48, 17, 0.06, '#5f8f3a'); ell(c, -10, -8 - 3 * Math.abs(wave(t, 24)), 44, 10, -0.04, '#8fc05a'); circ(c, 46, -4, 17, '#4a7a30'); circ(c, 51, -8, 5, '#1a2410'); path(c, 'M52 -18 Q80 -60 120 -62 M48 -18 Q66 -72 96 -86', null, '#3a5a2a', 3); });
  for (let i = 0; i < 3; i++) { const u = fr(t * 3 + i / 3); at(c, s[0] + 40 + u * 60, s[1] - 110 - u * 90 - hop, 0.3 * Math.sin(u * 8), Math.sin(u * Math.PI), () => { ell(c, 0, 0, 13, 10, -0.3, '#f0684a'); rr(c, 9, -44, 5, 44, 2, '#f0684a'); path(c, 'M14 -44 q20 6 16 24', null, '#f0684a', 5); }); }
};
export const Z0478MicArray: React.FC = () => <Scene bg={BG} draw={DR} />;
