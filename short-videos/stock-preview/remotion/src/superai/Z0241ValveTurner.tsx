// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Siku lengan dua penghubung dari (x0,y0) ke (x1,y1). */
const ik = (x0, y0, x1, y1, a, b, s = 1) => { const dx = x1 - x0, dy = y1 - y0, d = Math.min(a + b - 0.01, Math.hypot(dx, dy)), k = Math.acos(Math.min(1, Math.max(-1, (a * a + d * d - b * b) / (2 * a * d)))), q = Math.atan2(dy, dx) + s * k; return [x0 + Math.cos(q) * a, y0 + Math.sin(q) * a]; };
const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Cog = ({x, y, r, v, c}) => <g transform={`translate(${x} ${y})`}><circle r={r + 12} fill="#1f3b3a" /><circle r={r} fill="#fbeed2" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${-r + 8}V${-r + (i % 2 ? 18 : 26)}`} stroke="#1f3b3a" strokeWidth={5} transform={`rotate(${-120 + i * 30})`} />)}<path d={`M0 ${-r + 15}A${r - 15} ${r - 15} 0 0 1 ${(r - 15) * 0.87} ${(r - 15) * 0.5}`} stroke={c} strokeWidth={13} fill="none" /><path d={`M-7 12L0 ${-r + 24}L7 12Z`} fill="#c8402a" transform={`rotate(${v})`} /><circle r={11} fill="#1f3b3a" /></g>;
/** Cakar besi memusing roda injap merah dalam bilik dandang, poster retro. */
export const Z0241ValveTurner: React.FC = () => {
  const t = useT();
  const a = t * TAU * 2 - 0.5, CX = 1060, CY = 560, R = 236, h = [CX + Math.cos(a) * R, CY + Math.sin(a) * R], B = [1660, 800], [ex, ey] = ik(B[0], B[1], h[0], h[1], 470, 480, 1), ha = Math.atan2(h[1] - ey, h[0] - ex) * 180 / Math.PI;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f7f79" /><stop offset="1" stopColor="#1c5552" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" />
{Array.from({length: 20}, (_, i) => <path key={i} d={P([[CX, CY], [CX + Math.cos(i * 0.314) * 1900, CY + Math.sin(i * 0.314) * 1900], [CX + Math.cos(i * 0.314 + 0.157) * 1900, CY + Math.sin(i * 0.314 + 0.157) * 1900]])} fill="#3d938b" opacity={0.5} />)}
<path d="M0 930H1920V1080H0Z" fill="#163f3d" /><path d="M0 930H1920V944H0Z" fill="#e9b44c" />
<g><path d="M-20 200H560V130H-20Z" fill="#d8873a" /><path d="M-20 200H560V180H-20Z" fill="#a85c1e" /><path d="M500 130H640V930H500Z" fill="#d8873a" /><path d="M596 130H640V930H596Z" fill="#a85c1e" /><path d="M-20 670H520V590H-20Z" fill="#e9b44c" /><path d="M-20 670H520V646H-20Z" fill="#b98422" />{[[480, 110, 40, 110], [480, 570, 40, 120], [484, 420, 172, 44], [484, 820, 172, 44], [90, 110, 40, 110], [200, 570, 40, 120]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx={8} fill="#1f3b3a" /><rect x={x + 7} y={y + 7} width={w * 0.3} height={h - 14} rx={5} fill="#3f6f6c" /></g>)}</g>
<Cog x={300} y={370} r={104} v={-30 + 70 * wave(t, 2)} c="#c8402a" /><path d="M300 486V592" stroke="#1f3b3a" strokeWidth={26} /><Cog x={300} y={826} r={74} v={40 + 50 * wave(t, 3, 0.3)} c="#2f7f79" /><path d="M300 740V668" stroke="#1f3b3a" strokeWidth={22} />
<path d="M640 500H900V620H640Z" fill="#d8873a" /><path d="M640 586H900V620H640Z" fill="#a85c1e" /><rect x={700} y={480} width={44} height={160} rx={8} fill="#1f3b3a" /><path d={`M860 420L1060 380L1260 420V700L1060 740L860 700Z`} fill="#e9b44c" /><path d="M1060 380L1260 420V700L1060 740Z" fill="#b98422" />
{[0, 1, 2, 3, 4].map((i) => { const u = (t * 4 + i / 5) % 1; return <g key={i} opacity={Math.sin(Math.PI * u) * 0.95}><circle cx={570 - u * 60 + i * 9} cy={110 - u * 20 - u * 120} r={30 + u * 70} fill="#fbeed2" /></g>; })}
<g transform={`translate(${CX + 16} ${CY + 22}) rotate(${(a * 180) / Math.PI})`} opacity={0.3}><circle r={R} fill="none" stroke="#0d2423" strokeWidth={56} /></g><g transform={`translate(${CX} ${CY}) rotate(${(a * 180) / Math.PI})`}>{[36, 108, 180, 252, 324].map((q) => <path key={q} d={`M40 -24L${R} -15V15L40 24Z`} fill="#c8402a" stroke="#7d1f12" strokeWidth={6} transform={`rotate(${q})`} />)}<circle r={R} fill="none" stroke="#7d1f12" strokeWidth={60} /><circle r={R} fill="none" stroke="#d94a31" strokeWidth={46} /><circle r={R + 8} fill="none" stroke="#f38a6a" strokeWidth={9} strokeDasharray="220 76.5" />{Array.from({length: 20}, (_, i) => <path key={i} d={`M${R - 20} 0H${R + 20}`} stroke="#7d1f12" strokeWidth={5} transform={`rotate(${i * 18})`} opacity={0.6} />)}<circle r={66} fill="#7d1f12" /><circle r={54} fill="#d94a31" /><path d="M0 -26L23 -13V13L0 26L-23 13V-13Z" fill="#fbeed2" /></g>
<path d={`M${B[0] - 120} 940L${B[0] - 80} ${B[1]}H${B[0] + 80}L${B[0] + 120} 940Z`} fill="#1f3b3a" />{[[B[0], B[1], ex, ey, 96, 76], [ex, ey, h[0], h[1], 74, 56]].map(([x0, y0, x1, y1, w, q], i) => <g key={i} strokeLinecap="round"><path d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#1f3b3a" strokeWidth={w} /><path d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#fbeed2" strokeWidth={q} /><path d={`M${x0} ${y0 + q * 0.28}L${x1} ${y1 + q * 0.28}`} stroke="#dcbf8e" strokeWidth={q * 0.34} /></g>)}{[[B[0], B[1], 70], [ex, ey, 58]].map(([x, y, q], i) => <g key={i}><circle cx={x} cy={y} r={q} fill="#1f3b3a" /><circle cx={x} cy={y} r={q * 0.66} fill="#e9b44c" /><circle cx={x} cy={y} r={q * 0.24} fill="#1f3b3a" /></g>)}
<g transform={`translate(${h[0]} ${h[1]}) rotate(${ha})`}><path d="M-110 -46H-40V46H-110Z" fill="#1f3b3a" /><path d="M-44 -40Q20 -74 48 -40L34 -22Q10 -40 -24 -14ZM-44 40Q20 74 48 40L34 22Q10 40 -24 14Z" fill="#1f3b3a" /><path d="M-96 -30H-56V30H-96Z" fill="#e9b44c" /></g>
    </svg></AbsoluteFill>
  );
};
