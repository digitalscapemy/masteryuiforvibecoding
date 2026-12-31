import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pelan biru: paip data antara dua komputer, dengan pili pencuri terpasang di tengah (man in the middle). */
const L = '#e8f3ff', F = '#9cc4f2', R = '#ff8a7a';
const Dim: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => <g stroke={F} strokeWidth={2.4} fill="none" opacity={0.8}><path d={`M${x0} ${y}H${x1}M${x0} ${y - 20}V${y + 20}M${x1} ${y - 20}V${y + 20}`} /><path d={`M${x0 + 20} ${y - 8}L${x0} ${y}L${x0 + 20} ${y + 8}M${x1 - 20} ${y - 8}L${x1} ${y}L${x1 - 20} ${y + 8}`} /></g>;
const Pc: React.FC<{x: number; t: number; p: number}> = ({x, t, p}) => <g transform={`translate(${x} 560)`} stroke={L} fill="none" strokeWidth={5} strokeLinejoin="round"><rect x={-170} y={-150} width={340} height={226} rx={12} /><rect x={-150} y={-130} width={300} height={186} rx={5} strokeWidth={3} stroke={F} /><path d="M-34 76L-46 130H46L34 76M-90 130H90" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-120 ${-96 + i * 30}h${50 + 130 * (0.5 + 0.5 * wave(t, 2, i * 0.23 + p))}`} strokeWidth={9} strokeLinecap="round" stroke={i % 2 ? F : L} />)}<path d="M-150 -40H150M0 -130V56" strokeWidth={1.4} stroke={F} strokeDasharray="8 8" opacity={0.6} /><circle r={11} cx={128} cy={98} strokeWidth={3} /></g>;

export const Y178TapInTheLine: React.FC = () => {
  const t = useT();
  const PY = 560, TX = 960;
  const pk = Array.from({length: 12}, (_, i) => { const u = (i / 12 + t) % 1; return {i, u, x: 440 + u * 1040, st: i % 3 === 1}; });
  return (
    <AbsoluteFill style={{background: '#12439a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".5" cy=".45" r=".8"><stop offset="0" stopColor="#1f5fc4" /><stop offset="1" stopColor="#0c2f74" /></radialGradient><pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#7fb0f0" strokeWidth="1" opacity=".3" /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#9cc4f2" strokeWidth="2" opacity=".35" /></pattern><pattern id="ht" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 6H12" stroke={F} strokeWidth="2" opacity=".6" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <Pc x={270} t={t} p={0} /><Pc x={1650} t={t} p={0.4} />
        {/* paip */}
        <path d={`M440 ${PY - 44}H1480V${PY - 58}H440ZM440 ${PY + 44}H${TX - 40}V${PY + 58}H440ZM${TX + 40} ${PY + 44}H1480V${PY + 58}H${TX + 40}Z`} fill="url(#ht)" stroke={L} strokeWidth={4} /><path d={`M400 ${PY}H1520`} stroke={F} strokeWidth={2} strokeDasharray="34 10 6 10" opacity={0.7} />
        {[440, 700, 1220, 1480].map((x) => <g key={x} stroke={L} strokeWidth={4.5} fill="#184fae"><rect x={x - 17} y={PY - 78} width={34} height={156} rx={4} />{[-60, 60].map((d) => <circle key={d} cx={x} cy={PY + d} r={6} strokeWidth={3} />)}</g>)}
        {/* pili */}
        <g stroke={R} strokeWidth={5.5} fill="#17479f" strokeLinejoin="round"><path d={`M${TX - 70} ${PY + 40}H${TX + 70}V${PY + 74}H${TX - 70}Z`} /><path d={`M${TX - 34} ${PY + 74}V${PY + 170}Q${TX - 34} ${PY + 196} ${TX - 8} ${PY + 196}H${TX + 70}Q${TX + 96} ${PY + 196} ${TX + 96} ${PY + 222}V${PY + 252}H${TX + 162}V${PY + 214}Q${TX + 162} ${PY + 130} ${TX + 84} ${PY + 130}H${TX + 34}V${PY + 74}`} /><path d={`M${TX + 88} ${PY + 252}H${TX + 170}V${PY + 272}H${TX + 88}Z`} /></g>
        <g transform={`translate(${TX - 34} ${PY + 134}) rotate(${wave(t, 1) * 24})`} stroke={R} strokeWidth={5.5} fill="#17479f"><path d="M0 -8H-66V8H0Z" /><rect x={-88} y={-46} width={24} height={92} rx={11} /></g>
        {/* paket utama */}
        {pk.map((p) => <g key={p.i} transform={`translate(${p.x} ${PY})`} opacity={Math.min(1, p.u * 14, (1 - p.u) * 14)}><rect x={-21} y={-21} width={42} height={42} rx={6} fill={p.st && p.x > TX ? 'none' : '#dcebff'} stroke={p.st && p.x > TX - 6 ? R : L} strokeWidth={4.5} strokeDasharray={p.st && p.x > TX ? '9 7' : undefined} /><path d="M-9 0H9M0 -9V9" stroke={p.st && p.x > TX ? R : '#1f5fc4'} strokeWidth={4} opacity={p.st && p.x > TX ? 0.6 : 1} /></g>)}
        {/* salinan jatuh melalui pili: sefasa dengan paket curi */}
        {[0, 1, 2, 3].map((i) => { const u = ((t + (i * 3 + 1) / 12 - 0.5 + 2) % 1) / 0.34; if (u >= 1) return null; const p: [number, number][] = [[TX, PY + 20], [TX, PY + 140], [TX + 30, PY + 163], [TX + 100, PY + 163], [TX + 129, PY + 200], [TX + 129, PY + 270], [TX + 129, 940]], q = u < 0.62 ? (u / 0.62) * 5 : 5 + ((u - 0.62) / 0.38) ** 2, k = Math.min(5, Math.floor(q)), f = q - k, x = p[k][0] + (p[k + 1][0] - p[k][0]) * f, y = p[k][1] + (p[k + 1][1] - p[k][1]) * f; return <rect key={i} x={x - 16} y={y - 16} width={32} height={32} rx={5} fill={R} stroke="#fff" strokeWidth={3.5} opacity={Math.min(1, u * 12)} transform={`rotate(${u > 0.62 ? (u - 0.62) * 260 : 0} ${x} ${y})`} />; })}
        {/* baldi */}
        <g transform={`translate(${TX + 129} 930)`} stroke={R} strokeWidth={5.5} fill="#17479f" strokeLinejoin="round"><path d="M-96 -40L-74 96H74L96 -40Z" />{[[-44, 70], [-8, 72], [30, 70], [-26, 40], [14, 40], [48, 42], [-4, 10]].map(([x, y], i) => <rect key={i} x={x - 15} y={y - 15} width={30} height={30} rx={4} fill={R} stroke="#fff" strokeWidth={3} transform={`rotate(${i * 23} ${x} ${y})`} />)}<ellipse cy={-40} rx={96} ry={15} fill="none" /><path d="M-96 -40C-90 -130 90 -130 96 -40" fill="none" strokeWidth={4} /></g>
        {/* butiran pelan */}
        <Dim x0={440} x1={1480} y={410} /><Dim x0={100} x1={440} y={760} /><Dim x0={1480} x1={1820} y={760} />
        <g transform={`translate(${TX} ${PY + 120})`}><circle r={210} fill="none" stroke={R} strokeWidth={4} strokeDasharray="22 14" transform={`rotate(${t * 36 * 1})`} opacity={0.0} /><circle r={214 + 7 * wave(t, 4)} fill="none" stroke={R} strokeWidth={4} strokeDasharray="22 14.8" opacity={0.75} /></g>
        <path d={`M${TX - 160} ${PY + 270}L420 900H180`} stroke={F} strokeWidth={3} fill="none" /><circle cx={300} cy={960} r={46} stroke={F} strokeWidth={3} fill="none" /><path d="M300 926V994M266 960H334" stroke={F} strokeWidth={2.4} /><g transform={`rotate(${t * 360} 300 960)`}><path d="M300 960L332 938" stroke={L} strokeWidth={4} /></g>
        {[[120, 130], [1800, 130]].map(([x, y], i) => <g key={i} stroke={F} strokeWidth={3} fill="none"><circle cx={x} cy={y} r={34} /><path d={`M${x - 52} ${y}H${x + 52}M${x} ${y - 52}V${y + 52}`} /></g>)}
        <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={L} strokeWidth={5} /><rect x={48} y={48} width={W - 96} height={H - 96} fill="none" stroke={F} strokeWidth={2} />{Array.from({length: Math.round(TAU)}, (_, i) => <path key={i} d={`M${320 * (i + 0.5)} 34V48M${320 * (i + 0.5)} ${H - 34}V${H - 48}`} stroke={L} strokeWidth={4} />)}
        <g transform="translate(1500 900)" stroke={L} strokeWidth={4} fill="none"><rect width={340} height={114} /><path d="M0 38H340M0 76H340M120 0V114" strokeWidth={2.5} />{[19, 57, 95].map((y) => <path key={y} d={`M16 ${y}h70M140 ${y}h${y === 57 ? 150 : 110}`} strokeWidth={7} stroke={F} strokeLinecap="round" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
