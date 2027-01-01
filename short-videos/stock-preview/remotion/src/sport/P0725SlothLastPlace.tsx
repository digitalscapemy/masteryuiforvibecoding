import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, lerp, mix, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(761), LV = seq(34, () => [r() * 2000 - 40, r() * 190 - 30, r() * 360, 0.7 + r() * 0.8, r()]), BG = seq(26, () => [r() * W, r() * H, 60 + r() * 120, r()]);
/** Sloth bergayut perlahan menuju pita penamat di dahan. */
export const P0725SlothLastPlace: React.FC = () => {
  const t = useT(), N = 2, k = fr(t * N), br = (x: number) => 300 + 26 * Math.sin(x / 300 + 0.6) + 5 * wave(t, 1, x / 1600), LP = 640, off = (Math.floor(t * N) + ease(k)) * LP / 1, cx = 900;
  // empat cengkaman: bergerak bergilir
  const grip = (b: number, d: number) => { const u = clamp((k - d) / 0.34), g = lerp(b + 90, b + 90 - 0, 0) - ease(k) * 0; void g; const w = b + lerp(-70, 110, ease(u)) + lerp(70, -110, 0) - lerp(0, 180, clamp(k)) * 0 + (90 - 180 * 0); const X = b + (u < 1 && u > 0 ? lerp(-80, 100, ease(u)) : u >= 1 ? lerp(100, 100 - 180 * clamp((k - d - 0.34) / (0.66 + 0.0001)) * (1 - d / 0.66 * 0), 1) * 1 : lerp(100 - 180 * (0.66 - d) / 0.66, -80, d ? k / d : 1)); void w; return {x: cx + X, y: br(cx + X) + 4 - 46 * Math.sin(Math.PI * u)}; };
  const H1 = grip(150, 0), H2 = grip(90, 0.33), F1 = grip(-170, 0.16), F2 = grip(-120, 0.5), sw = 10 * wave(t, N), by = 590 + 8 * wave(t, N * 2), F = '#b58e66', D = '#8f6a48', K = '#4b3424';
  const arm = (x: number, y: number, g: {x: number; y: number}, c: string, b: number, key: string) => <g key={key}><path d={`M${x} ${y}Q${(x + g.x) / 2 + b} ${(y + g.y) / 2} ${g.x} ${g.y}`} stroke={K} strokeWidth={66} fill="none" strokeLinecap="round" /><path d={`M${x} ${y}Q${(x + g.x) / 2 + b} ${(y + g.y) / 2} ${g.x} ${g.y}`} stroke={c} strokeWidth={54} fill="none" strokeLinecap="round" />{[-14, 0, 14].map((q) => <path key={q} d={`M${g.x + q - 4} ${g.y - 4}Q${g.x + q - 14} ${g.y - 52} ${g.x + q + 10} ${g.y - 50}`} stroke="#f5ead2" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>;
  const leaf = (x: number, y: number, a: number, s: number, c: string, key: React.Key) => <g key={key} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0C30 -44 96 -50 150 -8C100 30 36 32 0 0Z" fill={c} /><path d="M0 0C50 -10 100 -12 142 -8" stroke={mix(c, '#ffffff', 0.35)} strokeWidth={5} fill="none" /></g>;
  return (
    <Sv bg="#9fdc9a">
      <circle cx={1180} cy={420} r={520} fill="#c5ee9f" /><circle cx={1180} cy={420} r={330} fill="#e2f8ae" />
      {BG.map(([x, y, s, p], i) => <ellipse key={i} cx={x + 8 * wave(t, 1, p)} cy={y} rx={s} ry={s * 0.5} fill={p > 0.5 ? '#7fcb8c' : '#8fd493'} opacity={0.55} transform={`rotate(${p * 180} ${x} ${y})`} />)}
      <g transform={`translate(${-fr(off * 0.75 / 960) * 960} 0)`}>{seq(4, (q) => <g key={q} transform={`translate(${q * 960} 0)`}><path d="M180 1100C200 700 160 300 210 -20H290C250 300 290 700 300 1100Z" fill="#5fb07a" /><path d="M640 1100C620 760 680 300 640 -20H690C730 300 690 760 710 1100Z" fill="#6fbb83" /></g>)}</g>
      <path d={sm([[-60, 960], [300, 900], [700, 950], [1100, 890], [1500, 945], [1980, 900]]) + 'V1120H-60Z'} fill="#4fa06c" />
      {/* dahan */}
      <path d={sm(seq(22, (i) => [i * 96 - 50, br(i * 96 - 50)])) + `L1980 ${br(1980) + 64}` + seq(22, (i) => `L${1966 - i * 96} ${br(1966 - i * 96) + 56 + 7 * Math.sin(i * 2)}`).join('') + 'Z'} fill="#7d5536" /><path d={sm(seq(22, (i) => [i * 96 - 50, br(i * 96 - 50) + 9]))} stroke="#a87a50" strokeWidth={13} fill="none" />
      {/* dekorasi bergerak ikut dahan: bendera + pita penamat setiap gelung */}
      {seq(5, (i) => { const x = i * 1280 / 2 - (off % 640) - 60, id = (i + Math.floor(off / 640)) % 2, y = br(x) + 50; return id ? <g key={i}>{[0, 90].map((d, q) => <path key={d} d={`M${x + d} ${y}V${y + 130}`} stroke={K} strokeWidth={9} />)}<path d={`M${x} ${y + 130}q45 ${26 + 10 * wave(t, 3)} 90 0v42q-45 ${26 + 10 * wave(t, 3, 0.1)} -90 0Z`} fill="#ff6f5c" /><path d={`M${x} ${y + 146}q45 26 90 0`} stroke="#fff" strokeWidth={7} fill="none" /></g> : <g key={i}>{[0, 1, 2].map((d) => <path key={d} d={`M${x + d * 54 - 20} ${br(x + d * 54) + 52}h40l-20 ${52 + 5 * wave(t, 2, d * 0.2)}Z`} fill={['#ffd24a', '#fff', '#4fa8d8'][d]} />)}</g>; })}
      {/* sloth */}
      {arm(cx - 120, by - 20, F2, D, -40, 'f2')}{arm(cx + 110, by - 30, H2, D, 46, 'h2')}
      <g transform={`rotate(${sw * 0.22} ${cx} 330)`}>
        <path d={`M${cx - 200} ${by - 70}C${cx - 250} ${by + 30} ${cx - 170} ${by + 130} ${cx - 10} ${by + 132}C${cx + 120} ${by + 130} ${cx + 190} ${by + 50} ${cx + 160} ${by - 60}C${cx + 120} ${by - 30} ${cx - 140} ${by - 20} ${cx - 200} ${by - 70}Z`} fill={F} stroke={K} strokeWidth={7} /><path d={`M${cx - 140} ${by - 32}C${cx - 60} ${by + 10} ${cx + 60} ${by + 6} ${cx + 130} ${by - 32}C${cx + 60} ${by - 50} ${cx - 70} ${by - 46} ${cx - 140} ${by - 32}Z`} fill="#e3c9a2" />{seq(9, (i) => <path key={i} d={`M${cx - 150 + i * 36} ${by + 62 + 24 * Math.sin(i * 0.4)}q8 22 -4 36`} stroke={D} strokeWidth={7} strokeLinecap="round" fill="none" />)}
        {/* kepala terbalik sedikit, senyum */}
        <g transform={`translate(${cx + 190} ${by + 40}) rotate(${-8 + sw * 0.9})`}><circle r={98} fill={F} stroke={K} strokeWidth={7} /><path d="M-74 -4C-74 -56 -34 -74 0 -66C34 -74 74 -56 74 -4C74 44 40 66 0 66S-74 44 -74 -4Z" fill="#f5e3c4" /><path d="M-70 -14C-50 -40 -20 -30 -14 -8C-20 14 -56 24 -70 10ZM70 -14C50 -40 20 -30 14 -8C20 14 56 24 70 10Z" fill="#7d5536" />{[-1, 1].map((d) => { const bl = Math.max(0, wave(t, 2)) > 0.96 || fr(t * 2) > 0.7 && fr(t * 2) < 0.82; return bl ? <path key={d} d={`M${d * 34 - 13} -6q13 10 26 0`} stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" /> : <g key={d}><circle cx={d * 34} cy={-6} r={13} fill={K} /><circle cx={d * 34 + 5} cy={-11} r={4.5} fill="#fff" /><path d={`M${d * 34 - 15} -14q15 -9 30 0`} stroke="#7d5536" strokeWidth={9} /></g>; })}<ellipse cy={14} rx={17} ry={11} fill={K} /><path d="M-32 30Q0 58 32 30" stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-98 -18Q0 -66 98 -18L94 -42Q0 -92 -94 -42Z" fill="#ff6f5c" stroke={K} strokeWidth={6} /><path d={`M-92 -34q-42 ${-6 + sw} -66 20M-92 -26q-30 14 -40 44`} stroke="#ff6f5c" strokeWidth={15} fill="none" strokeLinecap="round" /></g>
      </g>
      {arm(cx - 150, by - 30, F1, F, -30, 'f1')}{arm(cx + 130, by - 40, H1, F, 36, 'h1')}
      {LV.map(([x, y, a, s, p], i) => leaf(x, y, a + 5 * wave(t, 2, p), s, i % 3 ? '#3f9a5c' : '#5fbb6a', i))}
      {seq(7, (i) => { const u = fr(t + i / 7); return leaf(150 + i * 270 + 70 * Math.sin(TAU * (u * 2 + i * 0.3)), u * 1200 - 60, u * 360 + i * 50, 0.42, '#f2c84b', `f${i}`); })}
      <path d={`M0 ${H}`} opacity={0} />
    </Sv>
  );
};
