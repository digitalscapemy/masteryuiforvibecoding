import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Telaga bertangga simetri dari atas (selari): paras air naik dan surut mendedah tingkat tangga segi tiga. */
const LV = 9, CX = 960, CY = 540, r = mulberry32(18);
const HX = (k: number) => 1120 - k * 98, HY = (k: number) => 720 - k * 72; // separuh lebar tingkat k
const N = Array.from({length: 400}, () => r());
const sh = (h: string, k: number) => `rgb(${[1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k)))).join(',')})`;
export const F336StepWell: React.FC = () => {
  const t = useT();
  const s = 0.5 - 0.5 * Math.cos(TAU * t), lvl = 7.35 - 3.6 * s; // tingkat yang ditenggelami: lebih kecil = air tinggi
  const wx = HX(lvl), wy = HY(lvl);
  /** Satu sisi: tingkat k, tangga berpasangan (bentuk V) berulang sepanjang tebing. */
  const side = (k: number, horiz: boolean, sg: number) => {
    const L = horiz ? HX(k) : HY(k), D0 = horiz ? HY(k) : HX(k), D1 = horiz ? HY(k + 1) : HX(k + 1), n = Math.max(2, Math.round(L / (horiz ? 118 : 100))), w = (2 * L) / n, dep = D0 - D1, lit = horiz ? (sg > 0 ? 1.06 : 0.8) : sg > 0 ? 0.68 : 0.95;
    const P = (a: number, d: number) => (horiz ? `${(CX + a).toFixed(1)} ${(CY + sg * d).toFixed(1)}` : `${(CX + sg * d).toFixed(1)} ${(CY + a).toFixed(1)}`);
    return Array.from({length: n}, (_, i) => {
      const a0 = -L + i * w, am = a0 + w / 2, a1 = a0 + w, j = 0.95 + N[(k * 31 + i * 7 + (horiz ? 0 : 90) + (sg > 0 ? 170 : 0)) % 400] * 0.1, st = 5;
      return <g key={`${k}${horiz}${sg}${i}`}>
        <path d={`M${P(a0, D0)}L${P(a1, D0)}L${P(a1, D1)}L${P(a0, D1)}Z`} fill={sh('#c98f52', lit * j * 0.72)} />
        <path d={`M${P(a0, D0)}L${P(am, D0)}L${P(am, D1 + dep * 0.12)}Z`} fill={sh('#f0c07a', lit * j * 1.02)} /><path d={`M${P(am, D0)}L${P(a1, D0)}L${P(am, D1 + dep * 0.12)}Z`} fill={sh('#e0a65e', lit * j * 0.84)} />
        {Array.from({length: st}, (_, q) => { const u = (q + 1) / (st + 1); return <React.Fragment key={q}><path d={`M${P(a0 + (w / 2) * u, D0 - dep * 0.88 * u)}L${P(am, D0 - dep * 0.88 * u)}`} stroke={sh('#8a5427', lit)} strokeWidth={2.6} /><path d={`M${P(a1 - (w / 2) * u, D0 - dep * 0.88 * u)}L${P(am, D0 - dep * 0.88 * u)}`} stroke={sh('#7a4720', lit)} strokeWidth={2.6} /></React.Fragment>; })}
        <path d={`M${P(a0, D0)}L${P(a1, D0)}`} stroke={sh('#ffe0a4', Math.min(1, lit + 0.12))} strokeWidth={7} /><path d={`M${P(a0, D1 + dep * 0.1)}L${P(a1, D1 + dep * 0.1)}`} stroke={sh('#5e3517', lit)} strokeWidth={5} opacity={0.55} />
      </g>;
    });
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#8a5427'}}>
      <defs>
        <radialGradient id="wt" cx="0.42" cy="0.36" r="0.75"><stop offset="0" stopColor="#7fe0cf" /><stop offset="0.45" stopColor="#2aa39f" /><stop offset="1" stopColor="#0b5560" /></radialGradient>
        <linearGradient id="sun" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#ffeec0" stopOpacity="0.22" /><stop offset="0.55" stopColor="#ffeec0" stopOpacity="0" /><stop offset="1" stopColor="#2a1406" stopOpacity="0.42" /></linearGradient>
        <clipPath id="w"><rect x={CX - wx} y={CY - wy} width={wx * 2} height={wy * 2} rx={6} /></clipPath>
      </defs>
      {Array.from({length: LV}, (_, k) => <g key={k}>
        {[-1, 1].map((sg) => <g key={sg} clipPath={`url(#h${k}${sg > 0 ? 1 : 0})`}>{side(k, true, sg)}</g>)}{[-1, 1].map((sg) => <g key={sg} clipPath={`url(#v${k}${sg > 0 ? 1 : 0})`}>{side(k, false, sg)}</g>)}
        <defs>{[-1, 1].map((sg) => <React.Fragment key={sg}><clipPath id={`h${k}${sg > 0 ? 1 : 0}`}><path d={`M${CX - HX(k)} ${CY + sg * HY(k)}H${CX + HX(k)}L${CX + HX(k + 1)} ${CY + sg * HY(k + 1)}H${CX - HX(k + 1)}Z`} /></clipPath><clipPath id={`v${k}${sg > 0 ? 1 : 0}`}><path d={`M${CX + sg * HX(k)} ${CY - HY(k)}V${CY + HY(k)}L${CX + sg * HX(k + 1)} ${CY + HY(k + 1)}V${CY - HY(k + 1)}Z`} /></clipPath></React.Fragment>)}</defs>
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <path key={i} d={`M${CX + a * HX(k)} ${CY + b * HY(k)}L${CX + a * HX(k + 1)} ${CY + b * HY(k + 1)}`} stroke="#5e3517" strokeWidth={5} opacity={0.7} />)}
      </g>)}
      <rect width={W} height={H} fill="url(#sun)" />
      {/* tanda basah di atas paras air */}
      <rect x={CX - wx - 26} y={CY - wy - 20} width={wx * 2 + 52} height={wy * 2 + 40} rx={10} fill="none" stroke="#3a1f0c" strokeWidth={34} opacity={0.3 + 0.12 * Math.sin(TAU * t)} />
      {/* air */}
      <rect x={CX - wx} y={CY - wy} width={wx * 2} height={wy * 2} rx={6} fill="url(#wt)" />
      <g clipPath="url(#w)">
        {/* tingkat tenggelam samar */}
        {[4, 5, 6, 7, 8].map((k) => <rect key={k} x={CX - HX(k) + wave(t, 3, k * 0.2) * 3} y={CY - HY(k)} width={HX(k) * 2} height={HY(k) * 2} fill="none" stroke="#0b5560" strokeWidth={11} opacity={0.24} />)}
        {Array.from({length: 7}, (_, i) => { const u = (t * 2 + i / 7) % 1; return <rect key={i} x={CX - wx * u} y={CY - wy * u} width={wx * 2 * u} height={wy * 2 * u} rx={40 * (1 - u) + 6} fill="none" stroke="#d6fff2" strokeWidth={5} opacity={0.42 * Math.sin(Math.PI * u)} />; })}
        {Array.from({length: 34}, (_, i) => { const x = CX - 560 + (i * 211) % 1120, y = CY - 330 + (i * 137) % 660, w = wave(t, 2, i * 0.17); return <path key={i} d={`M${x + w * 10} ${y}q${20} -7 40 0t40 0`} stroke="#eafff6" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.3 + 0.25 * w} />; })}
        <path d={`M${CX - wx} ${CY - wy}h${wx * 2}v26h${-wx * 2}z`} fill="#06343c" opacity={0.4} /><path d={`M${CX + wx} ${CY - wy}v${wy * 2}h-30v${-wy * 2}z`} fill="#06343c" opacity={0.35} />
      </g>
      <rect x={CX - wx} y={CY - wy} width={wx * 2} height={wy * 2} rx={6} fill="none" stroke="#e4fff4" strokeWidth={6} opacity={0.85} />
      {/* daun hanyut + burung bayang */}
      {[0, 0.5].map((p, i) => { const a = TAU * (t + p); return <g key={i} transform={`translate(${CX + Math.cos(a) * 190} ${CY + Math.sin(a) * 120}) rotate(${(a * 180) / Math.PI + 60})`}><path d="M-26 0C-10 -16 12 -14 28 0C12 14 -10 16 -26 0Z" fill="#06343c" opacity={0.35} transform="translate(-6 9)" /><path d="M-26 0C-10 -16 12 -14 28 0C12 14 -10 16 -26 0Z" fill={i ? '#e9a63a' : '#d5682f'} /><path d="M-24 0H24" stroke="#7a3a14" strokeWidth={2.5} /></g>; })}
    </svg>
  );
};
