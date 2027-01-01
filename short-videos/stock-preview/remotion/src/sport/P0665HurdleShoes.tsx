import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, lerp, seq, sm, Sv} from './P0601StartCorral';

const K = '#15171d', R = '#e5352b', GY = 800;
/** Garis berterusan: kasut melompati pagar yang mendatang. */
export const P0665HurdleShoes: React.FC = () => {
  const t = useT(), GAP = 960, N = 3, sc = t * GAP * N, ph = fr((sc - 0) / GAP);
  // kasut kekal di x=760; pagar tiba bila ph=0.5
  const j = clamp((ph - 0.24) / 0.52), up = ph > 0.24 && ph < 0.76 ? 4 * j * (1 - j) : 0;
  const Shoe = ({x, y, a, w}: {x: number; y: number; a: number; w: number}) => <g transform={`translate(${x} ${y}) rotate(${a})`} fill="none" stroke={K} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d="M-170 30C-182 -10 -176 -70 -160 -118C-148 -134 -130 -126 -120 -112C-96 -84 -58 -90 -40 -118C-30 -130 -14 -126 -6 -114C30 -62 78 -38 138 -24C178 -14 190 10 178 36C186 48 182 62 168 64C60 80 -70 80 -160 66C-178 62 -182 40 -170 30C-70 52 80 52 178 36" fill="#fbfaf6" /><path d="M6 -98L-22 -68M30 -76L2 -44M58 -58L30 -26" stroke={R} /><circle cx={-58} cy={0} r={24} /><circle cx={-58} cy={0} r={8} fill={R} stroke="none" /></g>;
  const ln = seq(33, (i) => { const x = i * 62 - 30, d = (((x - 760 + GAP * 10) + sc) % GAP + GAP) % GAP, b = 10 * Math.sin(TAU * (d / GAP)) ; return [x, GY + b]; });
  const lead = {x: 830 + 40 * up, y: lerp(718, 360, up) , a: lerp(0, -16, Math.sin(Math.PI * j) * (1 - j)) + 18 * Math.sin(Math.PI * j) * j}, j2 = clamp((ph - 0.31) / 0.52), up2 = ph > 0.31 && ph < 0.83 ? 4 * j2 * (1 - j2) : 0;
  const trail = {x: 560 + 30 * up2, y: lerp(718, 420, up2), a: lerp(0, 46, Math.sin(Math.PI * j2) * (1 - j2 * 0.6))};
  return (
    <Sv bg="#fbfaf6">
      {seq(3, (i) => <circle key={i} cx={1480} cy={300} r={110 + i * 46 + 6 * wave(t, 2, i * 0.2)} fill={i ? 'none' : R} stroke={R} strokeWidth={i ? 3 : 0} opacity={i ? 0.35 : 1} />)}
      <path d={sm(ln)} stroke={K} strokeWidth={8} fill="none" />
      {seq(4, (i) => { const x = 760 + GAP * 0.5 + i * GAP - fr(sc / GAP) * GAP - GAP + 0; return [x]; }).map(([x], i) => { const kn = 0; return <g key={i} stroke={K} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${x} ${GY}) rotate(${kn})`}><path d="M-170 0H-104V-232M170 0H104V-232" /><path d="M-136 -232H136V-176H-136Z" fill="#fbfaf6" /><path d="M-136 -232H-82V-176H-136ZM-28 -232H28V-176H-28ZM82 -232H136V-176H82Z" fill={R} stroke="none" /><path d="M-136 -232H136V-176H-136Z" /></g>; })}
      <ellipse cx={lead.x} cy={GY + 22} rx={150 * (1 - up * 0.5)} ry={9} fill={K} opacity={0.14} /><ellipse cx={trail.x} cy={GY + 22} rx={150 * (1 - up2 * 0.5)} ry={9} fill={K} opacity={0.14} />
      <path d={sm([[trail.x - 120, trail.y - 90], [trail.x - 240, trail.y - 120 + 50 * up2], [trail.x - 380, lerp(640, 560, up2)], [trail.x - 560, 620 + 20 * wave(t, 3)], [trail.x - 760, 640]])} stroke={R} strokeWidth={4} fill="none" strokeDasharray="26 16" strokeDashoffset={42 * 12 * t} strokeLinecap="round" />
      <Shoe {...trail} w={8} /><Shoe {...lead} w={9} />
      {ph > 0.76 && ph < 0.92 && seq(5, (i) => { const u = (ph - 0.76) / 0.16; return <path key={i} d={`M${lead.x - 80 + i * 44} ${GY - 6}l${(i - 2) * 16 * u} ${-44 * u * (1 - Math.abs(i - 2) * 0.2)}`} stroke={R} strokeWidth={6} strokeLinecap="round" opacity={1 - u} />; })}
      {seq(5, (i) => { const u = fr(t * 3 + i * 0.23); return <path key={i} d={`M${2050 - u * 2400} ${170 + i * 96}h${90 + (i % 3) * 70}`} stroke={K} strokeWidth={5} strokeLinecap="round" opacity={0.5} />; })}
      <path d={`M0 ${H - 90}H${W}`} stroke={K} strokeWidth={3} strokeDasharray="44 30" strokeDashoffset={74 * 13 * t} opacity={0.4} />
      {ease(0) ? null : null}
    </Sv>
  );
};
