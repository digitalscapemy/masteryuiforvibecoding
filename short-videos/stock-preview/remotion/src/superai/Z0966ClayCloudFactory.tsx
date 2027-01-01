// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const Cl2 = ({x, y, s, o = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-120 44a50 50 0 0 1 4-98a74 74 0 0 1 134-26a64 64 0 0 1 98 40a44 44 0 0 1 14 84Z" fill="#fff" /><path d="M-120 44a50 50 0 0 1-44-56q60 42 140 26t160-8a44 44 0 0 1-6 38Z" fill="#cfc4ee" /><ellipse cx={-50} cy={-46} rx={26} ry={15} fill="#fff" /><circle cx={16} cy={-66} r={10} fill="#f3eeff" /></g>;
const Clay = ({x, y, w, h, r = 30, c, d, l}) => <g><rect x={x + 8} y={y + 12} width={w} height={h} rx={r} fill={d} /><rect x={x} y={y} width={w} height={h} rx={r} fill={c} /><rect x={x + 12} y={y + 10} width={w * 0.5} height={Math.min(22, h * 0.2)} rx={10} fill={l} opacity={0.65} /></g>;
/** kilang tanah liat menghasilkan awan: omboh bergerak, awan keluar. */
export const Z0966ClayCloudFactory: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#8f7ae0'], [0.6, '#c9a8f0'], [1, '#ffd9b8']]} /><RG id="h1" c={[0.4, 0.1, 0.9]} s={[[0, '#a8e07a'], [0.6, '#6fbf5c'], [1, '#3f8f4f']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={360} cy={260} r={92} fill="#ffe27a" /><circle cx={330} cy={232} r={26} fill="#fff3b8" /><ellipse cx={330} cy={1120} rx={720} ry={270} fill="#5aa85c" /><ellipse cx={1700} cy={1120} rx={640} ry={250} fill="#5aa85c" /><ellipse cx={1060} cy={1120} rx={900} ry={300} fill="url(#h1)" />
        {rg(5, (i) => { const k = fr(t + i / 5), sx = [960, 1120, 1280][i % 3], e = ss(0, 0.16, k); return <Cl2 key={i} x={sx - 1200 * Math.pow(Math.max(0, k - 0.1), 1.25) + 24 * wave(t, 1, i / 5)} y={lp([430, 370, 450][i % 3], 150 + (i % 3) * 60, ss(0, 0.5, k))} s={(0.16 + 0.94 * e) * (1 + 0.05 * wave(t, 3, i * 0.2))} o={1 - ss(0.9, 1, k)} />; })}
        {/* cerobong */}{[[920, 440, '#ff9a6b'], [1080, 380, '#ffcf5c'], [1240, 460, '#ff9a6b']].map(([x, y, c], i) => { const q = 1 + 0.07 * wave(t, 5, i * 0.3); return <g key={i} transform={`translate(${x + 40} 700) scale(${1 / q} ${q}) translate(${-x - 40} -700)`}><Clay x={x} y={y} w={80} h={280} c={c} d="#a8563f" l="#fff" /><Clay x={x - 14} y={y - 12} w={108} h={46} r={22} c="#fff3dc" d="#c9a894" l="#fff" /></g>; })}
        {/* bangunan */}<Clay x={840} y={640} w={560} h={240} r={46} c="#7a5fd0" d="#4a3690" l="#b8a4f5" /><Clay x={1370} y={720} w={220} h={170} r={40} c="#ff7f9a" d="#b04a66" l="#ffc4d0" /><Clay x={690} y={740} w={190} h={150} r={38} c="#4fc4b8" d="#2a8078" l="#b0f0e6" />
        {rg(5, (i) => <g key={i}><rect x={884 + i * 100} y={700} width={64} height={70} rx={22} fill="#4a3690" /><rect x={890 + i * 100} y={706} width={52} height={58} rx={18} fill="#ffe27a" opacity={0.55 + 0.45 * (0.5 + 0.5 * wave(t, 1 + (i % 3), i * 0.23))} /><circle cx={904 + i * 100} cy={720} r={6} fill="#fff" /></g>)}<rect x={1060} y={794} width={116} height={92} rx={34} fill="#ffcf5c" /><circle cx={1152} cy={846} r={8} fill="#a8563f" />
        {/* omboh */}{[0, 1, 2].map((i) => { const y = 36 * wave(t, 4, i / 3); return <g key={i}><rect x={1422 + i * 54} y={640 + y} width={22} height={110} rx={11} fill="#dfe7f2" /><rect x={1412 + i * 54} y={622 + y} width={42} height={32} rx={14} fill="#ffcf5c" /></g>; })}<g transform={`translate(785 810) rotate(${t * 360})`}>{rg(8, (i) => <rect key={i} x={-13} y={-66} width={26} height={30} rx={10} fill="#ffcf5c" transform={`rotate(${i * 45})`} />)}<circle r={46} fill="#ffcf5c" /><circle r={20} fill="#a8563f" /></g>{rg(3, (i) => <rect key={i} x={1400 + i * 62} y={800} width={44} height={44} rx={15} fill="#fff3dc" opacity={0.7 + 0.3 * wave(t, 2, i / 3)} />)}
        <path d="M1590 800q90 0 90 60t80 60" stroke="#4a3690" strokeWidth={36} fill="none" strokeLinecap="round" transform="translate(6 10)" /><path d="M1590 800q90 0 90 60t80 60" stroke="#8f7ae8" strokeWidth={36} fill="none" strokeLinecap="round" />{[[560, 880, 1], [470, 920, 0.8], [1760, 940, 0.9], [620, 940, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${3 * wave(t, 2, i * 0.3)})`}><rect x={-10} y={-20} width={20} height={56} rx={9} fill="#8a5a3c" /><ellipse cy={-62} rx={50} ry={62} fill="#3f9f6b" /><ellipse cx={-14} cy={-82} rx={19} ry={25} fill="#7fd09a" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
