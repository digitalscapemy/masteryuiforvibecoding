import React from 'react';
import {useT} from '../lib';
import {arr, G, gear, L, lerp, mod, P2, S, sm} from './kit1720';

/** Keratan belakang: penukar gear memindahkan rantai merentas kaset sebelas gear. */
const N = 11, CX = (i: number) => 900 + i * 46, RR = (i: number) => 122 + i * 21;
export const P0852CassetteShift: React.FC = () => {
  const t = useT(), ST = [0, 2, 5, 8, 10, 7, 4, 1, 0], q = t * 8, k = Math.floor(q) % 8, g = lerp(ST[k], ST[k + 1], sm(0.3, 0.7, q - Math.floor(q))), x = 900 + g * 46, r = 122 + g * 21, yT = 430, roll = mod(t * 20) * 2;
  const tooth = (i: number) => arr(18, (j) => { const a = ((j + mod(t * 12)) / 18) * Math.PI - Math.PI / 2, y = RR(i) * Math.sin(a), h = 13 * Math.cos(a) + 2; return <rect key={j} x={CX(i) - 7} y={yT + y - h / 2} width={14} height={h} fill={`url(#${i % 2 ? 'sb' : 'sa'})`} />; });
  const link = (x0: number, y0: number, x1: number, y1: number, n: number) => arr(n, (j) => { const u = mod((j + roll) / n), X = lerp(x0, x1, u), Y = lerp(y0, y1, u), w = (j % 2) ? 42 : 28; return <rect key={j} x={X - w / 2} y={Y - 15} width={w} height={30} rx={8} fill={j % 2 ? 'url(#cb)' : '#4b535d'} stroke="#1c2026" strokeWidth={3} />; });
  return <S bg="#e9e4da">
    <defs><G id="bg" s={[[0, '#f4f0e7'], [1, '#d9d2c4']]} /><G id="sa" s={[[0, '#9ba5b0'], [0.5, '#eef2f5'], [1, '#77818c']]} v={[0, 0, 1, 0]} /><G id="sb" s={[[0, '#77818c'], [0.5, '#c9d0d7'], [1, '#59626d']]} v={[0, 0, 1, 0]} /><G id="cb" s={[[0, '#f6f8fa'], [1, '#98a2ad']]} /><G id="or" s={[[0, '#ffa25c'], [0.5, '#f26b21'], [1, '#b8440c']]} v={[0, 0, 1, 0]} /><G id="bk" s={[[0, '#4b535d'], [0.5, '#20252b'], [1, '#14171b']]} v={[0, 0, 1, 0]} /><pattern id="h" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 8H16" stroke="#b8440c" strokeWidth={3} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#bg)" />{arr(20, (i) => <path key={i} d={`M0 ${i * 60}H1920M${i * 100} 0V1080`} stroke="#c9c0ae" strokeWidth={1.5} opacity={0.5} />)}
    {/* tayar dan jejari */}
    <path d="M560 -20C520 200 520 660 560 880C590 940 690 940 720 880C760 660 760 200 720 -20Z" fill="#23272d" /><path d="M640 -20V910" stroke="#3d444d" strokeWidth={70} strokeDasharray="26 12" strokeDashoffset={-t * 38 * 30} opacity={0.6} /><path d={L([[640, yT], [820, yT - 40], [820, yT + 40]], true)} fill="#59626d" />
    {/* paksi + hab keratan */}
    <rect x={740} y={yT - 62} width={130} height={124} rx={14} fill="url(#h)" stroke="#b8440c" strokeWidth={4} /><rect x={560} y={yT - 15} width={1010} height={30} rx={8} fill="url(#cb)" stroke="#59626d" strokeWidth={3} />
    {arr(N, (i) => <g key={i}><rect x={CX(i) - 8} y={yT - RR(i) + 12} width={16} height={2 * RR(i) - 24} rx={5} fill={`url(#${i % 2 ? 'sb' : 'sa'})`} stroke="#4b535d" strokeWidth={2} /><rect x={CX(i) + 8} y={yT - 62} width={30} height={124} fill="#39404a" />{tooth(i)}</g>)}
    <rect x={CX(10) + 40} y={yT - 46} width={44} height={92} rx={8} fill="url(#or)" /><rect x={1470} y={yT - 220} width={54} height={440} rx={22} fill="url(#bk)" />
    {/* rantai */}
    {link(1000, -40, x, yT - r - 2, 10)}
    <g>{arr(10, (j) => { const a = -Math.PI / 2 + (mod((j + roll) / 10)) * Math.PI, w = j % 2 ? 42 : 28; return <rect key={j} x={x - w / 2} y={yT + (r + 4) * Math.sin(a) - 14} width={w} height={6 + 24 * Math.abs(Math.cos(a))} rx={7} fill={j % 2 ? 'url(#cb)' : '#4b535d'} stroke="#1c2026" strokeWidth={3} />; })}</g>
    {link(x, yT + r, x, 800, 6)}
    {/* penukar gear */}
    <path d={L([[1496, 560], [1496, 700], [x + 96, 812], [x + 96, 760], [1440, 640]] as P2[], true)} fill="url(#or)" stroke="#7a2c06" strokeWidth={4} strokeLinejoin="round" /><circle cx={1496} cy={640} r={24} fill="url(#cb)" stroke="#59626d" strokeWidth={4} />
    <rect x={x + 30} y={760} width={74} height={74} rx={14} fill="url(#or)" /><rect x={x - 52} y={776} width={14} height={250} rx={7} fill="url(#bk)" /><rect x={x + 38} y={776} width={14} height={250} rx={7} fill="url(#bk)" />{[812, 984].map((y, i) => <g key={i}><rect x={x - 44} y={y - 12} width={88} height={24} rx={6} fill="#77818c" />{arr(7, (j) => { const a = ((j + mod(t * 60)) / 7) * Math.PI - Math.PI / 2; return <rect key={j} x={x - 11} y={y + 46 * Math.sin(a) - 7} width={22} height={4 + 11 * Math.cos(a)} rx={3} fill="#2b3037" />; })}</g>)}{link(x, 840, x, 960, 4)}
    {/* penunjuk gear */}
    <g transform="translate(150 470)">{arr(N, (i) => { const on = Math.max(0, 1 - Math.abs(g - i) * 1.4); return <rect key={i} x={i * 30} y={-60 - i * 13} width={20} height={60 + i * 13} rx={6} fill={on > 0.05 ? '#f26b21' : '#b9b0a0'} opacity={0.45 + 0.55 * on} />; })}<path d={`M${g * 30 + 10} 16l16 26h-32z`} fill="#b8440c" /></g>
    <g transform={`translate(250 760) rotate(${t * 360})`}><path d={gear(18, 104, 88)} fill="none" stroke="#b9b0a0" strokeWidth={6} /><circle r={40} fill="none" stroke="#b9b0a0" strokeWidth={6} /></g>
  </S>;
};
