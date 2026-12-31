import React from 'react';
import {f1, H, Lg, mulberry32, pol, poly, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Lantai cosmatesque: pita marmar putih meliliti cakera porfiri; tesera mengalir sepanjang pita, cakera berpusing. */
const CX = [330, 750, 1170, 1590], CY = 560, R = 168, B = 34;
const COL = ['#7c2434', '#1f6a4c', '#d9a441', '#26495e'];
/** Pita berombak: gelombang atas/bawah silih ganti di sekeliling cakera. */
const band = (s: number, k: number): [number, number, number] => {
  // s dalam 0..1 merentas satu cakera (420px) — separuh lengkok bulatan
  const i = Math.floor(s), u = s - i, a = Math.PI * (1 - u), up = (i % 2 === 0 ? 1 : -1) * k, r = R + 42;
  const x = 330 + i * 420 + r * Math.cos(a), y = CY - up * r * Math.sin(a) * 1.0;
  return [x, y, Math.atan2(-up * Math.cos(a), Math.sin(a) ) ];
};
export const K404CosmatiRibbon: React.FC = () => {
  const t = useT(), r = mulberry32(9);
  const vein = times(26, () => { const x = r() * W, y = r() * H, a = r() * 3; return `M${f1(x)} ${f1(y)}q${f1(90 * Math.cos(a))} ${f1(60 * Math.sin(a))} ${f1(190 * Math.cos(a + 0.3))} ${f1(170 * Math.sin(a + 0.4))}`; }).join('');
  const N = 22, ribbon = (k: number) => times(6 * N, (n) => {
    const s = (n + t * 4) / N - 1, [x, y, a] = band(s, k), q = 12.5;
    return <g key={n} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((a * 180) / Math.PI)})`}><path d={`M${-q} 0L0 ${-q}L${q} 0L0 ${q}Z`} fill={COL[n % 2 ? 0 : 1]} /><path d={`M${-q} -1L${-q} ${-q}L-1 ${-q}ZM${q} 1L${q} ${q}L1 ${q}Z`} fill={COL[2]} /></g>;
  });
  const line = (k: number) => 'M' + times(181, (i) => { const [x, y] = band(-1 + (i / 180) * 6, k); return `${f1(x)} ${f1(y)}`; }).join('L');
  return (
    <Svg bg="#e9e4da">
      <defs>
        <Lg id="mar" x2={1} s={[[0, '#f7f4ee'], [0.5, '#e4ded2'], [1, '#f1ece2']]} />
        <Rg id="por" cx={0.4} cy={0.35} r={0.75} s={[[0, '#9c3a48'], [0.6, '#6f1f2e'], [1, '#4a121d']]} /><Rg id="grn" cx={0.4} cy={0.35} r={0.75} s={[[0, '#3f8f6c'], [0.6, '#1d5a42'], [1, '#0f3a2a']]} />
        <Lg id="gl" x2={1} y2={1} s={[[0, '#ffffff', 0], [0.5, '#ffffff', 0.55], [1, '#ffffff', 0]]} />
        <clipPath id="fl"><rect width={W} height={H} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#mar)" /><path d={vein} stroke="#b9b0a0" strokeWidth={2.2} fill="none" opacity={0.5} />
      {[[0, 238], [882, 198]].map(([y, h], i) => <g key={i}>{times(14, (k) => <rect key={k} x={k * 140 + 4} y={y + 4} width={132} height={h - 8} fill={['#ded6c6', '#f4f0e8', '#d5cbb8'][(k + i) % 3]} />)}</g>)}
      {[262, 858].map((y) => <g key={y}><rect y={y - 26} width={W} height={52} fill="#5d1a28" />{times(41, (k) => { const x = k * 48 - 24 + (y < 500 ? 1 : -1) * mod1(t * 2) * 48; return <path key={k} d={`M${f1(x)} ${y - 20}l20 20l-20 20l-20 -20z`} fill={k % 1 ? COL[1] : '#e9c26a'} />; })}<path d={`M0 ${y - 26}H${W}M0 ${y + 26}H${W}`} stroke="#fbf8f1" strokeWidth={8} /></g>)}
      <g clipPath="url(#fl)">
        {CX.map((x, i) => (
          <g key={x}>
            <g transform={`translate(${x} ${CY}) rotate(${f1((i % 2 ? -1 : 1) * t * 360 / 12)})`}>
              {times(24, (k) => { const a = (k / 24) * TAU, b = ((k + 1) / 24) * TAU, m = (a + b) / 2; return <g key={k}><path d={poly([pol(R, a), pol(R, b), pol(112, m)])} fill={COL[k % 2 ? 2 : 3]} /><path d={poly([pol(110, a - TAU / 48), pol(110, m), pol(R - 2, a)])} fill="#f6f1e6" /></g>; })}
              <circle r={R} fill="none" stroke="#fbf8f1" strokeWidth={9} />
            </g>
            <circle cx={x} cy={CY} r={108} fill={i % 2 ? 'url(#grn)' : 'url(#por)'} stroke="#fbf8f1" strokeWidth={8} />
            {times(40, (k) => { const q = mulberry32(k + i * 77), a = q() * TAU, d = Math.sqrt(q()) * 98; return <circle key={k} cx={f1(x + d * Math.cos(a))} cy={f1(CY + d * Math.sin(a))} r={1.4 + q() * 2.4} fill={i % 2 ? '#9fd3b8' : '#e6b3b0'} opacity={0.5} />; })}
          </g>
        ))}
        {[-1, 1].map((k) => <g key={k}><path d={line(k)} fill="none" stroke="#6b6152" strokeOpacity={0.28} strokeWidth={B * 2 + 4} /><path d={line(k)} fill="none" stroke="#fbf8f1" strokeWidth={B * 2 - 8} /><path d={line(k)} fill="none" stroke="#efe6d2" strokeWidth={B * 2 - 26} />{ribbon(k)}</g>)}
        {times(5, (k) => { const x = 120 + k * 420; return <g key={k}><circle cx={x} cy={CY} r={34} fill="#fbf8f1" /><circle cx={x} cy={CY} r={26} fill={COL[(k + 2) % 4]} /><path transform={`translate(${x} ${CY}) rotate(${45 * wave(t, 1)})`} d="M-10 -10h20v20h-20z" fill="#f6f1e6" /></g>; })}
      </g>
      <path transform={`translate(${f1(-900 + mod1(t) * 3700)} 0)`} d={`M0 0H260L-180 ${H}H-440Z`} fill="url(#gl)" opacity={0.6} />
      <Vig c="#3a2c1c" o={0.34} />
    </Svg>
  );
};
const mod1 = (x: number) => ((x % 1) + 1) % 1;
