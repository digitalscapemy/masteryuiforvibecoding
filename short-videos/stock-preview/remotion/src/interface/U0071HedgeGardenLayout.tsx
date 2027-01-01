import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Taman pagar renek dari atas berbentuk layout halaman. Teknik: ilustrasi botani top-down. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(7), HG = [[120, 90, 1080, 110, 0], [120, 230, 640, 330, 1], [790, 230, 410, 330, 2], [120, 590, 340, 390, 3], [490, 590, 340, 390, 4], [860, 590, 340, 390, 5]], LF = A(900, () => [r0(), r0(), 5 + r0() * 8, r0()]), FW = A(90, () => [r0(), r0(), r0()]), GV = A(1100, () => [r0() * W, r0() * H, r0()]);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#ecdfc2', '#dfcda8'); c.fillRect(0, 0, W, H); GV.forEach((g) => { c.fillStyle = al(g[2] > 0.5 ? '#ffffff' : '#a58c5e', 0.35); c.fillRect(g[0], g[1], 3, 3); }); const sx = 20 + 7 * sn(t), sy = 26;
  HG.forEach((h) => { const [x, y, w, hh, id] = h, b = 30; R(c, x + sx, y + sy, w, hh, 16, al('#5b4a26', 0.38)); R(c, x, y, w, hh, 16, '#2f6b35'); LF.forEach((l, i) => { if (i % 2) return; const per = 2 * (w + hh), d = (l[0] * per + i) % per, o = l[1] * b; const p = d < w ? [x + d, y + o] : d < w + hh ? [x + w - o, y + d - w] : d < 2 * w + hh ? [x + d - w - hh, y + hh - o] : [x + o, y + d - 2 * w - hh]; C(c, p[0], p[1], l[2], ['#3f8a42', '#57a552', '#2a6230', '#74bd63'][Math.floor(l[3] * 4)]); }); R(c, x + b, y + b, w - b * 2, hh - b * 2, 8, id === 1 ? '#9fd08a' : id === 0 ? '#8cc47a' : '#86bd74'); R(c, x + b, y + b, w - b * 2, 16, 4, al('#1c4a24', 0.35)); R(c, x + b, y + b, 14, hh - b * 2, 4, al('#1c4a24', 0.25)); });
  const bsh = (x: number, y: number, r: number, k = '#3f8a42') => { C(c, x + r * 0.5 + 4 * sn(t), y + r * 0.6, r, al('#1c4a24', 0.4)); C(c, x, y, r, mx(k, '#123a1c', 0.3)); A(14, (i) => { const a = i * 2.4, q = r * Math.sqrt(i / 14) * 0.8; C(c, x - r * 0.1 + Math.cos(a) * q, y - r * 0.12 + Math.sin(a) * q, r * 0.26, i % 2 ? mx(k, '#ffffff', 0.12) : mx(k, '#ffffff', 0.28)); }); };
  A(5, (i) => bsh(200 + i * 64 + (i ? 480 : 0) + (i ? i * 24 : 0), 145, 21)); const fx = 440, fy = 395; C(c, fx + 10, fy + 14, 112, al('#1c4a24', 0.4)); C(c, fx, fy, 110, '#e7dcc6'); C(c, fx, fy, 94, LG(c, fx - 80, fy - 80, fx + 80, fy + 80, '#8fdcf0', '#3f9ecb')); A(4, (i) => { const u = fr(t * 4 + i / 4); C(c, fx, fy, 20 + u * 72, null, al('#ffffff', 0.7 * (1 - u)), 4); }); C(c, fx, fy, 24, '#e7dcc6'); A(16, (i) => { const a = (i / 16) * TAU, u = fr(t * 6 + i * 0.37), d = 16 + u * 58; C(c, fx + Math.cos(a) * d, fy + Math.sin(a) * d, 6 * (1 - u * 0.5), al('#ffffff', 0.9 * (1 - u * 0.6))); }); C(c, fx, fy, 12 + 3 * sn(t, 8), '#ffffff'); [[220, 320], [220, 470], [660, 320], [660, 470]].forEach((p) => bsh(p[0], p[1], 34, '#4f9a46'));
  CP(c, () => c.rect(820, 260, 350, 270), () => { A(9, (i) => R(c, 820, 262 + i * 31, 350, 17, 0, i % 2 ? '#9fd08a' : '#79b369')); [[905, 345, 42], [1000, 450, 56], [1100, 350, 48]].forEach((q) => bsh(q[0], q[1], q[2], '#e48fb0')); });
  [3, 4, 5].forEach((id, n) => { const [x, y, w, hh] = HG[id], k = ['#e8506a', '#f7c644', '#9a6be0'][n], pr = (i: number) => 1 + 0.18 * sn(t, 2, i * 0.13); R(c, x + 50, y + 50, w - 100, 150, 10, '#6b4a2c'); FW.slice(n * 30, n * 30 + 30).forEach((f, i) => { const px = x + 66 + (i % 6) * 42 + f[0] * 12, py = y + 66 + Math.floor(i / 6) * 29 + f[1] * 10; A(5, (q) => { const a = (q / 5) * TAU + f[2] * 6; C(c, px + Math.cos(a) * 7 * pr(i), py + Math.sin(a) * 7 * pr(i), 7 * pr(i), mx(k, '#ffffff', f[2] * 0.4)); }); C(c, px, py, 5, '#fff3c0'); }); R(c, x + 50, y + 232, 200, 22, 11, '#4f9a46'); R(c, x + 50, y + 272, 240, 13, 6, '#5fa854'); R(c, x + 50, y + 300, 170, 13, 6, '#5fa854'); bsh(x + w - 76, y + 322, 24); });
  A(3, (i) => { const u = fr(t + i * 0.33), x = lp(-560, 2260, u), y = 200 + i * 330; EL(c, x, y, 260, 110, al('#3a3a20', 0.09)); EL(c, x + 120, y + 40, 200, 80, al('#3a3a20', 0.09)); }); A(2, (i) => { const a = TAU * (t + i * 0.5), x = 1540 + Math.cos(a) * 130, y = 540 + Math.sin(a * 2) * 200, f = Math.abs(sn(t, 16, i * 0.3)); T(c, x, y, a + 1, 1, () => { EL(c, 14, -2, 15 * (0.4 + f), 22, '#f59a3c', null, 0, 0.4); EL(c, -14, -2, 15 * (0.4 + f), 22, '#f59a3c', null, 0, -0.4); R(c, -3, -18, 6, 38, 3, '#3a2a18'); }); }); GR(c, 0.06);
};

export const U0071HedgeGardenLayout: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
