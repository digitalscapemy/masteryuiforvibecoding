import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Panggung wayang art deco tanpa penonton: skrin putih berkelip lembut, sinar projektor dan habuk berpusar di atas barisan kerusi kosong. */
const r = mulberry32(329), E = '#0d3b34', ED = '#06211e', G = '#e0b252', GD = '#94692a';
const DU = Array.from({length: 80}, () => ({u: r(), v: r(), p: r(), k: 1 + Math.floor(r() * 2), s: 1.4 + r() * 3}));
const Seat: React.FC<{x: number; y: number; s: number; l: number}> = ({x, y, s, l}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 200V40C-60 -20 -40 -44 0 -44S60 -20 60 40V200Z" fill="#14564b" /><path d="M-60 40C-60 -20 -40 -44 0 -44S60 -20 60 40" fill="none" stroke={G} strokeWidth={7} opacity={0.5 + 0.5 * l} /><path d="M-40 200V46C-40 4 -26 -18 0 -18S40 4 40 46V200Z" fill="#0b352f" />{[-20, 0, 20].map((q) => <path key={q} d={`M${q} -6V200`} stroke="#1b6a5c" strokeWidth={5} opacity={0.6} />)}<rect x={54} y={70} width={17} height={130} rx={8} fill={GD} /></g>;
export const W329EmptyCinema: React.FC = () => {
  const t = useT(), l = 0.91 + 0.04 * wave(t, 5) + 0.02 * wave(t, 11) + 0.03 * wave(t, 3);
  return (
    <AbsoluteFill style={{background: ED}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="s329" cx=".5" cy=".45" r=".7"><stop offset="0" stopColor="#fffbe9" /><stop offset=".7" stopColor="#f3e6bf" /><stop offset="1" stopColor="#cdb887" /></radialGradient><radialGradient id="h329"><stop offset="0" stopColor="#ffeab0" stopOpacity=".6" /><stop offset="1" stopColor="#ffeab0" stopOpacity="0" /></radialGradient><linearGradient id="w329" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#04120f" /><stop offset="1" stopColor="#14564b" /></linearGradient><linearGradient id="b329" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff6d2" stopOpacity=".03" /><stop offset="1" stopColor="#fff6d2" stopOpacity=".32" /></linearGradient><linearGradient id="c329" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a2f29" /><stop offset="1" stopColor="#071d1a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#c329)" />
      {/* dinding sisi berlipat deco */}
      {[0, 1].map((m) => <g key={m} transform={m ? `translate(${W} 0) scale(-1 1)` : undefined}>{Array.from({length: 5}, (_, i) => <g key={i}><path d={`M${i * 74} 0H${i * 74 + 74}V${900 - i * 34}H${i * 74}Z`} fill="url(#w329)" opacity={0.55 + i * 0.1} /><path d={`M${i * 74 + 74} ${40 + i * 26}V${860 - i * 34}`} stroke={G} strokeWidth={4} opacity={0.35 + 0.35 * l} /></g>)}
        <g transform="translate(180 430)">{[70, 50, 30].map((q, i) => <path key={q} d={`M${-q} 0A${q} ${q} 0 0 1 ${q} 0Z`} fill={i % 2 ? ED : G} />)}<path d="M-70 0H70L20 110H-20Z" fill={GD} /><ellipse cy={-60} rx={170} ry={190} fill="url(#h329)" opacity={0.55 + 0.1 * wave(t, 1, m * 0.5)} /></g></g>)}
      {/* lengkung prosenium */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${400 + i * 26} 820V${210 + i * 16}L${520 + i * 18} ${70 + i * 22}H${1400 - i * 18}L${1520 - i * 26} ${210 + i * 16}V820`} fill={i === 3 ? '#0a2a25' : 'none'} stroke={i % 2 ? GD : G} strokeWidth={9} />)}
      <g transform="translate(960 86)">{Array.from({length: 11}, (_, i) => <path key={i} transform={`rotate(${(i - 5) * 15})`} d="M0 0L-7 -78L0 -94L7 -78Z" fill={i % 2 ? GD : G} />)}<circle r={22} fill={G} /></g>
      <ellipse cx={960} cy={480} rx={820} ry={460} fill="url(#h329)" opacity={l * 0.75} />
      <rect x={520} y={204} width={880} height={500} fill="url(#s329)" opacity={l} />
      {/* calar filem */}
      {[0, 1, 2].map((i) => { const x = 560 + ((i * 317 + Math.floor(t * 24) * 131) % 800); return <rect key={i} x={x} y={204} width={2.5} height={500} fill="#8a7a50" opacity={0.18 * Math.max(0, wave(t, 24, 0))} />; })}
      <g fill={E}><path d={`M478 180H590C${566 + 5 * wave(t, 1)} 380 ${552 + 9 * wave(t, 1, 0.1)} 560 ${548 + 10 * wave(t, 1, 0.2)} 740H478Z`} /><path d={`M1442 180H1330C${1354 + 5 * wave(t, 1)} 380 ${1368 + 9 * wave(t, 1, 0.1)} 560 ${1372 + 10 * wave(t, 1, 0.2)} 740H1442Z`} /></g>{[500, 524, 1398, 1422].map((x) => <path key={x} d={`M${x} 184V738`} stroke="#1e7564" strokeWidth={7} />)}
      <path d="M440 716H1480V760H440Z" fill={GD} /><path d="M440 716H1480V726H440Z" fill={G} /><path d="M380 760H1540L1640 840H280Z" fill="#071d1a" />
      {/* sinar projektor dari atas belakang */}
      <path d="M520 204H1400V704H520Z" fill="none" /><path d="M960 -260L520 704H1400Z" fill="url(#b329)" opacity={0} /><path d="M900 1090L520 204H1400L1020 1090Z" fill="url(#b329)" opacity={0.42 * l + 0.1} />
      {DU.map((d, i) => { const q = (t * d.k + d.p) % 1, y = 260 + d.v * 700, hw = 440 - (y - 204) * 0.4, x = 960 + (d.u - 0.5) * 2 * hw + 36 * Math.sin(TAU * q); return <circle key={i} cx={x} cy={y - 50 * q} r={d.s} fill="#fff4cb" opacity={Math.sin(Math.PI * q) * 0.75} />; })}
      {/* barisan kerusi */}
      {[[790, 0.62, 86, 17], [850, 0.84, 118, 14], [930, 1.12, 158, 11], [1026, 1.46, 206, 9]].map(([y, s, d, n], j) => <g key={j}><rect y={y + 120 * s} width={W} height={200} fill={ED} />{Array.from({length: n + 2}, (_, i) => <Seat key={i} x={960 + (i - (n + 1) / 2) * d} y={y - Math.abs(i - (n + 1) / 2) * 2.2} s={s} l={l * (1 - j * 0.2)} />)}</g>)}
      <rect width={W} height={H} fill="#020a09" opacity={0.12 * (1 - l) * 4} />
    </svg></AbsoluteFill>
  );
};
