import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tiub neon menyala berjujukan dengan kelipan, cahaya memantul pada bata; anak panah berlari. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const BR = (() => { const r = mulberry32(4), o: {x: number; y: number; v: number}[] = []; for (let j = 0; j < 19; j++) for (let i = -1; i < 14; i++) o.push({x: i * 150 + (j % 2) * 75, y: j * 58, v: r()}); return o; })();
const Tu: React.FC<{d: string; c: string; k: number; w?: number}> = ({d, c, k, w = 11}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#3a2f38" strokeWidth={w} />{k > 0.02 && <g opacity={k}><path d={d} stroke={c} strokeWidth={w * 6} opacity={0.07} /><path d={d} stroke={c} strokeWidth={w * 3.600} opacity={0.13} /><path d={d} stroke={c} strokeWidth={w * 2} opacity={0.3} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} opacity={0.85} /></g>}</g>;

export const P0175NeonSignPin: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.5), fl = (a: number) => { const q = (u - a) / 0.05; return (q < 0 ? 0 : q < 1 ? (Math.sin(q * 22) > 0.1 ? 0.9 : 0.15) : 1) * (1 - ss(0.94, 0.97, u)) * (1 - 0.06 * (wave(t, 30, a) > 0.8 ? 1 : 0)); }, K = [fl(0.03), fl(0.1), fl(0.17), fl(0.24), fl(0.31)], all = (K[0] + K[1] + K[2] + K[3]) / 4;
  return (
    <AbsoluteFill style={{background: '#120c12'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="r" u={[700, 420, 800]} c={['#ff4a5a', '#ff4a5a33', '#ff4a5a00']} /><RG id="g" u={[700, 800, 700]} c={['#3dff9a', '#3dff9a22', '#3dff9a00']} /><RG id="v" cx={0.4} cy={0.5} r={0.8} c={['#00000000', '#050308dd']} /></defs><rect width={W} height={H} fill="#1a1116" />{BR.map((b, i) => <rect key={i} x={b.x + 3} y={b.y + 3} width={144} height={52} rx={3} fill={`hsl(${350 + b.v * 14} ${24 + b.v * 14}% ${13 + b.v * 6}%)`} />)}<rect width={W} height={H} fill="url(#r)" opacity={0.3 * K[1]} /><rect width={W} height={H} fill="url(#g)" opacity={0.24 * K[2]} />{BR.map((b, i) => <path key={i} d={`M${b.x + 5} ${b.y + 5}H${b.x + 145}`} stroke={b.y < 560 ? '#ff8a90' : '#8affc0'} strokeWidth={2.500} opacity={0.3 * all * Math.max(0, 1 - Math.hypot(b.x + 75 - 700, b.y - 540) / 900)} />)}<rect width={W} height={H} fill="url(#v)" />
        <path d="M690 0V150M1010 0V330M420 0V620" stroke="#050308" strokeWidth={6} /><Tu d="M640 800V180" c="#fff3e0" k={K[0]} w={13} /><Tu d="M664 190L960 300L664 410Z" c="#ff3f55" k={K[1]} w={13} /><Tu d="M712 236L880 300L712 362" c="#ff8a5a" k={K[1]} w={8} /><Tu d="M330 830Q640 730 1060 830Q720 920 330 830Z" c="#3dff9a" k={K[2]} w={13} /><Tu d="M590 818Q640 804 690 818" c="#3dff9a" k={K[2]} w={8} /><Tu d="M960 690A84 84 0 1 1 959.900 690Z" c="#5fd0ff" k={K[3]} w={12} />{A(7, (i) => { const a = (i / 6) * TAU, x = 960 + (i === 6 ? 0 : 42 * Math.cos(a)), y = 774 + (i === 6 ? 0 : 42 * Math.sin(a)); return <Tu key={i} d={`M${x - 9} ${y}A9 9 0 1 0 ${x + 9} ${y}`} c="#5fd0ff" k={K[3]} w={6} />; })}{A(5, (i) => <Tu key={i} d={`M${1160 - i * 0} ${560 - i * 76}L${1206} ${524 - i * 76}L1252 ${560 - i * 76}`} c="#ffd23f" k={K[4] * (Math.floor(t * 30 + 0.5) % 5 === i || Math.floor(t * 30 + 4.5) % 5 === i ? 1 : 0.14)} w={10} />)}
        <path d="M0 1010H1920V1080H0Z" fill="#0c080b" /><path d="M0 1010H1920V1016H0Z" fill="#5a3f48" /><ellipse cx={700} cy={1040} rx={500} ry={22} fill="#3dff9a" opacity={0.13 * K[2]} />
      </svg>
    </AbsoluteFill>
  );
};
