import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Sel automaton hidup mati ikut jiran: pulsar dan pengayun bertukar generasi. Teknik: grid jubin. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GW = 64, GH = 36, GEN: Uint8Array[] = (() => { let g = new Uint8Array(GW * GH); const put = (x: number, y: number, p: string[]) => p.forEach((r, j) => [...r].forEach((v, i) => { if (v === 'O') g[((y + j + GH) % GH) * GW + ((x + i + GW) % GW)] = 1; })); const PU = ['..OOO...OOO..', '.............', 'O....O.O....O', 'O....O.O....O', 'O....O.O....O', '..OOO...OOO..', '.............', '..OOO...OOO..', 'O....O.O....O', 'O....O.O....O', 'O....O.O....O', '.............', '..OOO...OOO..'], PD = ['..O....O..', 'OO.OOOO.OO', '..O....O..'], TO = ['.OOO', 'OOO.'], BE = ['OO..', 'O...', '...O', '..OO']; const HV = ['.OO.', 'O..O', '.OO.'], BL = ['OOO'], SQ = ['OO', 'OO']; ([[PU, 4, 2], [PU, 4, 20], [PU, 47, 2], [PU, 47, 20], [PD, 27, 7], [PD, 27, 26], [TO, 20, 17], [BE, 30, 16], [BL, 20, 2], [BL, 20, 33], [SQ, 20, 27], [SQ, 42, 27], [HV, 19, 11], [SQ, 41, 11]] as [string[], number, number][]).forEach(([p, x, y]) => put(x, y, p)); const o: Uint8Array[] = []; for (let n = 0; n < 30; n++) { o.push(g); const h = new Uint8Array(GW * GH); for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { let s = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (i || j) s += g[((y + j + GH) % GH) * GW + ((x + i + GW) % GW)]; h[y * GW + x] = s === 3 || (s === 2 && g[y * GW + x]) ? 1 : 0; } g = h; } return o; })();

const draw = (c: Ctx, t: number) => {
  BG(c, '#2c331c'); const s = t * 30, k = Math.floor(s) % 30, f = sm((s - Math.floor(s)) / 0.55), a = GEN[(k + 29) % 30], b = GEN[k], Z = 30;
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const i = y * GW + x, v = mx(a[i], b[i], f), X = x * Z + 15, Y = y * Z + 15, w = 0.5 + 0.5 * Math.sin(x * 0.16 + y * 0.22 - TAU * t); R(c, X - 13, Y - 13, 26, 26, 6, M('#39422533'.slice(0, 7), '#465130', w)); if (v > 0.01) { const born = b[i] && !a[i], die = a[i] && !b[i], h = 13 * v; R(c, X - h + 1, Y - h + 3, h * 2, h * 2, 6, '#141809'); R(c, X - h, Y - h, h * 2, h * 2, 6, born ? M('#fff4b0', M('#c9d24a', '#f2cf3d', w), s - Math.floor(s)) : die ? M(M('#c9d24a', '#f2cf3d', w), '#e2763a', f * 1.6) : M('#c9d24a', '#f2cf3d', w)); R(c, X - h * 0.6, Y - h * 0.68, h * 0.9, h * 0.28, 3, '#ffffff77'); } }
  const v = c.createRadialGradient(960, 540, 420, 960, 540, 1180); v.addColorStop(0, '#00000000'); v.addColorStop(1, '#10130acc'); c.fillStyle = v; c.fillRect(0, 0, W, H);
};

export const Z0041LifeAutomaton: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
