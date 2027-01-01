// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const iso = (x, y, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: tiga muka nampak. */
const Ib = ({x, y, z = 0, w, d, h, c}) => { const p = (...a) => iso(...a).map((v) => v.toFixed(1)).join(' '); return <g strokeLinejoin="round" strokeWidth={0.8}><path d={`M${p(x, y, z + h)}L${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x, y + d, z + h)}Z`} fill={c[0]} stroke={c[0]} /><path d={`M${p(x, y + d, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x, y + d, z)}Z`} fill={c[1]} stroke={c[1]} /><path d={`M${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x + w, y, z)}Z`} fill={c[2]} stroke={c[2]} /></g>; };

/** Pengesan gelombang graviti dua lengan; sinar ulang-alik dan grid ruang beralun. */
export const Z0347WaveInterferometer: React.FC = () => {
  const t = useT();
  const N = 26, S = 62, hz = (x, y) => { const d = Math.hypot(x - 420, y - 420); return 20 * Math.sin(TAU * (d / 430 - t * 3)) * Math.min(1, d / 300); }, ln = (f) => 'M' + Array.from({length: 53}, (_, i) => f((i / 52 - 0.5) * N * S).map((v) => v.toFixed(1)).join(' ')).join('L'); const O = [420, 420], arm = (dx, dy, k) => { const A = iso(O[0], O[1], 64), L = -980, B = iso(O[0] + dx * L, O[1] + dy * L, 64), u = (t * 8 + k * 0.5) % 1; return {A, B, u}; };
  const tube = (dx, dy) => { const w = 26, L = 980, x0 = O[0] - (dx ? L : w), y0 = O[1] - (dy ? L : w); return <Ib x={x0} y={y0} z={30} w={dx ? L - 60 : w * 2} d={dy ? L - 60 : w * 2} h={44} c={['#fff', '#dfe6f2', '#c3cfe2']} />; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#fbfcff" /><g transform="translate(960 560)" strokeLinejoin="round"><g fill="none" stroke="#2b5cd6" strokeWidth={2}>{Array.from({length: N + 1}, (_, i) => { const v = (i - N / 2) * S; return <g key={i} opacity={i % 4 ? 0.3 : 0.55}><path d={ln((u) => iso(v, u, hz(v, u) - 40))} /><path d={ln((u) => iso(u, v, hz(u, v) - 40))} /></g>; })}</g>
<g stroke="#1d2f5e" strokeWidth={3.5}>{[240, 470, 700, 930].map((d) => <g key={d}><Ib x={O[0] - d - 20} y={O[1] - 40} z={-40} w={40} d={80} h={70} c={['#eef2fa', '#cfd9ea', '#b4c2da']} /><Ib x={O[0] - 40} y={O[1] - d - 20} z={-40} w={80} d={40} h={70} c={['#eef2fa', '#cfd9ea', '#b4c2da']} /></g>)}{tube(1, 0)}{tube(0, 1)}
{[[-1000, 0], [0, -1000]].map(([x, y], i) => <g key={i}><Ib x={O[0] + x - 60} y={O[1] + y - 60} z={-40} w={120} d={120} h={150} c={['#f4f7fd', '#d3dded', '#b7c6de']} />{(() => { const c = iso(O[0] + x + (i ? 0 : 60), O[1] + y + (i ? 60 : 0), 62), w = pulse((t * 8) % 1, 0.5, 0.25); return <circle cx={c[0]} cy={c[1]} r={15 + 9 * w} fill="#e5383b" opacity={0.5 + 0.5 * w} stroke="none" />; })()}</g>)}</g>
{[arm(1, 0, 0), arm(0, 1, 0)].map(({A, B}, i) => <g key={i} strokeLinecap="round"><path d={`M${A}L${B}`} stroke="#e5383b" strokeWidth={5} opacity={0.5} transform="translate(0 -12)" />{[0, 1, 2, 3].map((k) => { const u = (t * 2 + k / 4) % 1, v = 1 - Math.abs(u * 2 - 1), x = A[0] + (B[0] - A[0]) * v, y = A[1] + (B[1] - A[1]) * v - 12; return <circle key={k} cx={x} cy={y} r={10} fill="#e5383b" stroke="#fff" strokeWidth={3} />; })}</g>)}
<g stroke="#1d2f5e" strokeWidth={3.5}><Ib x={O[0] - 110} y={O[1] - 110} z={-40} w={220} d={220} h={120} c={['#f4f7fd', '#d3dded', '#b7c6de']} /><Ib x={O[0] - 60} y={O[1] - 60} z={80} w={120} d={120} h={46} c={['#2b5cd6', '#2149ac', '#183a8c']} />{[0, 1, 2, 3].map((i) => { const a = iso(O[0] - 80 + i * 48, O[1] + 110, 40), b = iso(O[0] - 54 + i * 48, O[1] + 110, 40), c = iso(O[0] + 110, O[1] - 80 + i * 48, 40), d = iso(O[0] + 110, O[1] - 54 + i * 48, 40), on = pulse((t * 4) % 1, i / 4, 0.25) > 0.35; return <g key={i} stroke={on ? '#e5383b' : '#1d2f5e'} strokeWidth={9} strokeLinecap="round"><path d={`M${a}L${b}M${c}L${d}`} /></g>; })}</g>{(() => { const c = iso(O[0], O[1], 126); return <g><ellipse cx={c[0]} cy={c[1]} rx={42} ry={24} fill="#fff" stroke="#1d2f5e" strokeWidth={3.5} /><ellipse cx={c[0]} cy={c[1]} rx={22 + 5 * wave(t, 8)} ry={13 + 3 * wave(t, 8)} fill="#e5383b" /></g>; })()}</g>
    </svg></AbsoluteFill>
  );
};
