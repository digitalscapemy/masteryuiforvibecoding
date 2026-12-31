import React from 'react';
import {f1, H, Lg, mulberry32, pol, poly, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Dulang loyang dilihat condong: ukiran geometri berputar satu simetri, jalur kilau kekal ikut arah lampu. */
const CX = 1230, CY = 560, K = 0.62, R = 520;
const G1 = '#5b3a0c', G2 = '#ffe9a8';
export const K449BrassTrayMedallion: React.FC = () => {
  const t = useT(), a0 = (t * 360) / 8, r = mulberry32(8);
  const eng = (d: string, w = 5) => <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={G2} strokeOpacity={0.75} strokeWidth={w} transform="scale(0.989)" /><path d={d} stroke={G1} strokeWidth={w} /></g>;
  const star = (n: number, r1: number, r2: number, o = 0) => poly(times(n * 2, (i) => pol(i % 2 ? r2 : r1, ((i + o) / (n * 2)) * TAU)));
  return (
    <Svg bg="#1b1410">
      <defs>
        <Lg id="bg" x2={1} s={[[0, '#3b2a20'], [0.5, '#231812'], [1, '#120b08']]} /><Rg id="br" cx={0.42} cy={0.36} r={0.75} s={[[0, '#f6d987'], [0.35, '#d9a944'], [0.75, '#a87724'], [1, '#6e4a12']]} /><Rg id="rim" s={[[0.86, '#7d5616'], [0.91, '#f3d27a'], [0.95, '#c08d30'], [1, '#5e3e0e']]} />
        <Rg id="lt" s={[[0, '#ffcf87', 0.32], [1, '#ffcf87', 0]]} /><clipPath id="tr"><circle r={R - 46} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><circle cx={900} cy={120} r={900} fill="url(#lt)" opacity={0.85 + 0.1 * wave(t, 2)} />
      {/* kain meja berjalur */}
      <path d={`M0 700L${W} 560V${H}H0Z`} fill="#4a1e22" /><path d={times(9, (i) => `M0 ${730 + i * 46}L${W} ${590 + i * 60}`).join('')} stroke="#7c3a34" strokeWidth={5} opacity={0.45} />
      <ellipse cx={CX + 20} cy={CY + 78} rx={R + 40} ry={(R + 24) * K} fill="#060302" opacity={0.6} />
      <g transform={`translate(${CX} ${CY + 16}) scale(1 ${K})`}><circle r={R} fill="#5e3e0e" /></g>
      <g transform={`translate(${CX} ${CY}) scale(1 ${K})`}>
        <circle r={R} fill="url(#rim)" /><circle r={R - 46} fill="url(#br)" />
        <g transform={`rotate(${a0.toFixed(3)})`}>
          {times(64, (i) => { const [x, y] = pol(R - 23, (i / 64) * TAU); return <circle key={i} cx={f1(x)} cy={f1(y)} r={9} fill={i % 2 ? '#7d5616' : '#f8df95'} stroke={G1} strokeWidth={1.6} />; })}
          {eng(times(32, (i) => { const a = pol(R - 58, (i / 32) * TAU), b = pol(R - 118, ((i + 0.5) / 32) * TAU), c = pol(R - 58, ((i + 1) / 32) * TAU); return `M${f1(a[0])} ${f1(a[1])}Q${f1(b[0])} ${f1(b[1])} ${f1(c[0])} ${f1(c[1])}`; }).join(''))}
          {[R - 116, R - 128, 226, 214].map((q) => <g key={q}>{eng(`M${q} 0A${q} ${q} 0 1 1 ${-q} 0A${q} ${q} 0 1 1 ${q} 0Z`, 3.4)}</g>)}
          {times(16, (i) => <g key={i} transform={`rotate(${i * 22.5})`}><path d="M0 -238C-34 -276 -30 -332 0 -376C30 -332 34 -276 0 -238Z" fill={i % 2 ? '#8a5f1a' : '#c4923a'} opacity={0.75} />{eng('M0 -238C-34 -276 -30 -332 0 -376C30 -332 34 -276 0 -238ZM0 -262V-344M0 -286l-12 -14M0 -286l12 -14M0 -310l-9 -12M0 -310l9 -12')}</g>)}
          <path d={star(16, 206, 150)} fill="#8a5f1a" opacity={0.7} />{eng(star(16, 206, 150))}{eng(star(8, 176, 92, 1), 4)}{eng(star(8, 176, 92, 0) , 3)}<path d={star(8, 92, 56)} fill="#f8df95" />{eng(star(8, 92, 56))}{eng(star(8, 44, 22, 1), 4)}
        </g>
        {/* kilau anisotropik kekal pada arah lampu */}
        <g clipPath="url(#tr)">{[[-62, 13], [118, 12], [-28, 6], [152, 6], [-100, 7], [80, 6]].map(([a, w], i) => { const v = a + 5 * wave(t, 1, i * 0.2); return <g key={i}>{times(5, (k) => { const f = (k + 1) / 5, m = (v * Math.PI) / 180, A = pol(R, m - (w * f * Math.PI) / 180), B = pol(R, m + (w * f * Math.PI) / 180); return <path key={k} d={`M0 0L${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}Z`} fill="#fff6d4" opacity={0.085 + 0.02 * wave(t, 2, i * 0.3)} />; })}</g>; })}</g>
        <path d={`M${pol(R - 6, -2.5).map(f1).join(' ')}A${R - 6} ${R - 6} 0 0 1 ${pol(R - 6, -0.9).map(f1).join(' ')}`} stroke="#fffbe6" strokeWidth={7} strokeOpacity={0.85} fill="none" strokeLinecap="round" />
      </g>
      {times(14, (i) => { const a = r() * TAU, d = r() * 440, x = CX + d * Math.cos(a), y = CY + d * K * Math.sin(a), s = Math.max(0, wave(t, 1 + (i % 3), r())) ** 6 * 16; return <path key={i} d={`M${f1(x - s)} ${f1(y)}L${f1(x)} ${f1(y - 2)}L${f1(x + s)} ${f1(y)}L${f1(x)} ${f1(y + 2)}ZM${f1(x)} ${f1(y - s)}L${f1(x + 2)} ${f1(y)}L${f1(x)} ${f1(y + s)}L${f1(x - 2)} ${f1(y)}Z`} fill="#fffdf0" />; })}
      <Vig c="#050302" o={0.55} />
    </Svg>
  );
};
