import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Bauhaus: tombak geometri menembus sasaran bulat pada sampul (spear phishing). */
const R = '#e23b2e', B = '#1f4fa3', Y = '#f6b81f', K = '#1b1a1e', C = '#f3ead8';
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

export const Y144HarpoonTarget: React.FC = () => {
  const t = (useT() + 0.52) % 1;
  const T0 = 0.4, fly = Math.min(1, Math.max(0, (t - 0.26) / (T0 - 0.26))), out = ss(0.74, 0.92, t), hit = t >= T0 && t < 0.74;
  const q = hit ? Math.exp(-(t - T0) * 16) * Math.cos((t - T0) * 190) : 0;
  const sx = -1250 + fly ** 1.6 * 1250 - out * 1250;
  const pv = (i: number) => (Math.PI * 2 * (t + i / 4));
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ln" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="11" fill={K} /></pattern><pattern id="gr" width="120" height="120" patternUnits="userSpaceOnUse">{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 47) % 120} cy={(i * 71) % 120} r={0.9} fill={K} opacity={0.25} />)}</pattern></defs>
        <rect width={W} height={H} fill={C} />
        <rect x={1180} width={740} height={H} fill={Y} /><path d="M0 1080V810A270 270 0 0 1 270 1080Z" fill={B} /><path d="M270 1080A150 150 0 0 1 570 1080Z" fill={R} />
        <g transform={`translate(1680 220) rotate(${t * 180})`}><path d="M-150 0A150 150 0 0 1 150 0Z" fill={B} /><path d="M150 0A150 150 0 0 1 -150 0Z" fill={C} /></g>
        <rect x={1560} y={840} width={360} height={240} fill="url(#ln)" />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${120 + i * 110} 130)`}><circle r={40} fill={[R, K, Y, B][i]} /><path d={`M0 0L${Math.cos(pv(i)) * 40} ${Math.sin(pv(i)) * 40}`} stroke={C} strokeWidth={9} /></g>)}
        <path d="M0 236H620" stroke={K} strokeWidth={13} />
        {/* sampul */}
        <g transform={`translate(${1230 + q * 26 + (hit ? 12 : 0)} 560) rotate(${q * 5})`}>
          <rect x={-390} y={-280} width={780} height={560} fill={K} transform="translate(26 30)" /><rect x={-390} y={-280} width={780} height={560} fill="#fffaf0" /><path d="M-390 280L0 -10L-390 -280Z" fill="#e4dac4" /><path d="M390 280L0 -10L390 -280Z" fill="#d5c9b0" /><path d="M-390 -280H390L0 40Z" fill={C} stroke={K} strokeWidth={9} strokeLinejoin="round" /><rect x={-390} y={-280} width={780} height={560} fill="none" stroke={K} strokeWidth={13} />
          {[[226, R], [172, C], [118, B], [66, Y]].map(([r, c], i) => <circle key={i} r={+r * (1 + (hit ? Math.max(0, q) * 0.12 * (i + 1) * 0.4 : 0) + 0.015 * wave(t, 2, i * 0.15))} fill={String(c)} stroke={K} strokeWidth={9} />)}
        </g>
        {/* gelombang hentaman */}
        {hit && [0, 1, 2].map((i) => { const u = Math.min(1, (t - T0) / 0.16 - i * 0.2); return u > 0 && u < 1 ? <circle key={i} cx={1230} cy={560} r={240 + u * 420} fill="none" stroke={i % 2 ? R : K} strokeWidth={24 * (1 - u)} /> : null; })}
        {/* tombak: hujung tertanam di pusat */}
        <g transform={`translate(${1232 + sx + (hit ? q * 10 : 0)} 560) rotate(${hit ? q * 1.6 : 0})`}>
          <g opacity={0.2} transform="translate(20 34)"><rect x={-1120} y={-14} width={960} height={28} fill={K} /></g>
          <rect x={-1120} y={-15} width={980} height={30} fill={K} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-1040 + i * 60} y={-15} width={30} height={30} fill={i % 2 ? Y : R} />)}
          <path d="M-1120 -15L-1200 -80H-1080L-1000 -15ZM-1120 15L-1200 80H-1080L-1000 15Z" fill={R} stroke={K} strokeWidth={8} strokeLinejoin="round" />
          {!hit && !(t > 0.74 && t < 0.78) ? <path d="M0 0L-170 -78L-128 -15H-150V15H-128L-170 78Z" fill={R} stroke={K} strokeWidth={9} strokeLinejoin="round" /> : <path d="M-34 -16L-170 -78L-128 -15H-150V15H-128L-170 78L-34 16Z" fill={R} stroke={K} strokeWidth={9} strokeLinejoin="round" />}
        </g>
        {fly > 0 && fly < 1 && [-150, -90, 90, 150].map((y, i) => <rect key={y} x={1232 + sx - 1000 - i * 70} y={560 + y} width={360} height={11} fill={K} opacity={0.6} />)}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
