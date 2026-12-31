import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tekstil: gelang sulam memaparkan topologi rangkaian; jarum menjahit pautan emas dari nod ke nod. */
type P = [number, number];
const CX = 640, CY = 540, R = 430;
const ND: [number, number, number, string][] = [[640, 300, 44, '#e2574c'], [400, 420, 36, '#e8b04a'], [880, 420, 36, '#3f9c8f'], [360, 660, 34, '#3f9c8f'], [640, 580, 54, '#e8b04a'], [920, 660, 34, '#e2574c'], [500, 820, 36, '#8a6fc0'], [790, 820, 36, '#8a6fc0']];
const ED: [number, number][] = [[0, 1], [0, 2], [1, 4], [2, 4], [1, 3], [2, 5], [3, 4], [5, 4], [3, 6], [5, 7], [6, 4], [7, 4], [6, 7]];
const PATH = [3, 1, 0, 2, 5, 7, 6, 3];
const PL = PATH.slice(1).map((n, i) => Math.hypot(ND[n][0] - ND[PATH[i]][0], ND[n][1] - ND[PATH[i]][1])), PT = PL.reduce((a, b) => a + b, 0);
const at = (u: number): [number, number, number] => { let d = u * PT, i = 0; while (i < PL.length - 1 && d > PL[i]) { d -= PL[i]; i++; } const a = ND[PATH[i]], b = ND[PATH[i + 1]], f = Math.min(1, d / PL[i]); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const ST = 88;
const LEAFS = Array.from({length: 18}, (_, i) => ({a: (i / 18) * 360, c: ['#5f8f5a', '#7fae6a', '#e2574c'][i % 3]}));

const Satin: React.FC<{x: number; y: number; r: number; c: string; k: number; sd: number}> = ({x, y, r, c, k, sd}) => { const n = Math.floor((r * 2) / 5), q = mulberry32(sd), a = (sd * 37) % 180; return <g transform={`translate(${x} ${y})`}><circle r={r + 5} cx={3} cy={6} fill="#0e1a38" opacity={0.4} /><g transform={`rotate(${a})`}>{Array.from({length: n}, (_, i) => { const yy = -r + 2.5 + i * 5, h = Math.sqrt(Math.max(0, r * r - yy * yy)), j = (q() - 0.5) * 4; return <g key={i}><path d={`M${-h + j} ${yy}H${h + j}`} stroke={c} strokeWidth={5.6} strokeLinecap="round" /><path d={`M${-h * 0.8 + j} ${yy - 1.2}H${h * (0.1 + q() * 0.5)}`} stroke="#fff" strokeWidth={1.4} strokeLinecap="round" opacity={0.3 + k * 0.5} /></g>; })}</g><circle r={r + 2} fill="none" stroke="#fdf3dc" strokeWidth={4.4} strokeDasharray="9 5" opacity={0.9} /></g>; };

export const Y198StitchedTopology: React.FC = () => {
  const t = useT();
  // jahit 0→0.72 (berperingkat), kemudian benang ditarik keluar dari pangkal 0.76→1
  const ease = (x: number) => Math.min(1, Math.max(0, x)), raw = ease(t / 0.72) * ST, si = Math.floor(raw), sf = raw - si, done = Math.min(ST, si), un = ease((t - 0.78) / 0.2) * ST;
  const u = Math.min(1, (si + (sf < 0.5 ? 0 : (sf - 0.5) * 2)) / ST), [nx, ny, na] = at(u), dip = Math.sin(Math.PI * sf), rest = ease((t - 0.72) / 0.05) - ease((t - 0.94) / 0.06);
  const NX = nx + dip * 20 + rest * 330, NY = ny - dip * 62 - rest * 60, start = at(0);
  const lit = (i: number) => { const k = PATH.indexOf(i); if (k < 0) return 0.5 * Math.max(0, wave(t, 2, i * 0.2)); const d = PL.slice(0, k).reduce((a, b) => a + b, 0) / PT * ST; return done >= d - 0.5 && un < d + 1 ? 0.5 + 0.5 * Math.max(0, wave(t, 3, i * 0.17)) : 0; };
  return (
    <AbsoluteFill style={{background: '#c99a6a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecd3ad" /><stop offset="1" stopColor="#c08d58" /></linearGradient><linearGradient id="hp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3cf98" /><stop offset=".5" stopColor="#cf9857" /><stop offset="1" stopColor="#8f5c2a" /></linearGradient><radialGradient id="cl" cx=".38" cy=".32" r=".8"><stop offset="0" stopColor="#35508c" /><stop offset="1" stopColor="#1c2f5c" /></radialGradient>
          <pattern id="wv" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 2H8M0 6H8" stroke="#6f8ac4" strokeWidth="1.3" opacity=".35" /><path d="M2 0V8M6 0V8" stroke="#0e1a38" strokeWidth="1.3" opacity=".4" /></pattern><linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#c3ccd6" /><stop offset="1" stopColor="#76828f" /></linearGradient>
          <radialGradient id="ds"><stop offset=".7" stopColor="#4a2a10" stopOpacity=".5" /><stop offset="1" stopColor="#4a2a10" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M-20 ${i * 44 + 14}C500 ${i * 44 - 8 + (i % 4) * 9} 1300 ${i * 44 + 32 - (i % 3) * 10} 1940 ${i * 44 + 10}`} stroke="#8f5c2a" strokeWidth={2.4} fill="none" opacity={0.26} />)}
        {/* kain terkeluar dari gelang */}
        <path d="M120 200C300 20 520 60 700 40C940 10 1130 120 1160 320C1210 520 1190 760 1090 900C960 1070 700 1050 520 1040C300 1030 120 940 90 720C60 520 40 320 120 200Z" fill="#22386c" transform="translate(16 24)" opacity={0.35} /><path d="M120 200C300 20 520 60 700 40C940 10 1130 120 1160 320C1210 520 1190 760 1090 900C960 1070 700 1050 520 1040C300 1030 120 940 90 720C60 520 40 320 120 200Z" fill="#2a4278" /><path d="M120 200C300 20 520 60 700 40C940 10 1130 120 1160 320C1210 520 1190 760 1090 900C960 1070 700 1050 520 1040C300 1030 120 940 90 720C60 520 40 320 120 200Z" fill="url(#wv)" />
        <circle cx={CX + 14} cy={CY + 22} r={R + 58} fill="url(#ds)" /><circle cx={CX} cy={CY} r={R} fill="url(#cl)" /><circle cx={CX} cy={CY} r={R} fill="url(#wv)" />
        {/* hiasan daun keliling */}
        {LEAFS.map((l, i) => <g key={i} transform={`translate(${CX} ${CY}) rotate(${l.a}) translate(0 ${-R + 46})`}><path d="M-34 0Q0 -14 34 0" stroke="#fdf3dc" strokeWidth={4} strokeDasharray="8 4" fill="none" />{i % 3 === 2 ? <g>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -3V-15" stroke={l.c} strokeWidth={8} strokeLinecap="round" />)}<circle r={4.5} fill="#e8b04a" /></g> : [-1, 1].map((s) => <g key={s}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${s * (6 + k * 5)} -4L${s * (12 + k * 5)} ${-17 + Math.abs(k - 1.5) * 4}`} stroke={l.c} strokeWidth={5} strokeLinecap="round" />)}</g>)}</g>)}
        {/* pautan asas: jahitan krim */}
        {ED.map(([a, b], i) => <g key={i}><path d={`M${ND[a][0]} ${ND[a][1]}L${ND[b][0]} ${ND[b][1]}`} stroke="#0e1a38" strokeWidth={6} strokeDasharray="17 11" transform="translate(2 4)" opacity={0.45} /><path d={`M${ND[a][0]} ${ND[a][1]}L${ND[b][0]} ${ND[b][1]}`} stroke="#b9c6e6" strokeWidth={5.4} strokeDasharray="17 11" strokeLinecap="round" /></g>)}
        {/* jahitan emas */}
        {Array.from({length: ST}, (_, i) => { if (i >= done || i < un) return null; const p = at((i + 0.1) / ST), q = at((i + 0.86) / ST); return <g key={i}><path d={`M${p[0] + 2} ${p[1] + 5}L${q[0] + 2} ${q[1] + 5}`} stroke="#0e1a38" strokeWidth={10} strokeLinecap="round" opacity={0.45} /><path d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke="#f2b632" strokeWidth={10} strokeLinecap="round" /><path d={`M${p[0]} ${p[1] - 2}L${q[0]} ${q[1] - 2}`} stroke="#fff0b4" strokeWidth={3} strokeLinecap="round" opacity={0.85} /></g>; })}
        {ND.map(([x, y, r, c], i) => { const k = lit(i); return <g key={i}>{k > 0.05 && <circle cx={x} cy={y} r={r * (1.5 + k * 0.4)} fill={c} opacity={k * 0.24} />}<Satin x={x} y={y} r={r} c={c} k={k} sd={i + 3} /></g>; })}
        {/* gelang kayu + skru */}
        <circle cx={CX} cy={CY} r={R + 20} fill="none" stroke="#5a3414" strokeWidth={50} /><circle cx={CX} cy={CY} r={R + 20} fill="none" stroke="url(#hp)" strokeWidth={44} /><circle cx={CX} cy={CY} r={R + 34} fill="none" stroke="#fff0d2" strokeWidth={4} opacity={0.6} /><circle cx={CX} cy={CY} r={R + 9} fill="none" stroke="#5a3414" strokeWidth={3} opacity={0.6} /><g transform={`translate(${CX} ${CY - R - 32})`}><rect x={-48} y={-26} width={96} height={40} rx={8} fill="#d9b04a" stroke="#6b4a10" strokeWidth={4} /><rect x={-66} y={-17} width={132} height={16} rx={7} fill="#f3dc8a" stroke="#6b4a10" strokeWidth={4} /><path d="M66 -20H88V4H66Z" fill="#d9b04a" stroke="#6b4a10" strokeWidth={4} /></g>
        {/* benang + jarum */}
        {(() => { const from = done > un ? at(Math.min(1, done / ST)) : start, tail: P = [NX + 260 + Math.cos(0) * 60, NY - 190]; return <g><path d={`M${from[0]} ${from[1]}C${from[0] + 20} ${from[1] - 80} ${NX + 60} ${NY + 90} ${NX + 40} ${NY + 6}`} stroke="#0e1a38" strokeWidth={7} fill="none" opacity={0.25} transform="translate(10 18)" /><path d={`M${from[0]} ${from[1]}Q${(from[0] + tail[0]) / 2 - 40} ${from[1] + 60 + wave(t, 2) * 14} ${tail[0]} ${tail[1]}`} stroke="#f2b632" strokeWidth={6} fill="none" /></g>; })()}
        <g transform={`translate(${NX} ${NY}) rotate(${-36 + Math.cos(na) * 5 + dip * 7})`}><path d="M0 0L60 -7L320 -8Q338 0 320 8L60 7Z" fill="#0e1a38" opacity={0.3} transform="translate(14 34)" /><path d="M0 0L60 -7L320 -8Q338 0 320 8L60 7Z" fill="url(#nd)" /><ellipse cx={302} rx={17} ry={3.4} fill="#5a6673" /></g>
        {/* gelendong di sebelah kanan */}
        {[[1560, 300, '#f2b632', 18], [1710, 480, '#e2574c', -14], [1500, 560, '#3f9c8f', 40]].map(([x, y, c, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-60} y={-84} width={120} height={168} rx={14} fill="#4a2a10" opacity={0.35} transform="translate(16 22)" /><rect x={-60} y={-88} width={120} height={30} rx={10} fill="#e0b27a" /><rect x={-60} y={58} width={120} height={30} rx={10} fill="#c48d52" /><rect x={-48} y={-60} width={96} height={120} fill={String(c)} />{Array.from({length: 11}, (_, k) => <path key={k} d={`M-48 ${-55 + k * 11}Q0 ${-47 + k * 11} 48 ${-55 + k * 11}`} stroke="#000" strokeWidth={2.4} fill="none" opacity={0.2} />)}<rect x={-36} y={-60} width={13} height={120} fill="#fff" opacity={0.25} /></g>)}
        <g transform={`translate(1660 860) rotate(${-18 + wave(t, 1) * 1.5})`}><circle r={90} cx={12} cy={20} fill="#4a2a10" opacity={0.35} /><circle r={90} fill="#e2574c" /><path d="M0 -90C40 -40 40 40 0 90M-84 -30C-30 -10 30 -10 84 -30M-84 32C-30 14 30 14 84 32" stroke="#a8352e" strokeWidth={5} fill="none" />{[[-30, -40, -60], [24, -20, 30], [-6, 26, 80], [44, 34, 10]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 0H58" stroke="#dfe6ec" strokeWidth={4} /><circle cx={60} r={9} fill={['#f2b632', '#fff', '#3f9c8f', '#8a6fc0'][i]} /></g>)}</g>
        {Array.from({length: 5}, (_, i) => <path key={i} d={`M${1330 + i * 90} ${1000 - (i % 2) * 40}q20 -30 50 -10t50 4`} stroke={['#f2b632', '#3f9c8f', '#e2574c'][i % 3]} strokeWidth={5} fill="none" strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
