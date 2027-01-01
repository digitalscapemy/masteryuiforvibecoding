import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Simulasi partikel: ribuan jalak membentuk awan yang berputar, memanjang dan terlipat di atas ladang. */
const N = 4600, PT = R(5, N, (r) => { const a = r() * TAU, z = r() * 2 - 1, q = Math.cbrt(r()), s = Math.sqrt(1 - z * z); return [Math.cos(a) * s * q, z * q, Math.sin(a) * s * q, r(), r()]; });
export const G0126Murmuration: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#3f2a66 0%,#8a4a86 34%,#e8806f 66%,#ffc98a 86%)'}}>
      <Svg><defs>{rg('su', [[0, '#fff3c9', 1], [0.2, '#ffe09a', 0.8], [1, '#ffc98a', 0]])}</defs><circle cx={1460} cy={830} r={460} fill="url(#su)" /><circle cx={1460} cy={850} r={80} fill="#fff6d8" />{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${((t + i / 4) % 1) * 2900 - 480} ${560 + i * 64})`} d="M-320 0Q-160 -22 0 -8T340 0Q140 20 -60 12T-320 0Z" fill={i % 2 ? '#7a3f7a' : '#ffd9a8'} opacity={0.35} />)}</Svg>
      <Cv draw={(c) => {
        c.scale(2, 2); const T = t * TAU, G: string[][] = [[], [], [], []]; void G;
        for (let k = 0; k < 4; k++) { c.beginPath(); for (let i = k; i < N; i += 4) { const [x0, y0, z0, q, v] = PT[i];
          let x = x0 * 620, y = y0 * 190, z = z0 * 260; const tw = Math.sin(T + x0 * 2.4) * 1.5; const y1 = y * Math.cos(tw) - z * Math.sin(tw), z1 = y * Math.sin(tw) + z * Math.cos(tw); y = y1; z = z1;
          y += Math.sin(x0 * 3.2 + T) * 130 + Math.sin(x0 * 6 - T * 2) * 44; x += Math.sin(y0 * 3 + T * 2) * 90 + Math.cos(T + x0 * 2) * 110; const pin = 0.35 + 0.65 * Math.abs(Math.sin(x0 * 2.2 - T)) ; y = y * (0.45 + pin * 0.7); x += Math.sin(T * 3 + q * 40) * 7; y += Math.cos(T * 4 + v * 40) * 7;
          const X = 860 + Math.cos(T) * 150 + x, Y = 380 + Math.sin(T * 2) * 30 + y, s = (1.5 + (z + 260) / 260) * (1 + q * 0.5), a = Math.sin(T * 2 + x0 * 3) * 0.5 + (v - 0.5) * 0.6, f = Math.sin(T * 30 + q * 40) * 0.7; const cx = Math.cos(a), sx = Math.sin(a); c.moveTo(X - cx * s * 1.5, Y - sx * s * 1.5); c.lineTo(X - sx * s * 1.5 * f, Y + cx * s * 1.5 * f - s * 0.3); c.lineTo(X + cx * s * 1.8, Y + sx * s * 1.8); c.lineTo(X + sx * s * 1.5 * f, Y - cx * s * 1.5 * f - s * 0.3); c.closePath(); } c.fillStyle = ['#1a1030', '#241638', '#150c28', '#2f1c44'][k]; c.globalAlpha = 0.92; c.fill(); }
      }} />
      <Svg><path d="M0 900C300 860 700 900 1100 880S1700 880 1920 860V1080H0Z" fill="#5a2f5f" /><path d="M0 940C500 910 1000 950 1920 910V1080H0Z" fill="#3a1f46" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${960 + (i - 8) * 60} 930L${960 + (i - 8) * 260} 1080`} stroke="#6b3a66" strokeWidth={7} opacity={0.6} />)}
        <g fill="#1f1230"><path d="M240 930V840H400V930ZM224 846L320 776L416 846Z" /><path d="M430 930V800a24 24 0 0 1 48 0V930Z" />{[[120, 60], [560, 74], [640, 50], [1660, 80], [1760, 60], [1820, 90]].map(([x, h], i) => <g key={i}><path d={`M${x - 4} 930v${-h}h8v${h}z`} /><ellipse cx={x + wave(t, 1, i * 0.2) * 2} cy={926 - h} rx={h * 0.5} ry={h * 0.62} /></g>)}</g><rect x={274} y={866} width={22} height={26} fill="#ffd98a" opacity={0.8 + 0.2 * wave(t, 6)} />
        <path d={R(8, 120, (r) => { const x = r() * W, h = 20 + r() * 50, s = wave(t, 2, x / 1400) * 6; return `M${x - 3} 1085Q${x + s * 0.4} ${1080 - h * 0.6} ${x + s} ${1080 - h}Q${x + 5} ${1080 - h * 0.5} ${x + 4} 1085Z`; }).join('')} fill="#150c22" /></Svg>
    </AbsoluteFill>
  );
};
