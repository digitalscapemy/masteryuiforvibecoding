import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, seg} from '../ramadan/M201CompassConstruct';
import {at, E, lin, P, Pg, rad, Scene, shadow} from './K201ParcelFold';

/** Beg kain linen: jarum menyulam biri-biri dan dahan zaitun, jahitan demi jahitan. */
type S = [number, number, number, number, string, number];
const BUILD = (): S[] => {
  const out: S[] = [], r = mulberry32(6), ns = 'http://www.w3.org/2000/svg';
  const line = (d: string, c: string, len = 19, w = 7) => { const p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); const L = p.getTotalLength(), n = Math.round(L / len); for (let i = 0; i < n; i++) { const a = p.getPointAtLength((i / n) * L), b = p.getPointAtLength(((i + 0.84) / n) * L); out.push([a.x, a.y, b.x, b.y, c, w]); } };
  const satin = (x: number, y: number, rx: number, ry: number, rot: number, c: string[], n: number) => { for (let i = 0; i < n; i++) { const u = -1 + (2 * (i + 0.5)) / n, h = Math.sqrt(1 - u * u) * ry, X = u * rx, co = Math.cos(rot), si = Math.sin(rot); out.push([x + X * co + h * si, y + X * si - h * co, x + X * co - h * si, y + X * si + h * co, c[i % c.length], (2 * rx) / n + 1.6]); } };
  for (const [x, d] of [[-120, 0], [-70, 6], [70, 6], [122, 0]]) satin(x, 160 + d, 13, 66, 0, ['#34303c', '#463f4e'], 5);
  // bulu: simpulan bulat bertindih
  for (let i = 0; i < 46; i++) { const a = i * 2.4, q = Math.sqrt(i / 46), x = Math.cos(a) * q * 178, y = 26 + Math.sin(a) * q * 104, R = 25 + r() * 7; for (let k = 0; k < 9; k++) { const b = (k * TAU) / 9 + r() * 0.3; out.push([x + Math.cos(b) * R, y + Math.sin(b) * R, x + Math.cos(b + 0.72) * R, y + Math.sin(b + 0.72) * R, ['#fffaf0', '#f0e4cd', '#e2d2b4'][(i + k) % 3], 7.5]); } }
  satin(-206, -36, 44, 62, 0.35, ['#34303c', '#4a4252'], 17); satin(-152, -64, 11, 36, 1.1, ['#34303c', '#4a4252'], 6); satin(-250, -64, 11, 34, -0.9, ['#34303c', '#4a4252'], 6); line('M-226 -46h1M-196 -42h1', '#fffaf0', 5, 9);
  line('M-196 -92C-150 -140 -92 -84 -128 -48C-150 -28 -176 -52 -158 -70', '#d59b3a', 13, 12); line('M-226 -88C-262 -140 -318 -96 -288 -56C-270 -34 -242 -52 -256 -70', '#d59b3a', 13, 12);
  line('M-330 236C-180 214 180 214 330 236', '#3f7a58', 22, 8); for (let i = 0; i < 18; i++) { const x = -310 + i * 36.5; satin(x, 214 - (i % 2 ? 0 : -34), 8, 20, i % 2 ? 0.6 : 2.4, ['#4c8d66', '#6fae7d'], 5); }
  for (const [x, y] of [[-270, 150], [262, 146], [300, 40], [-318, 40]]) { for (let k = 0; k < 6; k++) { const a = (k * TAU) / 6; satin(x + Math.cos(a) * 19, y + Math.sin(a) * 19, 8, 15, a + Math.PI / 2, ['#cf4d3d', '#e36b56'], 5); } satin(x, y, 9, 9, 0, ['#f0b93f'], 4); }
  satin(196, -150, 30, 46, 0.5, ['#cf4d3d', '#e36b56'], 12); satin(236, -150, 30, 46, -0.5, ['#cf4d3d', '#e36b56'], 12);
  return out;
};
let SS: S[] | null = null;
const CX = 1220, CY = 610;
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, W, H, '#33566b', '#274457', '#1b3142'); g.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 2000; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.035})`; g.fillRect(r() * W, r() * H, 2 + r() * 70, 2); }
  g.fillStyle = rad(g, 700, 300, 1300, 'rgba(255,235,200,0.24)', 'rgba(5,15,25,0.4)'); g.fillRect(0, 0, W, H);
  shadow(g, CX + 40, CY + 60, 640, 560, 0.55);
  for (const [d, w] of [['M960 210C940 -160 1080 -260 1220 -260C1360 -260 1500 -160 1480 210', 52]] as const) { P(g, d, null, '#b9a27c', w + 6); P(g, d, null, '#e3d3b1', w); }
  const bag = 'M790 190C940 176 1500 176 1650 190C1668 420 1690 800 1684 1120H756C750 800 772 420 790 190Z'; P(g, bag, lin(g, 760, 0, 1690, 0, '#dccba6', '#f1e6cc', '#e6d7b6', '#cbb68e'));
  g.save(); g.clip(new Path2D(bag)); for (let x = 740; x < 1700; x += 6) { g.fillStyle = `rgba(120,92,50,${0.05 + r() * 0.09})`; g.fillRect(x, 170, 2, 960); } for (let y = 170; y < 1100; y += 6) { g.fillStyle = `rgba(120,92,50,${0.05 + r() * 0.09})`; g.fillRect(740, y, 960, 2); } g.restore();
  P(g, 'M790 232C940 218 1500 218 1650 232', null, 'rgba(120,92,50,0.6)', 3); g.setLineDash([16, 10]); P(g, 'M794 222C940 208 1500 208 1648 222M800 1060V240M1642 1060V240', null, '#a98c5d', 4); g.setLineDash([]); for (const x of [960, 1480]) { R4(g, x); }
};
const R4 = (g: Ctx, x: number) => { Pg(g, [[x - 28, 196], [x + 28, 196], [x + 28, 268], [x - 28, 268]], '#e3d3b1', '#a98c5d', 3); Pg(g, [[x - 24, 200], [x + 24, 264]], null, '#a98c5d', 4, false); Pg(g, [[x + 24, 200], [x - 24, 264]], null, '#a98c5d', 4, false); };
const dr = (g: Ctx, t: number) => {
  SS = SS ?? BUILD(); const k = seg(t, 0.01, 0.62) - seg(t, 0.8, 0.99), n = k * SS.length, m = Math.min(SS.length - 1, Math.floor(n));
  at(g, CX, CY, () => {
    g.lineCap = 'round'; const L = (o: number, f: (s: S, i: number) => void) => { for (let i = 0; i < n && i < SS!.length; i++) f(SS![i], i); };
    g.strokeStyle = 'rgba(70,45,15,0.3)'; L(0, (s) => { g.lineWidth = s[5]; g.beginPath(); g.moveTo(s[0] + 3, s[1] + 4); g.lineTo(s[2] + 3, s[3] + 4); g.stroke(); });
    L(0, (s) => { g.strokeStyle = s[4]; g.lineWidth = s[5]; g.beginPath(); g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = s[5] * 0.24; g.beginPath(); g.moveTo(s[0] - 1, s[1] - 1.5); g.lineTo(s[2] - 1, s[3] - 1.5); g.stroke(); });
    const s = SS![m], w = Math.sin(t * TAU * 60) * 8, nx = s[2] + (330 - s[2]) * (1 - Math.min(1, k * 12)) * 1, ny = s[3] + (-330 - s[3]) * (1 - Math.min(1, k * 12)), fin = seg(t, 0.62, 0.68) - seg(t, 0.74, 0.8), ax = nx + (330 - nx) * fin, ay = ny + (-330 - ny) * fin - Math.abs(w);
    if (k > 0.01) P(g, `M${s[2]} ${s[3]}Q${(s[2] + ax) / 2 + 60} ${(s[3] + ay) / 2 + 90 - 40 * fin} ${ax + 96} ${ay - 150}`, null, s[4], 5, false);
    at(g, ax + 14, ay + 22, () => P(g, 'M0 0L104 -164', null, 'rgba(60,40,15,0.28)', 9)); at(g, ax, ay, () => { P(g, 'M0 0L96 -158C104 -170 118 -160 112 -148Z', lin(g, 40, -70, 60, -60, '#ffffff', '#93a3ae')); P(g, 'M94 -148L104 -160', null, '#53626d', 4); });
  }, 0, 1.28);
};
export const K216ToteEmbroidery: React.FC = () => <Scene st={st} dr={dr} ph={0.6} grain={0.1} />;
