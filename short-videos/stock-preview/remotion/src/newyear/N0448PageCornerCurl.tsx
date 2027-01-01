import React from 'react';
import {useT, wave} from '../lib';
import {ez, fr, hold, LG, lerp, pg, RG, row, Svg} from './N0401Kit';

/** Lengkung bucu kertas sebenar: bucu kanan-bawah ditarik ke C; garis lipat = pembahagi dua serenjang; kertas dipotong, sayap dipantulkan. */
export const N0448PageCornerCurl: React.FC = () => {
  const t = fr(useT() + 0.5), o = hold(t, 0.05, 0.36, 0.78, 0.97), K = [1920, 1080], C = [lerp(1900, -430, o) + 26 * wave(t, 2), lerp(1062, -150, o) + 18 * wave(t, 2, 0.2)], M = [(K[0] + C[0]) / 2, (K[1] + C[1]) / 2], n = [K[0] - C[0], K[1] - C[1]], L = Math.hypot(n[0], n[1]), u = [n[0] / L, n[1] / L], tx = [-u[1], u[0]];
  const side = (p: number[]) => (p[0] - M[0]) * u[0] + (p[1] - M[1]) * u[1];
  const clip = (ps: number[][], s: number) => { const r: number[][] = []; ps.forEach((p, i) => { const q = ps[(i + 1) % ps.length], a = side(p) * s, b = side(q) * s; if (a >= 0) r.push(p); if (a * b < 0) { const k = a / (a - b); r.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); } }); return r; };
  const R = [[0, 0], [1920, 0], [1920, 1080], [0, 1080]], keep = clip(R, -1), flap = clip(R, 1).map((p) => { const d = side(p); return [p[0] - 2 * d * u[0], p[1] - 2 * d * u[1]]; });
  const w = Math.min(190, 30 + L * 0.16), g = (d: number) => [M[0] - u[0] * d, M[1] - u[1] * d];
  const ln = (id: string, d0: number, d1: number, s: string[]) => <LG i={id} s={s} v={[...g(d0), ...g(d1)]} u />;
  return (
    <Svg bg="#d81f3a">
      <defs>{ln('fl', 0, w, ['#b9b4ab', '#ffffff@0.3', '#f4f0e8@0.55', '#dcd6ca@0.85', '#efeae0'])}{ln('sd', 0, -240, ['#3a0610/0.65', '#3a0610/0'])}{ln('sf', w * 0.6, w * 0.6 + 200, ['#2b2530/0.3', '#2b2530/0'])}<RG i="rd" s={['#f2394f', '#d81f3a@0.5', '#8f0c24']} c={[0.6, 0.55, 0.75]} /><LG i="wp" s={['#ffffff', '#eeeae2']} v={[0, 0, 1, 1]} /><clipPath id="kp"><polygon points={pg(keep)} /></clipPath><pattern id="ct" width={260} height={260} patternUnits="userSpaceOnUse"><path d="M30 40l20 12l-12 20ZM150 30h26v10h-26ZM220 120l16 -16l12 18ZM70 170q16 -20 32 0t32 0M190 200l10 24l-26 -4Z" fill="#ffd24a" opacity={0.5} /><circle cx={110} cy={100} r={9} fill="#fff" opacity={0.5} /></pattern></defs>
      <rect width={1920} height={1080} fill="url(#rd)" /><rect width={1920} height={1080} fill="url(#ct)" />
      {row('R', '2028', 1390, 400, 165, 320, 76).map((d) => <g key={d.i} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d.d} stroke="#6b0618" strokeWidth={70} transform="translate(9 12)" /><path d={d.d} stroke="#fff" strokeWidth={64} /></g>)}
      <polygon points={pg([[M[0] - tx[0] * 3000, M[1] - tx[1] * 3000], [M[0] + tx[0] * 3000, M[1] + tx[1] * 3000], [M[0] + tx[0] * 3000 + u[0] * 260, M[1] + tx[1] * 3000 + u[1] * 260], [M[0] - tx[0] * 3000 + u[0] * 260, M[1] - tx[1] * 3000 + u[1] * 260]])} fill="url(#sd)" />
      <g clipPath="url(#kp)"><rect width={1920} height={1080} fill="url(#wp)" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M0 ${100 + i * 60}H1920`} stroke="#d9d4e4" strokeWidth={2.5} />)}<path d="M170 0V1080" stroke="#f2a0aa" strokeWidth={4} />{row('R', '2027', 1390, 400, 165, 320, 76).map((d) => <path key={d.i} d={d.d} fill="none" stroke="#c9c3d2" strokeWidth={56} strokeLinejoin="round" strokeLinecap="round" />)}
        <polygon points={pg([...flap.map((p) => [p[0] - 14, p[1] + 16])])} fill="#2b2530" opacity={0.22} /></g>
      <polygon points={pg(flap)} fill="url(#fl)" stroke="#fff" strokeWidth={2} /><polygon points={pg(flap)} fill="url(#sf)" opacity={0.5} />{0 * ez(t)}
    </Svg>
  );
};
