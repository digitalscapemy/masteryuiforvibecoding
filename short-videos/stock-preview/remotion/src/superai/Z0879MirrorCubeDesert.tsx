// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1250, HZ = 640, r = mulberry32(17), CLD = rg(12, (i) => [i / 12 + r() * 0.05, 90 + r() * 400, 0.5 + r() * 0.9, r()]);
const Cl = ({s, f = '#fff'}) => <g transform={`scale(${s})`}><path d="M-210 30Q-214-4-160-10Q-150-60-90-54Q-60-100 0-88Q50-110 86-64Q150-70 158-18Q214-10 210 30Z" fill={f} /><path d="M-210 30Q-200 8-150 12T-20 4T110 10T210 30Z" fill="#e8a89a" opacity={0.45} /></g>;
/** kubus cermin di dataran garam: awan dan pantulan bergerak. */
export const Z0879MirrorCubeDesert: React.FC = () => {
  const t = useT();
  const Sky = ({dir = 1, sp = 1, oy = 0}) => <g>{CLD.map(([p, y, s], i) => <g key={i} transform={`translate(${fr(p + dir * t) * 2700 - 390} ${y + oy})`}><Cl s={s} /></g>)}</g>;
  const TL = [X - 260, 360], TC = [X + 60, 322], TR = [X + 250, 352], BL = [X - 260, 742], BC = [X + 60, 800], BR2 = [X + 250, 752];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="sk" s={[[0, '#7fb3da'], [0.55, '#c9dcea'], [1, '#ffd9c0']]} /><LG id="gr" u={[0, HZ, 0, H]} s={[[0, '#ffe3cf'], [0.3, '#cfdde8'], [1, '#86aed0']]} /><LG id="f1" s={[[0, '#a9cbe4'], [0.72, '#ffe0c9'], [0.73, '#f6e3d6'], [1, '#b9cddd']]} /><LG id="f2" s={[[0, '#6a9cc6'], [0.74, '#e0b8a8'], [0.75, '#d9c0b4'], [1, '#8aa9c4']]} /><clipPath id="c1"><path d={pl([TL, TC, BC, BL])} /></clipPath><clipPath id="c2"><path d={pl([TC, TR, BR2, BC])} /></clipPath><clipPath id="g"><rect y={HZ} width={W} height={H - HZ} /></clipPath><LG id="fd" u={[0, 740, 0, 1080]} s={[[0, '#fff', 0.55], [1, '#fff', 0]]} /><mask id="m"><rect y={HZ} width={W} height={H} fill="url(#fd)" /></mask></defs>
        <rect width={W} height={HZ} fill="url(#sk)" /><Sky /><path d={`M0 ${HZ}V${HZ - 26}L180 ${HZ - 62}L360 ${HZ - 20}L560 ${HZ - 48}L800 ${HZ - 8}L1000 ${HZ}ZM1450 ${HZ}L1600 ${HZ - 36}L1760 ${HZ - 70}L1920 ${HZ - 30}V${HZ}Z`} fill="#b08f9f" opacity={0.7} />
        <rect y={HZ} width={W} height={H - HZ} fill="url(#gr)" /><g clipPath="url(#g)"><g transform={`translate(0 ${2 * HZ}) scale(1 -1)`} opacity={0.5}><Sky /></g></g>
        {rg(9, (i) => { const y = HZ + 14 + i * i * 5.4; return <path key={i} d={`M0 ${y}${rg(14, (j) => `l${W / 28} ${(hs(i, j) - 0.5) * (4 + i * 3)}l${W / 28} ${-(hs(i, j) - 0.5) * (4 + i * 3)}`).join('')}`} stroke="#fff" strokeWidth={1.5 + i * 0.5} fill="none" opacity={0.5} />; })}{rg(60, (i) => { const a = Math.floor(i / 7), y = HZ + 14 + a * a * 5.4, y2 = HZ + 14 + (a + 1) ** 2 * 5.4, x = ((i % 7) + hs(i, 2)) * W / 7; return <path key={`v${i}`} d={`M${x} ${y}L${960 + (x - 960) * 1.16} ${y2}`} stroke="#fff" strokeWidth={1.5 + a * 0.4} opacity={0.4} />; })}
        {/* pantulan di tanah */}<g mask="url(#m)"><path d={pl([BL, BC, [BC[0], 1260], [BL[0], 1110]])} fill="#f0cdbb" /><path d={pl([BC, BR2, [BR2[0], 1120], [BC[0], 1260]])} fill="#8fa9c2" /></g>
        {/* muka kubus */}<path d={pl([TL, TC, BC, BL])} fill="url(#f1)" /><g clipPath="url(#c1)"><g transform="translate(200 120)"><Sky dir={-1} /></g><path d={`M0 642H1900`} stroke="#b08f9f" strokeWidth={10} opacity={0.5} />{rg(4, (i) => <path key={i} d={`M${X - 300} ${668 + i * 30}L${X + 80} ${664 + i * 40}`} stroke="#fff" strokeWidth={2.5} opacity={0.6} />)}<path d={`M${X - 300 + 900 * fr(t * 1)} 300h60l-220 560h-60Z`} fill="#fff" opacity={0.35 * Math.sin(Math.PI * fr(t))} /></g>
        <path d={pl([TC, TR, BR2, BC])} fill="url(#f2)" /><g clipPath="url(#c2)" ><g opacity={0.75} transform="translate(-100 160)"><Sky dir={1} /></g></g><path d={pl([TL, TC, TR], 0)} stroke="#fff" strokeWidth={5} fill="none" strokeLinejoin="round" /><path d={pl([TC, BC], 0)} stroke="#fff" strokeWidth={5} /><path d={pl([BL, BC, BR2], 0)} stroke="#6d7f96" strokeWidth={4} fill="none" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
