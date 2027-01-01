import React from 'react';
import {TAU, useT} from '../lib';
import {along, arr, mod, P2, rnd, S, sh, sm} from './kit1720';

/** Sulaman atas denim: benang mengisi laluan basikal jahitan demi jahitan, kemudian dibuka semula dari hujung sama. */
const ci = (x: number, y: number, r: number): P2[] => arr(41, (i) => [x + r * Math.cos((i / 40) * TAU - 1.57), y + r * Math.sin((i / 40) * TAU - 1.57)]);
const len = (p: P2[]) => p.slice(1).reduce((a, b, i) => a + Math.hypot(b[0] - p[i][0], b[1] - p[i][1]), 0);
const A: P2 = [470, 700], F: P2 = [1010, 700], RD = '#f0443a', WH = '#fff8ea';
const PA: {p: P2[]; c: string; w: number}[] = [{p: ci(470, 700, 205), c: WH, w: 26}, {p: ci(1010, 700, 205), c: WH, w: 26}, {p: ci(470, 700, 176), c: '#f5b83a', w: 15}, {p: ci(1010, 700, 176), c: '#f5b83a', w: 15}, {p: [A, [640, 440], [892, 424], [724, 716], A], c: RD, w: 34}, {p: [[640, 440], [724, 716]], c: RD, w: 34}, {p: [[872, 350], [900, 430], F], c: RD, w: 32}, {p: [[640, 440], [618, 372]], c: WH, w: 22}, {p: [[552, 366], [690, 360]], c: '#7a4526', w: 38}, {p: [[872, 350], [960, 334], [1012, 352], [1018, 402], [976, 428], [938, 420]], c: '#7a4526', w: 28}, {p: ci(724, 716, 46), c: '#f5b83a', w: 19}];
const LS = PA.map((q) => len(q.p)), TT = LS.reduce((a, b) => a + b, 0);
export const P0979StitchedBike: React.FC = () => {
  const t = useT(), u = mod(t + 0.5), on = sm(0.02, 0.42, u) * 1.02, off = sm(0.58, 0.98, u) * 1.02, step = Math.floor(mod(t * 12 + 0.17) * 3);
  const stitch = (x: number, y: number, a: number, w: number, c: string, k: React.Key, l = 8) => <g key={k} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})`}><path d={`M0 ${-w / 2}V${w / 2}`} stroke="#14243f" strokeWidth={l} strokeLinecap="round" transform="translate(2.5 4)" opacity={0.45} /><path d={`M0 ${-w / 2}V${w / 2}`} stroke={sh(c, -0.16)} strokeWidth={l} strokeLinecap="round" /><path d={`M-1.4 ${-w / 2}V${w / 2}`} stroke={sh(c, 0.16)} strokeWidth={l * 0.45} strokeLinecap="round" /></g>;
  let acc = 0, tip: P2 | null = null; const el: React.ReactNode[] = [];
  PA.forEach((q, j) => { const n = Math.round(LS[j] / 9.5); for (let i = 0; i < n; i++) { const g = (acc + (LS[j] * i) / n) / TT; if (g > on || g < off) continue; const [x, y, a] = along(q.p, (i + 0.5) / n); el.push(stitch(x, y, (a * 180) / Math.PI + 14, q.w, q.c, `${j}-${i}`)); if (on < 1) tip = [x, y]; } acc += LS[j]; });
  const spokes = (x: number, y: number, k: string) => arr(12, (i) => { const a = ((i * 30 + step * 10) * Math.PI) / 180; return arr(4, (m) => { const r = 34 + m * 34; return stitch(x + r * Math.cos(a), y + r * Math.sin(a), (a * 180) / Math.PI + 90, 24, '#cfe0f2', `${k}${i}-${m}`, 5); }); }), show = on > 0.99 && off < 0.02, run = mod(t * 3);
  return <S bg="#2f5585">
    <defs><pattern id="d" width={14} height={14} patternUnits="userSpaceOnUse"><rect width={14} height={14} fill="#33598a" /><path d="M-2 16L16 -2M-9 9L9 -9M5 23L23 5" stroke="#4a76aa" strokeWidth={3.2} /><path d="M-2 11L11 -2M4 18L18 4" stroke="#264a78" strokeWidth={2} /></pattern></defs><rect width={1920} height={1080} fill="url(#d)" />{rnd(3, 90, (r, i) => <path key={i} d={`M${r() * 1920} ${r() * 1080}v${20 + r() * 90}`} stroke={i % 2 ? '#6b93c2' : '#234470'} strokeWidth={3} opacity={0.35} />)}
    {/* kelim denim kanan */}<path d="M1560 -10V1090" stroke="#234470" strokeWidth={54} opacity={0.5} /><path d="M1552 -10V1090" stroke="#3f6a9f" strokeWidth={40} />{[1538, 1566].map((x) => <g key={x}><path d={`M${x} ${-60}V1140`} stroke="#14243f" strokeWidth={7} strokeDasharray="26 14" opacity={0.5} transform="translate(3 4)" /><path d={`M${x} ${-60}V1140`} stroke="#f0a03a" strokeWidth={7} strokeDasharray="26 14" strokeLinecap="round" /></g>)}
    {arr(33, (i) => stitch(150 + i * 36, 934 + 7 * Math.sin(i * 0.8), 90, 24, i % 6 === 5 ? '#f5b83a' : WH, 'g' + i, 7))}{[[250, 250], [1260, 210]].map(([x, y], i) => <g key={i}>{arr(12, (k) => { const a = k * 30; return stitch(x + 42 * Math.cos((a * Math.PI) / 180), y + 42 * Math.sin((a * Math.PI) / 180), a + 90, 52, i ? '#f5b83a' : RD, 'f' + i + k, 11); })}{arr(5, (k) => stitch(x - 12 + k * 6, y, 0, 24, i ? RD : '#f5b83a', 'c' + i + k, 6))}</g>)}
    {show && <g>{spokes(470, 700, 'p')}{spokes(1010, 700, 'q')}</g>}{el}
    {tip && <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${34 + 7 * Math.sin(TAU * run * 8)})`}><path d="M0 0Q90 -150 240 -130T420 -300" stroke={RD} strokeWidth={6} fill="none" /><path d="M0 0L-9 -150Q-9 -176 0 -178Q9 -176 9 -150Z" fill="#e3e9ef" stroke="#8a96a3" strokeWidth={3} /><ellipse cy={-156} rx={2.6} ry={11} fill="#33598a" /></g>}
  </S>;
};
