// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const BK = (y, n, s) => rg(n, (i) => `M${hs(i, s) * W} ${y + hs(i, s + 1) * 60}h${80 + 180 * hs(i, s + 2)}`).join('');
const Pine = ({x, y, s, t, p}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${1.2 * wave(t, 1, p)})`}><path d="M-7 10Q-16 -90 4 -190Q14 -90 9 10Z" fill="#3a2a22" />{[[-4, -60, 92], [6, -104, 76], [-2, -146, 60], [4, -186, 42]].map(([a, b, w], i) => <g key={i}><path d={`M${a - w} ${b + 14}Q${a - w * 0.6} ${b - 24} ${a} ${b - 26}T${a + w} ${b + 14}Q${a} ${b + 30} ${a - w} ${b + 14}Z`} fill="#1f4a4a" /><path d={`M${a - w * 0.8} ${b + 4}Q${a - w * 0.5} ${b - 20} ${a} ${b - 23}T${a + w * 0.7} ${b}`} stroke="#8fb5a8" strokeWidth={4} fill="none" /></g>)}</g>;
/** balai cerap di gunung gaya cetakan blok: pancaran menyapu, kabus hanyut. */
export const Z0957WoodblockObservatory: React.FC = () => {
  const t = useT();
  const a = -34 + 30 * wave(t, 1);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#17366b'], [0.3, '#3a6a9c'], [0.62, '#a9c9cf'], [0.85, '#f2e3c4']]} /><LG id="mt" s={[[0, '#2b5a8c'], [1, '#8fb5c4']]} /><LG id="bm" h s={[[0, '#fff3c4', 0.9], [1, '#fff3c4', 0]]} /><LG id="sun" s={[[0, '#e0563a'], [1, '#f0a07a']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={BK(60, 14, 1)} stroke="#0f2850" strokeWidth={5} opacity={0.35} /><path d={BK(190, 12, 5)} stroke="#fff" strokeWidth={4} opacity={0.15} />{rg(34, (i) => <circle key={i} cx={hs(i, 21) * W} cy={hs(i, 22) * 330} r={2.5 + 2 * hs(i, 23)} fill="#fff3dc" opacity={0.5 + 0.5 * wave(t, 1 + (i % 2), hs(i, 24))} />)}<circle cx={420} cy={300} r={104} fill="url(#sun)" />
        <path d="M0 720L240 560L420 640L640 480L860 660L1000 620V900H0Z" fill="#6f9ab4" /><path d="M0 720L240 560L420 640L640 480L860 660" fill="none" stroke="#1b2f52" strokeWidth={4} />
        {/* pancaran belakang puncak */}<g transform={`rotate(${a} 1290 292)`}><path d="M1290 280L-200 80V500L1290 304Z" fill="url(#bm)" opacity={0.0} /><path d="M1262 282L120 130V452L1262 302Z" fill="#fff3c4" opacity={0.38 + 0.06 * wave(t, 3)} /><path d="M1262 288L120 232V350L1262 297Z" fill="#fff8dc" opacity={0.35} /></g>
        <path d="M620 1000Q900 760 1100 480Q1190 350 1290 340Q1400 350 1480 500Q1660 800 1980 960V1100H620Z" fill="url(#mt)" stroke="#1b2f52" strokeWidth={5} /><path d="M1100 480Q1190 350 1290 340Q1400 350 1480 500L1440 560L1410 510L1376 612L1330 520L1290 650L1246 530L1200 600L1176 510L1120 570Z" fill="#fbf4e4" stroke="#1b2f52" strokeWidth={4} strokeLinejoin="round" />{rg(13, (i) => <path key={i} d={`M${1000 + i * 52} ${680 + Math.abs(i - 6) * 12}q-30 90 -90 ${150 + (i % 3) * 40}`} stroke="#1b2f52" strokeWidth={4} fill="none" opacity={0.4} />)}
        {/* balai cerap */}<g transform="translate(1290 340)"><path d="M-120 14H120L96 -8H-96Z" fill="#6d3b2a" stroke="#1b2f52" strokeWidth={4} /><rect x={-78} y={-74} width={156} height={68} fill="#f2e3c4" stroke="#1b2f52" strokeWidth={4} />{[-50, -16, 18].map((x) => <rect key={x} x={x} y={-54} width={28} height={42} fill="#ffcf6a" stroke="#1b2f52" strokeWidth={3} opacity={0.85} />)}<path d="M-112 -74Q-60 -92 0 -92T112 -74L90 -62H-90Z" fill="#b8402c" stroke="#1b2f52" strokeWidth={4} /><path d="M-66 -92A66 66 0 0 1 66 -92Z" fill="#3f7f86" stroke="#1b2f52" strokeWidth={4} /><g transform={`rotate(${a} 0 -48) translate(0 0)`}><rect x={-112} y={-116} width={96} height={26} rx={5} fill="#d9a441" stroke="#1b2f52" strokeWidth={4} transform="translate(0 52)" /></g></g>
        {/* kabus */}{[[640, 0.9, 0], [770, 1.15, 0.35], [900, 1.4, 0.7]].map(([y, s, p], i) => <g key={i} transform={`translate(${-960 + fr(p + t) * 1920 * (i % 2 ? 1 : 1)} 0)`}>{[0, 1, -1].map((m) => <path key={m} d={`M${m * 1920 + 200} ${y}q0 -26 60 -26h340q60 0 60 -24t60 -24h260q50 0 50 26t-50 26h-60q50 0 50 24t-50 24h-420q-40 0 -40 18t-60 18h-240q-50 0 -50 -24t50 -24q-20 0 -20 -14Z`} fill="#fbf4e4" stroke="#1b2f52" strokeWidth={3} opacity={0.92} transform={`translate(0 ${y * (1 - s)}) scale(1 ${s})`} />)}</g>)}
        <path d="M0 1080V900Q200 860 420 930T900 1000L1000 1080ZM1400 1080Q1600 940 1920 920V1080Z" fill="#23506a" stroke="#1b2f52" strokeWidth={5} />{[[120, 910, 1.3, 0], [300, 930, 1, 0.3], [470, 960, 1.15, 0.5], [1680, 980, 1.25, 0.2], [1840, 950, 1.5, 0.7]].map(([x, y, s, p], i) => <Pine key={i} x={x} y={y} s={s} t={t} p={p} />)}
      </svg>
    </AbsoluteFill>
  );
};
