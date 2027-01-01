import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Siluet kabus: gayal berdiri depan di antara batang buluh, lapisan kabus hanyut. */
const ST = (s: number, n: number) => R(s, n, (r, i) => [((i + 0.15 + r() * 0.7) / n) * W, 0.7 + r() * 0.6, (r() - 0.5) * 60, r()]);
const A = ST(3, 22), B = ST(5, 13), C = ST(8, 6).filter(([x]) => x < 560 || x > 1380);
const LF = R(9, 34, (r) => [r() * W, r(), r(), 1 + Math.floor(r() * 2)]);
export const G0025GayalBamboo: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 1.8, ear = wave(t, 3) * 6 + gate(t * 2, 0.6, 0.65, 0.7, 0.8) * wave(t, 20) * 12, br = wave(t, 3) * 4;
  const bam = (L: number[][], w0: number, c: string, c2: string, amp: number) => L.map(([x, s, l, q], i) => { const sw = wave(t, 1, q * 0.3) * amp, X = (y: number) => x + l * (1 - y / H) + sw * (1 - y / H) ** 2, wd = w0 * s; return <g key={i}>{Array.from({length: 9}, (_, j) => { const y0 = 1090 - j * 130 - q * 60, y1 = y0 - 124; return <g key={j}><path d={`M${X(y0) - wd} ${y0}Q${X((y0 + y1) / 2) - wd * 0.86} ${(y0 + y1) / 2} ${X(y1) - wd} ${y1}H${X(y1) + wd}Q${X((y0 + y1) / 2) + wd * 0.86} ${(y0 + y1) / 2} ${X(y0) + wd} ${y0}Z`} fill={c} /><path d={`M${X(y0) - wd * 0.5} ${y0 - 8}L${X(y1) - wd * 0.5} ${y1 + 8}`} stroke={c2} strokeWidth={wd * 0.3} opacity={0.5} strokeLinecap="round" /><path d={`M${X(y1) - wd * 1.15} ${y1}H${X(y1) + wd * 1.15}`} stroke={c2} strokeWidth={wd * 0.24} strokeLinecap="round" /></g>; })}
    {[0, 1, 2, 3].map((j) => { const y = 120 + j * 110 + q * 80, d = j % 2 ? 1 : -1; return <g key={j} transform={`translate(${X(y)} ${y}) rotate(${d * 14 + wave(t, 2, q + j * 0.2) * 5}) scale(${d * s * w0 / 16} ${s * w0 / 16})`} fill={c}><path d="M0 0Q60 -14 110 14M0 0" stroke={c} strokeWidth={4} fill="none" /><path d="M60 -4Q100 20 120 70Q76 50 56 2ZM84 0Q140 0 176 34Q120 30 84 6ZM40 -6Q60 -50 110 -60Q84 -20 46 0ZM108 12Q130 60 126 100Q100 60 104 16Z" /></g>; })}</g>; });
  const fog = (y: number, h: number, o: number, d: number) => [0, 1].map((i) => <ellipse key={y + '' + i} cx={((i / 2 + t * d + 2) % 1) * 3400 - 740} cy={y} rx={900} ry={h} fill="url(#f)" opacity={o * Math.sin(((i / 2 + t * d + 2) % 1) * Math.PI)} />);
  return (
    <AbsoluteFill style={{background: '#dfe9dd'}}><Svg>
      <defs>{lg('s', [[0, '#eef4ea'], [0.6, '#c3d8c8'], [1, '#8fb3a0']])}{rg('f', [[0, '#f3f8f1', 1], [0.5, '#f3f8f1', 0.55], [1, '#f3f8f1', 0]])}{lg('g', [[0, '#27423a'], [0.6, '#1a2f2a'], [1, '#3a5c50']])}{rg('su', [[0, '#fffbe6', 1], [1, '#fffbe6', 0]])}</defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={960} cy={250} r={420} fill="url(#su)" />
      {bam(A, 10, '#a9c6b2', '#94b5a0', 16)}{fog(600, 260, 0.8, 1)}{bam(B, 17, '#7aa38d', '#658f79', 20)}{fog(820, 220, 0.9, -1)}
      <g transform="translate(960 90)"><path d={sm([-210, 620 - br, -300, 560 - br, -250, 430, -120, 400, 120, 400, 250, 430, 300, 560 - br, 330, 760, 270, 1040, 200, 1060, 150, 860, -150, 860, -200, 1060, -270, 1040, -330, 760])} fill="url(#g)" />{[-1, 1].map((s) => <g key={s}><path d={tube([s * 150, 780, s * 156, 900, s * 148, 1010], [66, 40, 36])} fill="#1a2f2a" /><path d={tube([s * 152, 880, s * 150, 1000], [36, 34])} fill="#d9ddc6" opacity={0.55} /></g>)}
        <g transform={`rotate(${nd} 0 620)`}>{[-1, 1].map((s) => <g key={s}><path d={tube([s * 84, 390, s * 190, 372, s * 300, 330, s * 352, 250], [42, 42, 28, 4])} fill="#14231f" /><path d={`M${s * 120} 358Q${s * 240} 340 ${s * 330} 262`} stroke="#a9c6b2" strokeWidth={6} opacity={0.6} fill="none" strokeLinecap="round" /><path d={sm([s * 108, 430, s * 200, 424 + ear, s * 262, 470 + ear * 1.4, s * 220, 506 + ear, s * 112, 480])} fill="#1a2f2a" /></g>)}
          <path d={sym([0, 346, 80, 356, 124, 430, 118, 530, 88, 640, 84, 720, 50, 770, 0, 780])} fill="#1a2f2a" /><path d={sym([0, 352, 72, 364, 96, 420, 50, 450, 0, 440])} fill="#8ba58f" opacity={0.75} /><path d={sym([0, 690, 66, 694, 78, 730, 46, 768, 0, 776])} fill="#c9d3bd" opacity={0.7} />{[-1, 1].map((s) => <g key={s}><circle cx={s * 82} cy={520} r={13} fill="#060d0b" /><circle cx={s * 82 - 4} cy={515} r={4} fill="#eef4ea" /><path d={sm([s * 20, 724, s * 42, 716, s * 48, 734, s * 28, 744])} fill="#14231f" /></g>)}</g></g>
      {fog(960, 190, 0.95, 1)}{bam(C, 32, '#2f5446', '#21402f', 26)}{fog(1060, 150, 0.8, -1)}
      {LF.map(([x, p, q, k], i) => { const u = (t * k + p) % 1; return <path key={i} transform={`translate(${x + wave(t, k, q) * 80} ${u * 1180 - 50}) rotate(${q * 360 + wave(t, k * 2, q) * 50})`} d="M-26 0Q0 -9 26 0Q0 9 -26 0Z" fill={i % 2 ? '#3f6a55' : '#a8b85e'} />; })}
    </Svg></AbsoluteFill>
  );
};
