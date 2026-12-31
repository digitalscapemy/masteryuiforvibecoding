import React from 'react';
import {f1, H, Lg, mix, mod, mulberry32, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Slipware berbulu: gelang slip krim mengalir dari pusat ke tepi, ditarik jarum pada jejari berselang (masuk/keluar) jadi corak bulu. */
const CX = 1270, CY = 540, R = 430, SP = 16;
const cusp = (a: number, rot: number) => { const q = mod(((a - rot) / TAU) * SP, SP), x = q % 1, s = Math.floor(q) % 2 ? 1 : -1; return s * Math.pow(1 - Math.abs(x - 0.5) * 2, 5); };
const ring = (rad: number, rot: number, A: number) => 'M' + times(240, (i) => { const a = (i / 240) * TAU, q = Math.max(4, rad + A * cusp(a, rot) * Math.min(1, rad / 160) * Math.min(1, (R - rad) / 60 + 0.25)); return `${f1(CX + q * Math.cos(a))} ${f1(CY + q * Math.sin(a))}`; }).join('L') + 'Z';
export const K428FeatheredSlipware: React.FC = () => {
  const t = useT(), rot = (t * TAU * 2) / SP * 1, r = mulberry32(3), N = 13;
  const A = 50 + 10 * wave(t, 1);
  const rs = times(N, (k) => mod(k / N + (t * 3) / N) * R).sort((a, b) => b - a);
  const na = -0.42, tip = [CX + 372 * Math.cos(na), CY + 372 * Math.sin(na) + 5 * wave(t, 2)];
  return (
    <Svg bg="#c9b08a">
      <defs>
        <Lg id="tb" x2={1} s={[[0, '#e4d2b2'], [1, '#b0946a']]} /><Rg id="pt" cx={0.42} cy={0.38} r={0.62} s={[[0, '#7a3a1b'], [0.75, '#5b2812'], [1, '#3c180a']]} />
        <Rg id="rim" cx={0.5} cy={0.5} r={0.5} s={[[0.84, '#4a1f0d'], [0.9, '#8a4522'], [0.95, '#6d3317'], [1, '#38160a']]} /><clipPath id="pl"><circle cx={CX} cy={CY} r={R - 4} /></clipPath>
        <Rg id="gz" cx={0.34} cy={0.28} r={0.5} s={[[0, '#ffffff', 0.5], [0.3, '#ffffff', 0.14], [1, '#ffffff', 0]]} /><Lg id="hd" s={[[0, '#d9a566'], [1, '#8f5a30']]} />
      </defs>
      <rect width={W} height={H} fill="url(#tb)" />
      <path d={times(22, () => { const y = r() * H; return `M0 ${f1(y)}C500 ${f1(y + r() * 40 - 20)} 1300 ${f1(y - r() * 30)} ${W} ${f1(y + r() * 30)}`; }).join('')} stroke="#8a6b40" strokeOpacity={0.24} strokeWidth={3} fill="none" />
      {times(60, (i) => { const x = 60 + r() * 900, y = r() * H; return x > 760 && Math.abs(y - 540) < 380 ? null : <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(1.5 + r() * 6)} fill={i % 3 ? '#5b2812' : '#f2e2c0'} opacity={0.35} />; })}
      <ellipse cx={CX + 26} cy={CY + 40} rx={R + 92} ry={R + 84} fill="#4a2c10" opacity={0.3} />
      <circle cx={CX} cy={CY} r={R + 66} fill="url(#rim)" /><circle cx={CX} cy={CY} r={R} fill="url(#pt)" />
      <g clipPath="url(#pl)">
        {rs.map((q, k) => { const e = Math.min(1, q / 40) * Math.min(1, (R - q) / 24); return <g key={k} fill="none" strokeLinejoin="round"><path d={ring(q + 2, rot, A)} stroke="#2c1007" strokeOpacity={0.4 * e} strokeWidth={17} transform="translate(2 4)" /><path d={ring(q, rot, A)} stroke={mix('#f3dfb4', '#e8c98c', q / R)} strokeWidth={f1(14 * Math.min(1, q / 40))} strokeOpacity={e} /><path d={ring(q - 3, rot, A)} stroke="#fffbea" strokeWidth={3} strokeOpacity={0.6 * e} /></g>; })}
        <circle cx={CX} cy={CY} r={18} fill="#f3dfb4" />
      </g>
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#2c1007" strokeWidth={5} opacity={0.6} />
      {/* titik krim pada bibir berputar bersama pinggan */}
      {times(48, (i) => { const a = (i / 48) * TAU + rot; return <circle key={i} cx={(CX + (R + 34) * Math.cos(a)).toFixed(2)} cy={(CY + (R + 34) * Math.sin(a)).toFixed(2)} r={8} fill="#f3dfb4" />; })}
      <circle cx={CX} cy={CY} r={R + 60} fill="url(#gz)" />
      {/* jarum bulu */}
      <g transform={`translate(${f1(tip[0])} ${f1(tip[1])}) rotate(${f1(-38 + 2 * wave(t, 1))})`}><path d="M10 26L330 60" stroke="#2c1007" strokeOpacity={0.3} strokeWidth={22} strokeLinecap="round" /><path d="M0 0L150 -6V6Z" fill="#c9ccd2" /><path d="M140 -8h34v16h-34z" fill="#e0b15a" /><rect x={170} y={-17} width={300} height={34} rx={17} fill="url(#hd)" /><path d="M190 -8H450" stroke="#ffe6b8" strokeOpacity={0.6} strokeWidth={5} strokeLinecap="round" /></g>
      <Vig c="#2c1507" o={0.4} />
    </Svg>
  );
};
