import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Infografik garis: kilang, trak, kapal, gudang dan kedai disambung satu laluan; denyut barang sampai di sambungan putus lalu jatuh, bahagian hujung menunggu kosong. */
const seg = (a: number[], b: number[], q: number) => { const m = 1 - q, dx = (b[0] - a[0]) * 0.5; const c = [a, [a[0] + dx, a[1]], [b[0] - dx, b[1]], b]; return [0, 1].map((k) => m ** 3 * c[0][k] + 3 * m * m * q * c[1][k] + 3 * m * q * q * c[2][k] + q ** 3 * c[3][k]); };
const N = [[210, 780], [590, 560], [980, 790], [1370, 560], [1710, 780]];
const route = (i: number) => { const [a, b] = [N[i], N[i + 1]], d = (b[0] - a[0]) * 0.5; return `M${a}C${a[0] + d} ${a[1]} ${b[0] - d} ${b[1]} ${b}`; };
const BL = '#0c1d3c', WT = '#eaf4ff', RD = '#ff4d4a', CY = '#6fd3ff';
const Node: React.FC<{i: number; t: number}> = ({i, t}) => {
  const bad = i > 2, c = bad ? '#7f93b8' : WT, k = 1 + 0.02 * wave(t, 2, i * 0.2);
  return <g transform={`translate(${N[i]}) scale(${k})`} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"><circle r={128} fill={BL} stroke={c} strokeWidth={4} /><circle r={146} strokeWidth={3} strokeDasharray="5 17.93" opacity={0.6} transform={`rotate(${(i % 2 ? -1 : 1) * t * 360 * (bad ? 0 : 1) / 40 * 5})`} />
    {i === 0 && <g><path d="M-74 52V-14L-34 -40V-14L6 -40V-14L46 -40V52Z" /><path d="M46 52V-74H70V52M-50 14H-30M-10 14H10M-50 34H-30M-10 34H10" />{[0, 1, 2].map((j) => { const q = (t * 2 + j / 3) % 1; return <circle key={j} cx={58 + q * 18} cy={-84 - q * 22} r={4 + q * 9} strokeWidth={4} opacity={Math.sin(q * Math.PI)} />; })}</g>}
    {i === 1 && <g><path d="M-82 34V-42H18V34M18 -18H50L76 8V34H-82" /><path d="M32 -4H48L60 10H32Z" strokeWidth={4} />{[-48, 44].map((x) => <g key={x} transform={`translate(${x} 38) rotate(${t * 720})`}><circle r={18} fill={BL} /><path d="M-10 0H10M0 -10V10" strokeWidth={4} /></g>)}</g>}
    {i === 2 && <g transform={`translate(0 ${3 * wave(t, 2)}) rotate(${2 * wave(t, 1)})`}><path d="M-88 16H88L66 52H-68Z" /><path d="M-66 16V-46H-34V16M-22 16V-18H8V16M8 16V-18H38V16M38 16V-18H66V16M-8 -18V-46H24V-18" /><path d="M-96 68q16 -14 32 0t32 0t32 0t32 0t32 0t32 0" stroke={CY} strokeWidth={5} /></g>}
    {i === 3 && <g><path d="M-80 54V-24L0 -66L80 -24V54Z" /><path d="M-48 54V-4H48V54" /><path d="M-26 54V24H26V54" strokeDasharray="7 11" strokeWidth={4} opacity={0.4 + 0.4 * wave(t, 3)} /></g>}
    {i === 4 && <g><path d="M-70 54V-8M70 54V-8M-70 54H70" /><path d="M-82 -14L-62 -58H62L82 -14ZM-46 -14L-34 -58M0 -14V-58M46 -14L34 -58" /><path d="M-44 54V14H-6V54M16 14H50V36H16Z" strokeWidth={5} /></g>}</g>;
};
export const W308SupplyRoute: React.FC = () => {
  const t = useT(), PK = 9;
  return (
    <AbsoluteFill style={{background: BL}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b308" cx=".62" cy=".62" r=".75"><stop offset="0" stopColor="#1f3d74" /><stop offset="1" stopColor="#0a1731" /></radialGradient><radialGradient id="r308"><stop offset="0" stopColor={RD} stopOpacity=".7" /><stop offset="1" stopColor={RD} stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b308)" />{Array.from({length: 27}, (_, x) => Array.from({length: 15}, (_, y) => <circle key={`${x}_${y}`} cx={36 + x * 71} cy={42 + y * 71} r={2.4} fill="#8fb4e8" opacity={0.16 + 0.12 * wave(t, 1, (x + y) / 18)} />))}
      {[0, 1].map((i) => <g key={i} fill="none"><path d={route(i)} stroke="#2f568f" strokeWidth={16} strokeLinecap="round" /><path d={route(i)} stroke={WT} strokeWidth={4} strokeDasharray="16 16" strokeDashoffset={-t * 32 * 8} /></g>)}
      <path d={route(3)} fill="none" stroke="#33466d" strokeWidth={16} /><path d={route(3)} fill="none" stroke="#7f93b8" strokeWidth={4} strokeDasharray="16 16" opacity={0.6} />
      {/* laluan putus */}
      {(() => { const pts = (a: number, b: number) => Array.from({length: 16}, (_, k) => seg(N[2], N[3], a + ((b - a) * k) / 15).join(' ')).join('L'); const [gx, gy] = seg(N[2], N[3], 0.5), j = 3 * wave(t, 6); return <g fill="none"><path d={`M${pts(0, 0.42)}`} stroke="#2f568f" strokeWidth={16} /><path d={`M${pts(0.6, 1)}`} stroke="#33466d" strokeWidth={16} /><path d={`M${pts(0, 0.42)}`} stroke={RD} strokeWidth={4} strokeDasharray="16 16" strokeDashoffset={-t * 32 * 8} /><path d={`M${pts(0.6, 1)}`} stroke="#7f93b8" strokeWidth={4} strokeDasharray="16 16" opacity={0.6} />
        <circle cx={gx} cy={gy} r={190} fill="url(#r308)" opacity={0.55 + 0.45 * wave(t, 4)} /><g transform={`translate(${gx} ${gy - 6}) rotate(${j})`}><path d="M0 -62L58 40H-58Z" fill={BL} stroke={RD} strokeWidth={9} strokeLinejoin="round" /><path d="M0 -24V10" stroke={RD} strokeWidth={10} strokeLinecap="round" /><circle cy={26} r={6} fill={RD} /></g></g>; })()}
      {/* bungkusan bergerak dan jatuh di hujung putus */}
      {Array.from({length: PK}, (_, i) => { const q = ((t * 3 + i) / PK) % 1 * 3.05, k = Math.floor(q), f = q - k; let x: number, y: number, o = 1, a = 0; if (q < 2) [x, y] = seg(N[k], N[k + 1], f); else { const e = f * 1 + (k - 2), lim = 0.42; if (e < lim) [x, y] = seg(N[2], N[3], e); else { const g = (e - lim) / 0.63; [x, y] = seg(N[2], N[3], lim); x += g * 70; y += g * g * 460 - g * 60; a = g * 260; o = Math.max(0, 1 - g * 1.05); } } const s = Math.min(1, q * 6); return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}><rect x={-22} y={-20} width={44} height={40} rx={5} fill={q > 2.4 ? RD : '#ffc34d'} stroke={BL} strokeWidth={4} /><path d="M0 -20V-4M-22 -4H22" stroke={BL} strokeWidth={4} /></g>; })}
      {N.map((_, i) => <Node key={i} i={i} t={t} />)}
      <g opacity={0.5} stroke="#3e639e" strokeWidth={3}>{Array.from({length: 40}, (_, i) => <path key={i} d={`M${70 + i * 46} 1000v${-10 - 22 * Math.abs(Math.sin(i * 0.7 + TAU * t))}`} strokeLinecap="round" />)}</g>
    </svg></AbsoluteFill>
  );
};
