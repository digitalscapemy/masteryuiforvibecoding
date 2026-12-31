import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph 2 tinta (biru + merah jambu fluoresen): bola salji bergolek melekatkan wang kertas, membesar setiap pusingan. */
const PK = '#ff4d8b', BL = '#2a4fd0', PA = '#f7f1e3', r = mulberry32(27);
const GR = Array.from({length: 520}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 1.8}));
const A0 = 17, SL = Math.tan((A0 * Math.PI) / 180), P = 1920;
const TREES = Array.from({length: 8}, (_, i) => ({x: i * 240 + r() * 90, s: 0.7 + r() * 0.8, k: r() > 0.5}));
const NOTE = Array.from({length: 13}, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.6) / 13) * 0.86; return {x: Math.cos(a) * q, y: Math.sin(a) * q, a: r() * 360}; });
const Note: React.FC<{s: number}> = ({s}) => <g transform={`scale(${s})`}><rect x={-60} y={-32} width={120} height={64} fill={PA} /><rect x={-60} y={-32} width={120} height={64} fill={PK} transform="translate(5 4)" opacity={0.9} /><rect x={-50} y={-23} width={100} height={46} fill="none" stroke={BL} strokeWidth={5} /><circle r={14} fill="none" stroke={BL} strokeWidth={5} /><path d="M-40 -13v26M40 -13v26" stroke={BL} strokeWidth={5} /></g>;

export const W113SnowballNotes: React.FC = () => {
  const t = useT(), gx = t * P, R = 196 + 88 * (t < 0.86 ? t / 0.86 : 1 - (1 - Math.cos(Math.PI * ((t - 0.86) / 0.14))) / 2), rot = t * 360 * 2;
  const X = 1180, gy = (x: number) => 520 + x * SL, nx = Math.sin((A0 * Math.PI) / 180), ny = -Math.cos((A0 * Math.PI) / 180), cx = X + nx * R, cy = gy(X) + ny * R;
  const burst = Math.exp(-(((t - 0.9) / 0.04) ** 2));
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="h1" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="8" cy="8" r="4.2" fill={PK} /></pattern>
          <pattern id="h2" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><circle cx="6.5" cy="6.5" r="3.6" fill={BL} /></pattern>
          <pattern id="h3" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6" cy="6" r="2" fill={BL} /></pattern>
          <clipPath id="b"><circle r={R} /></clipPath>
        </defs>
        <circle cx={330} cy={270} r={150} fill={PK} /><circle cx={338} cy={277} r={196} fill="none" stroke={PK} strokeWidth={8} strokeDasharray="4 26" strokeLinecap="round" transform={`rotate(${t * 60} 338 277)`} />
        <path d="M0 560L210 380L360 500L560 300L760 520L960 380L1200 620L1450 470L1700 700L1920 600V1080H0Z" fill="url(#h3)" /><path d="M560 300L500 354L546 372L580 350L616 392L640 388Z M210 380L160 422L206 420L236 440L262 422Z M960 380L916 424L968 420L1000 448L1020 440Z" fill={PA} />
        {[0, 1].map((k) => TREES.map((q, i) => { const x = q.x - ((gx * 0.5) % (P / 1)) + k * P; const X2 = ((q.x + k * P - gx * 1) % (2 * P) + 2 * P) % (2 * P) - 200; void x; return X2 < W + 160 ? <g key={`${k}${i}`} transform={`translate(${X2} ${gy(X2) + 8}) scale(${q.s})`}><rect x={-9} y={-40} width={18} height={44} fill={BL} />{[0, 1, 2].map((j) => <path key={j} d={`M${-78 + j * 17} ${-34 - j * 62}L0 ${-140 - j * 56}L${78 - j * 17} ${-34 - j * 62}Z`} fill={q.k ? BL : 'url(#h2)'} stroke={BL} strokeWidth={4} />)}<path d="M-18 -218L0 -252L18 -218L4 -226Z" fill={PA} /></g> : null; }))}
        <path d={`M-20 ${gy(-20)}L1940 ${gy(1940)}V1100H-20Z`} fill={PA} /><path d={`M-20 ${gy(-20)}L1940 ${gy(1940)}`} stroke={BL} strokeWidth={9} />
        <g>{Array.from({length: 28}, (_, i) => { const x = (((i * 137 - gx) % P) + P) % P, d = 40 + ((i * 71) % 330); return <path key={i} d={`M${x} ${gy(x) + d}l${60 + (i % 4) * 26} ${(60 + (i % 4) * 26) * SL}`} stroke={i % 3 ? BL : PK} strokeWidth={6} strokeLinecap="round" opacity={0.75 * Math.min(1, Math.min(x, P - x - 120) / 90)} />; })}</g>
        <path d={`M-20 ${gy(-20) + 4}L${X} ${gy(X) + 4}L${X} ${gy(X) + 34}L-20 ${gy(-20) + 26}Z`} fill="url(#h2)" /><path d={`M${X - 180} ${gy(X - 180) + 8}L${X + 210} ${gy(X + 210) + 8}L${X + 60} ${gy(X + 60) + 58}L${X - 190} ${gy(X - 190) + 48}Z`} fill={BL} opacity={0.85} />
        {/* garisan laju */}
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 5 + i * 0.37) % 1; return <path key={i} d={`M${cx - R - 40 - u * 260} ${cy - R * 0.75 + i * R * 0.27 - u * 80}l${-150 * Math.sin(Math.PI * u)} ${-150 * SL * Math.sin(Math.PI * u)}`} stroke={i % 2 ? PK : BL} strokeWidth={9} strokeLinecap="round" />; })}
        {/* wang tersedut */}
        {Array.from({length: 6}, (_, i) => { const u = (t * 2 + i / 6) % 1, x = X + 640 - u * (640 - R * 0.55), y = gy(X + 640 - u * 640) - 26 - Math.sin(Math.PI * u) * (90 + (i % 3) * 60); return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 300 + i * 50}) scale(${Math.min(1, u * 6)})`}><Note s={0.8} /></g>; })}
        <g transform={`translate(${cx} ${cy})`}>
          <circle r={R} fill={PA} /><g clipPath="url(#b)"><circle cx={R * 0.42} cy={R * 0.42} r={R * 1.2} fill="none" /><path d={`M${-R} ${R}A${R * 1.5} ${R * 1.5} 0 0 0 ${R} ${-R}V${R}Z`} fill="url(#h3)" />
            <g transform={`rotate(${rot})`}>{NOTE.map((n, i) => { const s = Math.min(1, Math.max(0, (t - i * 0.055) * 14)) * (1 - Math.min(1, Math.max(0, (t - 0.87) / 0.1))); return <g key={i} transform={`translate(${n.x * R} ${n.y * R}) rotate(${n.a}) scale(${s})`}><Note s={1.05} /></g>; })}
              {[20, 110, 200, 290].map((a) => <path key={a} d={`M${R * 0.6} -20q40 20 10 54`} stroke={BL} strokeWidth={6} fill="none" strokeLinecap="round" transform={`rotate(${a})`} />)}</g></g>
          <circle r={R} fill="none" stroke={BL} strokeWidth={11} /><path d={`M${-R * 0.8} ${-R * 0.2}A${R * 0.83} ${R * 0.83} 0 0 1 ${-R * 0.1} ${-R * 0.82}`} stroke={PK} strokeWidth={12} fill="none" strokeLinecap="round" transform="translate(6 5)" />
        </g>
        {NOTE.map((n, i) => { const u = Math.min(1, Math.max(0, (t - 0.86) / 0.13)); return u > 0 && u < 1 ? <g key={i} transform={`translate(${cx + Math.cos(i * 2.4) * R * (0.6 + u * 1.7)} ${cy + Math.sin(i * 2.4) * R * (0.6 + u * 1.5)}) rotate(${u * 280 + n.a}) scale(${(1 - u) * Math.min(1, u * 9)})`}><Note s={1} /></g> : null; })}
        {Array.from({length: 22}, (_, i) => { const u = (t * 4 + i / 22) % 1; return <circle key={i} cx={X - 60 - u * (180 + (i % 5) * 40)} cy={gy(X - 60 - u * 200) - Math.sin(Math.PI * u) * (60 + (i % 4) * 44)} r={(7 + (i % 3) * 6) * (1 - u) * Math.min(1, u * 8)} fill={i % 3 ? PA : PK} stroke={BL} strokeWidth={4} />; })}
        <circle cx={cx} cy={cy} r={R * (1 + burst * 0.16)} fill="none" stroke={PK} strokeWidth={16 * burst} />
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={i % 2 ? PA : BL} opacity={i % 2 ? 0.6 : 0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};
