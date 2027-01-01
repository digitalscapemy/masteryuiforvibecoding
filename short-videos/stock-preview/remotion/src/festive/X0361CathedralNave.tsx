import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** dewan katedral gothik | alur cahaya bergerak, habuk | dalam katedral | satu titik | lukisan perspektif | batu, emas | tengah */
export const X0361CathedralNave: React.FC = () => {
  const t = useT();
  const vx = 960, vy = 560, pr = (X: number, Y: number, z: number) => [vx + X / z, vy + Y / z], Z = [7.4, 5.6, 4.3, 3.3, 2.5, 1.9, 1.42, 1.06, 0.8], fl = 400, sp = -210, ap = -760, hz = (z: number, c: string) => mix(c, '#ffe2ac', cl((z - 0.8) / 7.4) ** 0.7 * 0.85);
  const arch = (z: number, w: number, a: number) => N(13).map((i) => { const u = -1 + i / 6, h = Math.cos(Math.abs(u) ** 1.25 * Math.PI / 2); return pr(u * w, sp + (a - sp) * h, z); });
  return <Sv bg="#2a2018"><defs><R id="g" u x={vx} y={470} r={620} s="0 #fff6dc, .25 #ffdf9a .8, 1 #ffcf7a 0" /><R id="v" x={0.5} y={0.5} r={0.72} s="0 #000 0, .6 #1a0f08 0, 1 #120a06 .65" /><G id="bm" s="0 #fff0c4 .55, 1 #ffe2a0 0" /></defs><rect width={W} height={H} fill="#ffe2ac" />
    {(() => { const z = 7.4; return <g><path d={P([pr(-700, fl, z), ...arch(z, 700, ap), pr(700, fl, z)])} fill="#f3cf92" />{[-1, 0, 1].map((k) => <path key={k} d={P([[vx + k * 52 - 18, 590], [vx + k * 52 - 18, 500], [vx + k * 52, k ? 484 : 466], [vx + k * 52 + 18, 500], [vx + k * 52 + 18, 590]])} fill={k ? '#7fb6e0' : '#e0708a'} opacity={0.75 + 0.2 * wave(t, 2, k / 3)} />)}</g>; })()}
    {N(8).map((i) => { const a = Z[i], b = Z[i + 1]; return <g key={i}><path d={P([pr(-700, fl, a), pr(700, fl, a), pr(700, fl, b), pr(-700, fl, b)])} fill={hz(b, i % 2 ? '#a8865e' : '#8f6f4c')} />{N(6).map((k) => (k + i) % 2 ? <path key={k} d={P([pr(-700 + k * 233, fl, a), pr(-467 + k * 233, fl, a), pr(-467 + k * 233, fl, b), pr(-700 + k * 233, fl, b)])} fill={hz(b, '#c9a878')} opacity={0.6} /> : null)}
      {[-1, 1].map((s) => { const q = (X: number, Y: number, z: number) => pr(s * X, Y, z), m = (k: number) => 1 / lp(1 / a, 1 / b, k); return <g key={s}><path d={P([q(700, fl, a), q(700, sp - 190, a), q(700, sp - 190, b), q(700, fl, b)])} fill={hz(b, s < 0 ? '#8a6a48' : '#a88258')} /><path d={P([q(700, fl, m(0.16)), q(700, -20, m(0.16)), q(700, -120, m(0.34)), q(700, -160, m(0.5)), q(700, -120, m(0.68)), q(700, -20, m(0.86)), q(700, fl, m(0.86))])} fill={hz(b * 1.2, '#3a2618')} /><path d={P([q(700, -190, m(0.24)), q(700, -330, m(0.24)), q(700, -385, m(0.5)), q(700, -330, m(0.78)), q(700, -190, m(0.78))])} fill={mix(['#f6c66a', '#7fb6e0', '#e08a7a', '#9fd0a8'][i % 4], '#fff6dc', 0.35 + 0.35 * wave(t, 1, i / 8 + (s > 0 ? 0.5 : 0)))} stroke={hz(b, '#4a3424')} strokeWidth={6 / b} /></g>; })}
      <path d={P([...arch(a, 700, ap), ...arch(b, 700, ap).reverse()])} fill={hz(b, i % 2 ? '#b8946a' : '#a8845a')} /><path d={P([arch(a, 700, ap)[0], arch(b, 700, ap)[12]], false) + P([arch(a, 700, ap)[12], arch(b, 700, ap)[0]], false)} stroke="none" /></g>; })}
    {N(9).map((i) => { const z = Z[i], A = arch(z, 690, ap), c = hz(z, '#7a5a3c'), c2 = hz(z, '#c9a272'); return <g key={i}><path d={P(A, false)} fill="none" stroke={c} strokeWidth={46 / z} /><path d={P(A, false)} fill="none" stroke={c2} strokeWidth={16 / z} />{[-1, 1].map((s) => { const [x, y0] = pr(s * 690, sp, z), y1 = pr(0, fl, z)[1], w = 92 / z; return <g key={s}><rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill={c} /><rect x={x - w * 0.5 + (s < 0 ? w * 0.62 : w * 0.08)} y={y0} width={w * 0.28} height={y1 - y0} fill={c2} /><rect x={x - w * 0.06} y={y0} width={w * 0.1} height={y1 - y0} fill={hz(z, '#4a3220')} opacity={0.6} /><path d={`M${x - w * 0.75} ${y0 - 18 / z}h${w * 1.5}l${-w * 0.2} ${40 / z}h${-w * 1.1}z`} fill={c2} /><path d={`M${x - w * 0.75} ${y1}h${w * 1.5}l${-w * 0.2} ${-46 / z}h${-w * 1.1}z`} fill={c2} /></g>; })}</g>; })}
    <circle cx={vx} cy={470} r={620} fill="url(#g)" opacity={0.75 + 0.12 * wave(t, 1)} />
    {N(6).map((i) => { const z = [5, 3.8, 2.9, 2.2, 1.65, 1.2][i], [x, y] = pr(690, -290, z), dx = -(900 + 160 * wave(t, 1, i * 0.05)) / z, w = 190 / z; return <path key={i} d={`M${x} ${y - w * 0.5}L${x} ${y + w * 0.5}L${x + dx} ${vy + fl / z}L${x + dx - w * 1.9} ${vy + fl / z}Z`} fill="#fff0c4" opacity={0.15 + 0.07 * wave(t, 1, i / 6)} />; })}
    {rnd(5, 130, 5).map((q, i) => { const k = fr(q[1] + t); return <circle key={i} cx={300 + q[0] * 1320 + 40 * wave(t, 1, q[2])} cy={960 - 860 * k} r={1.2 + q[3] * 3.4} fill="#fff6dc" opacity={Math.sin(k * Math.PI) * (0.4 + 0.5 * q[4])} />; })}<rect width={W} height={H} fill="url(#v)" />
  </Sv>;
};
