import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Zarah kanvas: pertunjukan air pancut malam, jet air menari bergilir dengan lampu aqua, jingga dan ungu. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 800, '#070a20', '#141a44', '#2c2a66')); for (let i = 0; i < 22; i++) { const x = i * 92 - 20, h = 60 + ((i * 89) % 130); rr(c, x, 760 - h, 78, h, 0, '#0d1130'); for (let k = 0; k < 6; k++) if ((i * 3 + k * 5) % 4 === 0) rr(c, x + 12 + (k % 3) * 20, 772 - h + Math.floor(k / 3) * 26, 10, 12, 0, 'rgba(255,214,140,.5)'); } c.fillStyle = lg(c, 0, 760, 0, H, '#1a2050', '#080b22'); c.fillRect(0, 760, W, 320); };
const CL = ['#4ae0f0', '#ff9a4a', '#a86af0']; const draw = (c: C, t: number) => {
  for (let i = 0; i < 60; i++) el(c, (i * 389) % W, (i * 127) % 520, 1.8, 1.8, ca('#dfe6ff', 0.3 + 0.6 * Math.max(0, wave(t, 1 + (i % 3), i * 0.37)))); const J: [number, number, number, number, string][] = []; for (let i = 0; i < 17; i++) { const x = 160 + i * 100, d = i - 8, q = 0.5 + 0.5 * wave(t, 2, -Math.abs(d) * 0.07), h = 210 + 360 * q ** 1.3 + (i === 8 ? 150 * (0.5 + 0.5 * wave(t, 2)) : 0); J.push([x, h, 60 * wave(t, 1, i * 0.06) * (i === 8 ? 0 : 1), i * 0.61, CL[(i + 30) % 3]]); } const pal = (i: number) => mx(CL[i % 3], CL[(i + 1) % 3], 0.5 + 0.5 * wave(t, 1, i * 0.05));
  const scene = (o: number) => { J.forEach(([x, h, l, ph], i) => { const f = pal(Math.abs(i - 8)); glow(c, x, 760, 130, f, 0.6 * o); c.save(); c.globalCompositeOperation = 'lighter'; for (const [w, a] of [[19, 0.16], [9, 0.3], [3.4, 0.7]]) { c.strokeStyle = lg(c, 0, 760, 0, 760 - h, ca(w < 5 ? '#ffffff' : f, a * o), ca(f, a * 0.5 * o)); c.lineWidth = w; c.beginPath(); c.moveTo(x, 760); c.quadraticCurveTo(x + l * 0.3, 760 - h * 0.6, x + l, 760 - h); c.stroke(); } for (let k = 0; k < 46; k++) { const s = (k * 0.618 + ph) % 1, u = fr(t * 4 + s), sp = ((k * 37) % 100) / 50 - 1, x1 = x + l + sp * (26 + 74 * u) * (0.4 + h / 700), y = 760 - h - 26 * u * (1 - Math.abs(sp)) * 2 + (h + 26) * u * u; if (y < 762) { el(c, x1, y, 2.6, 4.2, ca(k % 3 ? f : '#ffffff', 0.62 * (1 - u * 0.75) * o * Math.min(1, u * 12))); } } const y0 = 760 - h; c.fillStyle = rg(c, x + l, y0 + 20, 70, ca('#ffffff', 0.3 * o), ca(f, 0.16 * o), ca(f, 0)); c.fillRect(x + l - 70, y0 - 50, 140, 140); c.restore(); }); };
  scene(1); c.save(); c.beginPath(); c.rect(0, 762, W, 320); c.clip(); c.translate(0, 1520 + 4); c.scale(1, -1); c.translate(0, 760 * 0.0); scene(0.34); c.restore(); rr(c, 90, 752, 1740, 14, 7, '#3a4286'); rr(c, 90, 752, 1740, 4, 2, '#8a94e0'); for (let i = 0; i < 70; i++) { const y = 785 + ((i * 53) % 290), x = (i * 347) % W, w = 50 + (y - 760) * 0.5, a = 0.5 + 0.5 * wave(t, 2, i * 0.29), q = Math.max(0, Math.min(16, Math.round((x - 160) / 100))); c.save(); c.globalCompositeOperation = 'lighter'; el(c, x + 16 * wave(t, 1, i * 0.17), y, w, 2.6, ca(pal(Math.abs(q - 8)), 0.3 * a)); c.restore(); } for (let i = 0; i < 34; i++) { const u = fr(t * 2 + i * 0.382), x = 160 + ((i * 7) % 17) * 100 + ((i * 41) % 80) - 40; es(c, x, 790 + (i % 5) * 22, 10 + 66 * u, 3 + 12 * u, ca('#dff4ff', 0.34 * (1 - u) * Math.min(1, u * 8)), 2); } vig(c, 0.35, '#03040f');
};
export const C0546FountainShow: React.FC = () => <Cv draw={draw} bg={bg} />;
