import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Golf salji low-poly: bola jingga, bendera merah, aurora beralun dan salji turun. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join()})`;
const TRI = (() => { const r = mulberry32(31), g: number[][][] = A(8, (j) => A(17, (i) => [i * 130 - 80 + (j % 2) * 60 + (r() - 0.5) * 60, 560 + Math.pow(j / 7, 1.35) * 560 + (j ? (r() - 0.5) * 50 : (r() - 0.5) * 30)])), o: {d: string; k: number}[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 16; i++) { const a = g[j][i], b = g[j][i + 1], c = g[j + 1][i], e = g[j + 1][i + 1]; for (const q of [[a, b, c], [b, e, c]]) o.push({d: 'M' + q.map((v) => v.map((x) => x.toFixed(0)).join(' ')).join('L') + 'Z', k: r() * 0.6 + (j / 7) * 0.35}); } return o; })();
const PK = [[-60, 590, 260, 250], [240, 590, 250, 190], [560, 600, 330, 320], [1010, 600, 260, 200], [1330, 600, 340, 360], [1700, 600, 300, 240]];
const Fir: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1, 2].map((i) => <g key={i}><path d={`M0 ${-230 + i * 56}L${-44 - i * 16} ${-120 + i * 56}L0 ${-104 + i * 56}Z`} fill="#3d7c8c" /><path d={`M0 ${-230 + i * 56}L${44 + i * 16} ${-120 + i * 56}L0 ${-104 + i * 56}Z`} fill="#1e4d66" /><path d={`M0 ${-230 + i * 56}L${-22 - i * 6} ${-172 + i * 56}L${-6} ${-178 + i * 56}L${14} ${-166 + i * 56}L${20 + i * 5} ${-176 + i * 56}Z`} fill="#f1fbff" /></g>)}<rect x={-8} y={6} width={16} height={26} fill="#4a3240" /></g>;

export const P0010NordicSnowGolf: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0d2148'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#081436', '#14386b', '#3b7f9a']} /><LG id="a1" c={['#5cffc200', '#5cffc2aa', '#3ac5ff00']} /><LG id="a2" c={['#b06bff00', '#8f7bff88', '#5cffc200']} /></defs><rect width={W} height={H} fill="url(#s)" />
        {A(80, (i) => <circle key={i} cx={(i * 367) % W} cy={(i * 139) % 420} r={1.2 + (i % 3) * 0.7} fill="#fff" opacity={0.5 + 0.4 * wave(t, 1 + (i % 2), i * 0.1)} />)}
        {[0, 1].map((k) => <g key={k}>{A(48, (i) => { const x = i * 41, y = 210 + k * 60 + 70 * Math.sin(i * 0.19 + k * 2 + TAU * t) + 30 * Math.sin(i * 0.43 - TAU * t), h = 190 + 70 * Math.sin(i * 0.31 + TAU * (t * (k + 1))); return <path key={i} d={`M${x} ${y - h * 0.6}L${x + 42} ${y - h * 0.6 + 8}L${x + 42} ${y + h * 0.5}L${x} ${y + h * 0.5}Z`} fill={`url(#a${k + 1})`} opacity={0.5 + 0.4 * Math.sin(i * 0.5 + TAU * t)} />; })}</g>)}
        {PK.map(([x, y, w, h], i) => <g key={i}><path d={`M${x} ${y}L${x + w * 0.5} ${y - h}L${x + w * 0.42} ${y}Z`} fill="#7fb3cc" /><path d={`M${x + w * 0.5} ${y - h}L${x + w * 1.1} ${y}H${x + w * 0.42}Z`} fill="#3f6f95" /><path d={`M${x + w * 0.5} ${y - h}L${x + w * 0.29} ${y - h * 0.56}L${x + w * 0.4} ${y - h * 0.64}L${x + w * 0.45} ${y - h * 0.5}Z`} fill="#f4fbff" /><path d={`M${x + w * 0.5} ${y - h}L${x + w * 0.45} ${y - h * 0.5}L${x + w * 0.6} ${y - h * 0.66}L${x + w * 0.76} ${y - h * 0.54}Z`} fill="#bcd8e8" /></g>)}
        {TRI.map((q, i) => { const c = mix([126, 176, 208], [246, 252, 255], q.k + 0.1 + 0.08 * wave(t, 1, q.k * 3)); return <path key={i} d={q.d} fill={c} stroke={c} strokeWidth={1.5} />; })}
        <Fir x={150} y={690} s={1} /><Fir x={330} y={650} s={0.62} /><Fir x={1790} y={720} s={1.2} /><Fir x={1610} y={650} s={0.66} /><Fir x={1510} y={630} s={0.44} />
        <path d="M640 800L820 742L1120 730L1380 762L1470 826L1300 890L960 906L720 872Z" fill="#8fe0e6" /><path d="M640 800L820 742L960 810L720 872Z" fill="#b6f0ee" /><path d="M820 742L1120 730L960 810Z" fill="#c9f7f2" /><path d="M1120 730L1380 762L1180 830L960 810Z" fill="#9fe6ea" /><path d="M960 810L1180 830L960 906L720 872Z" fill="#a8eaec" /><path d="M1380 762L1470 826L1300 890L1180 830Z" fill="#7fd2de" />
        <path d="M1120 794L1230 846L1224 850Z" fill="#3f8fa8" opacity={0.5} /><ellipse cx={1120} cy={794} rx={20} ry={7} fill="#12385a" /><path d="M1116 420H1124V794H1116Z" fill="#fdf6f2" />{(() => { const a = 12 * wave(t, 2), b = 12 * wave(t, 2, -0.3); return <g><path d={`M1124 424L1200 ${440 + a}L1124 500Z`} fill="#ff5148" /><path d={`M1200 ${440 + a}L1290 ${462 + b}L1124 500Z`} fill="#d92f3b" /><path d={`M1124 424L1200 ${440 + a}L1290 ${462 + b}Z`} fill="#ff8068" /></g>; })()}
        {(() => { const cx = 800, cy = 890, R = 74, p = A(8, (i) => [cx + R * Math.cos((i / 8) * TAU + 0.2), cy + R * Math.sin((i / 8) * TAU + 0.2)]), q = A(5, (i) => [cx - 12 + 36 * Math.cos((i / 5) * TAU), cy - 14 + 36 * Math.sin((i / 5) * TAU)]), s = ['#d9541e', '#b8401a', '#d9541e', '#f07a2e', '#ff9a45', '#ffb061', '#ff9136', '#ea6a26']; return <g><path d="M740 950L900 940L1000 990L830 990Z" fill="#5f93b3" opacity={0.55} />{p.map((a, i) => { const b = p[(i + 1) % 8], m = q[Math.round((i / 8) * 5) % 5], n = q[Math.round(((i + 1) / 8) * 5) % 5]; return <path key={i} d={`M${a.join(' ')}L${b.join(' ')}L${n.join(' ')}L${m.join(' ')}Z`} fill={s[i]} stroke={s[i]} />; })}<path d={'M' + q.map((v) => v.join(' ')).join('L') + 'Z'} fill="#ffc887" /><path d="M730 940L760 922L800 948L850 926L880 950L820 972Z" fill="#f7fcff" /></g>; })()}
        {A(110, (i) => { const p = ((i * 61) % 100) / 100, u = fr(p + t * (1 + (i % 2))), z = 3 + (i % 4) * 2, x = (i * 237) % W + 40 * wave(t, 1, p); return <path key={i} d={`M${x} ${u * 1140 - 30}l${z} ${z * 1.4}l${-z} ${z * 1.4}l${-z} ${-z * 1.4}Z`} fill="#fff" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
