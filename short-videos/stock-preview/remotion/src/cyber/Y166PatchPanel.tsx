import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Panel tampal: kabel warna-warni bersilang; satu kabel jingga berpindah port untuk memulihkan laluan. */
const PX = (i: number) => 178 + i * 142, Y1 = 260, Y2 = 760, N = 12;
const LINK = [[0, 2, '#4cc9f0'], [1, 0, '#f72585'], [2, 4, '#90e05a'], [3, 1, '#ffd23f'], [4, 6, '#b388ff'], [6, 3, '#4cc9f0'], [7, 9, '#ff6b6b'], [8, 7, '#2ed3a8'], [9, 11, '#ffd23f'], [11, 8, '#f72585']] as const;
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const Port: React.FC<{x: number; y: number; on: number; k: string}> = ({x, y, on, k}) => <g transform={`translate(${x} ${y})`}><rect x={-54} y={-50} width={108} height={104} rx={12} fill="#2a3038" /><rect x={-54} y={-50} width={108} height={8} rx={4} fill="#4a535e" /><path d="M-36 -26H36V24H18V38H-18V24H-36Z" fill="#0b0e12" />{Array.from({length: 8}, (_, i) => <rect key={i} x={-28 + i * 7.4} y={-26} width={4} height={13} fill="#c9973a" />)}<circle cx={-40} cy={-66} r={7} fill={k} opacity={0.2 + 0.8 * on} /><circle cx={40} cy={-66} r={7} fill="#ffb52e" opacity={0.25 + 0.5 * on} /></g>;
const Plug: React.FC<{x: number; y: number; c: string; up?: boolean}> = ({x, y, c, up}) => <g transform={`translate(${x} ${y}) scale(1 ${up ? -1 : 1})`}><rect x={-32} y={-24} width={64} height={60} rx={8} fill={c} /><rect x={-32} y={-24} width={64} height={14} rx={6} fill="#fff" opacity={0.35} /><path d="M-22 36H22L14 82H-14Z" fill={c} /><path d="M-22 36H22L14 82H-14Z" fill="#000" opacity={0.22} />{[46, 57, 68].map((q) => <path key={q} d={`M-15 ${q}H15`} stroke="#000" strokeWidth={4} opacity={0.3} />)}<rect x={-9} y={-20} width={18} height={26} rx={3} fill="#fff" opacity={0.4} /></g>;

export const Y166PatchPanel: React.FC = () => {
  const t = useT();
  // kabel jingga: hujung bawah bergerak dari port 10 ke port 5 dan kembali
  const mv = ss(0.16, 0.42, t) - ss(0.66, 0.92, t), arc = Math.sin(Math.PI * mv), ex = PX(10) + (PX(5) - PX(10)) * mv, ey = Y2 - arc * 130, ok = mv > 0.985 ? 1 : mv < 0.015 ? 0 : -1;
  const path = (x0: number, x1: number, y1: number, i: number, sag = 0) => `M${x0} ${Y1 + 80}C${x0 + wave(t, 1, i * 0.17) * 12} ${Y1 + 250 + sag} ${x1 + wave(t, 1, i * 0.17 + 0.3) * 12} ${y1 - 260 + sag} ${x1} ${y1 - 80}`;
  const cab = (d: string, c: string, k: number, flow: boolean) => <g key={k} fill="none" strokeLinecap="round"><path d={d} stroke="#07090c" strokeWidth={27} opacity={0.5} transform="translate(9 14)" /><path d={d} stroke={c} strokeWidth={22} /><path d={d} stroke="#000" strokeWidth={22} opacity={0.18} transform="translate(4 0)" strokeDasharray="0" /><path d={d} stroke={c} strokeWidth={15} /><path d={d} stroke="#fff" strokeWidth={4.5} opacity={0.45} transform="translate(-5 0)" />{flow && <path d={d} stroke="#fff" strokeWidth={7} pathLength={1} strokeDasharray=".05 .283" strokeDashoffset={-((t * 4 + k * 0.13) % 1)} opacity={0.9} />}</g>;
  return (
    <AbsoluteFill style={{background: '#171b21'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="pn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#49525d" /><stop offset="1" stopColor="#333a43" /></linearGradient><linearGradient id="rl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5b6571" /><stop offset=".5" stopColor="#8c97a3" /><stop offset="1" stopColor="#4b545e" /></linearGradient></defs>
        <rect width={W} height={H} fill="#1b2027" />{Array.from({length: 24}, (_, i) => <rect key={i} x={90 + i * 74} y={420} width={36} height={170} rx={18} fill="#13171c" />)}
        {[Y1, Y2].map((y) => <g key={y}><rect x={60} y={y - 120 + 12} width={1800} height={220} rx={16} fill="#07090c" opacity={0.5} /><rect x={60} y={y - 120} width={1800} height={220} rx={16} fill="url(#pn)" /><rect x={60} y={y - 120} width={1800} height={7} rx={3} fill="#7b8794" /></g>)}
        {Array.from({length: N}, (_, i) => { const l = LINK.find((q) => q[0] === i), f = i === 5; return <Port key={i} x={PX(i)} y={Y1} on={l || (f && ok !== -1) ? Math.max(0, wave(t, 5 + (i % 4), i * 0.23)) : 0} k={f && ok === 0 ? '#ff4d4d' : '#58e08a'} />; })}
        {Array.from({length: N}, (_, i) => { const l = LINK.find((q) => q[1] === i), f = (i === 10 && ok === 0) || (i === 5 && ok === 1); return <Port key={i} x={PX(i)} y={Y2} on={l || f ? Math.max(0, wave(t, 6 + (i % 3), i * 0.31)) : 0} k={i === 10 ? '#ff4d4d' : '#58e08a'} />; })}
        {ok === 0 && <g><circle cx={PX(10)} cy={Y2} r={78 + 9 * wave(t, 6)} fill="none" stroke="#ff4d4d" strokeWidth={6} opacity={0.6 + 0.4 * wave(t, 6)} /></g>}{ok === 1 && [0, 1].map((k) => { const u = (t * 4 + k / 2) % 1; return <circle key={k} cx={PX(5)} cy={Y2} r={60 + u * 90} fill="none" stroke="#58e08a" strokeWidth={8 * (1 - u)} />; })}
        {LINK.map(([a, b, c], i) => cab(path(PX(a), PX(b), Y2, i), c, i, true))}
        {LINK.map(([a, b, c], i) => <g key={i}><Plug x={PX(a)} y={Y1} c={c} /><Plug x={PX(b)} y={Y2} c={c} up /></g>)}
        {cab(path(PX(5), ex, ey, 11, arc * 60), '#ff8a2a', 11, ok === 1)}<Plug x={PX(5)} y={Y1} c="#ff8a2a" /><Plug x={ex} y={ey} c="#ff8a2a" up />
        {[0, W - 58].map((x) => <g key={x}><rect x={x} width={58} height={H} fill="url(#rl)" />{Array.from({length: 14}, (_, i) => <circle key={i} cx={x + 29} cy={40 + i * 78} r={12} fill="#1b2027" />)}</g>)}
        {[[92, 154], [1828, 154], [92, 654], [1828, 654]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={12} fill="#a9b4c0" /><path d={`M${x - 7} ${y - 3}L${x + 7} ${y + 3}`} stroke="#333a43" strokeWidth={3.4} /></g>)}
        <rect x={60} y={930} width={1800} height={170} rx={14} fill="#262c34" /><rect x={60} y={930} width={1800} height={6} fill="#59636f" />{Array.from({length: 40}, (_, i) => <rect key={i} x={110 + i * 43} y={974} width={26} height={9} rx={4} fill={Math.sin(TAU * (t * 3 - i / 20)) > 0.6 ? '#4cc9f0' : '#3a434e'} />)}
      </svg>
    </AbsoluteFill>
  );
};
