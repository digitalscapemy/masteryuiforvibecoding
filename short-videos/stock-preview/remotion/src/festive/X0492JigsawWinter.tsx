import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

const NX = 7, NY = 5, S = 176, OX = 620, OY = 96, edge = (i: number, j: number, v: boolean) => ((i * 7 + j * 13 + (v ? 5 : 0)) % 2 ? 1 : -1);
const piece = (i: number, j: number) => { const s = S, k = (x0: number, y0: number, x1: number, y1: number, d: number) => { if (!d) return `L${x1} ${y1}`; const ux = (x1 - x0) / s, uy = (y1 - y0) / s, nx = uy * d, ny = -ux * d, P = (a: number, b: number) => `${f1(x0 + ux * a * s + nx * b * s)} ${f1(y0 + uy * a * s + ny * b * s)}`; return `C${P(0.2, -0.02)} ${P(0.42, -0.06)} ${P(0.38, 0.06)}C${P(0.3, 0.18)} ${P(0.36, 0.27)} ${P(0.5, 0.27)}C${P(0.64, 0.27)} ${P(0.7, 0.18)} ${P(0.62, 0.06)}C${P(0.58, -0.06)} ${P(0.8, -0.02)} ${P(1, 0)}`; }; const x = i * s, y = j * s; return `M${x} ${y}` + k(x, y, x + s, y, j ? -edge(i, j, true) : 0) + k(x + s, y, x + s, y + s, i < NX - 1 ? edge(i + 1, j, false) : 0) + k(x + s, y + s, x, y + s, j < NY - 1 ? edge(i, j + 1, true) : 0) + k(x, y + s, x, y, i ? -edge(i, j, false) : 0) + 'Z'; };
const Pic = () => <g><rect width={NX * S} height={NY * S} fill="url(#ps)" /><circle cx={930} cy={190} r={74} fill="#ffe9b0" /><path d="M0 420C160 320 320 360 480 420C640 300 860 300 1232 430V880H0Z" fill="#9fc0de" /><path d="M0 560C240 440 460 500 660 560C860 470 1060 500 1232 560V880H0Z" fill="#d5e5f4" />{[[90, 560, 1.1], [220, 590, 1.5], [1120, 560, 1.3], [980, 590, 0.9]].map(([x, y, s], i) => <T key={i} x={x} y={y} s={s}><path d="M-8 0V-20H8V0Z" fill="#5a3a30" />{[[-14, 62, 76], [-60, 48, 66], [-102, 34, 58]].map(([a, b, h], j) => <g key={j}><path d={`M0 ${a - h}L${b} ${a}H${-b}Z`} fill="#2c6a5a" /><path d={`M0 ${a - h}L${b * 0.55} ${a - h * 0.45}L8 ${a - h * 0.38}L${-b * 0.55} ${a - h * 0.45}Z`} fill="#fff" /></g>)}</T>)}<path d="M430 640V470L540 390L650 470V640Z" fill="#c8323f" /><path d="M540 390L650 470V640H560V390Z" fill="#9a2030" /><path d="M410 480L540 372L670 480L656 500L540 404L424 500Z" fill="#fff" /><path d="M500 640V560H580V640Z" fill="#7a1828" /><path d="M500 560L580 640M580 560L500 640" stroke="#fff" strokeWidth={6} /><rect x={518} y={450} width={44} height={44} fill="#ffe08a" /><path d="M0 660C300 590 700 640 1232 620V880H0Z" fill="#f4f9ff" /><path d="M540 640C520 720 420 780 300 880H520C560 800 590 720 580 640Z" fill="#cfdff0" />{ar(9, (i) => <g key={i}><path d={`M${700 + i * 62} 700V${640 + (i % 2) * 2}`} stroke="#7a4a34" strokeWidth={13} /></g>)}<path d="M690 662H1232M690 686H1232" stroke="#8a5840" strokeWidth={9} />{ar(40, (i) => <circle key={i} cx={(i * i * 37 + i * 211) % 1232} cy={(i * i * 53 + i * 97) % 560} r={4 + (i % 3) * 2} fill="#fff" />)}</g>;
export const X0492JigsawWinter: React.FC = () => {
  const t = useT(), L = ar(NX * NY, (n) => ({i: n % NX, j: Math.floor(n / NX), o: ((n * 11) % 35) / 35}));
  return (
    <Svg bg="#a06a42">
      <defs><Lg id="ps" s={[[0, '#5f8fc8'], [0.6, '#f3c9b4'], [1, '#ffe9c8']]} />{L.map(({i, j}) => <clipPath key={i + '-' + j} id={`z${i}-${j}`}><path d={piece(i, j)} /></clipPath>)}<g id="pic"><Pic /></g></defs>
      {ar(8, (k) => <g key={k}><rect y={k * 140} width={W} height={138} fill={['#b07a4e', '#a56f45', '#b88256', '#9c6840'][k % 4]} />{rng(k + 2, 13, (r, i) => { const y = k * 140 + r() * 134; return <path key={i} d={`M0 ${f1(y)}C600 ${f1(y + r() * 16 - 8)} 1200 ${f1(y - r() * 16 + 8)} 1920 ${f1(y)}`} stroke={i % 2 ? '#7f5232' : '#cf9a6c'} strokeWidth={f1(1 + r() * 3)} opacity={0.4} fill="none" />; })}</g>)}
      <rect x={OX - 4} y={OY - 4} width={NX * S + 8} height={NY * S + 8} fill="#4a2c18" opacity={0.3} />
      {L.map(({i, j, o}) => { const a = ss(0.02 + o * 0.34, 0.1 + o * 0.34, t), b = ss(0.6 + o * 0.28, 0.69 + o * 0.28, t), k = a * (1 - b), r0 = mulberry32(i * 31 + j * 7 + 3), sx = 60 + r0() * 400, sy = 120 + r0() * 720, rr = (r0() - 0.5) * 220, hx = OX + i * S + S / 2, hy = OY + j * S + S / 2, x = lerp(sx, hx, k), y = lerp(sy, hy, k) - Math.sin(Math.PI * k) * 60, lift = Math.sin(Math.PI * k), rot2 = rr * (1 - k); return {k, e: <g key={i + '-' + j} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot2)}) scale(${f1(0.62 + 0.38 * k + lift * 0.1)}) translate(${-(i * S + S / 2)} ${-(j * S + S / 2)})`}>{k < 0.999 && <path d={piece(i, j)} fill="#2a1608" opacity={0.35} transform={`translate(${f1(6 + lift * 20)} ${f1(9 + lift * 26)})`} />}<g clipPath={`url(#z${i}-${j})`}><use href="#pic" /></g><path d={piece(i, j)} fill="none" stroke="#2a3a50" strokeWidth={2.4} opacity={0.5} /><path d={piece(i, j)} fill="none" stroke="#fff" strokeWidth={2} opacity={0.4} transform="translate(1.6 1.8)" /></g>}; }).sort((a, b) => (a.k > 0.999 ? 0 : a.k < 0.001 ? 1 : 2) - (b.k > 0.999 ? 0 : b.k < 0.001 ? 1 : 2)).map((q) => q.e)}
      {(() => { const g = clamp((t - 0.47) / 0.12), x = OX - 300 + g * 1800; return g > 0 && g < 1 ? <g><clipPath id="fr"><rect x={OX} y={OY} width={NX * S} height={NY * S} /></clipPath><path d={`M${x} ${OY}h150l-240 ${NY * S}h-150Z`} fill="#fff" opacity={f1(0.34 * Math.sin(Math.PI * g))} clipPath="url(#fr)" /></g> : null; })()}
    </Svg>
  );
};
