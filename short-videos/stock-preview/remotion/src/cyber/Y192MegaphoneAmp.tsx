import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Bauhaus: isyarat kecil melalui tiga corong berturutan dan keluar sebagai gelombang gergasi (serangan amplifikasi). */
const O = '#f26a21', B = '#17499b', C = '#f5ecd7', K = '#191a1f', Y = '#f8bd2e';
const HN = [{x: 330, l: 190, a: 34, b: 100, c: B}, {x: 640, l: 270, a: 58, b: 180, c: O}, {x: 1040, l: 370, a: 96, b: 300, c: B}];

export const Y192MegaphoneAmp: React.FC = () => {
  const t = useT();
  const Y0 = 600, K2 = 3;
  // satu denyut bergerak dari kiri ke kanan; amplitud ikut corong
  const amp = (x: number) => (x < 330 ? 13 : x < 640 ? 34 : x < 1040 ? 78 : 170), pr = (i: number, x0: number, x1: number) => { const u = ((t * K2 + i) % 1 + 1) % 1; return x0 + (x1 - x0) * u; };
  const beat = (c: number) => Math.exp(-(((((((t * K2 - c) % 1) + 1.5) % 1) - 0.5) / 0.09) ** 2));
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="gr" width="130" height="130" patternUnits="userSpaceOnUse">{Array.from({length: 44}, (_, i) => <circle key={i} cx={(i * 47) % 130} cy={(i * 71) % 130} r={0.9} fill={K} opacity={0.26} />)}</pattern><pattern id="ln" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="10" fill={K} /></pattern><clipPath id="rt"><path d={`M1410 ${Y0 - 700}H2200V${Y0 + 700}H1410Z`} /></clipPath></defs>
        <rect width={W} height={H} fill={C} />
        <path d="M0 860H1920V1080H0Z" fill={Y} /><circle cx={210} cy={1080} r={170} fill={O} /><path d="M380 1080V860H600Z" fill={K} />
        <g transform={`translate(800 190) rotate(${t * 180})`}><rect x={-62} y={-62} width={124} height={124} fill={Y} /><circle r={40} fill={C} /></g>
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1000 + i * 40} y={120} width={22} height={60 + i * 26 + 30 * Math.max(0, wave(t, K2, -i * 0.12))} fill={i % 2 ? O : K} />)}
        {/* gelombang gergasi di kanan */}
        <g clipPath="url(#rt)">{Array.from({length: 6}, (_, i) => { const u = (t * K2 + i) / 6 % 1, r = 60 + u * 900; return <circle key={i} cx={1330} cy={Y0} r={r} fill="none" stroke={[O, B, K][i % 3]} strokeWidth={74 * (1 - u * 0.35)} opacity={1} />; })}</g>
        {/* pelayan sasaran, bergegar */}
        <g transform={`translate(${1770 + beat(0.55) * wave(t, 60) * 13} ${Y0 + 90}) rotate(${beat(0.55) * 4})`}><rect x={-92} y={-150} width={184} height={320} fill={K} transform="translate(16 16)" opacity={0.25} /><rect x={-92} y={-150} width={184} height={320} fill={C} stroke={K} strokeWidth={13} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-66} y={-122 + i * 72} width={132} height={48} fill={[B, O, Y, B][i]} stroke={K} strokeWidth={7} /><circle cx={42} cy={-98 + i * 72} r={9} fill={wave(t, 9, i * 0.27) > 0 ? '#fff' : K} /></g>)}</g>
        {/* corong */}
        {HN.map((h, i) => { const s = 1 + 0.045 * beat(0.16 + i * 0.2), x1 = h.x + h.l; return <g key={i} transform={`translate(${h.x} ${Y0}) scale(${1 + (s - 1) * 0.5} ${s}) translate(${-h.x} ${-Y0})`}>
          <path d={`M${h.x} ${Y0 - h.a}L${x1} ${Y0 - h.b}V${Y0 + h.b}L${h.x} ${Y0 + h.a}Z`} fill={K} transform="translate(16 20)" opacity={0.22} /><path d={`M${h.x} ${Y0 - h.a}L${x1} ${Y0 - h.b}V${Y0 + h.b}L${h.x} ${Y0 + h.a}Z`} fill={h.c} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d={`M${h.x} ${Y0 + 4}L${x1} ${Y0 + 8}V${Y0 + h.b}L${h.x} ${Y0 + h.a}Z`} fill={K} opacity={0.22} />
          <ellipse cx={x1} cy={Y0} rx={h.b * 0.2} ry={h.b} fill={Y} stroke={K} strokeWidth={13} /><ellipse cx={x1 + 3} cy={Y0} rx={h.b * 0.11} ry={h.b * 0.62} fill={K} /><rect x={h.x - 46} y={Y0 - h.a - 7} width={50} height={h.a * 2 + 14} fill={C} stroke={K} strokeWidth={12} /><path d={`M${h.x + h.l * 0.34} ${Y0 + h.a + (h.b - h.a) * 0.34}V862`} stroke={K} strokeWidth={17} /><path d={`M${h.x + h.l * 0.34 - 46} 862H${h.x + h.l * 0.34 + 46}`} stroke={K} strokeWidth={17} strokeLinecap="round" /></g>; })}
        {/* denyut antara corong */}
        {[[60, 284], [548, 594], [946, 994]].map(([a, b], i) => <g key={i}>{[0, 0.5].map((q) => { const x = pr(q, a, b), h = [14, 62, 128][i]; return <path key={q} d={`M${x} ${Y0 - h}Q${x + h * 0.4} ${Y0} ${x} ${Y0 + h}`} stroke={K} strokeWidth={[10, 13, 16][i]} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * (((t * K2 + q) % 1 + 1) % 1))} />; })}</g>)}
        <circle cx={62} cy={Y0} r={24 + 6 * beat(0)} fill={O} stroke={K} strokeWidth={9} /><path d={`M62 ${Y0 + 28}V860`} stroke={K} strokeWidth={9} />
        <path d={`M0 0V${amp(0)}`} /><rect x={1560} y={1010} width={360} height={70} fill="url(#ln)" /><rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
