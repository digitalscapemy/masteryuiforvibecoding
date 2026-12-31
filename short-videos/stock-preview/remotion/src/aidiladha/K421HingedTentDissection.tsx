import React from 'react';
import {f1, H, Lg, lerp, mulberry32, poly, Rg, Svg, times, upDown, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Dudeney: empat keping berengsel, segi tiga sama sisi (khemah) <-> segi empat sama. Rantai engsel P1-D-P2-E-P3-K-P4. */
type V = [number, number];
const S3 = Math.sqrt(3), side = Math.pow(3, 0.25), A: V = [0, 0], B: V = [1, S3], C: V = [2, 0], D: V = [0.5, S3 / 2], E: V = [1.5, S3 / 2];
const J: V = [1.5 - Math.sqrt(side * side - 0.75), 0], K: V = [J[0] + 1, 0];
const foot = (p: V): V => { const dx = E[0] - J[0], dy = E[1] - J[1], k = ((p[0] - J[0]) * dx + (p[1] - J[1]) * dy) / (dx * dx + dy * dy); return [J[0] + k * dx, J[1] + k * dy]; };
const L = foot(D), M = foot(K);
const rot = (p: V, c: V, a: number): V => { const s = Math.sin(a), k = Math.cos(a), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * k - y * s, c[1] + x * s + y * k]; };
const COL = ['#ef6f5a', '#f6b73c', '#1f8a86', '#23395b'];
export const K421HingedTentDissection: React.FC = () => {
  const t = useT(), u = upDown(t, 0.1, 0.46, 0.6, 0.96), a = Math.PI * u, r = mulberry32(3);
  const p1 = [A, D, L, J].map((p) => rot(p, D, -a)), p2 = [D, B, E, L], p3 = [E, C, K, M].map((p) => rot(p, E, a)), k2 = rot(K, E, a), p4 = [J, K, M].map((p) => rot(rot(p, E, a), k2, a));
  const all = [p1, p2, p3, p4], tilt = u * (Math.atan2(E[1] - J[1], E[0] - J[0]) - Math.PI / 2) * -1;
  // pusatkan pada sentroid berluas
  let cx = 0, cy = 0, ar = 0; all.forEach((p) => p.forEach((q, i) => { const n = p[(i + 1) % p.length], c = q[0] * n[1] - n[0] * q[1]; ar += c / 2; cx += ((q[0] + n[0]) * c) / 6; cy += ((q[1] + n[1]) * c) / 6; })); cx /= ar; cy /= ar;
  const SC = 360, OX = 1300, OY = lerp(640, 560, u), pr = (p: V): V => { const q = rot(p, [cx, cy], tilt); return [OX + (q[0] - cx) * SC, OY - (q[1] - cy) * SC]; };
  const flat = 1 - u, apex = pr(B);
  return (
    <Svg bg="#fbead2">
      <defs><Lg id="bg" x2={1} s={[[0, '#fff5e3'], [1, '#f6d9b4']]} /><Rg id="sh" s={[[0, '#6b3a1a', 0.35], [1, '#6b3a1a', 0]]} />{COL.map((c, i) => <Lg key={i} id={`c${i}`} x2={1} s={[[0, '#ffffff', 0.22], [1, '#000000', 0.12]]} />)}</defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <g stroke="#e3bf94" strokeWidth={2} opacity={0.6}>{times(33, (i) => <path key={i} d={`M${i * 60} 0V${H}`} opacity={i % 4 ? 0.35 : 0.8} />)}{times(19, (i) => <path key={i} d={`M0 ${i * 60}H${W}`} opacity={i % 4 ? 0.35 : 0.8} />)}</g>
      <g fill="none" stroke="#ef6f5a" strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" opacity={0.8}><circle cx={OX} cy={600} r={468} strokeDashoffset={-t * 180} /></g>
      <ellipse cx={OX} cy={930} rx={f1(440 - 80 * u)} ry={34} fill="url(#sh)" />
      {all.map((p, i) => <path key={i} d={poly(p.map((q) => { const v = pr(q); return [v[0] + 14, v[1] + 18]; }))} fill="#6b3a1a" opacity={0.16} />)}
      {all.map((p, i) => { const q = p.map(pr); return <g key={i}><path d={poly(q)} fill={COL[i]} stroke="#fff6e6" strokeWidth={5} strokeLinejoin="round" /><path d={poly(q)} fill={`url(#c${i})`} /></g>; })}
      {[D, E].map((p, i) => { const v = pr(p); return <g key={i}><circle cx={f1(v[0])} cy={f1(v[1])} r={13} fill="#fff6e6" /><circle cx={f1(v[0])} cy={f1(v[1])} r={6} fill="#23395b" /></g>; })}
      {(() => { const v = pr(k2); return <g><circle cx={f1(v[0])} cy={f1(v[1])} r={13} fill="#fff6e6" /><circle cx={f1(v[0])} cy={f1(v[1])} r={6} fill="#23395b" /></g>; })()}
      {flat > 0.6 && <g transform={`translate(${f1(apex[0])} ${f1(apex[1])}) scale(${f1(Math.min(1, (flat - 0.6) / 0.35) * 100) / 100})`}><path d="M0 4V-74" stroke="#23395b" strokeWidth={8} strokeLinecap="round" /><path d={`M2 -74Q40 ${f1(-88 + 9 * wave(t, 4))} 82 ${f1(-62 + 7 * wave(t, 4, 0.2))}Q40 ${f1(-52 + 7 * wave(t, 4))} 2 -34Z`} fill="#ef6f5a" /></g>}
      {/* siri kecil langkah di kiri bawah */}
      {times(4, (i) => <g key={i} transform={`translate(${150 + i * 96} 930)`}><rect x={-30} y={-30} width={60} height={60} rx={8} fill={COL[i]} opacity={0.25 + 0.75 * Math.max(0, wave(t, 1, -i / 4 + 0.25))} /></g>)}
      <path d={times(200, () => `M${f1(r() * W)} ${f1(r() * H)}h.1`).join('')} stroke="#a8713d" strokeOpacity={0.22} strokeWidth={3} strokeLinecap="round" /><Vig c="#7a4417" o={0.22} />
    </Svg>
  );
};
