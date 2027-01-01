import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {ease, fr, hold, pl, seq, Sv} from './P0601StartCorral';

const R = '#dd3b2b', B = '#1d4fa0', Y = '#f4bd20', K = '#16171c', C = '#f3e9d6';
/** Tiga blok podium tumbuh bergilir; bintang, bulatan dan segi tiga. */
export const P0707PodiumRise: React.FC = () => {
  const t = fr(useT() + 0.5), g = (a: number) => { const k = hold(t, a, a + 0.1, 0.78 + a * 0.3, 0.88 + a * 0.3), o = t > a + 0.07 && t < a + 0.3 ? 0.07 * Math.sin((t - a - 0.07) * 48) * Math.exp(-(t - a - 0.07) * 16) : 0; return k + o; }, L = [{x: 590, h: 330, a: 0.14, c: B}, {x: 850, h: 500, a: 0.24, c: R}, {x: 1110, h: 220, a: 0.04, c: Y}], y0 = 900, rt = t * 360;
  return (
    <Sv bg={C}>
      <path d={`M0 0H640V${y0}H0Z`} fill="#eadcc0" /><circle cx={1560} cy={260} r={250} fill={Y} /><path d={`M1560 10A250 250 0 0 1 1560 510Z`} fill={R} transform={`rotate(${rt} 1560 260)`} /><circle cx={1560} cy={260} r={96} fill={C} /><circle cx={1560} cy={260} r={40} fill={K} />
      {seq(7, (i) => <path key={i} d={`M${60 + i * 42} 60V${330 + 60 * wave(t, 2, i * 0.1)}`} stroke={K} strokeWidth={13} />)}
      {seq(5, (i) => seq(5, (j) => <circle key={`${i}${j}`} cx={1420 + i * 62} cy={620 + j * 50} r={12 + 6 * wave(t, 2, (i + j) * 0.1)} fill={(i + j) % 2 ? B : K} />))}
      <rect y={y0} width={W} height={H - y0} fill={K} /><path d={pl([[180, y0], [380, y0], [280, y0 - 174]])} fill={K} transform={`rotate(${0} 280 ${y0})`} />
      {L.map((b, i) => { const h = Math.max(0, b.h * g(b.a)), top = y0 - h; return <g key={i}><path d={pl([[b.x, y0], [b.x + 260, y0], [b.x + 260, top], [b.x, top]])} fill={b.c} /><path d={pl([[b.x + 130, y0], [b.x + 260, y0], [b.x + 260, top], [b.x + 130, top]])} fill={K} opacity={0.14} />
        {/* lambang dalam blok: 2,1,3 jalur */}
        <clipPath id={`c${i}`}><rect x={b.x} y={top} width={260} height={Math.max(0, h)} /></clipPath><g clipPath={`url(#c${i})`}>{seq([2, 1, 3][i], (q) => <rect key={q} x={b.x + 130 - ([2, 1, 3][i] * 44 - 14) / 2 + q * 44} y={top + 50} width={30} height={110} fill={C} />)}</g>
        {(() => { const k = ease((g(b.a) - 0.72) / 0.28), by = top - 78 - 16 * Math.abs(wave(t, 4, i * 0.2)) * k; return <g transform={`translate(${b.x + 130} ${by}) scale(${Math.max(0, k)}) rotate(${i === 1 ? rt * 1 : 0})`}>{i === 1 ? <path d={seq(10, (q) => { const a = (q / 10) * TAU - Math.PI / 2, d = q % 2 ? 32 : 78; return `${q ? 'L' : 'M'}${Math.cos(a) * d} ${Math.sin(a) * d}`; }).join('') + 'Z'} fill={Y} /> : i === 0 ? <><circle r={56} fill={K} /><path d="M0 -56A56 56 0 0 1 0 56Z" fill={C} /><circle r={56} fill="none" stroke={K} strokeWidth={8} /></> : <path d="M-58 52L0 -52L58 52Z" fill={B} />}</g>; })()}
      </g>; })}
      {/* konfeti geometri ketika lengkap */}
      {seq(16, (i) => { const u = (t - 0.36 - (i % 4) * 0.02) / 0.4; if (u < 0 || u > 1) return null; const a = -Math.PI / 2 + ((i - 7.5) / 8) * 1.3, v = 380 + (i % 3) * 120, x = 980 + Math.cos(a) * v * u * 1.3, y = 380 + Math.sin(a) * v * u + 560 * u * u; return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 540 + i * 40})`} opacity={Math.min(1, (1 - u) * 5)}>{i % 3 === 0 ? <circle r={17} fill={R} /> : i % 3 === 1 ? <rect x={-15} y={-15} width={30} height={30} fill={B} /> : <path d="M-17 14L0 -17L17 14Z" fill={Y} stroke={K} strokeWidth={0} />}</g>; })}
      <path d={`M0 ${y0}H${W}`} stroke={C} strokeWidth={5} /><path d={`M0 ${y0 + 90}H${W}`} stroke={C} strokeWidth={9} strokeDasharray="90 50" strokeDashoffset={-140 * 4 * t} />
    </Sv>
  );
};
