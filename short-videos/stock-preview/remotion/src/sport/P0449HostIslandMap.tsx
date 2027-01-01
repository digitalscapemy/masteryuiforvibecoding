import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, rnd, arr, F, Shuttle, Grain, Svg} from './bm';

const ISL = (() => { const q = rnd(33); return arr(40, (i) => { const a = (i / 40) * TAU, r = 1 + 0.16 * Math.sin(a * 3 + 1) + 0.1 * Math.sin(a * 5) + (q() - 0.5) * 0.09; return [1200 + Math.cos(a) * 520 * r, 530 + Math.sin(a) * 350 * r]; }); })();
const sm = (p: number[][], k = 1, cx = 1200, cy = 530) => { const q = p.map((v) => [cx + (v[0] - cx) * k, cy + (v[1] - cy) * k]); return 'M' + q.map((v, i) => { const n = q[(i + 1) % q.length]; return `${i ? 'Q' + F(v[0]) + ' ' + F(v[1]) + ' ' : ''}${F((v[0] + n[0]) / 2)} ${F((v[1] + n[1]) / 2)}`; }).join('') + `Q${F(q[0][0])} ${F(q[0][1])} ${F((q[0][0] + q[1][0]) / 2)} ${F((q[0][1] + q[1][1]) / 2)}`; };
const PIN = [[900, 560], [1060, 360], [1290, 300], [1500, 480], [1330, 660], [1090, 720]];
export const P0449HostIslandMap: React.FC = () => {
  const t = useT(), rt = `M${PIN[0]}C940 460 980 400 ${PIN[1]}S1200 250 ${PIN[2]}S1500 360 ${PIN[3]}S1440 640 ${PIN[4]}S1180 760 ${PIN[5]}S900 680 ${PIN[0]}`;
  const fx = TAU * t, fX = 1200 + Math.cos(fx) * 760, fY = 530 + Math.sin(fx) * 470;
  return (
    <AbsoluteFill><Svg bg="#a9e3dc">
      <rect width={W} height={H} fill="#a3ddd8" />{[1.5, 1.36, 1.23, 1.11].map((k, i) => <path key={k} d={sm(ISL, k + 0.012 * wave(t, 1, i / 4))} fill={['#aee4de', '#bbebe3', '#c9f1e8', '#dcf8ee'][i]} />)}
      {arr(16, (i) => { const q = rnd(i + 5), x = q() * 620, y = 60 + q() * 960; return <path key={i} d={`M${F(x + 14 * wave(t, 1, q()))} ${F(y)}q16 -16 32 0t32 0`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />; })}
      <path d={sm(ISL, 1)} fill="#6a9f74" transform="translate(0 16)" opacity={0.6} /><path d={sm(ISL, 1)} fill="#f6e2b0" /><path d={sm(ISL, 0.93)} fill="#a8d68a" /><path d={sm(ISL, 0.66, 1230, 500)} fill="#8cc87a" /><path d={sm(ISL, 0.36, 1250, 470)} fill="#74b56c" />
      <path d="M1250 420C1180 480 1240 560 1160 600C1100 640 1140 760 1060 860" stroke="#7fd3e0" strokeWidth={15} fill="none" strokeLinecap="round" />
      {[[1180, 440, 1], [1260, 400, 1.3], [1330, 450, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 40L0 -60L60 40Z" fill="#8a9a86" /><path d="M0 -60L60 40H10Z" fill="#6f7f70" /><path d="M0 -60L20 -26L6 -32L-4 -20L-16 -34Z" fill="#fff" /></g>)}
      {arr(30, (i) => { const q = rnd(i + 60), a = q() * TAU, r = 0.5 + q() * 0.36, x = 1200 + Math.cos(a) * 500 * r, y = 530 + Math.sin(a) * 320 * r; return <g key={i} transform={`translate(${F(x)} ${F(y)})`}><rect x={-3} y={0} width={6} height={12} fill="#7a5a3a" /><circle cy={-8} r={15} fill={i % 2 ? '#4f9a5a' : '#62ad66'} /><circle cx={-4} cy={-12} r={5} fill="#fff" opacity={0.25} /></g>; })}
      <path d={rt} fill="none" stroke="#fff" strokeWidth={13} opacity={0.5} /><path d={rt} fill="none" stroke="#f0604f" strokeWidth={8} strokeDasharray="22 18" strokeLinecap="round" strokeDashoffset={-t * 40 * 8} />
      <path d={`M1200 60A760 470 0 0 1 1200 1000A760 470 0 0 1 1200 60`} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="6 20" strokeLinecap="round" opacity={0.8} />
      <g transform={`translate(${F(fX)} ${F(fY)}) scale(${Math.sin(fx) > 0 ? -1 : 1} 1)`}><path d="M-62 0H62L44 30H-46Z" fill="#f0604f" /><rect x={-36} y={-26} width={66} height={27} rx={4} fill="#fff" /><rect x={-16} y={-46} width={28} height={22} fill="#3f6fa8" /><path d={arr(4, (i) => `M${-28 + i * 15} -16h8v8h-8Z`).join('')} fill="#3f6fa8" /></g>
      {PIN.map((p, i) => { const b = Math.max(0, Math.sin(TAU * (mod(t * 2 - i / 6)) )) * 26 * (mod(t * 2 - i / 6) < 0.5 ? 1 : 0); return <g key={i}><ellipse cx={p[0]} cy={p[1]} rx={24 - b * 0.3} ry={9 - b * 0.1} fill="#2f5a3f" opacity={0.4} /><g transform={`translate(${p[0]} ${F(p[1] - b)})`}><path d="M0 0C-16 -34 -50 -52 -50 -92A50 50 0 0 1 50 -92C50 -52 16 -34 0 0Z" fill={['#f0604f', '#3f6fa8', '#f0a53a'][i % 3]} /><circle cy={-92} r={37} fill="#fff" /><Shuttle x={2} y={-84} s={0.6} rot={60} tilt={0.3} spin={0.2} pal={{band: '#f0604f', v: '#e9f2f6', v2: '#9fb6c4'}} /></g></g>; })}
      <g transform="translate(250 840)"><circle r={92} fill="#fff" opacity={0.6} /><g transform={`rotate(${10 * wave(t, 1)})`}><path d="M0 -84L19 0L0 84L-19 0Z" fill="#3f6fa8" /><path d="M0 -84L19 0H-19Z" fill="#f0604f" /><path d="M-60 0L0 -13L60 0L0 13Z" fill="#8fb3cc" /></g><circle r={11} fill="#fff" /></g>
    </Svg><Grain a={0.08} k={0.5} fib={300} /></AbsoluteFill>
  );
};
