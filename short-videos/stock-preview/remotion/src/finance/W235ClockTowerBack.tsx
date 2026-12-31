import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Menara jam bank art deco: jarum berundur, sinar emas berputar, awan bertingkat dan tingkap berkelip. */
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const G1 = '#e8b84a', G2 = '#fff0b8', G3 = '#9a6a1c', E1 = '#0f4a3c', E2 = '#0a3028';
const TW = many(4, 9, (r, i) => ({x: 20 + i * 122, h: 240 + r() * 380, k: Math.floor(r() * 3)}));

export const W235ClockTowerBack: React.FC = () => {
  const t = useT();
  const cx = 1340, cy = 420, back = t + 0.012 * Math.sin(TAU * 12 * t) , mn = -back * 360 * 2 - 40, hr = -back * 360 - 120;
  return (
    <AbsoluteFill style={{background: '#07231d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 1, '#061a16', '#0d3f34 .6', '#1a6a55')}{L('gd', 2, '#fff2c0', '#e8b84a .4', '#a9741f .75', '#f0d080')}{L('gv', 1, '#f6d98a', '#a9741f')}{G('fc', '#fffdf0', '#f8e7b4 .7', '#d9ae52')}{G('gl', '#ffe9a0 0 .6', '#ffe9a0 1 0')}{L('tb', 0, '#06201b', '#16604e .4', '#0f4a3c .6', '#051a16')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform={`translate(${cx} ${cy}) rotate(${t * 30})`}>{seq(24).map((i) => <path key={i} transform={`rotate(${i * 15})`} d={`M0 0L${i % 2 ? '1700 -70L1700 70' : '1700 -28L1700 28'}Z`} fill={G1} opacity={i % 2 ? 0.09 : 0.2} />)}</g>
        {seq(5).map((i) => <circle key={i} cx={cx} cy={cy} r={390 + i * 120} fill="none" stroke={G1} strokeWidth={i % 2 ? 2 : 5} opacity={0.32 - i * 0.05} />)}
        {[[140, 230, 1], [640, 140, 0.8], [420, 420, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.33) * 40} ${y}) scale(${s})`}>{[0, 1, 2].map((k) => <path key={k} d={`M${k * 26} ${k * 22}h${260 - k * 40}a16 16 0 0 1 0 14h-${260 - k * 40}a16 16 0 0 1 0 -14z`} fill={k % 2 ? G3 : G1} opacity={0.55} />)}</g>)}
        {TW.map((b, i) => <g key={i}><path d={b.k === 0 ? `M${b.x} 1080V${1080 - b.h}H${b.x + 104}V1080Z` : b.k === 1 ? `M${b.x} 1080V${1130 - b.h}H${b.x + 20}V${1090 - b.h}H${b.x + 38}V${1050 - b.h}H${b.x + 66}V${1090 - b.h}H${b.x + 84}V${1130 - b.h}H${b.x + 104}V1080Z` : `M${b.x} 1080V${1120 - b.h}L${b.x + 52} ${1030 - b.h}L${b.x + 104} ${1120 - b.h}V1080Z`} fill={i % 2 ? E2 : E1} stroke={G1} strokeWidth={3} />{seq(3).map((q) => <path key={q} d={`M${b.x + 26 + q * 26} ${1150 - b.h}V1080`} stroke={G1} strokeWidth={3} opacity={0.5} />)}{seq(4).map((q) => <rect key={q} x={b.x + 34 + (q % 2) * 26} y={1190 - b.h + q * 50} width={10} height={22} fill={G2} opacity={0.5 + 0.5 * wave(t, 1, q * 0.3 + i * 0.17)} />)}</g>)}
        <circle cx={cx} cy={cy} r={620} fill="url(#gl)" opacity={0.6} />
        <g stroke={G1} strokeWidth={5}><path d="M1050 1090V640H1630V1090Z" fill="url(#tb)" /><path d="M1010 1090V860H1050V1090ZM1630 1090V860H1670V1090Z" fill={E1} /><path d="M1100 640V160H1580V640Z" fill="url(#tb)" /><path d="M1140 160V110H1200V64H1270V20H1410V64H1480V110H1540V160Z" fill={E1} /><path d="M1300 20L1340 -90L1380 20Z" fill="url(#gd)" /></g>
        {seq(9).map((i) => <path key={i} d={`M${1090 + i * 62.5} 1090V700`} stroke={G1} strokeWidth={i % 2 ? 4 : 12} opacity={i % 2 ? 0.5 : 0.9} />)}{seq(4).map((i) => seq(3).map((q) => <rect key={`${i}-${q}`} x={1106 + i * 125} y={730 + q * 124} width={92} height={96} fill={mix('#0a3028', '#ffd97a', 0.55 + 0.45 * wave(t, 1, i * 0.23 + q * 0.4))} stroke={G3} strokeWidth={4} />))}
        <path d="M1050 640H1630L1600 668H1080Z" fill="url(#gd)" /><rect x={1080} y={150} width={520} height={20} fill="url(#gd)" />{[[1100, 1], [1580, -1]].map(([x, s]) => <g key={x} transform={`translate(${x} 640) scale(${s} 1)`}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 0V${-150 + i * 34}Q${74 - i * 17} ${-120 + i * 30} ${74 - i * 17} 0Z`} fill={i % 2 ? E2 : G1} stroke={G3} strokeWidth={2} />)}</g>)}
        <circle cx={cx} cy={cy} r={226} fill={G3} /><circle cx={cx} cy={cy} r={220} fill="url(#gd)" /><circle cx={cx} cy={cy} r={196} fill={E2} /><circle cx={cx} cy={cy} r={184} fill="url(#fc)" />
        {seq(12).map((i) => <g key={i} transform={`translate(${cx} ${cy}) rotate(${i * 30})`}><path d={i % 3 ? 'M-6 -170H6L3 -136H-3Z' : 'M-13 -172H13L0 -116Z'} fill={E1} /></g>)}{seq(60).map((i) => <circle key={i} cx={cx + Math.cos(i * TAU / 60) * 177} cy={cy + Math.sin(i * TAU / 60) * 177} r={i % 5 ? 2 : 0} fill={E1} />)}
        <g transform={`translate(${cx} ${cy})`}><path transform={`rotate(${hr})`} d="M-11 26L-15 -60L0 -106L15 -60L11 26Z" fill={E1} /><path transform={`rotate(${mn})`} d="M-7 38L-9 -104L0 -160L9 -104L7 38Z" fill="#b5322c" /><circle r={19} fill="url(#gd)" stroke={E1} strokeWidth={5} /></g>
        {seq(3).map((i) => { const u = fr(t * 2 + i / 3), a0 = -80 - u * 150; return <path key={i} d={`M${cx + Math.cos(a0 / 57.3) * 262} ${cy + Math.sin(a0 / 57.3) * 262}A262 262 0 0 0 ${cx + Math.cos((a0 - 34) / 57.3) * 262} ${cy + Math.sin((a0 - 34) / 57.3) * 262}`} stroke={G2} strokeWidth={9} fill="none" strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
