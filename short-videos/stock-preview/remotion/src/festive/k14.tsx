import React from 'react';
import {ball, circ, Item, lin, M, Mat, merge, Mesh, RX, RY, RZ, S, slab, sub, surf, T, V, along, lathe, ID} from './k13gl';
import {f1} from './k13';
/** Alat watak haiwan untuk festive-14 */
export type MHp = {fur: string; face: string; ink?: string; sw?: number; eye?: number; look?: number; mouth?: number; blush?: string; ear?: string; brow?: number};
/** Kepala monyet 2D, jejari ~60, pusat (0,0). eye 0..1 buka, mouth 0..1 buka */
export const MH: React.FC<MHp> = ({fur, face, ink = '#2a1512', sw = 0, eye = 1, look = 0, mouth = 0.3, blush, ear, brow = 0}) => { const st = sw ? {stroke: ink, strokeWidth: sw, strokeLinejoin: 'round' as const} : {}; return <g>
  {[-1, 1].map((s) => <g key={s}><circle cx={s * 62} cy={2} r={25} fill={fur} {...st} /><circle cx={s * 64} cy={4} r={15} fill={ear ?? face} /></g>)}
  <path d="M-62 4C-66 -44 -36 -66 -8 -66C-6 -76 2 -82 10 -84C8 -78 10 -72 12 -66C40 -64 66 -42 62 4C60 42 34 62 0 62C-34 62 -60 42 -62 4Z" fill={fur} {...st} />
  <path d="M0 -24C-14 -44 -48 -38 -48 -8C-48 6 -42 12 -42 22C-42 46 -22 56 0 56C22 56 42 46 42 22C42 12 48 6 48 -8C48 -38 14 -44 0 -24Z" fill={face} {...(sw ? {stroke: ink, strokeWidth: sw * 0.6} : {})} />
  {blush && [-1, 1].map((s) => <ellipse key={s} cx={s * 31} cy={16} rx={9} ry={6} fill={blush} opacity={0.7} />)}
  {[-1, 1].map((s) => (eye > 0.25 ? <g key={s}><ellipse cx={s * 20 + look * 3} cy={-5} rx={7.5} ry={9.5 * eye} fill={ink} /><circle cx={s * 20 + look * 3 + 2.5} cy={-9} r={2.7} fill="#fff" /></g> : <path key={s} d={`M${s * 20 - 9} -3q9 -9 18 0`} stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" />))}
  {brow > 0 && [-1, 1].map((s) => <path key={s} d={`M${s * 11} -21Q${s * 20} ${-28 - brow * 4} ${s * 30} -20`} stroke={fur} strokeWidth={5} fill="none" strokeLinecap="round" />)}
  <path d="M-6 14q6 -5 12 0q-2 6 -6 6t-6 -6Z" fill={ink} /><path d={`M-17 28Q0 ${f1(36 + 4 * mouth)} 17 28Q${14} ${f1(32 + 22 * mouth)} 0 ${f1(34 + 20 * mouth)}Q-14 ${f1(32 + 22 * mouth)} -17 28Z`} fill={mouth > 0.15 ? '#a8323a' : 'none'} stroke={ink} strokeWidth={3.4} strokeLinejoin="round" />
</g>; };
export const SP = ball(26, 18), SPL = ball(16, 10), CYL = lathe([[1, 0], [1, 1]], 16), CONE = lathe([[1, 0], [0.02, 1]], 20);
export type Mt = Partial<Item>;
/** bola elips pada induk */
export const B = (x: Mat, p: V, s: V | number, c: string | V, o: Mt = {}, r: Mat = ID): Item => ({m: SP, x: M(x, T(...p), r, typeof s === 'number' ? S(s) : S(...s)), c, rough: 0.7, ...o});
/** anggota badan: silinder + bola di dua hujung */
export const limb = (x: Mat, a: V, b: V, r: number, c: string | V, o: Mt = {}, r2 = r): Item[] => { const d = sub(b, a), l = Math.hypot(...d); return [{m: r2 === r ? CYL : taper(r2 / r), x: M(x, along(a, d), S(r, l, r)), c, rough: 0.7, ...o}, {m: SPL, x: M(x, T(...a), S(r)), c, rough: 0.7, ...o}, {m: SPL, x: M(x, T(...b), S(r2)), c, rough: 0.7, ...o}]; };
const TP = new Map<string, Mesh>(); const taper = (k: number) => { const q = k.toFixed(2); if (!TP.has(q)) TP.set(q, lathe([[1, 0], [k, 1]], 16)); return TP.get(q)!; };
/** rantai bola/silinder melalui titik (ekor dsb.) */
export const chain = (x: Mat, p: V[], r: (s: number) => number, c: string | V, o: Mt = {}): Item[] => p.slice(1).flatMap((b, i) => limb(x, p[i], b, r(i / (p.length - 1)), c, o, r((i + 1) / (p.length - 1))).slice(i ? 2 : 0).concat(i ? limb(x, p[i], b, r(i / (p.length - 1)), c, o, r((i + 1) / (p.length - 1))).slice(0, 1) : []));
/** Kepala monyet 3D jejari ~1 menghadap +z */
export const MH3 = (x: Mat, fur: string, face: string, o: Mt = {}, e: {eye?: number; mouth?: number; dark?: string; eyeO?: Mt} = {}): Item[] => { const dk = e.dark ?? '#1c0f0c', ey = e.eye ?? 1; return [
  B(x, [0, 0, 0], [1, 0.96, 0.92], fur, o), ...[-1, 1].flatMap((s) => [B(x, [s * 1.02, 0.02, -0.05], [0.4, 0.42, 0.17], fur, o), B(x, [s * 1.05, 0.02, 0.06], [0.26, 0.28, 0.12], face, o), B(x, [s * 0.34, 0.12, 0.62], [0.42, 0.42, 0.34], face, o), B(x, [s * 0.33, 0.12, 0.935], [0.115, 0.15 * Math.max(0.12, ey), 0.06], dk, {...o, rough: 0.15, coat: 1, metal: 0, ...e.eyeO}), B(x, [s * 0.33 + 0.04, 0.18, 0.985], 0.032 * (ey > 0.3 ? 1 : 0.01), '#ffffff', {em: 0.6})]),
  B(x, [0, -0.3, 0.62], [0.54, 0.42, 0.44], face, o), B(x, [0, -0.08, 1.04], [0.1, 0.07, 0.06], dk, {...o, ...e.eyeO}), B(x, [0, -0.4, 1.0], [0.24, 0.02 + 0.13 * (e.mouth ?? 0.3), 0.09], '#8c2430', {...o}), ...[0, 1, 2].map((i) => ({m: CONE, x: M(x, T((i - 1) * 0.12, 0.88, 0.05), RZ((1 - i) * 0.4), RX(-0.15), S(0.1, 0.34 - Math.abs(i - 1) * 0.1, 0.1)), c: fur, rough: 0.7, ...o} as Item))]; };
/** syiling lubang segi empat, menghadap z, jejari 1 */
export const COIN = merge([[slab(circ(48), 0.12, 0.02, circ(48).map(([a, b]) => { const k = 0.27 / Math.max(Math.abs(a), Math.abs(b)); return [a * k, b * k] as [number, number]; })), ID], ...[-1, 1].flatMap((s) => [[ringM(0.84, 0.96, 0.05), T(0, 0, s * 0.06)], [ringS(0.3, 0.4, 0.05), T(0, 0, s * 0.06)], ...[0, 1, 2, 3].map((i) => [ball(8, 5), M(RZ(i * Math.PI / 2), T(0.62, 0, s * 0.06), S(0.1, 0.045, 0.035))])])] as never);
function ringM(a: number, b: number, h: number): Mesh { return surf(48, 3, (u, v) => { const q = u * Math.PI * 2, i = Math.round(v * 3), r = [a, a + (b - a) * 0.3, b - (b - a) * 0.3, b][i], z = [0, h / 2, h / 2, 0][i]; return [Math.cos(q) * r, Math.sin(q) * r, z]; }); }
function ringS(a: number, b: number, h: number): Mesh { return surf(48, 3, (u, v) => { const q = u * Math.PI * 2, i = Math.round(v * 3), r = [a, a + (b - a) * 0.3, b - (b - a) * 0.3, b][i], z = [0, h / 2, h / 2, 0][i], k = 1 / Math.max(Math.abs(Math.cos(q)), Math.abs(Math.sin(q))); return [Math.cos(q) * k * r, Math.sin(q) * k * r, z]; }); }
void lin; void RY;
