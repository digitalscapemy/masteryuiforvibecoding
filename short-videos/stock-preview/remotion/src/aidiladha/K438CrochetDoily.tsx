import React from 'react';
import {clamp, f1, H, Lg, mulberry32, pol, Rg, Svg, TAU, times, upDown, useT, Vig, W} from './K401CounterchangeCamels';

/** Doily kait: setiap pusingan dikait satu mata demi satu mata mengelilingi pusat, kemudian terungkai; doily berputar satu simetri. */
type Rd = {n: number; r0: number; r1: number; k: 'dc' | 'loop' | 'fan' | 'pic'};
const RD: Rd[] = [{n: 12, r0: 22, r1: 62, k: 'dc'}, {n: 24, r0: 66, r1: 104, k: 'dc'}, {n: 24, r0: 106, r1: 150, k: 'loop'}, {n: 48, r0: 146, r1: 182, k: 'dc'}, {n: 24, r0: 184, r1: 244, k: 'fan'}, {n: 36, r0: 246, r1: 288, k: 'loop'}, {n: 72, r0: 284, r1: 318, k: 'dc'}, {n: 24, r0: 320, r1: 392, k: 'fan'}, {n: 36, r0: 394, r1: 442, k: 'loop'}, {n: 36, r0: 438, r1: 486, k: 'pic'}];
const TOT = RD.reduce((s, q) => s + q.n, 0);
const P = (r: number, a: number) => { const [x, y] = pol(r, a); return `${f1(x)} ${f1(y)}`; };
const stitch = (q: Rd, i: number) => {
  const a = (i / q.n) * TAU, da = TAU / q.n, m = a + da / 2;
  if (q.k === 'dc') return `M${P(q.r0, a)}L${P(q.r1, a)}M${P(q.r1, a)}Q${P(q.r1 + 5, m)} ${P(q.r1, a + da)}`;
  if (q.k === 'loop') return `M${P(q.r0, a)}Q${P(q.r1 + (q.r1 - q.r0) * 0.7, m)} ${P(q.r0, a + da)}`;
  if (q.k === 'fan') return times(5, (k) => `M${P(q.r0, m)}L${P(q.r1, m + da * (k - 2) * 0.2)}`).join('') + `M${P(q.r1, m - da * 0.4)}Q${P(q.r1 + 14, m)} ${P(q.r1, m + da * 0.4)}L${P(q.r1, m + da * 0.6)}`;
  return `M${P(q.r0, a)}L${P(q.r1, m)}L${P(q.r0, a + da)}M${P(q.r1, m)}` + times(9, (k) => { const b = (k / 8) * TAU, [x, y] = pol(q.r1 + 11, m); return `L${f1(x + 10 * Math.cos(b + m + Math.PI))} ${f1(y + 10 * Math.sin(b + m + Math.PI))}`; }).join('');
};
export const K438CrochetDoily: React.FC = () => {
  const t = useT(), u = 0.3 + 0.7 * upDown((t + 0.45) % 1, 0.02, 0.46, 0.6, 0.98), n = u * TOT, r = mulberry32(4);
  let acc = 0; const parts = RD.map((q) => { const c = clamp(n - acc, 0, q.n); acc += q.n; return times(Math.floor(c), (i) => stitch(q, i)).join(''); });
  // hujung benang: mata terakhir
  let left = Math.min(n, TOT - 0.01), ri = 0; while (left >= RD[ri].n) { left -= RD[ri].n; ri++; } const rot = (t * 360) / 12, ea = (left / RD[ri].n) * TAU + (rot * Math.PI) / 180, [ex, ey] = pol(RD[ri].r1, ea, 640, 540);
  return (
    <Svg bg="#7f9db2">
      <defs><Lg id="wd" x2={1} s={[[0, '#a9c0cf'], [0.6, '#86a3b7'], [1, '#5f7d93']]} /><Rg id="sh" s={[[0, '#1e3344', 0.42], [0.85, '#1e3344', 0.3], [1, '#1e3344', 0]]} /><Rg id="lt" s={[[0, '#ffffff', 0.4], [1, '#ffffff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#wd)" />
      {times(8, (i) => <g key={i}><rect y={i * 138} width={W} height={4} fill="#3f5b6e" opacity={0.5} /><rect y={i * 138 + 4} width={W} height={3} fill="#dbe8f0" opacity={0.4} /></g>)}
      <path d={times(44, (i) => { const y = i * 25 + r() * 12, x = r() * 900; return `M${f1(x)} ${f1(y)}q${f1(180 + r() * 200)} ${f1(r() * 12 - 6)} ${f1(420 + r() * 500)} 0`; }).join('')} stroke="#4f6b7f" strokeOpacity={0.28} strokeWidth={2.6} fill="none" />
      <circle cx={658} cy={564} r={f1(110 + 420 * u)} fill="url(#sh)" opacity={0.55} />
      <g transform={`translate(640 540) rotate(${rot.toFixed(3)})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {parts.map((d, i) => d && <g key={i}><path d={d} transform={`rotate(${(-rot).toFixed(3)}) translate(5 7) rotate(${rot.toFixed(3)})`} stroke="#1e3344" strokeOpacity={0.36} strokeWidth={9} /><path d={d} stroke="#d9d3c6" strokeWidth={9.5} /><path d={d} stroke="#fffdf6" strokeWidth={6.4} /><path d={d} stroke="#c9c1b0" strokeWidth={6.4} strokeDasharray="1.6 7" /></g>)}
        <circle r={20} stroke="#fffdf6" strokeWidth={8} />
      </g>
      {/* benang ke bebola */}
      <path d={`M${f1(ex)} ${f1(ey)}C${f1(ex + 160)} ${f1(ey + 200)} 1180 1010 1420 ${f1(930)}S1560 860 1600 850`} stroke="#1e3344" strokeOpacity={0.28} strokeWidth={7} fill="none" transform="translate(6 9)" /><path d={`M${f1(ex)} ${f1(ey)}C${f1(ex + 160)} ${f1(ey + 200)} 1180 1010 1420 ${f1(930)}S1560 860 1600 850`} stroke="#fffdf6" strokeWidth={6} fill="none" strokeLinecap="round" />
      <g transform="translate(1680 850)"><ellipse cx={12} cy={18} rx={118} ry={112} fill="#1e3344" opacity={0.3} /><g transform={`rotate(${f1(u * 200)})`}><circle r={106} fill="#f3eee2" />{times(4, (k) => <g key={k} transform={`rotate(${k * 47})`} fill="none" stroke={k % 2 ? '#d2c9b6' : '#fffdf6'} strokeWidth={6}>{times(7, (i) => <path key={i} d={`M-100 ${-30 + i * 10}Q0 ${-96 + i * 31} 100 ${-30 + i * 10}`} />)}</g>)}</g></g>
      <ellipse cx={420} cy={260} rx={620} ry={420} fill="url(#lt)" /><Vig c="#13242f" o={0.42} />
    </Svg>
  );
};
