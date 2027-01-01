import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Papercut: kon nasi kunyit tumpeng atas tampah, lauk berputar mengelilinginya dan daun beralun. */
const X = 1250, Y = 770;
const pap = (c: C, d: string, f: string, o = 9) => { c.save(); c.translate(o * 0.7, o); pf(c, d, 'rgba(40,20,10,.25)'); c.restore(); pf(c, d, f); };
const bg = (c: C) => { full(c, '#e9502f'); [['#f0673a', 760], ['#f58344', 600], ['#f99d54', 440]].forEach(([h, r]) => { el(c, X + 10, 520 + 14, +r, +r, 'rgba(60,10,0,.16)'); el(c, X, 520, +r, +r, h as string); }); grain(c, 0.045, 4, 30000, '#5a1a00'); pap(c, 'M0 930C300 880 700 960 1100 920S1700 890 1920 930L1920 1080L0 1080Z', '#7c2a1e', 12); };
const IT: ((c: C) => void)[] = [
  (c) => { pap(c, 'M-44 0C-44 -34 44 -34 44 0C44 34 -44 34 -44 0Z', '#fffdf2', 7); el(c, 2, -2, 23, 17, '#ffb52e'); },
  (c) => { for (const r of [-0.5, 0.1, 0.7]) at(c, 0, 0, r, 1, () => pap(c, 'M-52 -6C-20 -24 30 -18 56 4C30 6 -20 20 -52 6Z', '#d92b2b', 6)); leaf(c, -48, 0, 3.4, 22, 9, '#2f8f4a'); },
  (c) => { pap(c, 'M-50 10C-60 -24 -20 -46 14 -36C44 -30 46 6 20 18C-4 30 -44 34 -50 10Z', '#b9642a', 7); pap(c, 'M20 -4L70 -34L80 -26L76 -14L30 16Z', '#fff2dc', 5); ps(c, 'M-34 4C-28 -14 -8 -24 10 -22', '#e09a52', 6); },
  (c) => { for (const [x, y] of [[-24, 4], [20, -8], [14, 18]]) pap(c, `M${x - 30} ${y}C${x - 30} ${y - 26} ${x + 30} ${y - 26} ${x + 30} ${y}C${x + 30} ${y + 24} ${x - 30} ${y + 24} ${x - 30} ${y}Z`, y > 10 ? '#8fcf5f' : '#5fae48', 6); },
  (c) => { for (let i = 0; i < 4; i++) pap(c, `M${-52 + i * 24} -24L${-22 + i * 24} -28L${-18 + i * 24} 22L${-48 + i * 24} 26Z`, i % 2 ? '#c98a46' : '#a8682e', 5); },
];
const draw = (c: C, t: number) => {
  for (let i = 0; i < 9; i++) { const a = -Math.PI + (i / 8) * Math.PI, s = wave(t, 1, i * 0.13) * 0.06; at(c, X + Math.cos(a) * 250, Y - 20 + Math.sin(a) * 30, a + s, 1, () => { pap(c, 'M0 0C60 -90 260 -100 380 0C260 90 60 80 0 0Z', i % 2 ? '#1f7a48' : '#2c9458', 12); ps(c, 'M10 0L360 0', '#8fd08a', 5); for (let k = 1; k < 8; k++) ps(c, `M${k * 42} 0L${k * 42 + 36} ${-52 + Math.abs(k - 3) * 7}M${k * 42} 0L${k * 42 + 36} ${52 - Math.abs(k - 3) * 7}`, 'rgba(160,220,150,.45)', 3); }); }
  sh(c, X, Y + 110, 540, 90, 0.45, '#3a0a00'); el(c, X, Y + 46, 500, 138, '#8a5226'); el(c, X, Y + 30, 500, 138, '#c98a4a'); el(c, X, Y + 26, 462, 120, '#e6b878'); for (let i = 0; i < 60; i++) { const a = (i / 60) * TAU; ln(c, [[X + Math.cos(a) * 464, Y + 30 + Math.sin(a) * 124], [X + Math.cos(a + 0.05) * 498, Y + 30 + Math.sin(a + 0.05) * 136]], i % 2 ? '#8a5226' : '#f2d29a', 7); } el(c, X, Y + 24, 430, 108, '#2c9458'); el(c, X, Y + 20, 404, 98, '#39ab68');
  const n = 15, its = arr(n, (i) => ({i, a: (i / n + t / 3) * TAU})).sort((p, q) => Math.sin(p.a) - Math.sin(q.a)); const put = (b: boolean) => its.filter((p) => (Math.sin(p.a) < 0) === b).forEach((p) => at(c, X + Math.cos(p.a) * 330, Y + 14 + Math.sin(p.a) * 78, 0, 1.05 + 0.2 * Math.sin(p.a), () => IT[p.i % 5](c)));
  put(true);
  // kon nasi berlapis
  const L = ['#e69a12', '#f2ae1e', '#f9c02e', '#ffd044', '#ffdd66']; L.forEach((h, i) => { const w = 210 - i * 36, x = X - i * 5; pap(c, `M${x - w} ${Y + 20}C${x - w * 0.55} ${Y - 200} ${X - 20} ${Y - 420 + i * 6} ${X} ${Y - 470 + i * 10}C${X + 20} ${Y - 420 + i * 6} ${x + w * 0.55} ${Y - 200} ${x + w} ${Y + 20}C${x + w * 0.5} ${Y + 20 + w * 0.25} ${x - w * 0.5} ${Y + 20 + w * 0.25} ${x - w} ${Y + 20}Z`, h, 7); }); const r = mulberry32(6); for (let i = 0; i < 90; i++) { const u = r(), x = X + (r() * 2 - 1) * 190 * u, y = Y - 440 + u * 450; at(c, x, y, r() * 6, 1, () => rr(c, -9, -3, 18, 6, 3, i % 3 ? '#fff0b0' : '#e89a10')); }
  pap(c, `M${X - 54} ${Y - 372}C${X - 30} ${Y - 440} ${X - 10} ${Y - 480} ${X} ${Y - 520}C${X + 10} ${Y - 480} ${X + 30} ${Y - 440} ${X + 54} ${Y - 372}C${X + 20} ${Y - 356} ${X - 20} ${Y - 356} ${X - 54} ${Y - 372}Z`, '#1f7a48', 8); for (const d of [-26, 0, 26]) at(c, X, Y - 510, d * 0.018 + wave(t, 2, d * 0.01) * 0.05, 1, () => pap(c, 'M-9 0C-16 -40 -6 -76 0 -92C8 -76 16 -40 9 0Z', d ? '#d92b2b' : '#ff6a3c', 5));
  put(false);
  for (let i = 0; i < 16; i++) { const u = fr(t + i * 0.618), x = (i * 331) % W + 50 * Math.sin(u * 6 + i), y = -40 + 1100 * u; if (y < Y) at(c, x, y, TAU * t * (i % 2 ? 1 : -1) + i, 1, () => { c.scale(1, 0.4 + 0.6 * Math.abs(wave(t, 2, i * 0.2))); pap(c, 'M-15 0L0 -15L15 0L0 15Z', ['#ffdd66', '#fff3dc', '#2c9458'][i % 3], 5); }); }
};
export const C0424TumpengCone: React.FC = () => <Cv draw={draw} bg={bg} />;
