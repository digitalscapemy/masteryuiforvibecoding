import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Sapuan garis: lembu kesturi tiga suku, bulu labuh dan salji mendatar ditiup ribut. */
const B = [700, 420, 860, 300, 1080, 250, 1300, 270, 1500, 330, 1640, 450, 1680, 620, 1650, 800, 1100, 830, 720, 800, 640, 640];
const INP = (x: number, y: number) => { let c = false; for (let i = 0, j = B.length - 2; i < B.length; j = i, i += 2) if ((B[i + 1] > y) !== (B[j + 1] > y) && x < ((B[j] - B[i]) * (y - B[i + 1])) / (B[j + 1] - B[i + 1]) + B[i]) c = !c; return c; };
const HR = (() => { const r = R(5, 30000, (q) => q()), o: number[][] = []; let k = 0; while (o.length < 1900) { const x = 640 + r[k++] * 1050, y = 250 + r[k++] * 590; if (INP(x, y)) o.push([x, y, r[k++], r[k++]]); } return o.sort((a, b) => a[1] - b[1]); })();
const SW = R(8, 170, (r) => [r() * 2500, r() * H, 40 + r() * 260, 1 + Math.floor(r() * 3), r()]);
export const G0084MuskOxWind: React.FC = () => {
  const t = useT(), g = (x: number, q: number) => 0.6 + 0.4 * wave(t, 3, -x / 900 + q * 0.12), nd = wave(t, 1) * 2, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.5) / 0.03);
  return (
    <AbsoluteFill style={{background: '#bcd2dd'}}><Svg>
      <defs>{lg('s', [[0, '#8fb0c4'], [0.7, '#dfeaee'], [1, '#f6fafb']])}{rg('f', [[0, '#fff', 0.8], [1, '#fff', 0]])}</defs><rect width={W} height={H} fill="url(#s)" /><path d="M0 760L300 640L520 720L900 620L1300 730L1700 640L1920 700V1080H0Z" fill="#a9c2d0" opacity={0.7} /><path d="M0 860C500 820 1200 880 1920 840V1080H0Z" fill="#eef5f7" />
      {[820, 980, 1380, 1540].map((x, i) => <path key={i} d={tube([x, 760, x + 4, 880, x, 960], [50, 30, 30])} fill={i % 2 ? '#cfc4b0' : '#a89a84'} />)}
      <path d={sm(B)} fill="#2e2019" />
      {HR.map(([x, y, q, z], i) => { const w0 = g(x, q), l = 50 + z * 70 + Math.max(0, y - 560) * 0.28, top = y < 400; return <path key={i} d={`M${x.toFixed(0)} ${y.toFixed(0)}q${(-w0 * l * 0.2).toFixed(0)} ${(l * 0.5).toFixed(0)} ${(-w0 * l * 0.85).toFixed(0)} ${(l * (1.1 - w0 * 0.3)).toFixed(0)}`} stroke={top && q > 0.5 ? '#b08a5f' : ['#3f2b20', '#5f4330', '#7a5a3f', '#4a3325', '#96714d'][Math.floor(z * 5)]} strokeWidth={4 + q * 4} fill="none" strokeLinecap="round" />; })}
      <g transform={`rotate(${nd} 820 500)`}>
        <path d={sm([620, 440, 700, 390, 830, 400, 890, 480, 880, 620, 830, 760, 760, 810, 690, 790, 640, 680, 600, 560])} fill="#3a281e" />{R(9, 130, (r, i) => { const x = 620 + r() * 260, y = 430 + r() * 300, w0 = g(x, r()); return <path key={i} d={`M${x} ${y}q${-w0 * 10} 24 ${-w0 * 44} ${52}`} stroke={['#4a3325', '#6b4c36', '#2e2019'][i % 3]} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        {[-1, 1].map((s) => <g key={s}><path d={tube([748 + s * 20, 408, 748 + s * 110, 420, 748 + s * 158, 540, 748 + s * 176, 650, 748 + s * 236, 640, 748 + s * 262, 560], [44, 46, 34, 25, 17, 3])} fill="#d9c6a0" stroke="#4a3325" strokeWidth={6} /><path d={tube([748 + s * 176, 650, 748 + s * 236, 640, 748 + s * 262, 560], [22, 15, 3])} fill="#3a281e" /><path d={`M${748 + s * 60} 400Q${748 + s * 130} 440 ${748 + s * 150} 560`} stroke="#f6ecd2" strokeWidth={10} opacity={0.7} fill="none" strokeLinecap="round" /></g>)}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${748 + s * 66} 560)`}><ellipse rx={20} ry={17} fill="#0d0806" /><circle cx={-6} cy={-6} r={5} fill="#fff" /><path d={`M-26 ${-12 + bl * 16}q26 ${-16 + bl * 18} 52 0`} stroke="#1a100b" strokeWidth={9 + bl * 14} fill="none" strokeLinecap="round" /></g>)}
        <path d={sym([0, 690, 60, 696, 78, 740, 50, 790, 0, 800], 748)} fill="#d9cfc0" /><path d={sym([0, 708, 36, 714, 40, 742, 0, 758], 748)} fill="#2a1c16" /><path d="M716 778q32 16 64 0" stroke="#4a3325" strokeWidth={6} fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => { const u = (t * 4 + i / 4) % 1; return <circle key={i} cx={720 - u * 360} cy={740 - u * 30 + i * 6} r={20 + u * 90} fill="url(#f)" opacity={Math.sin(u * Math.PI) * 0.7} />; })}
      </g>
      <path d="M0 950C300 910 800 950 1200 930S1700 940 1920 920V1080H0Z" fill="#fff" /><path d={R(12, 24, (r) => { const x = r() * W, y = 970 + r() * 90; return `M${x} ${y}q60 -10 ${110 + r() * 80} 0`; }).join('')} stroke="#bcd2dd" strokeWidth={6} fill="none" strokeLinecap="round" />
      {SW.map(([x, y, l, k, q], i) => { const X = (((x - t * 2500 * k) % 2500) + 2500) % 2500 - 300; return <path key={i} d={`M${X} ${y + wave(t, 2, q) * 12}q${l / 2} ${-14 * q} ${l} ${-6}`} stroke="#fff" strokeWidth={2 + q * 5} opacity={0.35 + q * 0.5} fill="none" strokeLinecap="round" />; })}
    </Svg></AbsoluteFill>
  );
};
