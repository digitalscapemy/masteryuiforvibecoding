import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';
import {clamp, ease, fr, G, lerp, mix, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(351), MK = seq(54, () => [r(), r(), r() * 360]), GRD = seq(7, () => [200 + r() * 1100, 905 + r() * 110, r() * 360, r()]);
/** Cawan kertas plastisin terbang masuk ke tong; 12 langkah sesaat. */
export const P0657CupTossBin: React.FC = () => {
  const f = Math.floor(useT() * 120), t = f / 120, j = (i: number) => (fr(Math.sin(i * 12.9 + (f % 5) * 78.2) * 43758.5) - 0.5) * 3.4, bx = 1420, by = 560;
  const Cup = ({x, y, a, c, i, s = 1}: {x: number; y: number; a: number; c: string; i: number; s?: number}) => <g transform={`translate(${x + j(i)} ${y + j(i + 3)}) rotate(${a}) scale(${s})`}><path d="M-44 -50Q0 -38 44 -50L33 52Q0 64 -33 52Z" fill={mix(c, '#2a1626', 0.24)} transform="translate(3 4)" /><path d="M-44 -50Q0 -38 44 -50L33 50Q0 62 -33 50Z" fill={c} /><path d="M-39 -14Q0 -2 39 -14L36 14Q0 26 -36 14Z" fill="#fff5e2" /><path d="M-31 -40L-24 42" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /><ellipse cy={-50} rx={45} ry={13} fill={mix(c, '#ffffff', 0.35)} /><ellipse cy={-49} rx={35} ry={8} fill={mix(c, '#2a1626', 0.5)} /></g>;
  const shake = seq(6, (i) => { const u = fr(t * 2 - i / 6 - 0.84 + 0); return u < 0.1 ? Math.sin(u * 125) * (0.1 - u) * 40 : 0; }).reduce((a, b) => a + b, 0);
  const fly = seq(6, (i) => { const u = fr(t * 2 - i / 6), q = clamp(u / 0.84), x = lerp(-120, bx, q), y = lerp(760 - (i % 3) * 60, by + 90, q) - 4 * (430 + (i % 2) * 90) * q * (1 - q); return {i, u, x, y, a: -30 + 760 * q * (i % 2 ? 1 : 0.9) + (i % 2 ? 0 : 60), c: ['#e2483d', '#3d8fd6', '#f4c542', '#e2483d', '#57b36b', '#3d8fd6'][i]}; });
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#9adcf0'], [1, '#e7f6ea']]} /><G id="g" s={[[0, '#85cb6c'], [1, '#4c9f58']]} /><G id="bn" a={[0, 0, 1, 0]} s={[[0, '#2f6fa8'], [0.3, '#58a6e0'], [1, '#235784']]} /><clipPath id="c"><path d={`M0 -400H${W}V${by + 18}H0Z`} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#s)" />
      <g><circle cx={300 + j(1)} cy={200} r={92} fill="#f2a93b" /><circle cx={296 + j(1)} cy={194} r={84} fill="#ffd05c" />{seq(10, (i) => { const a = (i / 10) * TAU + Math.floor(t * 24) * TAU / 240 * 1; return <ellipse key={i} cx={296 + Math.cos(a) * 126} cy={194 + Math.sin(a) * 126} rx={23} ry={11} fill="#ffc146" transform={`rotate(${(a * 180) / Math.PI} ${296 + Math.cos(a) * 126} ${194 + Math.sin(a) * 126})`} />; })}</g>
      <path d={sm([[-60, 730], [320, 650], [760, 720], [1180, 650], [1560, 710], [1980, 660]]) + 'V1100H-60Z'} fill="#a7dc8c" /><path d={sm([[-60, 800], [400, 770], [900, 796], [1400, 770], [1980, 792]]) + 'V1100H-60Z'} fill="url(#g)" />
      <path d="M-20 900C400 860 900 860 1940 900V1040C900 1000 400 1000 -20 1040Z" fill="#8d6a54" /><path d="M-20 892C400 852 900 852 1940 892V1028C900 988 400 988 -20 1028Z" fill="#e8c29a" />
      {MK.map(([x, y, a], i) => <path key={i} d="M-15 0Q0 -8 15 0" transform={`translate(${x * W} ${800 + y * 270}) rotate(${a})`} stroke={i % 2 ? '#fff' : '#3b2a20'} strokeWidth={5} strokeLinecap="round" opacity={0.15} fill="none" />)}
      {[[170, 800, 1], [980, 770, 0.7], [1800, 800, 1.1]].map(([x, y, s], k) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-16 30V-90H16V30Z" fill="#8a5a3c" />{[[-44, -120, 56], [44, -126, 58], [0, -186, 64]].map(([a, b, q], i) => <g key={i}><circle cx={a + j(i + k * 7)} cy={b + 6} r={q} fill="#2f7f49" /><circle cx={a - 4 + j(i + k * 7)} cy={b} r={q * 0.94} fill={['#45a860', '#53b56d', '#6cc981'][i]} /><ellipse cx={a - q * 0.4} cy={b - q * 0.42} rx={q * 0.24} ry={q * 0.14} fill="#fff" opacity={0.35} transform={`rotate(-35 ${a - q * 0.4} ${b - q * 0.42})`} /></g>)}</g>)}
      {GRD.map(([x, y, a, q], i) => <Cup key={i} x={x} y={y} a={q > 0.5 ? 95 : a * 0.05 + 80} c={['#e2483d', '#f4c542', '#3d8fd6', '#57b36b'][i % 4]} i={i + 50} s={0.8} />)}
      <ellipse cx={bx} cy={930} rx={210} ry={34} fill="#3b2a20" opacity={0.3} />
      <g transform={`rotate(${shake} ${bx} 930)`}>
        <ellipse cx={bx} cy={by} rx={180} ry={42} fill="#153a5a" />{[[-88, 0, 20], [-20, -14, -30], [60, -4, 40], [110, 8, -12], [10, 14, 80]].map(([a, b, q], i) => <Cup key={i} x={bx + a} y={by + 22 + b} a={q} c={['#e2483d', '#f4c542', '#57b36b', '#3d8fd6', '#e2483d'][i]} i={i + 80} s={0.85} />)}
      </g>
      <g clipPath="url(#c)">{fly.filter((q) => q.u > 0.42).map((q) => <Cup key={q.i} {...q} />)}</g>{fly.filter((q) => q.u <= 0.42).map((q) => <Cup key={q.i} {...q} />)}
      <g transform={`rotate(${shake} ${bx} 930)`}>
        <path d={`M${bx - 182} ${by}A182 42 0 0 0 ${bx + 182} ${by}L${bx + 148} 916Q${bx} 952 ${bx - 148} 916Z`} fill="url(#bn)" /><path d={`M${bx - 188} ${by - 2}A188 46 0 0 0 ${bx + 188} ${by - 2}`} stroke="#8cc8f2" strokeWidth={24} fill="none" strokeLinecap="round" />
        {/* lambang kitar: tiga anak panah bulat */}
        {seq(3, (i) => <g key={i} transform={`translate(${bx} 766) rotate(${i * 120})`}><path d="M-46 30A56 56 0 0 1 -22 -50" stroke="#fff5e2" strokeWidth={21} fill="none" strokeLinecap="round" /><path d="M-44 -62L14 -66L-10 -18Z" fill="#fff5e2" stroke="#fff5e2" strokeWidth={8} strokeLinejoin="round" /></g>)}
      </g>
      <rect width={W} height={H} fill="#fff" opacity={0.03 * ease(0)} />
    </Sv>
  );
};
