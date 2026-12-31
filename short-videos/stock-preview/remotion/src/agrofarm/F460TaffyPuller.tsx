import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mesin penarik gula-gula: dua lengan berputar meregang dan melipat jalur gula berwarna di antara tiga pin. */
const K = 5, CY = 470, A0: [number, number] = [640, CY], B0: [number, number] = [1280, CY], F: [number, number] = [960, CY], R = 205;
const COL = ['#ff7fa8', '#fff3e6', '#ffb1c6', '#fff3e6', '#ff5f92', '#ffd9e4', '#ff8fb2'];
const Gear: React.FC<{x: number; y: number; r: number; n: number; a: number; c: string; d: string}> = ({x, y, r, n, a, c, d}) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{Array.from({length: n}, (_, i) => <rect key={i} x={-r * 0.1} y={-r * 1.13} width={r * 0.2} height={r * 0.3} rx={4} fill={c} transform={`rotate(${(i * 360) / n})`} />)}<circle r={r} fill={c} /><circle r={r * 0.78} fill={d} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cy={-r * 0.5} r={r * 0.15} fill={c} transform={`rotate(${i * 72})`} />)}<circle r={r * 0.2} fill={c} /></g>;
const Candy: React.FC<{x: number; y: number; c: string; a: number; s: number}> = ({x, y, c, a, s}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><ellipse cx={6} cy={36} rx={62} ry={10} fill="#2c6a80" opacity={0.25} transform={`rotate(${-a})`} /><path d="M-34 0L-78 -28L-70 0L-78 28ZM34 0L78 -28L70 0L78 28Z" fill={c} opacity={0.75} /><rect x={-40} y={-28} width={80} height={56} rx={26} fill={c} />{[-22, 0, 22].map((q) => <path key={q} d={`M${q - 7} -27Q${q + 7} 0 ${q - 7} 27`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.75} />)}</g>;

export const F460TaffyPuller: React.FC = () => {
  const t = useT(), a = TAU * t * K + 2.7, A: [number, number] = [A0[0] + Math.cos(a) * R, A0[1] + Math.sin(a) * R], B: [number, number] = [B0[0] - Math.cos(a) * R, B0[1] + Math.sin(a) * R];
  const strand = (p: [number, number], q: [number, number], off: number, sag: number) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l, mx = (p[0] + q[0]) / 2 + nx * off * 0.55, my = (p[1] + q[1]) / 2 + ny * off * 0.55 + sag; return `M${p[0] + nx * off} ${p[1] + ny * off}Q${mx} ${my} ${q[0] + nx * off} ${q[1] + ny * off}`; };
  const span = (p: [number, number], q: [number, number], k: string) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), th = Math.max(30, Math.min(96, 17500 / l)), sag = 26 + 34 * (l / 530), w = (th * 2) / 7; return <g key={k} fill="none" strokeLinecap="round"><path d={strand(p, q, 0, sag)} stroke="#b83a68" strokeWidth={th * 2 + 12} opacity={0.9} />{COL.map((c, i) => <path key={i} d={strand(p, q, (i - 3) * w, sag + (i - 3) * 2)} stroke={c} strokeWidth={w + 2.5} />)}<path d={strand(p, q, (q[0] > p[0] ? -1 : 1) * th * 0.58, sag)} stroke="#fff" strokeWidth={th * 0.13} opacity={0.75} strokeDasharray="120 40 30 60" /></g>; };
  const wrap = (p: [number, number], k: string) => <g key={k} transform={`translate(${p[0]} ${p[1]})`}><circle r={86} fill="#b83a68" />{[80, 68, 56, 44, 32].map((r, i) => <circle key={r} r={r} fill={COL[i]} />)}<path d="M-58 -20A62 62 0 0 1 -14 -60" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} /><circle r={25} fill="#5d7f94" /><circle r={21} fill="url(#pin)" /></g>;
  return (
    <AbsoluteFill style={{background: '#9fdcea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9f0f3" /><stop offset="1" stopColor="#7cc9df" /></linearGradient><radialGradient id="pin" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#8fa9b8" /></radialGradient><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f3d9b8" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 13}, (_, i) => <rect key={i} x={i * 160} width={80} height={900} fill="#fff" opacity={0.17} />)}
        <path d="M0 900H1920V1080H0Z" fill="#ffcf7a" /><path d="M0 900H1920" stroke="#fff3d6" strokeWidth={10} />
        <ellipse cx={960} cy={962} rx={640} ry={34} fill="#a8641c" opacity={0.3} />
        {/* badan mesin */}
        <path d="M420 960L470 830H1450L1500 960Z" fill="#3f8ea3" /><rect x={500} y={150} width={920} height={690} rx={70} fill="#2c6a80" transform="translate(10 14)" opacity={0.35} /><rect x={500} y={150} width={920} height={690} rx={70} fill="url(#bd)" /><rect x={526} y={176} width={868} height={638} rx={52} fill="none" stroke="#ff9db8" strokeWidth={9} />
        {[[556, 206], [1364, 206], [556, 784], [1364, 784]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={13} fill="url(#pin)" stroke="#8fa9b8" strokeWidth={3} />)}
        <Gear x={A0[0]} y={A0[1]} r={128} n={16} a={(a * 360) / TAU} c="#f2b84a" d="#ffd98a" /><Gear x={B0[0]} y={B0[1]} r={128} n={16} a={(-a * 360) / TAU} c="#f2b84a" d="#ffd98a" />
        {[[A0, A], [B0, B]].map(([o, p], i) => <g key={i} strokeLinecap="round"><path d={`M${o}L${p}`} stroke="#3f5f70" strokeWidth={52} /><path d={`M${o}L${p}`} stroke="#a9c3d0" strokeWidth={38} /><path d={`M${o[0] - 6} ${o[1] - 9}L${p[0] - 6} ${p[1] - 9}`} stroke="#f2fafc" strokeWidth={8} /><circle cx={o[0]} cy={o[1]} r={34} fill="#3f5f70" /><circle cx={o[0]} cy={o[1]} r={22} fill="url(#pin)" /></g>)}
        {span(A, F, 'a')}{span(F, B, 'b')}{wrap(F, 'f')}{wrap(A, 'A')}{wrap(B, 'B')}
        <circle cx={960} cy={780} r={27} fill="#3f5f70" /><circle cx={960} cy={777} r={20} fill="#ff5f92" /><path d="M947 770a15 15 0 0 1 10 -8" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" />
        <Candy x={170} y={985} c="#ff7fa8" a={-14 + 5 * wave(t, 1)} s={1.35} /><Candy x={330} y={1020} c="#5fc4b0" a={12 + 5 * wave(t, 1, 0.3)} s={1.1} /><Candy x={1640} y={1010} c="#a98af0" a={-8 + 5 * wave(t, 1, 0.5)} s={1.15} /><Candy x={1790} y={975} c="#ff9d5c" a={18 + 5 * wave(t, 1, 0.8)} s={1.3} />
        {Array.from({length: 20}, (_, i) => { const q = (i / 20 + t) % 1; return <rect key={i} x={((i * 211) % 1900) + 26 * wave(t, 1, i * 0.2)} y={-30 + q * 900} width={15} height={15} rx={3} fill="#fff" opacity={0.55 * Math.sin(Math.PI * q)} transform={`rotate(${q * 360} ${((i * 211) % 1900) + 7} ${-22 + q * 900})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
