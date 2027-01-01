import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Lukisan porselin: dahan loquat tumbuh atas pinggan seramik dari atas; retak glasir berkilau. */
const CR = R(5, 70, (r) => { let a = r() * TAU, m = r() * 430, x = Math.cos(a) * m, y = Math.sin(a) * m, s = `M${x.toFixed(0)} ${y.toFixed(0)}`; a = r() * TAU; for (let i = 0; i < 6; i++) { a += (r() - 0.5) * 1.3; x += Math.cos(a) * 36; y += Math.sin(a) * 36; if (Math.hypot(x, y) > 440) break; s += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return s; });
export const G0173LoquatCeramic: React.FC = () => {
  const t = (useT() + 0.45) % 1, B = '#1f4f9f', gr = (d: number) => gate(t, 0.02 + d * 0.36, 0.14 + d * 0.36, 0.84 + (1 - d) * 0.06, 0.92 + (1 - d) * 0.06);
  const leaf = (x: number, y: number, a: number, s: number, d: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, k * 0.2) * 2}) scale(${s * gr(d)})`}><path d="M0 0C40 -60 150 -76 250 -10C160 50 50 54 0 0Z" fill="#3f6fb9" stroke={B} strokeWidth={5} /><path d="M0 0C50 40 160 44 250 -10C160 10 70 10 0 0Z" fill="#8fb5e0" /><path d="M0 0Q120 -22 240 -10M40 -6l22 -30M80 -12l24 -34M120 -15l24 -34M160 -16l20 -28M40 0l26 20M80 -2l28 24M120 -6l28 22M160 -10l24 16" stroke="#eaf3fd" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
  const lq = (x: number, y: number, r: number, d: number, k: number) => { const g = gr(d); return <g key={k} transform={`translate(${x} ${y}) scale(${g * r / 50}) rotate(${k * 47})`}><path d={sm([-44, 6, -34, -36, 0, -54, 34, -36, 44, 6, 28, 42, 0, 50, -28, 42])} fill="url(#lq)" stroke="#b5581a" strokeWidth={4} /><path d="M-26 -14Q-20 -36 -2 -40" stroke="#fff0c9" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-12 -50L0 -40L12 -50L8 -34L16 -26L0 -30L-16 -26L-8 -34Z" fill={B} /></g>; };
  const BRA = 'M-380 250C-250 190 -200 60 -60 20S160 -60 300 -210';
  return (
    <AbsoluteFill style={{background: '#3a5f78'}}><Svg>
      <defs>{rg('b', [[0, '#6f97ae'], [1, '#2f5068']], 0.35, 0.3, 0.9)}{rg('pl', [[0, '#ffffff'], [0.75, '#f2f6fa'], [0.88, '#d9e3ec'], [0.93, '#ffffff'], [1, '#c5d3df']], 0.5, 0.5, 0.5)}{rg('lq', [[0, '#ffd27a'], [0.55, '#f9a23a'], [1, '#e0701a']], 0.36, 0.34, 0.8)}{rg('gs', [[0, '#fff', 0.9], [1, '#fff', 0]])}<clipPath id="pc"><circle r={446} /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />
      {Array.from({length: 23}, (_, j) => <path key={j} d={`M0 ${j * 50 + 10}H1920`} stroke="#24455c" strokeWidth={3} opacity={0.35} />)}{Array.from({length: 39}, (_, j) => <path key={j} d={`M${j * 50 + 10} 0V1080`} stroke="#8fb2c6" strokeWidth={3} opacity={0.18} />)}
      <g transform="translate(960 540)"><circle cx={24} cy={34} r={506} fill="#142a3a" opacity={0.5} /><circle r={504} fill="url(#pl)" /><circle r={488} fill="none" stroke={B} strokeWidth={9} /><circle r={452} fill="none" stroke={B} strokeWidth={4} /><g transform={`rotate(${t * 15})`}>{Array.from({length: 24}, (_, i) => <g key={i} transform={`rotate(${i * 15})`}><path d="M-44 -470Q-22 -490 0 -470T44 -470" stroke={B} strokeWidth={5} fill="none" /><circle cy={-462} r={6} fill="#f2902a" /></g>)}</g>
        <g clipPath="url(#pc)"><path d={BRA} stroke="#6b4a35" strokeWidth={24} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.min(1, gate(t, 0, 0.3, 0.9, 0.995)) * 1.02} 2`} /><path d={BRA} stroke="#a5805f" strokeWidth={7} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${gate(t, 0, 0.3, 0.9, 0.995) * 1.0} 2`} transform="translate(-4 -5)" />
          {leaf(-290, 190, -150, 0.9, 0.1, 1)}{leaf(-250, 170, 60, 0.95, 0.15, 2)}{leaf(-160, 60, -130, 1, 0.3, 3)}{leaf(0, 6, 70, 0.95, 0.45, 4)}{leaf(60, -12, -120, 1, 0.5, 5)}{leaf(190, -90, 46, 0.9, 0.65, 6)}{leaf(240, -140, -150, 0.9, 0.72, 7)}{leaf(300, -210, -60, 0.8, 0.85, 8)}{leaf(300, -210, 10, 0.5, 0.9, 9)}
          {lq(-130, 130, 62, 0.45, 1)}{lq(-40, 120, 66, 0.52, 2)}{lq(-90, 210, 64, 0.58, 3)}{lq(10, 190, 58, 0.64, 4)}{lq(150, 30, 60, 0.7, 5)}{lq(230, 50, 56, 0.76, 6)}{lq(180, 116, 62, 0.82, 7)}{lq(90, 130, 50, 0.86, 8)}{lq(-250, -40, 50, 0.6, 9)}{lq(-320, 10, 54, 0.66, 10)}{lq(-20, -150, 52, 0.8, 11)}
          {CR.map((d, i) => <path key={i} d={d} stroke="#9ab0c4" strokeWidth={1.8} fill="none" opacity={0.5 + 0.4 * wave(t, 2, i * 0.137)} />)}<ellipse cx={-300 + 600 * (0.5 + 0.5 * wave(t, 1))} cy={-250} rx={260} ry={120} transform="rotate(-20)" fill="url(#gs)" opacity={0.45} /></g><path d="M-430 -210A480 480 0 0 1 -200 -434" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.9} /></g>
    </Svg></AbsoluteFill>
  );
};
