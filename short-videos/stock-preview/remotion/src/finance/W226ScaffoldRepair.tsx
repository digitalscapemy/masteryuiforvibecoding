import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bank dibaiki: kren mengangkat batu puncak ke pedimen, lif perancah naik turun, percikan kimpal, matahari pagi. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const CB = 'M-120 30C-160 30-156-20-110-18C-96-66-20-70 0-34C36-58 96-36 88-4C130-6 130 30 92 30Z';
const SPK = many(4, 18, (r) => ({a: -2.8 + r() * 2.4, v: 60 + r() * 130, p: r()}));
const PX = [880, 1080, 1280, 1480, 1680];

export const W226ScaffoldRepair: React.FC = () => {
  const t = useT();
  const put = ss(0.1, 0.42, t) * (1 - ss(0.86, 0.99, t)), gone = ss(0.8, 0.86, t), hy = 40 + ss(0.08, 0.4, t) * 96 - ss(0.5, 0.62, t) * 96, lf = 0.5 - 0.5 * Math.cos(TAU * t * 2), ly = 800 - lf * 330;
  const held = t < 0.46 || t > 0.86;
  return (
    <AbsoluteFill style={{background: '#8fd0f0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#5fb8e8', '#bfe6f5 .6', '#fff0cf')}{L('co', 0, '#ffffff', '#e3e6ee .5', '#b9c1d3')}{G('sn', '#fff6c8', '#ffe58a .3 .7', '#ffe58a 1 0')}{G('wk', '#ffffff', '#9fe6ff .3 .8', '#9fe6ff 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={330} cy={640} r={420} fill="url(#sn)" /><circle cx={330} cy={640} r={104} fill="#fff6cf" />
        {[[0.1, 200, 1.2], [0.5, 340, 0.8], [0.75, 120, 0.7]].map(([p, y, s], i) => <path key={i} transform={`translate(${-250 + fr(p + t) * 2420} ${y}) scale(${s})`} d={CB} fill="#fff" opacity={0.9} />)}
        {[[20, 210], [120, 300], [230, 170], [330, 250], [450, 340], [560, 200], [660, 270]].map(([x, h], i) => <rect key={x} x={x} y={930 - h} width={94} height={h} fill={i % 2 ? '#8fc3dc' : '#a5d2e6'} />)}
        <rect y={930} width={W} height={150} fill="#f0b43c" /><rect y={930} width={W} height={16} fill="#ffd97a" />{seq(20).map((i) => <path key={i} d={`M${i * 104 - 20} 1080l40 -46h44l-40 46z`} fill="#3a3a46" opacity={0.9} />)}
        {[0, 1, 2].map((i) => <rect key={i} x={840 + i * 20} y={910 - i * 20} width={940 - i * 40} height={22} fill={i % 2 ? '#cfd5e2' : '#eef1f7'} />)}
        <rect x={900} y={450} width={820} height={420} fill="#5a6684" /><rect x={1236} y={610} width={148} height={260} fill="#f0b43c" /><path d="M1310 610V870" stroke="#b97f1c" strokeWidth={7} />
        {[960, 1130, 1420, 1590].map((x) => <rect key={x} x={x + 14} y={560} width={62} height={190} rx={31} fill="#9fd4ee" />)}
        {[896, 1060, 1190, 1376, 1506, 1670].map((x, i) => <g key={x}><rect x={x} y={456} width={54} height={400} fill="url(#co)" />{[14, 27, 40].map((q) => <path key={q} d={`M${x + q} 470V846`} stroke="#a5aec4" strokeWidth={4} />)}<rect x={x - 8} y={846} width={70} height={24} rx={5} fill="#fff" /><rect x={x - 8} y={448} width={70} height={24} rx={5} fill="#fff" />{i === 4 && <path d={`M${x + 6} 640l22 14l-8 16l30 12`} stroke="#f0953c" strokeWidth={8} fill="none" />}</g>)}
        <rect x={866} y={396} width={888} height={54} fill="#fff" /><rect x={866} y={434} width={888} height={16} fill="#c3cbdc" />
        <path d="M840 396L1236 236H1384L1780 396Z" fill="#fff" /><path d="M950 380L1246 262H1374L1670 380Z" fill="#c3cbdc" /><circle cx={1310} cy={324} r={36} fill="#f0b43c" />
        <path d="M1220 238H1400" stroke="#a5aec4" strokeWidth={5} strokeDasharray="12 8" />
        <g transform={`translate(1310 ${held ? hy : 136})`} opacity={t > 0.86 ? ss(0.93, 0.99, t) : 1 - ss(0.8, 0.86, t)}><path d="M-92 100L0 62L92 100Z" fill="#fff" stroke="#8a94ae" strokeWidth={4} strokeLinejoin="round" /><path d="M-54 94L0 72L54 94Z" fill="#f0b43c" /></g>
        <g stroke="#d9821f" strokeWidth={9} fill="none"><path d="M560 930V40M620 930V40" /><path d={seq(15).map((i) => `M560 ${40 + i * 60}L620 ${100 + i * 60}M560 ${100 + i * 60}H620`).join('')} strokeWidth={5} /><path d="M420 40H1500M420 76H1500" /><path d={seq(18).map((i) => `M${420 + i * 60} 40l30 36l30 -36`).join('')} strokeWidth={5} /></g><rect x={424} y={76} width={96} height={76} fill="#5a6684" /><rect x={546} y={80} width={88} height={64} fill="#3a3a46" /><rect x={600} y={92} width={34} height={36} fill="#9fd4ee" />
        <rect x={1278} y={70} width={64} height={20} fill="#3a3a46" /><path d={`M1310 86V${hy + 44}`} stroke="#3a3a46" strokeWidth={6} /><path d={`M1310 ${hy + 40}q-14 8 -6 20t18 -2`} stroke="#3a3a46" strokeWidth={7} fill="none" />
        <g stroke="#e8703a" strokeWidth={9} fill="none">{PX.map((x) => <path key={x} d={`M${x - 20} 930V420`} />)}{[540, 670, 800].map((y) => <path key={y} d={`M840 ${y}H1690`} />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${860 + i * 200} ${i % 2 ? 540 : 670}L${1060 + i * 200} ${i % 2 ? 670 : 540}`} strokeWidth={5} opacity={0.8} />)}</g>{[540, 670, 800].map((y) => <rect key={y} x={830} y={y - 12} width={870} height={13} fill="#c98a4a" />)}
        <g><path d="M1730 930V400M1830 930V400" stroke="#3a3a46" strokeWidth={8} /><path d={`M1780 400V${ly}`} stroke="#3a3a46" strokeWidth={4} /><rect x={1724} y={ly} width={112} height={124} fill="none" stroke="#f0b43c" strokeWidth={10} /><rect x={1724} y={ly + 104} width={112} height={20} fill="#f0b43c" />{[0, 1, 2].map((i) => <rect key={i} x={1742 + (i % 2) * 38} y={ly + 78 - Math.floor(i / 2) * 26} width={36} height={24} fill="#c9583f" />)}<rect x={1716} y={386} width={128} height={20} fill="#3a3a46" /></g>
        {(() => { const on = 0.6 + 0.4 * wave(t, 20); return <g transform="translate(1546 662)"><circle r={90} fill="url(#wk)" opacity={on} /><circle r={9} fill="#fff" />{SPK.map((s, i) => { const u = fr(s.p + t * 9); return <circle key={i} cx={Math.cos(s.a) * s.v * u} cy={Math.sin(s.a) * s.v * u + 170 * u * u} r={5 * (1 - u)} fill="#fff0a0" />; })}</g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
