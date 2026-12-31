import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(174), BK = '#15120f', CR = '#f2e4c6', OR = '#e2622b';
const BAT = Array.from({length: 30}, (_, i) => ({p: i / 30, a: -0.2 - r() * 1.5, s: 0.5 + r() * 0.75, k: 12 + Math.floor(r() * 6), w: r(), q: 0.7 + r() * 0.5})).sort((a, b) => a.s - b.s);
const CUT = Array.from({length: 190}, () => ({x: r() * W, y: r() * H, l: 24 + r() * 90, a: r()}));
/** Kawanan kelawar keluar dari folder gergasi yang menganga seperti gua, cetakan lino hitam oren; bulan dan ukiran garis. */
export const Y074BatFolder: React.FC = () => {
  const t = useT(), FX = 1290, FY = 840, op = 0.5 + 0.5 * wave(t, 2, 0.1);
  const Bat: React.FC<{f: number}> = ({f}) => <g strokeLinejoin="round"><path d={`M0 -14L-9 -40L-3 -30H3L9 -40L0 -14C24 -30 52 ${-40 - f} 116 ${-34 - f}C104 ${-10 - f * 0.4} 96 ${4 - f * 0.3} 92 ${22 - f * 0.4}C78 ${8 - f * 0.2} 62 ${10} 52 ${26}C40 14 24 18 12 32L0 48L-12 32C-24 18 -40 14 -52 26C-62 10 -78 ${8 - f * 0.2} -92 ${22 - f * 0.4}C-96 ${4 - f * 0.3} -104 ${-10 - f * 0.4} -116 ${-34 - f}C-52 ${-40 - f} -24 -30 0 -14Z`} fill={BK} stroke={CR} strokeWidth={4} /><path d={`M30 ${-20 - f * 0.3}L84 ${8 - f * 0.4}M24 -12L50 16M-30 ${-20 - f * 0.3}L-84 ${8 - f * 0.4}M-24 -12L-50 16`} stroke={CR} strokeWidth={3.4} /><circle cx={-6} cy={-14} r={3.6} fill={OR} /><circle cx={6} cy={-14} r={3.6} fill={OR} /></g>;
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={OR} />
        {/* langit berukir */}
        {Array.from({length: 38}, (_, i) => { const y = 14 + i * 21; return <path key={i} d={`M-20 ${y}` + Array.from({length: 25}, (_, k) => `L${k * 82} ${(y + Math.sin(k * 0.6 + i * 0.4) * 7).toFixed(1)}`).join('')} stroke={BK} strokeWidth={Math.max(2, 15 - i * 0.36)} fill="none" strokeDasharray={`${190 + (i % 5) * 60} ${12 + (i % 3) * 8}`} strokeDashoffset={i * 57} />; })}
        <circle cx={620} cy={350} r={262} fill={BK} /><circle cx={620} cy={350} r={244} fill={CR} />{Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU + (t * TAU) / 20; return <path key={i} d={`M${620 + Math.cos(a) * 276} ${350 + Math.sin(a) * 276}L${620 + Math.cos(a) * (i % 2 ? 320 : 352)} ${350 + Math.sin(a) * (i % 2 ? 320 : 352)}`} stroke={CR} strokeWidth={9} strokeLinecap="round" />; }).slice(0, 40)}
        {[[540, 290, 44], [690, 420, 58], [650, 240, 26], [520, 440, 32]].map(([x, y, q]) => <g key={x}><path d={`M${x - q} ${y}A${q} ${q} 0 0 0 ${x + q} ${y}`} fill="none" stroke={OR} strokeWidth={9} strokeLinecap="round" /><path d={`M${x - q * 0.6} ${y + 6}A${q * 0.6} ${q * 0.6} 0 0 0 ${x + q * 0.6} ${y + 6}`} fill="none" stroke={OR} strokeWidth={5} strokeLinecap="round" /></g>)}
        {/* bukit */}
        <path d="M0 850L160 760L300 820L480 700L640 800L820 740L1000 830L1920 700V1080H0Z" fill={BK} />{Array.from({length: 46}, (_, i) => { const x = i * 42 + 10, y = 860 + ((i * 47) % 190); return <path key={i} d={`M${x} ${y}q26 -14 56 -4`} stroke={CR} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />; })}
        {/* folder gua */}
        <g strokeLinejoin="round"><path d={`M${FX - 370} ${FY + 130}V${FY - 400}Q${FX - 370} ${FY - 440} ${FX - 330} ${FY - 440}H${FX - 130}L${FX - 70} ${FY - 370}H${FX + 350}Q${FX + 390} ${FY - 370} ${FX + 390} ${FY - 330}V${FY + 130}Z`} fill={BK} stroke={CR} strokeWidth={11} /><path d={`M${FX - 330} ${FY + 60}V${FY - 390}M${FX - 296} ${FY + 60}V${FY - 396}M${FX + 350} ${FY + 60}V${FY - 320}M${FX + 318} ${FY + 60}V${FY - 330}`} stroke={OR} strokeWidth={9} strokeDasharray="70 16" />
          <path d={`M${FX - 262} ${FY + 100}V${FY - 210}C${FX - 230} ${FY - 330} ${FX + 230} ${FY - 330} ${FX + 270} ${FY - 210}V${FY + 100}Z`} fill={OR} /><path d={`M${FX - 236} ${FY + 100}V${FY - 196}C${FX - 200} ${FY - 296} ${FX + 200} ${FY - 296} ${FX + 244} ${FY - 196}V${FY + 100}Z`} fill={BK} />{[-190, -110, -30, 60, 140, 205].map((x, i) => <path key={x} d={`M${FX + x - 24} ${FY - 262 + Math.abs(x) * 0.22}L${FX + x} ${FY - 170 + (i % 2) * 36}L${FX + x + 24} ${FY - 262 + Math.abs(x) * 0.22}Z`} fill={OR} />)}
          {[-120, 30, 150].map((x, i) => <g key={x} opacity={0.5 + 0.5 * Math.max(0, wave(t, 2, i * 0.3))}><circle cx={FX + x - 13} cy={FY - 90 + i * 24} r={7} fill={CR} /><circle cx={FX + x + 13} cy={FY - 90 + i * 24} r={7} fill={CR} /></g>)}</g>
        {/* kelawar */}
        {BAT.map((b, i) => { const u = (t + b.p) % 1, d = u ** 1.25 * 1750 * b.q, a = b.a - 1.2 * u + 0.25 * Math.sin(TAU * (u * 2 + b.w)) - 0.3, x = FX + Math.cos(a) * d * 1.05, y = FY - 110 + Math.sin(a) * d * 0.62 + wave(t, 4, b.w) * 10, s = (0.16 + 1.15 * Math.min(1, u * 1.7)) * b.s; return u < 0.995 && <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.cos(a) * 24}) scale(${(s * Math.min(1, u * 14)).toFixed(3)})`}><Bat f={wave(t, b.k, b.w) * 34} /></g>; })}
        {/* bahagian depan folder */}
        <path d={`M${FX - 420} ${FY + 40 + op * 6}H${FX + 440}L${FX + 400} ${FY + 200}H${FX - 380}Z`} fill={OR} stroke={BK} strokeWidth={14} strokeLinejoin="round" /><path d={`M${FX - 420} ${FY + 40 + op * 6}H${FX + 440}L${FX + 400} ${FY + 200}H${FX - 380}Z`} fill="none" stroke={CR} strokeWidth={5} />{Array.from({length: 25}, (_, i) => <path key={i} d={`M${FX - 370 + i * 32} ${FY + 74 + op * 6}l-8 ${50 + ((i * 31) % 50)}`} stroke={BK} strokeWidth={7} strokeLinecap="round" />)}
        <path d="M0 1010C300 980 700 1030 1100 1000C1500 980 1700 1020 1920 1000V1080H0Z" fill={BK} />
        {CUT.map((c, i) => c.y > 900 || i % 4 === 0 ? <path key={i} d={`M${c.x} ${c.y}l${c.l * 0.5} ${-c.a * 5}`} stroke={i % 3 ? CR : BK} strokeWidth={3.4} opacity={0.5} strokeLinecap="round" /> : null)}
        <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={BK} strokeWidth={26} /><rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={CR} strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
