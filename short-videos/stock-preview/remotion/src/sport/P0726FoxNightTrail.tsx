import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, seq, sm, Sv} from './P0601StartCorral';

const N = '#101b38', B = '#2c4a86', O = '#ef7d2b', C = '#f5ead3', r = mulberry32(771), SN = seq(80, () => [r() * W, r(), 2 + r() * 5, 1 + Math.floor(r() * 2)]), GR = seq(120, () => [r() * 960, 830 + r() * 240, 20 + r() * 70]);
/** Rubah berlampu leher berlari di denai salji malam; cetakan woodcut. */
export const P0726FoxNightTrail: React.FC = () => {
  const t = useT(), a = TAU * 10 * t, bob = -15 * Math.sin(2 * a * 0.5 + 0.4);
  const par = (k: number, el: React.ReactNode) => <g transform={`translate(${-fr(k * t) * 960} 0)`}>{seq(4, (i) => <g key={i} transform={`translate(${i * 960} 0)`}>{el}</g>)}</g>;
  const pine = (x: number, y: number, s: number, f: string, l: string) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-12 0V-60H12V0Z" fill={f} />{seq(5, (i) => <g key={i}><path d={`M${-118 + i * 20} ${-40 - i * 62}L0 ${-150 - i * 62}L${118 - i * 20} ${-40 - i * 62}L${70 - i * 12} ${-52 - i * 62}L${34} ${-36 - i * 62}L0 ${-54 - i * 62}L-34 ${-36 - i * 62}L${-70 + i * 12} ${-52 - i * 62}Z`} fill={f} />{[-2, -1, 0, 1, 2].map((q) => <path key={q} d={`M${q * (17 - i * 2)} ${-112 - i * 62 + Math.abs(q) * 10}l${q * 6} 40`} stroke={l} strokeWidth={4.5} />)}</g>)}</g>;
  const leg = (x: number, y: number, q: number, f: boolean, c: string, k: number) => { const s = Math.sin(a + q), u = Math.max(0, Math.cos(a + q)), kx = x + 36 * s + (f ? 4 : -6), ky = y + 58 - 10 * u, fx = kx + 40 * s - (f ? 30 : 10) * u, fy = y + 124 - 46 * u; return <path key={k} d={`M${x - 19} ${y - 10}L${kx - 11} ${ky}L${fx - 7} ${fy}H${fx + 15}L${kx + 11} ${ky}L${x + 21} ${y - 10}Z`} fill={c} stroke={N} strokeWidth={5} strokeLinejoin="round" />; };
  return (
    <Sv bg={N}>
      {seq(38, (i) => <path key={i} d={`M-20 ${30 + i * 15}Q480 ${20 + i * 15 + 10 * Math.sin(i)} 960 ${32 + i * 15}T1940 ${28 + i * 15}`} stroke={B} strokeWidth={2 + (i / 38) * 5} fill="none" opacity={0.7} strokeDasharray={`${180 + (i * 37) % 160} ${12 + (i % 4) * 7}`} />)}
      <circle cx={1440} cy={250} r={138} fill={C} />{seq(9, (i) => <path key={i} d={`M${1440 - 120 + i * 5} ${200 + i * 20}h${150 - i * 13}`} stroke="#d9c9a4" strokeWidth={6} strokeLinecap="round" opacity={i > 1 ? 0.9 : 0} />)}{seq(36, (i) => { const q = (i / 36) * TAU; return <path key={i} d={`M${1440 + Math.cos(q) * 160} ${250 + Math.sin(q) * 160}L${1440 + Math.cos(q) * (184 + 12 * wave(t, 2, i * 0.25))} ${250 + Math.sin(q) * (184 + 12 * wave(t, 2, i * 0.25))}`} stroke={C} strokeWidth={6} strokeLinecap="round" opacity={0.75} />; })}
      {par(1, <>{pine(130, 770, 0.8, B, '#5f83c9')}{pine(420, 770, 0.95, B, '#5f83c9')}{pine(690, 770, 0.72, B, '#5f83c9')}{pine(880, 770, 0.9, B, '#5f83c9')}</>)}
      {par(2, <>{pine(250, 850, 1.3, '#16264d', '#3f62a8')}{pine(760, 850, 1.5, '#16264d', '#3f62a8')}</>)}
      <path d={'M-20 1100V800' + seq(26, (i) => `L${i * 78} ${806 + 9 * Math.sin(i * 1.3)}`).join('') + 'V1100Z'} fill={C} />
      {par(4, <>{GR.map(([x, y, l], i) => <path key={i} d={`M${x} ${y}q${l / 2} ${-5} ${l} 0`} stroke={i % 3 ? '#9fb3d9' : B} strokeWidth={4} fill="none" strokeLinecap="round" />)}<path d="M0 838Q240 826 480 838T960 838" stroke={N} strokeWidth={5} fill="none" /><g transform="translate(560 846)"><path d="M-7 0V-150H7V0Z" fill={N} /><path d="M7 -148L92 -120L7 -88Z" fill={O} stroke={N} strokeWidth={5} /><path d="M20 -134v32M36 -129v22M52 -124v12" stroke={N} strokeWidth={4} /></g></>)}
      {/* pancaran lampu */}
      <path d={`M1010 ${740 + bob}L1900 ${640}V${1000}Z`} fill="#ffe08a" opacity={0.5} />
      {/* rubah */}
      <ellipse cx={790} cy={914} rx={250} ry={13} fill={N} opacity={0.55} />
      <g transform={`translate(0 ${bob - 14})`}>
        {leg(664, 800, Math.PI + 0.5, false, '#a84f16', 0)}{leg(900, 800, 0.5, true, '#a84f16', 1)}
        <path d={sm([[650, 752], [560, 716 + 14 * Math.sin(a)], [440, 690 + 26 * Math.sin(a - 0.5)], [330, 720 + 34 * Math.sin(a - 0.9)], [390, 776 + 26 * Math.sin(a - 0.7)], [520, 800 + 12 * Math.sin(a - 0.3)], [650, 800]], true)} fill={O} stroke={N} strokeWidth={6} /><path d={sm([[420, 694 + 26 * Math.sin(a - 0.5)], [330, 720 + 34 * Math.sin(a - 0.9)], [390, 776 + 26 * Math.sin(a - 0.7)], [440, 790 + 20 * Math.sin(a - 0.5)], [412, 740 + 24 * Math.sin(a - 0.6)]], true)} fill={C} stroke={N} strokeWidth={5} />{seq(5, (i) => <path key={i} d={`M${470 + i * 34} ${724 + 18 * Math.sin(a - 0.4)}l-10 48`} stroke={N} strokeWidth={4.5} strokeLinecap="round" />)}
        <path d="M630 772C640 720 720 716 790 722C850 724 900 706 950 690L984 760C960 812 900 826 820 818C740 826 640 830 630 772Z" fill={O} stroke={N} strokeWidth={6} strokeLinejoin="round" /><path d="M700 812C780 800 880 808 950 776C930 822 860 828 800 820Z" fill={C} />{seq(11, (i) => <path key={i} d={`M${670 + i * 26} ${742 - (i > 7 ? (i - 7) * 7 : 0)}q6 18 0 34`} stroke={N} strokeWidth={4.5} fill="none" strokeLinecap="round" />)}
        <g transform={`rotate(${4 * Math.sin(a + 0.5)} 960 720)`}><path d="M936 700L930 620L974 654L1010 648L1032 606L1044 668C1080 690 1104 716 1142 726C1140 748 1096 758 1060 764C1020 784 960 782 936 740Z" fill={O} stroke={N} strokeWidth={6} strokeLinejoin="round" /><path d="M1142 726C1140 748 1096 758 1060 764C1020 784 980 780 956 764C1000 756 1030 738 1066 734C1096 730 1120 730 1142 726Z" fill={C} /><path d="M940 644L962 664M1030 628L1034 660" stroke={N} strokeWidth={9} strokeLinecap="round" /><path d="M1034 706l26 6l-22 8Z" fill={N} /><ellipse cx={1138} cy={728} rx={11} ry={9} fill={N} /></g>
        <path d="M944 756Q966 776 996 768" stroke={B} strokeWidth={17} fill="none" strokeLinecap="round" /><circle cx={990} cy={776} r={19} fill="#ffe08a" stroke={N} strokeWidth={6} />
        {leg(690, 806, 0, false, O, 2)}{leg(926, 806, Math.PI, true, O, 3)}
      </g>
      {SN.map(([x, p, s, k], i) => { const u = fr(p + t * k); return <circle key={i} cx={fr(x / W - t * 2) * 1980 - 30} cy={u * 1110 - 15} r={s} fill={C} />; })}
      <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={C} strokeWidth={22} />
    </Sv>
  );
};
