import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Flat Jepun moden: jambu air seperti loceng berayun pada dahan, titis embun jatuh, gelombang bulat. */
export const G0156WaterAppleBells: React.FC = () => {
  const t = useT(), IN = '#7a1f3a';
  const bell = (x: number, y: number, s: number, ph: number, k: number, c: string[]) => { const a = wave(t, 2, ph) * 11, v = (t * 2 + ph + 0.3) % 1; return <g key={k}><g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 -40V20" stroke="#4f7a4a" strokeWidth={11} /><path d="M0 10C40 10 56 60 76 120C100 190 160 230 156 290C154 330 90 344 0 344C-90 344 -154 330 -156 290C-160 230 -100 190 -76 120C-56 60 -40 10 0 10Z" fill={c[0]} /><path d="M0 10C40 10 56 60 76 120C100 190 160 230 156 290C154 330 90 344 20 344C90 300 60 200 30 130C14 80 10 40 0 10Z" fill={c[1]} /><path d="M-50 110C-70 180 -116 220 -120 276" stroke="#fff" strokeWidth={19} fill="none" strokeLinecap="round" opacity={0.85} /><ellipse cy={334} rx={74} ry={17} fill={IN} />{[-62, -22, 22, 62].map((q) => <path key={q} d={`M${q - 24} 334Q${q - 20} 376 ${q * 1.15} 384Q${q + 22} 374 ${q + 24} 334Q${q} 322 ${q - 24} 334Z`} fill={Math.abs(q) > 40 ? c[1] : c[2]} />)}<g transform={`rotate(${-a * 0.9} 0 330)`}>{[-20, -7, 7, 20].map((q) => <path key={q} d={`M${q * 0.5} 340L${q * 1.6} 414`} stroke="#fff3d0" strokeWidth={4} strokeLinecap="round" />)}</g></g>{v < 0.86 && <path transform={`translate(${x - Math.sin(a * Math.PI / 180) * 360 * s} ${y + 380 * s + v * v * 900}) scale(${Math.min(1, v * 5) * 1.2})`} d="M0 -26C16 0 16 16 0 20C-16 16 -16 0 0 -26Z" fill="#fff" opacity={0.95} />}</g>; };
  const PK = ['#f27a96', '#d94f74', '#ffd0d6'], LP = ['#f9b5bf', '#ec8fa2', '#fff0ee'], RD = ['#d93a55', '#b0264a', '#f9a5b0'];
  const leaf = (x: number, y: number, r: number, s: number, c: string, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, k * 0.15) * 4}) scale(${s})`}><path d="M0 0C70 -80 220 -80 330 0Z" fill={c} /><path d="M0 0C70 70 220 70 330 0Z" fill={mix(c, '#123a2a', 0.25)} /><path d="M0 0H300M60 0l40 -36M120 0l44 -42M180 0l40 -38M60 0l40 32M120 0l44 38M180 0l40 34" stroke="#f6f0d8" strokeWidth={4} fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: '#f4ead2'}}><Svg>
      <defs><pattern id="wv" width={160} height={80} patternUnits="userSpaceOnUse">{[[80, 80], [0, 40], [160, 40], [80, 0]].map(([x, y], i) => <g key={i} fill="none" stroke="#e5d3ab" strokeWidth={4}>{[72, 50, 28].map((r) => <circle key={r} cx={x} cy={y + 40} r={r} />)}</g>)}</pattern></defs><rect width={W} height={H} fill="#f6edd6" /><circle cx={960} cy={560} r={440} fill="#f2c5b0" /><circle cx={960} cy={560} r={440} fill="none" stroke="#fff8e8" strokeWidth={9} />
      <path d={`M0 820Q480 ${770 + wave(t, 1) * 16} 960 820T1920 820V1080H0Z`} fill="#9fc9c2" /><path d={`M0 900Q480 ${940 + wave(t, 1, 0.3) * 16} 960 900T1920 900V1080H0Z`} fill="#5f9f9c" />{[280, 620, 960, 1300, 1640].map((x, i) => { const u = (t * 2 + i * 0.37) % 1; return [0, 0.5].map((o) => { const q = (u + o) % 1; return <ellipse key={x + '' + o} cx={x} cy={990 - (i % 2) * 50} rx={q * 190} ry={q * 38} fill="none" stroke="#f6edd6" strokeWidth={6} opacity={(1 - q) * Math.min(1, q * 8)} />; }); })}
      <path d={tube([-40, 150, 340, 210, 760, 190, 1160, 240, 1560, 200, 1980, 250], [32, 30, 25, 24, 19, 15])} fill="#5a3a35" /><path d="M0 146Q360 204 760 178T1560 190" stroke="#8f6257" strokeWidth={8} fill="none" />
      {leaf(200, 190, -150, 0.8, '#4f8f6a', 1)}{leaf(420, 200, -40, 0.85, '#6fae7f', 2)}{leaf(900, 200, -155, 0.75, '#6fae7f', 3)}{leaf(1180, 230, -30, 0.9, '#3f7f62', 4)}{leaf(1600, 200, -140, 0.72, '#4f8f6a', 5)}{leaf(1780, 220, 30, 0.7, '#6fae7f', 6)}{leaf(40, 170, 50, 0.7, '#3f7f62', 7)}
      {bell(300, 236, 0.86, 0, 1, LP)}{bell(620, 230, 1.16, 0.14, 2, PK)}{bell(960, 250, 1.36, 0.28, 3, RD)}{bell(1310, 250, 1.1, 0.42, 4, PK)}{bell(1630, 240, 0.9, 0.56, 5, LP)}
    </Svg></AbsoluteFill>
  );
};
