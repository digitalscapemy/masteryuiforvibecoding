import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Garis teknikal dua warna: pengayuh mini rehabilitasi, engkol dan gear dalaman berputar, gelang tenaga. Ruang teks kanan. */
const B = '#1f5fd0', L = '#a9c8f7', O = '#ff7a2f';
const gear = (n: number, r: number, d: number) => { let s = ''; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, q = TAU / n, P = (k: number, R: number) => `${(Math.cos(a + q * k) * R).toFixed(2)} ${(Math.sin(a + q * k) * R).toFixed(2)}`; s += `${i ? 'L' : 'M'}${P(0, r)}L${P(0.12, r + d)}L${P(0.38, r + d)}L${P(0.5, r)}`; } return s + 'Z'; };
const G1 = gear(32, 128, 14), G2 = gear(16, 60, 14), G3 = gear(12, 42, 12);
export const D449PedalExerciser: React.FC = () => {
  const t = useT(), K = 6, a = TAU * t * K, dg = t * 360 * K, CX = 660, CY = 560, st = {fill: 'none', stroke: B, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const Pedal = ({p, front}: {p: number; front: boolean}) => { const x = CX + Math.cos(a + p) * 178, y = CY + Math.sin(a + p) * 178; return <g opacity={front ? 1 : 0.45}><path d={`M${CX} ${CY}L${x} ${y}`} stroke={B} strokeWidth={front ? 40 : 34} strokeLinecap="round" /><path d={`M${CX} ${CY}L${x} ${y}`} stroke={front ? '#fff' : L} strokeWidth={front ? 25 : 20} strokeLinecap="round" /><g transform={`translate(${x} ${y}) rotate(${Math.sin(a + p) * 8})`}><rect x={-96} y={-20} width={192} height={32} rx={13} fill={front ? O : '#ffc9a8'} stroke={B} strokeWidth={7} />{[-60, -30, 0, 30, 60].map((q) => <path key={q} d={`M${q} -12V4`} stroke={B} strokeWidth={5} opacity={0.6} />)}<path d="M-76 -20C-70 -86 40 -92 66 -20" {...st} stroke={front ? B : L} strokeWidth={13} /><circle r={11} fill="#fff" stroke={B} strokeWidth={6} /></g></g>; };
  return (
    <AbsoluteFill style={{background: '#f7faff'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="gd" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="30" cy="30" r="2.6" fill={L} /></pattern><pattern id="ht" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V12" stroke={L} strokeWidth="4" /></pattern></defs>
      <rect width={W} height={H} fill="url(#gd)" />
      {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <circle key={i} cx={CX} cy={CY} r={250 + u * 330} fill="none" stroke={O} strokeWidth={5 * (1 - u) + 1} strokeDasharray="4 22" strokeLinecap="round" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
      <circle cx={CX} cy={CY} r={300} fill="none" stroke={L} strokeWidth={5} strokeDasharray="18 14" /><path d={(() => { const s = -Math.PI / 2, e = s + TAU * 0.72, R = 300; return `M${CX + Math.cos(s) * R} ${CY + Math.sin(s) * R}A${R} ${R} 0 1 1 ${CX + Math.cos(e) * R} ${CY + Math.sin(e) * R}`; })()} fill="none" stroke={O} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={`${0.5 + 0.42 * wave(t, 1)} 2`} />
      <path d="M100 940H1240" {...st} stroke={L} strokeWidth={9} /><path d="M160 962H1180" {...st} stroke={L} strokeWidth={5} strokeDasharray="30 18" />
      <Pedal p={Math.PI} front={false} />
      {/* rangka */}
      <path d="M560 660L330 900M760 660L990 900" stroke={B} strokeWidth={46} strokeLinecap="round" /><path d="M560 660L330 900M760 660L990 900" stroke="#fff" strokeWidth={31} strokeLinecap="round" /><path d="M556 672L344 892M768 672L976 892" stroke={L} strokeWidth={8} strokeLinecap="round" />{[330, 990].map((x) => <g key={x}><rect x={x - 90} y={888} width={180} height={44} rx={20} fill="#fff" stroke={B} strokeWidth={7} /><rect x={x - 76} y={918} width={152} height={18} rx={8} fill={B} /></g>)}
      <path d={`M430 560C430 440 530 366 ${CX} 366C800 366 890 440 890 560C890 680 800 760 ${CX} 760C530 760 430 680 430 560Z`} fill="#fff" stroke={B} strokeWidth={9} /><path d="M800 420C860 460 890 510 890 560C890 680 800 760 660 760C760 720 850 600 800 420Z" fill="url(#ht)" /><path d={`M462 560C462 460 548 398 ${CX} 398C776 398 858 460 858 560C858 660 776 728 ${CX} 728C548 728 462 660 462 560Z`} {...st} stroke={L} strokeWidth={4} />
      <g transform={`translate(${CX} ${CY}) rotate(${dg})`}><path d={G1} fill="#e8f1ff" stroke={B} strokeWidth={5} />{[0, 60, 120, 180, 240, 300].map((q) => <circle key={q} cx={Math.cos(q / 57.2958) * 84} cy={Math.sin(q / 57.2958) * 84} r={23} fill="#fff" stroke={B} strokeWidth={5} />)}</g>
      <g transform={`translate(${CX + 202} ${CY - 20}) rotate(${-dg * 2 + 4})`}><path d={G2} fill="#ffe3d1" stroke={O} strokeWidth={5} /><circle r={18} fill="#fff" stroke={O} strokeWidth={5} /><path d="M-40 0H-22M22 0H40M0 -40V-22M0 22V40" stroke={O} strokeWidth={5} /></g>
      {/* paparan */}
      <path d={`M${CX - 20} 372L${CX - 40} 300H${CX + 60}L${CX + 40} 372`} fill="#fff" stroke={B} strokeWidth={7} strokeLinejoin="round" /><rect x={CX - 110} y={190} width={240} height={122} rx={22} fill={B} /><rect x={CX - 92} y={208} width={204} height={86} rx={12} fill="#eaf3ff" />{Array.from({length: 11}, (_, i) => { const h = 12 + 44 * (0.5 + 0.5 * wave(t, 3, i / 7)); return <rect key={i} x={CX - 80 + i * 17} y={284 - h} width={10} height={h} rx={4} fill={i > 7 ? O : B} />; })}
      <Pedal p={0} front /><circle cx={CX} cy={CY} r={34} fill="#fff" stroke={B} strokeWidth={8} /><circle cx={CX} cy={CY} r={12} fill={O} />
      {/* tombol rintangan & anak panah */}
      <g transform={`translate(${CX - 150} ${CY + 130}) rotate(${wave(t, 1) * 50})`}><path d={G3} fill="#fff" stroke={B} strokeWidth={5} /><path d="M0 0V-32" stroke={O} strokeWidth={9} strokeLinecap="round" /></g>
      <path d={`M${CX + 250} ${CY + 250}A350 350 0 0 1 ${CX - 60} ${CY + 344}`} {...st} stroke={O} strokeWidth={9} strokeDasharray="22 18" strokeDashoffset={-t * 40 * 9} /><path d={`M${CX - 34} ${CY + 322}L${CX - 66} ${CY + 344}L${CX - 32} ${CY + 366}`} {...st} stroke={O} strokeWidth={9} />
      {/* garis penunjuk */}
      {[[CX + 262, CY - 20, 1080, 400, 150], [CX + 130, 250, 1080, 220, 110], [990, 880, 1150, 790, 130]].map(([x, y, x2, y2, w], i) => <g key={i}><path d={`M${x} ${y}L${x2} ${y2}H${x2 + 60}`} {...st} strokeWidth={4} /><circle cx={x} cy={y} r={8} fill={O} /><rect x={x2 + 76} y={y2 - 16} width={w} height={11} rx={5.5} fill={B} /><rect x={x2 + 76} y={y2 + 6} width={w * 0.62} height={9} rx={4.5} fill={L} /></g>)}
    </svg></AbsoluteFill>
  );
};
