import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Turus kaca penapis air: air keruh masuk di atas, menyusup melalui lapisan kerikil, pasir dan arang, keluar jernih. */
const CX = 960, R = 215, E = 52, T = 150, B = 930; // silinder
type L = {y0: number; y1: number; base: string; cols: string[]; s: [number, number]; n: number};
const LAY: L[] = [
  {y0: 360, y1: 470, base: '#c9b79a', cols: ['#e6d8bf', '#b59f7e', '#9a8464', '#d6c4a5'], s: [17, 27], n: 64},
  {y0: 470, y1: 580, base: '#d9b979', cols: ['#f0d7a0', '#c9a45f', '#e3c488', '#b88f4c'], s: [6, 10], n: 320},
  {y0: 580, y1: 680, base: '#2d3036', cols: ['#4a4f58', '#1d1f24', '#3a3e46', '#6a717c'], s: [9, 16], n: 170},
  {y0: 680, y1: 770, base: '#efe0bd', cols: ['#fff4d9', '#dcc797', '#f6e8c6', '#cdb582'], s: [4, 7], n: 420},
  {y0: 770, y1: 846, base: '#8fa3ad', cols: ['#b9c9d0', '#6f8590', '#a3b7c0', '#d3dfe4'], s: [18, 28], n: 50},
];
const r = mulberry32(58);
const PEB = LAY.map((l) => Array.from({length: l.n}, () => { const x = (r() * 2 - 1) * (R - 16), c = Math.sqrt(Math.max(0, 1 - (x / R) ** 2)); return {x, y: l.y0 + r() * (l.y1 - l.y0) + c * E * 0.86, s: l.s[0] + r() * (l.s[1] - l.s[0]), a: r() * 180, c: Math.floor(r() * l.cols.length), e: 0.65 + r() * 0.3}; }).sort((a, b) => a.y - b.y));
const DRP = Array.from({length: 70}, () => ({x: (r() * 2 - 1) * (R - 40), ph: r(), k: 1 + Math.floor(r() * 2), s: 4 + r() * 6, w: r()}));
const MUD = Array.from({length: 60}, () => ({x: (r() * 2 - 1) * (R - 30), y: r(), ph: r(), s: 4 + r() * 9}));
const band = (y0: number, y1: number) => `M${CX - R} ${y0}A${R} ${E} 0 0 0 ${CX + R} ${y0}V${y1}A${R} ${E} 0 0 1 ${CX - R} ${y1}Z`;
export const F348SandFilter: React.FC = () => {
  const t = useT();
  const mix = (k: number) => `rgb(${[[134, 96, 54], [98, 190, 226]].reduce((a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * k))).join(',')})`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#eef3f5'}}>
      <defs>
        <radialGradient id="bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d3dfe5" /></radialGradient>
        <linearGradient id="cy" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#20323c" stopOpacity="0.5" /><stop offset="0.16" stopColor="#fff" stopOpacity="0.32" /><stop offset="0.34" stopColor="#fff" stopOpacity="0" /><stop offset="0.72" stopColor="#20323c" stopOpacity="0.1" /><stop offset="1" stopColor="#20323c" stopOpacity="0.56" /></linearGradient>
        <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7e919b" /><stop offset="0.25" stopColor="#f6fafb" /><stop offset="0.6" stopColor="#b9c8cf" /><stop offset="1" stopColor="#657983" /></linearGradient>
        <linearGradient id="mw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a57c48" /><stop offset="1" stopColor="#7b5630" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#2c4450" stopOpacity="0.4" /><stop offset="1" stopColor="#2c4450" stopOpacity="0" /></radialGradient>
        <clipPath id="in"><path d={band(T, B)} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[0, 1].map((s) => <g key={s} opacity={0.5}>{Array.from({length: 6}, (_, i) => <path key={i} d={`M${s ? 1330 + i * 95 : 100 + i * 95} 1000V${s ? 180 : 180}`} stroke="#c6d5dc" strokeWidth={2} strokeDasharray="4 14" />)}</g>)}
      <ellipse cx={CX} cy={1004} rx={520} ry={48} fill="url(#sh)" />
      <ellipse cx={CX} cy={T} rx={R} ry={E} fill="#dbe7ec" />
      {/* paip masuk air keruh */}
      <path d="M-20 96H880Q960 96 960 150" stroke="#8a9ca6" strokeWidth={58} fill="none" /><path d="M-20 96H880Q960 96 960 150" stroke="#e9f1f4" strokeWidth={46} fill="none" opacity={0.75} /><path d="M-20 96H880Q960 96 960 150" stroke="#8a6236" strokeWidth={30} fill="none" /><path d="M-20 96H880Q960 96 960 150" stroke="#c79c62" strokeWidth={13} fill="none" strokeDasharray="34 40 12 30" strokeDashoffset={-((t * 7) % 1) * 116} strokeLinecap="round" /><path d="M-20 80H880" stroke="#fff" strokeWidth={6} opacity={0.75} />
      {[260, 620].map((x) => <rect key={x} x={x} y={58} width={34} height={76} rx={8} fill="url(#mt)" stroke="#657983" strokeWidth={3} />)}
      {/* belakang kaca */}
      <path d={band(T, B)} fill="#e7f0f3" />
      <g clipPath="url(#in)">
        {/* air keruh atas */}
        <path d={`M${CX - R} ${236 + wave(t, 3) * 3}V400H${CX + R}V${236 - wave(t, 3) * 3}A${R} ${E} 0 0 0 ${CX - R} ${236 + wave(t, 3) * 3}Z`} fill="url(#mw)" /><path d={band(236, 420)} fill="url(#mw)" /><ellipse cx={CX} cy={236} rx={R} ry={E} fill="#b98e58" />
        {[0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1; return <ellipse key={i} cx={CX} cy={236} rx={20 + u * (R - 20)} ry={5 + u * (E - 5)} fill="none" stroke="#ecd0a0" strokeWidth={6 * (1 - u)} />; })}
        {MUD.map((m, i) => <circle key={i} cx={CX + m.x + wave(t, 1, m.ph) * 16} cy={276 + m.y * 120 + wave(t, 2, m.ph) * 9} r={m.s} fill={i % 3 ? '#5f3f20' : '#d6b27a'} opacity={0.7} />)}
        {/* lapisan */}
        {LAY.map((l, li) => <g key={li}><path d={band(l.y0, l.y1)} fill={l.base} />{PEB[li].map((p, i) => <g key={i} transform={`translate(${CX + p.x} ${p.y}) rotate(${p.a})`}><ellipse rx={p.s} ry={p.s * p.e} fill={l.cols[p.c]} />{p.s > 8 && <ellipse cx={-p.s * 0.2} cy={-p.s * 0.22} rx={p.s * 0.5} ry={p.s * 0.22} fill="#fff" opacity={li === 2 ? 0.16 : 0.34} />}</g>)}</g>)}
        {LAY.map((l, i) => <path key={i} d={`M${CX - R} ${l.y0}A${R} ${E} 0 0 0 ${CX + R} ${l.y0}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.4} />)}
        {/* air jernih bawah */}
        <path d={band(846, 960)} fill="#8fd6ee" opacity={0.92} /><path d={`M${CX - R} 846A${R} ${E} 0 0 0 ${CX + R} 846`} stroke="#e9fbff" strokeWidth={6} fill="none" />
        {/* titisan menyusup, warna berubah keruh → jernih */}
        {DRP.map((d, i) => { const u = (t * d.k + d.ph) % 1, y = 400 + u * 500, k = Math.max(0, Math.min(1, (y - 420) / 300)), x = CX + d.x + Math.sin(TAU * (u * 5 + d.w)) * 11; return <g key={i} transform={`translate(${x} ${y + E * 0.55 * Math.sqrt(Math.max(0, 1 - (d.x / R) ** 2))}) scale(${Math.min(1, u * 9, (1 - u) * 9)})`}><path d={`M0 ${-d.s * 2.1}C${d.s * 0.6} ${-d.s * 0.5} ${d.s} 0 ${d.s} ${d.s * 0.5}A${d.s} ${d.s} 0 0 1 ${-d.s} ${d.s * 0.5}C${-d.s} 0 ${-d.s * 0.6} ${-d.s * 0.5} 0 ${-d.s * 2.1}Z`} fill={mix(k)} stroke="#fff" strokeWidth={1.6} strokeOpacity={0.75} /></g>; })}
      </g>
        {/* aliran jatuh dari paip */}
        <path d={`M944 140H976L${986 + wave(t, 6) * 3} 240H${934 - wave(t, 6) * 3}Z`} fill="#8a6236" /><path d="M960 146V238" stroke="#d6b27a" strokeWidth={9} strokeDasharray="22 14" strokeDashoffset={-((t * 18) % 1) * 36} strokeLinecap="round" />
        {Array.from({length: 9}, (_, i) => { const u = (t * 7 + i / 9) % 1, d = (i - 4) * 16; return <circle key={i} cx={CX + d * (0.6 + u)} cy={240 - 130 * u * (1 - u)} r={8 * Math.sin(Math.PI * u)} fill="#c79c62" />; })}
      {/* kaca + bibir */}
      <path d={band(T, B)} fill="url(#cy)" /><path d={`M${CX - R + 40} ${T + 66}V${B - 40}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.6} /><path d={`M${CX - R + 66} ${T + 80}V${T + 330}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
      <ellipse cx={CX} cy={T} rx={R} ry={E} fill="none" stroke="#9db0b9" strokeWidth={9} /><ellipse cx={CX} cy={T - 3} rx={R} ry={E} fill="none" stroke="#fff" strokeWidth={3} />
      <path d={`M${CX - R - 24} 912A${R + 24} ${E + 8} 0 0 0 ${CX + R + 24} 912V962A${R + 24} ${E + 8} 0 0 1 ${CX - R - 24} 962Z`} fill="url(#mt)" stroke="#657983" strokeWidth={3} />{Array.from({length: 7}, (_, i) => { const a = Math.PI * (0.12 + i * 0.127); return <circle key={i} cx={CX + Math.cos(a) * (R + 24)} cy={937 + Math.sin(a) * (E + 8)} r={8} fill="#657983" />; })}
      {/* paip keluar + gelas air jernih */}
      <path d={`M${CX + R + 6} 900H1430Q1470 900 1470 860V700Q1470 660 1510 660H1610Q1650 660 1650 700V730`} stroke="#8a9ca6" strokeWidth={48} fill="none" /><path d={`M${CX + R + 6} 900H1430Q1470 900 1470 860V700Q1470 660 1510 660H1610Q1650 660 1650 700V730`} stroke="#eef6f9" strokeWidth={37} fill="none" /><path d={`M${CX + R + 6} 900H1430Q1470 900 1470 860V700Q1470 660 1510 660H1610Q1650 660 1650 700V730`} stroke="#6fc6e6" strokeWidth={24} fill="none" /><path d={`M${CX + R + 6} 900H1430Q1470 900 1470 860V700Q1470 660 1510 660H1610Q1650 660 1650 700V730`} stroke="#e9fbff" strokeWidth={9} fill="none" strokeDasharray="30 34" strokeDashoffset={-((t * 9) % 1) * 64} strokeLinecap="round" />
      <ellipse cx={1650} cy={1000} rx={150} ry={20} fill="url(#sh)" /><path d={`M1638 734H1662L${1665 + wave(t, 6) * 2} 846H${1635 - wave(t, 6) * 2}Z`} fill="#7fd0ec" /><path d="M1650 738V842" stroke="#fff" strokeWidth={6} strokeDasharray="18 12" strokeDashoffset={-((t * 20) % 1) * 30} strokeLinecap="round" />
      <path d="M1562 846A88 17 0 0 0 1738 846L1722 980A72 14 0 0 1 1578 980Z" fill="#8fd6ee" opacity={0.75} /><ellipse cx={1650} cy={846} rx={88} ry={17} fill="#c9eefa" />{[0, 1, 2].map((i) => { const u = (t * 5 + i / 3) % 1; return <ellipse key={i} cx={1650} cy={846} rx={14 + u * 72} ry={3 + u * 14} fill="none" stroke="#fff" strokeWidth={4 * (1 - u)} />; })}<path d="M1552 780L1578 982A72 14 0 0 0 1722 982L1748 780" stroke="#9db8c4" strokeWidth={6} fill="none" /><ellipse cx={1650} cy={780} rx={98} ry={18} fill="none" stroke="#9db8c4" strokeWidth={5} /><path d="M1574 806L1594 964" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
    </svg>
  );
};
void H;
