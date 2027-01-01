import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Exploded view isometrik: peti sarang Langstroth terurai ke lapisan dan bercantum semula. */
const A = 0.866, pr = (x: number, y: number, z: number) => [(x - z) * A, (x + z) * 0.5 - y];
const pg = (P: number[][]) => 'M' + P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{w: number; d: number; h: number; c: string; hollow?: boolean; k?: number}> = ({w, d, h, c, hollow}) => { const a = w / 2, b = d / 2, L = '#2f3f35', t0 = 16; return <g stroke={L} strokeWidth={4} strokeLinejoin="round"><path d={pg([pr(-a, h, b), pr(a, h, b), pr(a, 0, b), pr(-a, 0, b)])} fill={mix(c, '#20352a', 0.08)} /><path d={pg([pr(a, h, b), pr(a, h, -b), pr(a, 0, -b), pr(a, 0, b)])} fill={mix(c, '#20352a', 0.28)} /><path d={pg([pr(-a, h, -b), pr(a, h, -b), pr(a, h, b), pr(-a, h, b)])} fill={hollow ? c : mix(c, '#ffffff', 0.35)} />{hollow && <path d={pg([pr(-a + t0, h, -b + t0), pr(a - t0, h, -b + t0), pr(a - t0, h, b - t0), pr(-a + t0, h, b - t0)])} fill="#4a3620" />}</g>; };
export const G0078LangstrothExploded: React.FC = () => {
  const t = useT(), e = gate(t, 0.06, 0.34, 0.66, 0.94), fl = (i: number) => wave(t, 2, i * 0.13) * 5 * e, WD = 330, DP = 400;
  const frames = (h: number, hon: boolean) => <g>{Array.from({length: 8}, (_, i) => { const x = -130 + i * 37; return <g key={i}><path d={pg([pr(x, h + 6, -DP / 2 + 20), pr(x + 14, h + 6, -DP / 2 + 20), pr(x + 14, h + 6, DP / 2 - 20), pr(x, h + 6, DP / 2 - 20)])} fill={hon ? '#f2b53a' : '#e9c48a'} stroke="#7a5220" strokeWidth={2.5} /></g>; })}</g>;
  const P: [number, number, React.ReactNode][] = [
    [0, 0, <g key="st">{[[-120, -150], [120, -150], [-120, 150], [120, 150]].map(([x, z], i) => { const [a, b] = pr(x, 0, z); return <path key={i} d={`M${a - 12} ${b}h24v60h-24z`} fill="#8a6a45" stroke="#2f3f35" strokeWidth={4} />; })}<Box w={WD + 20} d={DP + 90} h={20} c="#a8cf9a" /></g>],
    [20, 40, <g key="bd"><Box w={WD} d={DP} h={130} c="#ffffff" hollow />{frames(130, false)}<path d={pg([pr(-90, 34, DP / 2), pr(90, 34, DP / 2), pr(90, 10, DP / 2), pr(-90, 10, DP / 2)])} fill="#2a1c10" /><path d={pg([pr(WD / 2, 90, 50), pr(WD / 2, 90, -50), pr(WD / 2, 70, -50), pr(WD / 2, 70, 50)])} fill="#8fae94" /></g>],
    [150, 90, <g key="qx"><Box w={WD} d={DP} h={8} c="#d9e2e4" />{Array.from({length: 15}, (_, i) => { const x = -150 + i * 21, a = pr(x, 8, -DP / 2 + 14), b = pr(x, 8, DP / 2 - 14); return <path key={i} d={`M${a.join(' ')}L${b.join(' ')}`} stroke="#6f8288" strokeWidth={4} />; })}</g>],
    [158, 130, <g key="s1"><Box w={WD} d={DP} h={84} c="#ffe07a" hollow />{frames(84, true)}<path d={pg([pr(WD / 2, 58, 50), pr(WD / 2, 58, -50), pr(WD / 2, 42, -50), pr(WD / 2, 42, 50)])} fill="#c9a53a" /></g>],
    [242, 180, <g key="s2"><Box w={WD} d={DP} h={84} c="#b9e0c2" hollow />{frames(84, true)}<path d={pg([pr(WD / 2, 58, 50), pr(WD / 2, 58, -50), pr(WD / 2, 42, -50), pr(WD / 2, 42, 50)])} fill="#7fae8c" /></g>],
    [326, 230, <g key="in"><Box w={WD} d={DP} h={10} c="#e9c48a" /><ellipse cx={0} cy={-10} rx={34} ry={19} fill="#4a3620" stroke="#2f3f35" strokeWidth={4} /></g>],
    [336, 286, <g key="lid"><Box w={WD + 30} d={DP + 30} h={38} c="#cfd8dc" /></g>]];
  const beeP = R(6, 14, (r) => [r(), r(), r()]);
  return (
    <AbsoluteFill style={{background: '#dff0d8'}}><Svg>
      <defs>{rg('b', [[0, '#f9fdf3'], [1, '#bfdcb8']], 0.62, 0.45, 0.8)}</defs><rect width={W} height={H} fill="url(#b)" /><path d={Array.from({length: 40}, (_, i) => { const a = pr(-1400 + i * 90, 0, -1600), b = pr(-1400 + i * 90, 0, 1800), c = pr(-1600, 0, -1400 + i * 90), d = pr(1800, 0, -1400 + i * 90); return `M${1200 + a[0]} ${820 + a[1]}L${1200 + b[0]} ${820 + b[1]}M${1200 + c[0]} ${820 + c[1]}L${1200 + d[0]} ${820 + d[1]}`; }).join('')} stroke="#9fc79a" strokeWidth={2} opacity={0.4} />
      <g transform={`translate(1210 ${820 + 20 * (1 - e)}) scale(${0.98})`}><ellipse cy={100} rx={430} ry={150} fill="#4f7a55" opacity={0.25} /><path d={`M0 0V${-330 - e * 300}`} stroke="#4f7a55" strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={-t * 44 * 3} opacity={e} />
        {P.map(([y, x, n], i) => <g key={i} transform={`translate(0 ${-(y + x * e * 0.86) - fl(i)})`}>{n}</g>)}</g>
      {P.slice(1).map(([y, x], i) => { const yy = 820 - (y + x * e * 0.86) - fl(i + 1) - 30; return <g key={i} opacity={e}><path d={`M${860 - (i % 2) * 40} ${yy}H${640}`} stroke="#4f7a55" strokeWidth={4} /><circle cx={860 - (i % 2) * 40} cy={yy} r={9} fill="#4f7a55" /><rect x={470} y={yy - 11} width={150 - (i % 3) * 24} height={12} rx={6} fill="#4f7a55" opacity={0.5} /><rect x={470} y={yy + 7} width={90 + (i % 2) * 26} height={8} rx={4} fill="#4f7a55" opacity={0.28} /></g>; })}
      {beeP.map(([a, b, c], i) => { const q = (t + a) * TAU, k = i % 2 ? 1 : 2; return <g key={i} transform={`translate(${1210 + Math.cos(q * k) * (420 + b * 220)} ${480 + Math.sin(q * k) * (160 + c * 220) + wave(t, 5, a) * 14}) scale(${-Math.sign(Math.sin(q * k)) * 0.95} .95)`}><ellipse cx={-2} cy={-13} rx={8} ry={14} fill="#fff" opacity={0.85} stroke="#8fae94" strokeWidth={2} transform={`rotate(${-20 + wave(t, 50, a) * 10})`} /><ellipse rx={18} ry={11} fill="#f2b02a" stroke="#2a1c10" strokeWidth={3} /><path d="M-6 -10V10M3 -10V10" stroke="#2a1c10" strokeWidth={5} /><circle cx={17} cy={-1} r={7} fill="#2a1c10" /></g>; })}
    </Svg></AbsoluteFill>
  );
};
