import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bauhaus: benteng laut bertingkat menahan ombak separuh bulatan merah yang menghempas dan surut. */
const RD = '#d93a2b', BU = '#1f4a9c', YL = '#f3b81f', CR = '#f4ead6', BK = '#1c1a1d';
const DR = (() => { const r = mulberry32(14); return Array.from({length: 26}, () => ({a: -0.5 - r() * 1.4, v: 240 + r() * 460, s: 9 + r() * 22, k: Math.floor(r() * 3), d: r() * 0.05})); })();
const Half: React.FC<{x: number; y: number; r: number; a: number; c: string}> = ({x, y, r, a, c}) => <path transform={`translate(${x} ${y}) rotate(${a})`} d={`M${-r} 0A${r} ${r} 0 0 1 ${r} 0Z`} fill={c} />;
export const W414SeawallShapes: React.FC = () => {
  const t = useT(), P = 240, adv = (t * 6 % 1) * P, push = wave(t, 2), WX = 1010;
  const beat = (t * 2) % 1, hit = beat > 0.12 && beat < 0.8 ? (beat - 0.12) / 0.68 : -1;
  const rows = [{y: 640, r: 120, c: '#ef8a6a', s: 1, o: 0.35, dx: 0}, {y: 760, r: 120, c: RD, s: 1, o: 0, dx: 120}, {y: 880, r: 120, c: BU, s: 1, o: 0, dx: 0}];
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="sea"><rect x={-10} y={0} width={WX + 10} height={H} /></clipPath><pattern id="gr" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx={2} cy={3} r={0.9} fill={BK} opacity={0.16} /><circle cx={5.4} cy={6} r={0.7} fill="#fff" opacity={0.3} /></pattern></defs>
      <rect width={W} height={H} fill={CR} />
      <circle cx={430} cy={330} r={190} fill={YL} /><path d="M430 140A190 190 0 0 1 430 520Z" fill="#e79a16" /><g stroke={BK} strokeWidth={6}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${640 + wave(t, 1, i * 0.12) * 40} ${200 + i * 34}H${900 - i * 56 + wave(t, 1, i * 0.12) * 40}`} />)}</g>
      <g clipPath="url(#sea)">
        {rows.map((w, j) => <g key={j} transform={`translate(${push * (14 + j * 12)} ${Math.abs(push) * -8})`}>{Array.from({length: 9}, (_, i) => { const x = -P * 2 + i * P + w.dx + (j % 2 ? adv : adv); return <g key={i}><Half x={x} y={w.y} r={w.r} a={0} c={w.c} /><Half x={x} y={w.y} r={w.r * 0.62} a={0} c={j === 2 ? '#2f66c4' : j === 1 ? '#f0654f' : '#f7b49a'} /><Half x={x} y={w.y} r={w.r * 0.28} a={0} c={CR} /></g>; })}<rect x={-200} y={w.y - 1} width={WX + 400} height={122} fill={[RD, BU, '#12306c'][j]} /></g>)}
        <rect y={1000} width={WX} height={80} fill="#12306c" />
        {/* ombak besar menghempas */}
        <g transform={`translate(${WX - 330 + 120 * Math.sin(Math.min(1, beat / 0.14) * Math.PI / 2) * (beat < 0.14 ? 1 : 1 - (beat - 0.14) / 0.86)} 700)`}><path d="M-300 60C-280 -150 -120 -270 70 -230C190 -204 214 -90 140 -50C160 -120 80 -150 30 -110C-30 -60 20 40 120 60Z" fill={RD} /><path d="M-240 60C-220 -100 -110 -200 30 -190C-60 -160 -100 -40 -40 60Z" fill="#f0654f" /><circle cx={118} cy={-70} r={26} fill={CR} /></g>
      </g>
      {/* benteng */}
      <g><rect x={WX} y={360} width={90} height={720} fill={BK} /><rect x={WX + 90} y={460} width={90} height={620} fill="#4b464d" /><rect x={WX + 180} y={560} width={90} height={520} fill="#7d767c" /><rect x={WX + 270} y={660} width={90} height={420} fill="#b0a7a6" /><path d={`M${WX + 90} 460L${WX} 360V460Z`} fill={YL} />{[420, 540, 660, 780, 900].map((y, i) => <rect key={y} x={WX + 18} y={y + 40} width={54} height={14} fill={i % 2 ? CR : YL} />)}</g>
      {/* kota selamat */}
      <rect x={WX + 360} y={860} width={700} height={220} fill="#e4d3b2" />
      {[[1420, 700, 90, YL], [1510, 610, 80, BU], [1590, 740, 100, RD], [1690, 650, 86, BK], [1776, 770, 110, YL]].map(([x, y, w, c], i) => <g key={i}><rect x={x as number} y={y as number} width={w as number} height={862 - (y as number)} fill={c as string} />{i % 2 === 0 ? <path d={`M${x} ${y}a${(w as number) / 2} ${(w as number) / 2} 0 0 1 ${w} 0Z`} fill={i === 2 ? BU : RD} /> : <path d={`M${x} ${y}l${w} 0L${x} ${(y as number) - 56}Z`} fill={i === 1 ? YL : RD} />}{Array.from({length: 4}, (_, k) => (y as number) + 24 + k * 36 < 830 ? <rect key={k} x={(x as number) + 18} y={(y as number) + 24 + k * 36} width={(w as number) - 36} height={12} fill={CR} opacity={0.55 + 0.4 * wave(t, 1, k * 0.2 + i * 0.3)} /> : null)}</g>)}
      <rect x={WX + 360} y={862} width={700} height={16} fill={BK} />{[1430, 1560, 1700, 1830].map((x, i) => <g key={x}><rect x={x - 3} y={900} width={6} height={80} fill={BK} /><circle cx={x} cy={896} r={26 + 2 * wave(t, 1, i * 0.25)} fill={[BU, YL, BK, RD][i]} /></g>)}
      {hit >= 0 && DR.map((d, i) => { const q = Math.max(0, hit - d.d), x = WX - 8 + Math.cos(d.a - 0.9) * d.v * q, y = 470 + Math.sin(d.a) * d.v * q * 1.1 + 900 * q * q, s = d.s * (1 - q * q), xx = Math.min(WX - s, x); return y < 1000 ? <g key={i} transform={`translate(${xx} ${y}) rotate(${q * 400 * (i % 2 ? 1 : -1)})`}>{d.k === 0 ? <circle r={s} fill={RD} /> : d.k === 1 ? <rect x={-s} y={-s} width={s * 2} height={s * 2} fill={BU} /> : <path d={`M0 ${-s}L${s} ${s}H${-s}Z`} fill="#f0654f" />}</g> : null; })}
      <rect width={W} height={H} fill="url(#gr)" />
    </svg></AbsoluteFill>
  );
};
