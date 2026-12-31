import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pencetak pejabat tidak berhenti memuntahkan carta merosot: setiap helaian keluar, melayang dan jatuh ke lantai. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const V = '#5b45a8', VD = '#38296f', VL = '#a894ea', R = '#ff4f64', C = '#fffaff';
const CH = [[0, 26, 14, 52, 44, 88], [6, 0, 34, 28, 70, 92], [0, 34, 20, 60, 52, 96], [12, 4, 48, 40, 60, 90]];
const Page: React.FC<{v: number}> = ({v}) => <g strokeLinejoin="round"><path d="M-105 -140H105V140H-105Z" fill={VD} opacity={0.22} transform="translate(10 12)" /><path d="M-105 -140H105V140H-105Z" fill={C} stroke="#d8cdf5" strokeWidth={3} /><path d="M-80 -112H20M-80 -92H-20" stroke="#cbbdf2" strokeWidth={9} strokeLinecap="round" />
  {v % 2 ? CH[v].map((h, i) => <rect key={i} x={-78 + i * 27} y={-44 + h} width={18} height={104 - h + 4} fill={i > 3 ? R : VL} />) : <g><path d={`M-78 -52V66H84`} stroke={V} strokeWidth={5} fill="none" /><path d={'M' + CH[v].map((h, i) => `${-68 + i * 28} ${-46 + h}`).join('L')} stroke={R} strokeWidth={9} fill="none" strokeLinecap="round" /></g>}<path d="M-80 90H76M-80 110H30" stroke="#cbbdf2" strokeWidth={7} strokeLinecap="round" /></g>;
export const W331PrinterCharts: React.FC = () => {
  const t = useT(), N = 8, jit = 1.5 * wave(t, 40) * (0.6 + 0.4 * wave(t, 8));
  const FL = [[250, 985, -14], [1180, 1000, 9], [420, 1012, -5], [1000, 985, 24], [150, 1015, -20], [1300, 1008, 12], [560, 990, 16], [880, 1020, 3]];
  return (
    <AbsoluteFill style={{background: '#d9cff7'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#ddd3fa" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 160 - 400} 0H${i * 160 - 320}L${i * 160 - 720 + 400} 900H${i * 160 - 800 + 400}Z`} fill="#cfc2f5" />)}
      <circle cx={1530} cy={360} r={220} fill="#ebe4ff" /><rect y={900} width={W} height={180} fill="#b9a7ee" /><rect y={900} width={W} height={12} fill="#9883de" />
      {/* helaian di lantai: helaian lama pudar digantikan yang baharu */}
      {FL.map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(1 .3)`}><Page v={i % 4} /></g>)}
      {/* almari + pencetak */}
      <g transform="translate(760 0)"><rect x={-290} y={690} width={600} height={220} fill={VD} opacity={0.25} /><rect x={-310} y={680} width={600} height={226} rx={10} fill={V} /><rect x={-310} y={680} width={600} height={20} fill={VL} /><path d="M-10 712V892" stroke={VD} strokeWidth={6} /><rect x={-60} y={770} width={14} height={60} rx={7} fill={C} /><rect x={26} y={770} width={14} height={60} rx={7} fill={C} />
        <g transform={`translate(${jit} ${Math.abs(jit) * -0.7})`}><path d="M-150 330L-176 170C-176 160 -170 154 -160 154H140C150 154 156 160 156 170L130 330Z" fill={C} stroke="#cbbdf2" strokeWidth={5} /><path d="M-130 190H100M-126 214H60" stroke="#e4dbfb" strokeWidth={10} />
          <path d="M-250 350C-250 326 -234 316 -216 316H196C214 316 230 326 230 350V660C230 676 222 684 206 684H-226C-242 684 -250 676 -250 660Z" fill={VL} /><path d="M-250 350C-250 326 -234 316 -216 316H196C214 316 230 326 230 350V420H-250Z" fill="#c3b3f6" /><rect x={-200} y={470} width={380} height={52} rx={12} fill={VD} /><path d="M-250 620H230V660C230 676 222 684 206 684H-226C-242 684 -250 676 -250 660Z" fill="#8a73d6" />
          <rect x={60} y={344} width={130} height={52} rx={10} fill={VD} />{[0, 1, 2, 3].map((i) => <rect key={i} x={76 + i * 26} y={384 - 28 + i * 6} width={16} height={28 - i * 6} fill={R} opacity={0.6 + 0.4 * wave(t, 8, -i * 0.2)} />)}{[-210, -170, -130].map((x, i) => <circle key={x} cx={x} cy={370} r={13} fill={i ? C : wave(t, 16) > 0 ? R : '#c2374c'} />)}</g>
      </g>
      {/* kertas keluar dan melayang */}
      {Array.from({length: N}, (_, i) => {
        const q = (t * 1 + i / N) % 1, a = Math.min(1, q / 0.22), b = Math.max(0, (q - 0.22) / 0.78), [fx, fy, fa] = FL[i], side = fx > 760 ? 1 : -1;
        if (b <= 0) { const h = a * 270; return <g key={i}><clipPath id={`k331${i}`}><rect x={500} y={500} width={500} height={600} /></clipPath><g clipPath={`url(#k331${i})`}><g transform={`translate(${755 + jit} ${500 + h - 140}) scale(1.2 1)`}><Page v={i % 4} /></g></g></g>; }
        const e = Math.min(1, b / 0.62), land = ss((e - 0.75) / 0.25), x = 755 + (fx - 755) * e ** 0.55 * (1 + 0.25 * Math.sin(e * Math.PI)) + Math.sin(e * TAU * 1.5) * 110 * (1 - e) * side, y = 630 + (fy - 630) * e * e - Math.sin(e * Math.PI) * 360, rot = side * Math.sin(e * 5) * 40 * (1 - e) + fa * e;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${1.2 - 0.2 * e} ${(1 - land) * (0.75 + 0.25 * Math.cos(e * 9)) + land * 0.3})`}><Page v={i % 4} /></g>;
      })}
      <g transform="translate(1650 900)"><path d="M-70 -150H70L52 0H-52Z" fill={VD} /><path d="M-76 -160H76V-140H-76Z" fill={V} />{[-40, -14, 14, 40].map((x) => <path key={x} d={`M${x} -130L${x * 0.8} -14`} stroke={V} strokeWidth={6} />)}<g transform={`translate(-14 -176) rotate(${8 + 3 * wave(t, 2)})`}><path d="M-46 20L-52 -30L-14 -56L30 -44L52 -4L38 24Z" fill={C} /><path d="M-30 -10L0 -26L20 6" stroke={R} strokeWidth={7} fill="none" /></g></g>
    </svg></AbsoluteFill>
  );
};
