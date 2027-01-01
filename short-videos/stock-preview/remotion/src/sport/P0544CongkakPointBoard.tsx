import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, W} from '../lib';
import {mod, lerp, clamp, ss, arr, Shuttle, headPath, Racket, Grain, Svg, LG, RG} from './bm';

const PT0 = [...arr(7, (i) => [1500 - i * 180, 470]), [300, 600], ...arr(7, (i) => [420 + i * 180, 730]), [1620, 600]];
export const P0544CongkakPointBoard: React.FC = () => {
  const t = useT(), N = 16, q = mod(t) * N, k = Math.floor(q), u = q - k, C = ['#e2483a', '#3f78d0', '#f4c43c', '#3fae7a', '#ffffff'];
  const A = PT0[k], B = PT0[(k + 1) % 16], e = ss(0.1, 0.72, u), mx = lerp(A[0], B[0], e), my = lerp(A[1], B[1], e), hh = Math.sin(Math.PI * clamp((u - 0.1) / 0.62));
  const mb = (x: number, y: number, r: number, c: string, key: string | number) => <g key={key}><circle cx={x + 3} cy={y + 6} r={r} fill="#2a1204" opacity={0.45} /><circle cx={x} cy={y} r={r} fill={c} /><path d={`M${x - r * 0.7} ${y + r * 0.2}Q${x} ${y + r} ${x + r * 0.75} ${y}Q${x + r * 0.4} ${y + r * 0.9} ${x} ${y + r * 0.96}Q${x - r * 0.6} ${y + r * 0.8} ${x - r * 0.7} ${y + r * 0.2}Z`} fill="#000" opacity={0.2} /><ellipse cx={x - r * 0.3} cy={y - r * 0.38} rx={r * 0.32} ry={r * 0.2} fill="#fff" opacity={0.85} /></g>;
  return (
    <AbsoluteFill><Svg bg="#e9dcc0">
      <defs><LG id="w" s={[[0, '#b06a30'], [0.5, '#96521f'], [1, '#6e3812']]} /><RG id="h" cy={0.6} s={[[0, '#8a4a1c'], [0.75, '#5a2a0c'], [1, '#3a1804']]} /></defs>
      {arr(10, (i) => <g key={i}><rect y={i * 108} width={W} height={106} fill={i % 2 ? '#e6d3ac' : '#dcc598'} /><path d={`M0 ${i * 108 + 40}C500 ${i * 108 + 24} 1200 ${i * 108 + 66} 1920 ${i * 108 + 46}`} stroke="#c4a873" strokeWidth={3} fill="none" opacity={0.6} /></g>)}
      <g transform="translate(960 600)"><path d="M-780 0C-800 -150 -640 -236 -460 -236C-200 -236 200 -236 460 -236C640 -236 800 -150 780 0C800 150 640 236 460 236C200 236 -200 236 -460 236C-640 236 -800 150 -780 0Z" fill="#3a1804" opacity={0.3} transform="translate(14 30)" /><path d="M-780 0C-830 -60 -850 -40 -872 -70C-850 -130 -800 -110 -770 -130C-700 -220 -600 -236 -460 -236H460C600 -236 700 -220 770 -130C800 -110 850 -130 872 -70C850 -40 830 -60 780 0C830 60 850 40 872 70C850 130 800 110 770 130C700 220 600 236 460 236H-460C-600 236 -700 220 -770 130C-800 110 -850 130 -872 70C-850 40 -830 60 -780 0Z" fill="url(#w)" /><path d="M-740 0C-740 -130 -620 -206 -460 -206H460C620 -206 740 -130 740 0C740 130 620 206 460 206H-460C-620 206 -740 130 -740 0Z" fill="none" stroke="#d99a55" strokeWidth={6} /><path d={arr(9, (i) => `M-600 ${-180 + i * 45}C-200 ${-196 + i * 46} 240 ${-166 + i * 44} 600 ${-184 + i * 46}`).join('')} stroke="#5a2a0c" strokeWidth={3} fill="none" opacity={0.35} /></g>
      {PT0.map((p, i) => { const big = i === 7 || i === 15, r = big ? 92 : 66, n = big ? 9 : 3 + (i % 3), on = (i === k && u < 0.4) || (i === (k + 1) % 16 && u > 0.6); return <g key={i}><circle cx={p[0]} cy={p[1]} r={r + 7} fill="#d99a55" /><circle cx={p[0]} cy={p[1]} r={r} fill="url(#h)" />{on && <circle cx={p[0]} cy={p[1]} r={r} fill="#ffd98a" opacity={0.28} />}{arr(n, (j) => { const a = j * 2.4 + i, rr = (big ? 20 : 15) * Math.sqrt(j) * 1.15; return mb(p[0] + Math.cos(a) * rr, p[1] + Math.sin(a) * rr, big ? 19 : 18, C[(i + j) % 5], j); })}</g>; })}
      <ellipse cx={mx + 10 + hh * 30} cy={my + 14 + hh * 40} rx={25} ry={17} fill="#2a1204" opacity={0.3} />{mb(mx, my - hh * 74, 25 + hh * 9, '#e2483a', 'm')}
      <g><ellipse cx={380} cy={262} rx={150} ry={15} fill="#3a1804" opacity={0.25} /><Shuttle x={350} y={190} s={2.3} rot={166} tilt={0.3} spin={0.3} pal={{v: '#fffaf0', v2: '#dcc9a5', ln: '#a88f62', band: '#e2483a'}} /></g><g transform="translate(1420 190) rotate(78)"><path d={headPath()} fill="none" stroke="#3a1804" strokeWidth={10} opacity={0.2} transform="translate(12 -10)" /><Racket x={0} y={0} s={0.92} n={14} pal={{fr: '#3f78d0', gr: '#6e3812', gr2: '#3a1804', st: '#fff'}} /></g>
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
