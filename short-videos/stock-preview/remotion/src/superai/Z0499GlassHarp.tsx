import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gelas air beresonans dan dibaca sensor; permukaan air beriak, gelombang udara. Teknik: fotorealistik gradient. */
const BG = (c: any) => { fill(c, rad(c, 960, 380, 1300, '#7a1f38', [0.6, '#43101f'], '#1a060d')); c.fillStyle = lin(c, 0, 850, 0, H, '#5a2f1a', '#1f0e07'); c.fillRect(0, 860, W, 220); c.fillStyle = al('#ffd8a0', 0.28); c.fillRect(0, 858, W, 3); for (let i = 0; i < 24; i++) { const r = mulberry32(i); line(c, [[0, 868 + r() * 200], [W, 868 + r() * 200]], al('#1a0a04', 0.25), 2); } for (let i = 0; i < 12; i++) { const r = mulberry32(i + 40); circ(c, r() * W, r() * 480, 40 + r() * 80, al('#ffb070', 0.05)); } };
const DR = (c: any, t: number) => {
  const N = 7, SEQ = [3, 1, 4, 6, 2, 5, 0]; for (let i = 0; i < N; i++) { const x = 250 + i * 237, lv = 0.24 + i * 0.1, w = 92, top = 400, bt = 650, st = SEQ.indexOf(i) / N, d = fr(t - st), g = ss(0, 0.02, d) * Math.exp(-d * 5), vb = 3.4 * g * Math.sin(TAU * t * 90); sh(c, x + 24, 918, 110, 22, 0.55);
    for (let q = 0; q < 4; q++) { const u = fr(t * 6 + q / 4); ell(c, x, top - 30 - u * 210, 50 + u * 90, 15 + u * 26, 0, null, al('#ffd890', g * 0.85 * (1 - u)), 5); } glow(c, x, 540, 230, '#ffc870', 0.55 * g);
    // gelas: mangkuk, tangkai, tapak
    const bowl = (k: number) => `M${x - w - vb + k} ${top} Q${x - w * 1.16 + k} ${top + 170} ${x - 20} ${bt} L${x + 20} ${bt} Q${x + w * 1.16 - k} ${top + 170} ${x + w + vb - k} ${top}Z`; const wy = lerp(bt - 26, top + 34, lv / 0.9); clip(c, () => { const P = new Path2D(bowl(7)); (c as any).clip(P); c.beginPath(); c.rect(0, wy, W, 500); }, () => { c.fillStyle = lin(c, x - w, 0, x + w, 0, al('#ffb44a', 0.85), [0.3, al('#ffe0a0', 0.9)], [0.7, al('#e8862a', 0.85)], al('#a84a14', 0.9)); c.fillRect(x - w * 1.3, wy, w * 2.6, 400); }); const rw = w * (1.06 - (wy - top) * 0.0016 - Math.max(0, wy - top - 110) * 0.0022); ell(c, x, wy, rw, 15, 0, al('#fff0c8', 0.75)); for (let q = 0; q < 3; q++) { const u = fr(t * 9 + q / 3); ell(c, x, wy, rw * u, 15 * u, 0, null, al('#b85a1a', 0.9 * g * (1 - u * 0.5)), 2.5); }
    path(c, bowl(0), lin(c, x - w, 0, x + w, 0, al('#ffffff', 0.34), [0.14, al('#ffffff', 0.05)], [0.8, al('#ffffff', 0.04)], al('#ffffff', 0.26)), al('#ffffff', 0.5), 3); ell(c, x, top, w + vb, 16, 0, al('#ffffff', 0.05), al('#ffffff', 0.85), 3.5); path(c, `M${x - w * 0.78} ${top + 24} Q${x - w * 0.86} ${top + 140} ${x - w * 0.42} ${top + 206}`, null, al('#ffffff', 0.7), 9); path(c, `M${x - 10} ${bt - 4} Q${x - 4} 760 ${x - 9} 880 L${x + 9} 880 Q${x + 4} 760 ${x + 10} ${bt - 4}Z`, lin(c, x - 10, 0, x + 10, 0, al('#ffffff', 0.75), al('#ffffff', 0.15), al('#ffffff', 0.55))); ell(c, x, 896, 84, 17, 0, al('#ffffff', 0.13), al('#ffffff', 0.6), 3); ell(c, x - 24, 892, 34, 6, 0, al('#ffffff', 0.45));
    // pengesan di tepi
    rr(c, x + 92, 842, 42, 66, 8, '#1d1418', '#c99a4a', 3); circ(c, x + 113, 862, 9, mix('#4a2a1a', '#ffe08a', g)); for (let q = 0; q < 3; q++) rr(c, x + 101, 880 + q * 8, 24 * clamp(0.2 + g * 1.2 - q * 0.2), 4, 2, '#c99a4a'); }
  const k = Math.floor(fr(t) * N), e = ss(0.55, 1, fr(t * N)), a = 250 + SEQ[k] * 237, b = 250 + SEQ[(k + 1) % N] * 237, mx = lerp(a, b, e) - 30, my = 372 - 130 * Math.sin(e * Math.PI), hit = Math.exp(-fr(t * N) * 9); at(c, mx, my, -0.5 - 0.35 * (1 - hit) * 1, 1, () => { rr(c, 0, -7, 250, 14, 7, lin(c, 0, -7, 0, 7, '#f0c890', '#8a5a2a')); ball(c, -2, 0, 24, '#f4ead8', 0.8); });
};
export const Z0499GlassHarp: React.FC = () => <Scene bg={BG} draw={DR} />;
