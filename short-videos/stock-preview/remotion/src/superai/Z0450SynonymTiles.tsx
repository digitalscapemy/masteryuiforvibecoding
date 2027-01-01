import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** jubin bertukar antara bentuk berkaitan; jubin berputar dan berubah bentuk. Teknik: bauhaus. */
const PA = [['#f2ecdd', '#17171a'], ['#d8352a', '#f2ecdd'], ['#1f4fa8', '#f2c230'], ['#f2c230', '#17171a'], ['#17171a', '#f2ecdd'], ['#f2ecdd', '#d8352a']];
const FM = 5, pt = (k: number, a: number) => { const q = (s: number, o: number) => Math.cos(Math.PI / s) / Math.cos(((a - o + TAU * 2) % (TAU / s)) - Math.PI / s); return k === 0 ? 0.86 : k === 1 ? q(4, Math.PI / 4) * 1.18 : k === 2 ? q(3, -Math.PI / 2 + TAU) * 1.1 : k === 3 ? 0.62 + 0.34 * Math.cos(4 * a) : 0.72 + 0.22 * Math.cos(8 * a); };
const BG = (c: any) => fill(c, '#e4dac3');
const DR = (c: any, t: number) => {
  const S = 180; for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const id = i * 7 + j * 3, x = i * S + S / 2, y = j * S + S / 2, d = (i + j * 1.2) / 16, n = 5, q = fr(t + d) * n, k = Math.floor(q), e = ss(0.45, 0.95, q - k), A = (k + id) % FM, B = (k + 1 + id) % FM, P0 = PA[(k * 1 + id) % 6 % 6], P1 = PA[((k + 1) % n + id) % 6]; const fp = Math.abs(Math.cos(e * Math.PI)), cl = e < 0.5 ? P0 : P1; c.fillStyle = mix(cl[0], '#000000', 0.35); c.fillRect(x - S / 2, y - S / 2, S, S); at(c, x, y, 0, [Math.max(0.02, fp), 1], () => { c.fillStyle = cl[0]; c.fillRect(-S / 2, -S / 2, S, S); const p: any[] = []; for (let m = 0; m < 64; m++) { const a = (m / 64) * TAU, r = lerp(pt(A, a), pt(B, a), e) * 66; p.push([Math.cos(a + e * Math.PI / 2 * (id % 2 ? 1 : -1)) * r, Math.sin(a + e * Math.PI / 2 * (id % 2 ? 1 : -1)) * r]); } poly(c, p, cl[1]); circ(c, 0, 0, 16, cl[0]); }); }
  c.fillStyle = '#17171a'; c.fillRect(1440, 0, 10, H); circ(c, 1690, 250, 110, '#d8352a'); at(c, 1690, 250, TAU * t, 1, () => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 110, 0, Math.PI / 2); c.closePath(); paint(c, '#f2c230'); }); for (let k = 0; k < 5; k++) rr(c, 1560, 900 + k * 26 - 0, 260 * (0.45 + 0.55 * (0.5 + 0.5 * wave(t, 1, k * 0.13))), 10, 0, '#17171a');
};
export const Z0450SynonymTiles: React.FC = () => <Scene bg={BG} draw={DR} />;
