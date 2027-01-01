import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);

export const X0573DrumRank: React.FC = () => {
  const t = useT(), R = '#d8281f', K = '#1c1418', C = '#f2e2c4', HZ = 470, N = 9, D = ar(N, (i) => i).reverse();
  return (
    <Svg bg={C}>
      {ar(18, (i) => { const k = 0.5 + 0.5 * wave(t, 2, i / 9); return <path key={i} d={poly([[960, HZ], ...[0, 0.5].map((q) => { const a = Math.PI + ((i + q) / 18) * Math.PI; return [960 + Math.cos(a) * 1500, HZ + Math.sin(a) * 1500]; })])} fill={R} opacity={f1(0.12 + 0.2 * k)} />; })}<circle cx={960} cy={HZ} r={f1(150 + 8 * wave(t, 8))} fill={R} /><path d={`M0 ${HZ}H1920V1080H0Z`} fill={K} />{ar(8, (i) => <path key={i} d={poly([[960, HZ], [-900 + i * 520, 1090], [-680 + i * 520, 1090]])} fill={R} opacity={0.28} />)}
      <path d={`M0 ${HZ}V${HZ - 60}H120V${HZ - 110}H210V${HZ - 40}H330V${HZ - 84}H420V${HZ}ZM1920 ${HZ}V${HZ - 70}H1810V${HZ - 130}H1700V${HZ - 50}H1590V${HZ - 90}H1490V${HZ}Z`} fill={K} />{[[190, 90, 1.2, 0], [1730, 90, -1.2, 0.5]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${f1(x + wave(t, 1, p) * 20)} ${y}) scale(${s} 1.2)`}><path d="M-120 30H110A34 34 0 0 0 70 -14A50 50 0 0 0 -24 -34A44 44 0 0 0 -96 -10A24 24 0 0 0 -120 30Z" fill={K} /><path d="M-100 14H60" stroke={C} strokeWidth={6} /></g>)}
      {D.map((i) => { const z = 1 / (1 + i * 0.52), s = z * 1.15, y = HZ + 560 * z - 60 * z; return [-1, 1].map((f) => { const x = 960 + f * (130 * z + 640 * z), u = mod(t * 4 - i * 0.1 - (f > 0 ? 0.5 : 0)), up = u < 0.1 ? 0 : Math.sin(Math.PI * ss(0, 1, (u - 0.1) / 0.9)), h = Math.exp(-u * 9) * ss(0, 0.05, u), b = h * 0.06; return <g key={i + '' + f} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s * (1 + b))} ${f1(s * (1 - b * 1.4))})`}>
        <path d="M-190 84L-120 20H120L190 84H130L90 50H-90L-130 84Z" fill={C} /><path d="M-170 -150C-214 -90 -214 -10 -160 50H160C214 -10 214 -90 170 -150Z" fill={R} /><path d="M40 -150C80 -90 80 -10 40 50H160C214 -10 214 -90 170 -150Z" fill="#8f1610" /><path d="M-204 -90H204L208 -62H-208ZM-196 4H196L182 30H-182Z" fill={C} />{[-110, 0, 110].map((q) => <path key={q} d={`M${q} -58L${q + 28} -28L${q} 0L${q - 28} -28Z`} fill={K} />)}<ellipse cy={-152} rx={176} ry={42} fill={K} /><ellipse cy={-156} rx={160} ry={34} fill={C} /><ellipse cy={-156} rx={f1(60 + 90 * (1 - Math.exp(-u * 5)))} ry={f1(13 + 19 * (1 - Math.exp(-u * 5)))} fill="none" stroke={R} strokeWidth={f1(10 * h + 2)} opacity={f1(h + 0.1)} />
        {[-1, 1].map((q) => <g key={q} transform={`translate(${q * 190} ${f1(-300 - up * 50)}) rotate(${f1(q * (38 - up * 34))})`}><path d="M-9 -60H9V150H-9Z" fill={q > 0 ? K : C} stroke={q > 0 ? C : K} strokeWidth={4} /><circle cy={156} r={20} fill={R} stroke={C} strokeWidth={4} /></g>)}
        {ar(5, (q) => { const a = -Math.PI * (0.18 + q * 0.16), l = 60 * (1 - h); return <path key={q} d={`M${f1(Math.cos(a) * (150 + l))} ${f1(-170 + Math.sin(a) * (90 + l))}l${f1(Math.cos(a) * 44)} ${f1(Math.sin(a) * 44)}`} stroke={R} strokeWidth={12} opacity={f1(h)} />; })}</g>; }); })}
      <rect x={20} y={20} width={1880} height={1040} fill="none" stroke={K} strokeWidth={14} />
    </Svg>
  );
};
