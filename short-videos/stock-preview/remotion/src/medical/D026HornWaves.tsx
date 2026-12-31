import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Bauhaus: hon siren geometri dengan gelombang bunyi berpetak mengembang. */
export const D026HornWaves: React.FC = () => {
  const t = useT(), ox = 700, oy = 560, R0 = '#e0402f', Y = '#f6b929', B = '#1d3f72', K = '#1d1d22', C = '#f3ead6', sh = 6 * wave(t, 20);
  return (
    <Sv bg={C}>
      <defs><clipPath id="cone"><path d={`M${ox + 40} ${oy}L2300 ${oy - 1050}V${oy + 1050}Z`} /></clipPath></defs>
      <rect width={420} height={H} fill="#eadcbd" /><circle cx={0} cy={1080} r={300} fill={B} /><circle cx={0} cy={1080} r={200} fill={C} /><circle cx={0} cy={1080} r={100} fill={R0} />
      <g clipPath="url(#cone)">{N(9).map((i) => { const p = mod(i / 9 + t * 3), r = 60 + p * 1560, th = 26 + p * 62; return <g key={i} opacity={Math.min(1, p * 8, (1 - p) * 6)}><circle cx={ox} cy={oy} r={r} fill="none" stroke={[R0, Y, B][i % 3]} strokeWidth={th} />{i % 3 === 0 && <circle cx={ox} cy={oy} r={r} fill="none" stroke={K} strokeWidth={th} strokeDasharray={`${r * 0.0698} ${r * 0.0698}`} opacity={0.9} />}</g>; })}</g>
      <path d={`M210 ${oy + 50}H400V1080H210Z`} fill={K} /><path d={`M250 ${oy + 50}H290V1080H250Z`} fill={Y} /><path d={`M150 1010H460V1080H150Z`} fill={R0} />
      <g transform={`translate(${sh * 0.6} 0)`}>
        <rect x={150} y={oy - 130} width={210} height={260} fill={B} /><path d={`M150 ${oy - 130}H255V${oy + 130}H150Z`} fill="#142d54" /><circle cx={150} cy={oy} r={96} fill={Y} /><path d={`M150 ${oy - 96}A96 96 0 0 0 150 ${oy + 96}Z`} fill={K} />
        <path d={`M360 ${oy - 70}L640 ${oy - 270}V${oy + 270}L360 ${oy + 70}Z`} fill={R0} /><path d={`M360 ${oy}L640 ${oy}V${oy + 270}L360 ${oy + 70}Z`} fill="#b02c1f" /><ellipse cx={640} cy={oy} rx={84} ry={278} fill={K} /><ellipse cx={650} cy={oy} rx={62} ry={236} fill={Y} /><ellipse cx={660} cy={oy} rx={40} ry={170} fill={R0} /><ellipse cx={668} cy={oy} rx={20 + 6 * Math.abs(wave(t, 10))} ry={84 + 18 * Math.abs(wave(t, 10))} fill={C} />
        <path d={plus(255, oy, 66)} fill={C} />
      </g>
      <g transform="translate(290 210)"><path d="M-90 90A90 90 0 0 1 90 90Z" fill={R0} /><path d="M0 0A90 90 0 0 1 90 90H0Z" fill="#b02c1f" /><rect x={-110} y={90} width={220} height={32} fill={K} />{N(7).map((i) => { const a = Math.PI + (i / 6) * Math.PI, l = 28 + 44 * pulse(mod(t * 5), i / 7, 0.2); return <path key={i} d={`M${Math.cos(a) * 112} ${90 + Math.sin(a) * 112}L${Math.cos(a) * (112 + l)} ${90 + Math.sin(a) * (112 + l)}`} stroke={i % 2 ? Y : B} strokeWidth={17} />; })}<path d={`M0 122V${oy - 340}`} stroke={K} strokeWidth={26} /></g>
    </Sv>
  );
};
