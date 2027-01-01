import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, hold, mix, seq, Sv} from './P0601StartCorral';

const arc = (r: number, a: number) => { const q = Math.min(0.9999, Math.max(0.0001, a)), e = -Math.PI / 2 + q * TAU; return `M0 ${-r}A${r} ${r} 0 ${q > 0.5 ? 1 : 0} 1 ${Math.cos(e) * r} ${Math.sin(e) * r}`; };
/** Jam sukan generik dengan gelang kemajuan dan garis nadi. */
export const P0660SportsWatchRings: React.FC = () => {
  const t = fr(useT() + 0.5), cx = 1290, cy = 540, rot = -14 + 2.5 * wave(t, 1), ecg = (x: number) => { const u = fr(x); return u > 0.4 && u < 0.46 ? -18 * Math.sin(((u - 0.4) / 0.06) * Math.PI) : u > 0.48 && u < 0.52 ? 20 * ((u - 0.48) / 0.04) : u >= 0.52 && u < 0.57 ? 20 - 108 * ((u - 0.52) / 0.05) : u >= 0.57 && u < 0.62 ? -88 + 120 * ((u - 0.57) / 0.05) : u >= 0.62 && u < 0.66 ? 32 * (1 - (u - 0.62) / 0.04) : u > 0.72 && u < 0.84 ? -20 * Math.sin(((u - 0.72) / 0.12) * Math.PI) : 0; };
  const RG = [[190, '#b8f23c', 0.92], [156, '#ff7a3c', 0.78], [122, '#33c8ff', 0.64]] as const;
  const strap = (d: number) => <g transform={`scale(1 ${d})`}><path d="M-118 -236C-122 -330 -116 -460 -92 -640H92C116 -460 122 -330 118 -236Z" fill="url(#st)" /><path d="M-118 -236C-122 -330 -116 -460 -92 -640H-70C-92 -460 -98 -330 -94 -236Z" fill="#fff" opacity={0.08} />{seq(7, (i) => <g key={i}>{[-46, 0, 46].map((x) => <ellipse key={x} cx={x} cy={-300 - i * 50} rx={14} ry={11} fill="#06080b" />)}{[-46, 0, 46].map((x) => <path key={x} d={`M${x - 12} ${-297 - i * 50}a13 10 0 0 0 24 0`} stroke="#5b6672" strokeWidth={2.5} fill="none" />)}</g>)}</g>;
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#dfe5ea'], [0.5, '#b4bfc9'], [1, '#7f8c99']]} /><G id="st" a={[0, 0, 1, 0]} s={[[0, '#15191f'], [0.35, '#3a434e'], [0.7, '#22282f'], [1, '#0b0e12']]} /><G id="bz" a={[0, 0, 1, 1]} s={[[0, '#f2f5f8'], [0.3, '#7b8793'], [0.55, '#2b323a'], [0.8, '#aab4be'], [1, '#3b444d']]} /><G id="sc" r a={[0.4, 0.35, 0.8]} s={[[0, '#141b24'], [1, '#020306']]} /><G id="sh" r s={[[0, '#36414d', 0.6], [1, '#36414d', 0]]} /><clipPath id="c"><circle r={222} /></clipPath><G id="gls" a={[0, 0, 1, 1]} s={[[0, '#fff', 0.28], [0.45, '#fff', 0.03], [0.46, '#fff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(3, (i) => <circle key={i} cx={cx} cy={cy} r={430 + i * 130 + 14 * wave(t, 2, -i * 0.15)} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35 - i * 0.09} />)}
      <ellipse cx={cx + 50} cy={cy + 60} rx={400} ry={390} fill="url(#sh)" />
      <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
        {strap(1)}{strap(-1)}
        {[[-1, -40], [-1, 40], [1, 0]].map(([d, y], i) => <rect key={i} x={d > 0 ? 246 : -276} y={y * 2.1 - 26} width={30} height={52} rx={9} fill="url(#bz)" stroke="#20262c" strokeWidth={2} />)}
        <circle r={262} fill="url(#bz)" /><circle r={246} fill="#15191f" />{seq(60, (i) => { const a = (i / 60) * TAU; return <path key={i} d={`M${Math.cos(a) * 241} ${Math.sin(a) * 241}L${Math.cos(a) * (i % 5 ? 234 : 229)} ${Math.sin(a) * (i % 5 ? 234 : 229)}`} stroke={i === Math.floor(t * 60) ? '#b8f23c' : '#74808c'} strokeWidth={i % 5 ? 2.5 : 5} />; })}
        <circle r={222} fill="url(#sc)" />
        <g clipPath="url(#c)">
          {RG.map(([R, c, m], i) => { const k = m * hold(t, 0.03 + i * 0.05, 0.4 + i * 0.05, 0.9, 0.99), e = -Math.PI / 2 + k * TAU; return <g key={i} fill="none" strokeLinecap="round"><circle r={R} stroke={mix(c, '#000000', 0.78)} strokeWidth={24} /><path d={arc(R, k)} stroke={c} strokeWidth={24} opacity={clamp(k * 30)} /><path d={arc(R + 5, k)} stroke="#fff" strokeWidth={4} opacity={0.3 * clamp(k * 30)} /><circle cx={Math.cos(e) * R} cy={Math.sin(e) * R} r={7} fill="#fff" opacity={clamp(k * 30)} /></g>; })}
          <circle r={104} fill="#05080c" />
          <path d={'M' + seq(80, (i) => `${-96 + i * 2.43} ${(8 + 0.55 * ecg(i / 40 - t * 8)).toFixed(1)}`).join('L')} stroke="#ff5470" strokeWidth={6} fill="none" strokeLinejoin="round" />
          <g transform={`translate(0 -52) scale(${0.9 + 0.22 * ease(1 - fr(t * 8) * 3)})`}><path d="M0 20C-34 -2 -28 -28 -10 -26C-4 -25 0 -20 0 -16C0 -20 4 -25 10 -26C28 -28 34 -2 0 20Z" fill="#ff5470" /></g>
          {seq(5, (i) => <rect key={i} x={-44 + i * 19} y={54} width={12} height={12} rx={3} fill={i < Math.floor(fr(t) * 6) ? '#b8f23c' : '#2a333d'} />)}
          <circle r={222} fill="url(#gls)" />
        </g>
      </g>
    </Sv>
  );
};
