import React from 'react';
import {useT, wave} from '../lib';
import {arr, G, mod, rnd, S, sh} from './kit1720';

/** Kajian bayang: bayang roda jejari meluncur atas papan trek bergaris. */
const BD = rnd(4, 20, (r) => ({k: r(), g: rnd(Math.floor(r() * 1e5), 5, (q) => [q(), q(), q()] as const)}));
const Sh: React.FC<{x: number; y: number; r: number; a: number; o: number}> = ({x, y, r, a, o}) => <g transform={`translate(${x} ${y}) skewX(-28) scale(1 0.72)`} opacity={o} fill="none" stroke="#3a1c10"><circle r={r} strokeWidth={r * 0.075} /><circle r={r * 0.93} strokeWidth={r * 0.03} opacity={0.6} /><g transform={`rotate(${a})`}>{arr(24, (i) => <path key={i} d={`M${r * 0.06} 0L${r * 0.93} 0`} strokeWidth={r * 0.011} transform={`rotate(${i * 15})`} />)}<path d={`M${r * 0.8} 0H${r * 0.93}`} strokeWidth={r * 0.03} /></g><circle r={r * 0.07} fill="#3a1c10" /></g>;
export const P0845BoardTrackShadow: React.FC = () => {
  const t = useT(), q = mod(t), x = -900 + q * 3900, r = 330;
  const bike = (bx: number, a: number) => <g><Sh x={bx} y={560} r={r} a={a} o={0.62} /><Sh x={bx + 960} y={560} r={r} a={a} o={0.62} /><g transform={`translate(${bx} 560) skewX(-28) scale(1 0.72)`} stroke="#3a1c10" strokeLinecap="round" opacity={0.62} fill="none"><path d="M0 0L395 66L255 -400ZM395 66L800 -340M255 -390L780 -432M800 -340L960 0M776 -460L805 -330" strokeWidth={32} strokeLinejoin="round" /><path d="M255 -400L190 -600M80 -615H330M776 -460L870 -520H950C1010 -516 1010 -410 930 -390L860 -384" strokeWidth={26} strokeLinejoin="round" /><circle cx={395} cy={66} r={96} strokeWidth={16} /><path d={`M395 66L${395 + 165 * Math.cos(a / 57.3 * 0.4)} ${66 + 165 * Math.sin(a / 57.3 * 0.4)}M395 66L${395 - 165 * Math.cos(a / 57.3 * 0.4)} ${66 - 165 * Math.sin(a / 57.3 * 0.4)}`} strokeWidth={22} /></g></g>;
  return <S bg="#d9a86c">
    <defs>{BD.map((b, i) => <G key={i} id={'b' + i} s={[[0, sh('#dba96b', 0.12 - b.k * 0.22)], [0.5, sh('#dba96b', 0.2 - b.k * 0.26)], [1, sh('#c98f4e', 0.08 - b.k * 0.2)]]} v={[0, 0, 1, 0]} />)}<G id="sp" r s={[[0, "#fff6dc", 0.4], [1, "#fff6dc", 0]]} /><G id="l" s={[[0, '#fff3d6', 0.55], [0.5, '#fff3d6', 0.05], [1, '#5a2c12', 0.35]]} v={[0, 0, 1, 1]} /></defs>
    {BD.map((b, i) => { const y = i * 56 - 10; return <g key={i}><rect y={y} width={1920} height={55} fill={`url(#b${i})`} /><rect y={y + 53} width={1920} height={4} fill="#7a4420" opacity={0.75} /><rect y={y} width={1920} height={2.5} fill="#fff" opacity={0.25} />{b.g.map(([u, v, w], k) => <path key={k} d={`M${u * 1900 - 100} ${y + 8 + v * 40}q${160 + w * 200} ${-10 + w * 20} ${420 + w * 420} 0`} stroke="#8a5226" strokeWidth={1.5 + w * 2.5} fill="none" opacity={0.3} />)}<rect x={mod(b.k * 7.3) * 1900} y={y} width={4} height={54} fill="#7a4420" opacity={0.6} />{[0.2, 0.8].map((z) => <circle key={z} cx={mod(b.k * 7.3) * 1900 + (z > 0.5 ? 18 : -14)} cy={y + z * 54} r={4} fill="#6b3b1b" />)}</g>; })}
    <g opacity={0.92}><rect y={806} width={1920} height={30} fill="#171a1f" /><rect y={884} width={1920} height={24} fill="#c9302c" /><rect y={250} width={1920} height={24} fill="#1f5fae" /><rect y={930} width={1920} height={150} fill="#4f9fd0" /></g>{BD.map((_, i) => <rect key={i} y={i * 56 + 43} width={1920} height={3} fill="#5a3014" opacity={0.35} />)}
    {bike(x, ((x + 900) / r) * 57.3)}{bike(x - 3900, ((x + 900) / r) * 57.3)}
    {/* lampu sorot */}
    {[[500, 0], [1400, 0.5]].map(([px, p], i) => <ellipse key={i} cx={(px as number) + 120 * wave(t, 1, p as number)} cy={380} rx={430} ry={260} fill="url(#sp)" />)}
    <rect width={1920} height={1080} fill="url(#l)" />
  </S>;
};
