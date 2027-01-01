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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };
/** Medan warna halus: f(x,y) → [r,g,b] atau [r,g,b,a] pada grid kecil, dibesarkan licin. */
const fld = (f: (x: number, y: number) => number[], gw = 480, gh = 270) => { const k = document.createElement('canvas'); k.width = gw; k.height = gh; const q = k.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(gw, gh), d = im.data; for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = f(((i + 0.5) / gw) * W, ((j + 0.5) / gh) * H), o = (j * gw + i) * 4; d[o] = v[0]; d[o + 1] = v[1]; d[o + 2] = v[2]; d[o + 3] = v[3] ?? 255; } q.putImageData(im, 0, 0); return k; };

/** Volumetrik: kabus rendah bergulung memenuhi lantai pentas, cahaya belakang biru kelabu menembusi. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 760, '#0b1420', '#1f3448', '#4a6a80')); for (let i = 0; i < 24; i++) { c.fillStyle = lg(c, i * 80, 0, i * 80 + 80, 0, 'rgba(0,0,0,.3)', 'rgba(190,220,240,.05)', 'rgba(0,0,0,.3)'); c.fillRect(i * 80, 0, 80, 760); } c.fillStyle = lg(c, 0, 740, 0, H, '#2a4254', '#0e1a26'); c.fillRect(0, 740, W, 340); for (let i = 0; i < 6; i++) { const x = 160 + i * 320; rr(c, x - 27, 30, 54, 44, 8, '#05090e'); el(c, x, 76, 21, 8, '#e9f6ff'); } rr(c, 0, 20, W, 14, 0, '#05090e'); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 6; i++) { const x = 160 + i * 320, a = (i - 2.5) * 0.05 + 0.07 * wave(t, 1, i * 0.17); beam(c, x, 78, a, 980, 19, 170, '#cfe9fb', 0.34 + 0.06 * wave(t, 1, i * 0.29)); glow(c, x, 78, 90, '#e9f6ff', 0.75); } const fog = (o: number, hz: number, g: number, sp: number, br: number) => fld((x, y) => { const T = TAU * t, u = x / 1920 * TAU, v = (y - 560) / 130; const s = u * 1 - sp * T; const n = Math.sin(s * 2 + 1.7 * Math.sin(v * 1.1 + s + o) + o) + 0.62 * Math.sin(s * 3 - v * 1.7 + 1.9 * Math.sin(v * 0.9 - s * 2 + T) + o * 2) + 0.4 * Math.sin(s * 5 + v * 2.6 + 1.5 * Math.sin(s * 3 + v * 2 - T)) + 0.24 * Math.sin(s * 9 - v * 4.4 + 2 * Math.sin(v * 3 + s * 4 + T)); const h = hz + 34 * Math.sin(s * 2 + o) + 20 * Math.sin(s * 5 - T), e = Math.max(0, Math.min(1, (y - h) / 190)), d = Math.max(0, Math.min(1, e * (0.72 + 0.36 * n) + 0.26 * e)), l = br * (0.62 + 0.26 * n) + 0.2 * (1 - e); return [150 + 105 * l, 178 + 77 * l, 198 + 57 * l, 255 * g * d * d * (3 - 2 * d)]; }, 240, 135); c.drawImage(fog(0, 640, 0.62, 1, 0.5), 0, 0, W, H); c.fillStyle = lg(c, 0, 720, 0, 800, 'rgba(200,226,240,0)', 'rgba(200,226,240,.12)', 'rgba(200,226,240,0)'); c.fillRect(0, 720, W, 80); c.drawImage(fog(2.4, 740, 0.86, 1, 0.8), 0, 0, W, H); c.drawImage(fog(4.1, 860, 0.94, 2, 1), 0, 0, W, H);
  for (let i = 0; i < 60; i++) { const u = fr(t + i * 0.618); el(c, ((i * 277) % W) + 30 * Math.sin(u * 6 + i), 760 - 660 * u, 2, 2, `rgba(226,242,252,${0.5 * Math.sin(Math.PI * u)})`); } vig(c, 0.45, '#050a10');
};
export const C0526LowFogStage: React.FC = () => <Cv draw={draw} bg={bg} />;
