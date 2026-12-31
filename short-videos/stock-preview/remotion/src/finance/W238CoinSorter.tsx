import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Mesin pengisih syiling kayu: syiling bergolek menuruni landasan zigzag dan jatuh ke tabung mengikut saiz. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const TK: number[][] = [[150, 160], [900, 290], [960, 330], [900, 390], [300, 500], [240, 540], [300, 596], [1000, 720]];
const SL = TK.slice(1).map((p, i) => Math.hypot(p[0] - TK[i][0], p[1] - TK[i][1])), ST = SL.reduce((a, b) => a + b, 0);
const pos = (u: number) => { let d = u * ST; for (let i = 0; i < SL.length; i++) { if (d <= SL[i] || i === SL.length - 1) { const k = d / SL[i]; return [TK[i][0] + (TK[i + 1][0] - TK[i][0]) * k, TK[i][1] + (TK[i + 1][1] - TK[i][1]) * k]; } d -= SL[i]; } return TK[7]; };
const SZ = [38, 30, 23], CC = [['#d98a3a', '#a55f1c', '#f3b56a'], ['#c9ced6', '#8d95a3', '#f3f6fa'], ['#e8b84a', '#b0801f', '#ffe08f']], DX = [0.735, 0.83, 0.925];
const WG = many(5, 44, (r) => ({y: r() * H, o: 0.06 + r() * 0.16, a: 4 + r() * 20, p: r() * 400}));
const Coin: React.FC<{x: number; y: number; k: number; a: number}> = ({x, y, k, a}) => <g transform={`translate(${x} ${y})`}><circle cx={5} cy={7} r={SZ[k]} fill="#2a1408" opacity={0.35} /><circle r={SZ[k]} fill={CC[k][1]} /><circle cx={-1.5} cy={-2} r={SZ[k] - 3} fill={CC[k][0]} /><g transform={`rotate(${a})`}><circle r={SZ[k] * 0.62} fill="none" stroke={CC[k][1]} strokeWidth={4} /><path d={`M0 ${-SZ[k] * 0.4}L${SZ[k] * 0.35} 0L0 ${SZ[k] * 0.4}L${-SZ[k] * 0.35} 0Z`} fill={CC[k][1]} /></g><path d={`M${-SZ[k] * 0.8} ${-SZ[k] * 0.3}A${SZ[k] * 0.86} ${SZ[k] * 0.86} 0 0 1 ${SZ[k] * 0.1} ${-SZ[k] * 0.86}`} stroke={CC[k][2]} strokeWidth={4.5} fill="none" strokeLinecap="round" /></g>;

export const W238CoinSorter: React.FC = () => {
  const t = useT();
  const N = 12;
  return (
    <AbsoluteFill style={{background: '#e9cfa4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 1, '#f3dfba', '#dcb985')}{L('wd', 1, '#e0a566', '#b8753a .5', '#8f5426')}{L('rd', 1, '#e2584a', '#a82f28')}{L('gl', 0, '#ffffff 0 .5', '#ffffff .25 .1', '#ffffff .8 .08', '#ffffff 1 .4')}{L('pt', 0, '#a5662f', '#d99a58 .4', '#8f5426')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{WG.map((g, i) => <path key={i} d={`M-20 ${g.y}Q${400 + g.p} ${g.y + g.a} 960 ${g.y}T1940 ${g.y + g.a * 0.5}`} stroke="#9a6a34" strokeWidth={3} fill="none" opacity={g.o} />)}
        <path d="M0 1000H1920V1080H0Z" fill="#a5662f" /><path d="M0 1000H1920V1014H0Z" fill="#d99a58" />
        {[[110, 120], [1040, 300]].map(([x, y]) => <g key={x}><rect x={x + 12} y={y + 10} width={56} height={1000 - y} fill="#5a3214" opacity={0.25} /><rect x={x} y={y} width={56} height={1004 - y} rx={8} fill="url(#pt)" /><circle cx={x + 28} cy={y - 10} r={36} fill="url(#rd)" /><ellipse cx={x + 18} cy={y - 22} rx={11} ry={7} fill="#fff" opacity={0.5} /></g>)}
        {[[[120, 206], [930, 346]], [[1000, 384], [250, 556]], [[190, 634], [1130, 798]]].map(([a, b], i) => { const an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3, l = Math.hypot(b[0] - a[0], b[1] - a[1]); return <g key={i} transform={`translate(${a[0]} ${a[1]}) rotate(${an})`}><g transform={i === 1 ? 'scale(1 -1)' : undefined}><rect x={-10} y={6} width={l + 20} height={34} rx={14} fill="#5a3214" opacity={0.3} transform="translate(8 12)" /><rect x={-10} y={-4} width={l + 20} height={34} rx={14} fill="url(#wd)" /><path d={`M6 3H${l - 6}`} stroke="#ffd9a0" strokeWidth={4} opacity={0.7} strokeLinecap="round" />{[0.1, 0.5, 0.9].map((k) => <circle key={k} cx={l * k} cy={13} r={7} fill="#6b3b18" />)}</g></g>; })}
        <path d="M960 262Q1052 312 1000 412" stroke="url(#rd)" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M240 470Q150 530 196 640" stroke="url(#rd)" strokeWidth={26} fill="none" strokeLinecap="round" />
        <g transform={`translate(1220 430) rotate(${t * 360})`}>{seq(8).map((i) => <rect key={i} x={-13} y={-112} width={26} height={30} rx={8} fill="#8f5426" transform={`rotate(${i * 45})`} />)}<circle r={92} fill="url(#wd)" /><circle r={64} fill="none" stroke="#6b3b18" strokeWidth={6} />{[0, 90, 180, 270].map((a) => <circle key={a} cx={42} r={12} fill="#6b3b18" transform={`rotate(${a})`} />)}<circle r={18} fill="url(#rd)" /></g>
        {DX.map((d, k) => { const [x, y] = pos(d), h = [6, 7, 8][k]; return <g key={k}><rect x={x - SZ[k] - 14} y={y + 100} width={SZ[k] * 2 + 28} height={1000 - y - 100} rx={10} fill="#fff" opacity={0.28} />{seq(h).map((i) => <g key={i}><rect x={x - SZ[k]} y={984 - i * 15} width={SZ[k] * 2} height={14} rx={6} fill={CC[k][i % 2 ? 0 : 1]} /><rect x={x - SZ[k] + 4} y={985 - i * 15} width={SZ[k] * 2 - 8} height={4} rx={2} fill={CC[k][2]} /></g>)}</g>; })}
        {seq(N).map((i) => { const k = i % 3, u = fr(i / N + t), end = DX[k], v = u / 0.93; let x, y, a; const L2 = end * ST; if (v < end) { [x, y] = pos(v); a = v * ST / SZ[k] * 57.3; const back = (() => { const [x2] = pos(Math.min(1, v + 0.002)); return x2 < x ? -1 : 1; })(); y -= SZ[k] - 32; a *= back; } else { const q = (v - end) / (1.0753 - end), [px, py] = pos(end); x = px; const y0 = py - SZ[k] + 32, y1 = 984 - [6, 7, 8][k] * 15 + 4; y = y0 + Math.min(1, (q * 3.2) ** 2) * (y1 - y0 - 6); a = L2 / SZ[k] * 57.3; if (q > 0.32) return null; } return <g key={i} opacity={ss(0, 0.012, u)}><Coin x={x} y={y} k={k} a={a} /></g>; })}
        {DX.map((d, k) => { const [x, y] = pos(d); return <g key={k}><rect x={x - SZ[k] - 14} y={y + 100} width={SZ[k] * 2 + 28} height={1000 - y - 100} rx={10} fill="url(#gl)" stroke="#fff" strokeWidth={4} opacity={0.75} /><rect x={x - SZ[k] - 20} y={y + 92} width={SZ[k] * 2 + 40} height={14} rx={7} fill="url(#rd)" /></g>; })}
        <rect x={110} y={60} width={130} height={92} rx={14} fill="url(#rd)" /><rect x={132} y={78} width={86} height={14} rx={7} fill="#4a120e" />
      </svg>
    </AbsoluteFill>
  );
};
