import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kad raya terbang melengkung dan masuk ke celah peti surat merah, gaya sablon tiga warna. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RD = '#d63a2c', RK = '#8f1f1c', CR = '#f6e8c9', GN = '#17453b', GL = '#2f7560', YE = '#efb23c';
const CRS = 'M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z';
const r = mulberry32(3591), GRAIN = N(420, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.4, k: r()}));
const PX = 640, SLOT = 372;
const Card: React.FC<{k: number}> = ({k}) => <g><rect x={-62} y={-42} width={124} height={84} rx={4} fill={GN} transform="translate(6 7)" opacity={0.5} /><rect x={-62} y={-42} width={124} height={84} rx={4} fill={[CR, YE, GL, CR][k]} stroke={GN} strokeWidth={4} />
  {k === 0 && <g><path d="M-62 -42L0 14L62 -42" fill="none" stroke={GN} strokeWidth={5} /><circle cy={10} r={15} fill={RD} /></g>}{k === 1 && <g transform="scale(0.28) rotate(-20)"><path d={CRS} fill={RD} /></g>}{k === 2 && <path d="M0 -30L8 -8L30 0L8 8L0 30L-8 8L-30 0L-8 -8Z" fill={YE} />}{k === 3 && <g><path d="M-62 42L-12 -8M62 42L12 -8M-62 -42L0 14L62 -42" fill="none" stroke={RD} strokeWidth={5} /><rect x={30} y={-34} width={22} height={24} fill={GL} /></g>}</g>;
export const M359RayaPostbox: React.FC = () => {
  const t = useT(), P: [number, number][] = [[2060, 260], [1500, 40], [1080, 640], [PX + 130, SLOT]];
  const bz = (u: number) => [0, 1].map((k) => (1 - u) ** 3 * P[0][k] + 3 * (1 - u) ** 2 * u * P[1][k] + 3 * (1 - u) * u * u * P[2][k] + u ** 3 * P[3][k]);
  const cards = N(8, (i) => ({i, u: (t * 2 + i / 8) % 1})), gulp = Math.max(...cards.map((c) => Math.exp(-(((c.u + 0.06) % 1) / 0.05)))), sq = 1 - gulp * 0.012;
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="ct"><rect x={PX + 108} width={W} height={H} /></clipPath></defs>
        <rect width={W} height={H} fill={CR} /><circle cx={PX} cy={470} r={420} fill={YE} />{N(40, (i) => <path key={i} transform={`translate(${PX} 470) rotate(${i * 9 + t * 18})`} d="M-9 -446L9 -446L4 -520H-4Z" fill={i % 2 ? RD : YE} />)}
        {/* kampung + sawit dua lapis */}
        <path d="M0 760C260 690 520 740 760 720C1060 690 1400 760 1920 690V1080H0Z" fill={GL} />{[[1180, 742, 1], [1430, 730, 1.25], [1720, 716, 1.05], [160, 738, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 0V-60H70V0ZM-92 -54L-30 -118H30L92 -54Z" fill={GN} /><path d="M-92 -54L-30 -118H30L92 -54Z" fill={RD} /><path d="M10 -118H30L92 -54H40Z" fill={RK} /><path d="M-46 -12V-44H-22V-12ZM22 -12V-44H46V-12Z" fill={YE} opacity={0.75 + 0.25 * wave(t, 2, i * 0.3)} /><path d="M-60 0V26M-20 0V26M20 0V26M60 0V26" stroke={GN} strokeWidth={9} /></g>)}
        {[[1580, 760, 1.2], [1040, 770, 0.9], [330, 760, 1], [60, 780, 1.3]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-8 0C-4 -90 2 -150 14 -210L26 -208C14 -150 10 -90 10 0Z" fill={GN} />{N(9, (k) => <path key={k} transform={`translate(20 -208) rotate(${k * 40 + wave(t, 2, k * 0.08 + i * 0.2) * 5})`} d="M0 0C26 -26 74 -24 110 10C72 4 32 8 0 0Z" fill={GN} />)}</g>)}
        <path d="M0 850C500 810 1200 830 1920 800V1080H0Z" fill={GN} />{N(60, (i) => <path key={i} d={`M${i * 33} ${870 + (i * 37) % 180}l${-6 + wave(t, 2, i * 0.07) * 3} -22M${i * 33 + 6} ${870 + (i * 37) % 180}l${7 + wave(t, 2, i * 0.07) * 3} -26`} stroke={GL} strokeWidth={5} strokeLinecap="round" />)}
        <g transform="translate(1500 190) rotate(-24)"><path d={CRS} fill={GN} transform="translate(9 8) scale(0.92)" /><path d={CRS} fill={RD} transform="scale(0.92)" /></g>{N(7, (i) => <path key={i} transform={`translate(${[1260, 1700, 1810, 1380, 1100, 1650, 200][i]} ${[110, 90, 280, 330, 210, 400, 150][i]}) scale(${0.8 + 0.3 * wave(t, 2, i * 0.27)}) rotate(${t * 90})`} d="M0 -24L6 -6L24 0L6 6L0 24L-6 6L-24 0L-6 -6Z" fill={i % 2 ? RD : GL} />)}
        {/* kad di belakang peti dahulu */}
        {/* peti surat */}
        <ellipse cx={PX + 20} cy={1016} rx={270} ry={26} fill="#0b2a24" opacity={0.75} />
        <g transform={`translate(${PX} 1010) scale(${1 + (1 - sq) * 1.4} ${sq})`}><rect x={-176} y={-60} width={352} height={64} rx={8} fill={RK} /><rect x={-156} y={-760} width={312} height={704} fill={RD} /><path d="M46 -760H156V-56H46C76 -290 76 -530 46 -760Z" fill={RK} /><path d="M-128 -730V-90" stroke={CR} strokeWidth={13} strokeLinecap="round" opacity={0.75} />
          <path d="M-190 -752C-180 -850 -90 -884 0 -884C90 -884 180 -850 190 -752Z" fill={RD} /><path d="M40 -881C120 -868 182 -836 190 -752H92C92 -810 74 -850 40 -881Z" fill={RK} /><rect x={-204} y={-764} width={408} height={34} rx={10} fill={RK} /><path d="M-150 -800C-130 -834 -90 -852 -50 -860" stroke={CR} strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.75} /><circle cy={-892} r={20} fill={YE} />
          <rect x={-122} y={-430} width={244} height={300} rx={10} fill="none" stroke={CR} strokeWidth={8} /><g transform="translate(-6 -300) scale(0.82) rotate(-20)"><path d={CRS} fill={CR} /></g><path transform="translate(42 -304)" d="M0 -30L8 -9L30 -9L13 5L19 27L0 14L-19 27L-13 5L-30 -9L-8 -9Z" fill={YE} /><circle cx={92} cy={-170} r={10} fill={YE} /></g>
        <rect x={PX - 116} y={SLOT - 32} width={250} height={62} rx={14} fill={RK} /><rect x={PX - 98} y={SLOT - 13} width={222} height={26} rx={8} fill="#1b0a0a" /><path d={`M${PX - 122} ${SLOT - 34}H${PX + 142}V${SLOT - 20}H${PX - 122}Z`} fill={YE} />
        <g clipPath="url(#ct)">{cards.map(({i, u}) => { const [x, y] = bz(Math.min(1, u * 1.05)), s = 1.25 - u * 0.35, a = Math.sin(u * 9 + i) * 26 * (1 - u) ** 0.6, fl = 1 - 0.62 * Math.max(0, (u - 0.7) / 0.3), w = Math.cos(u * 11 + i * 2) * (1 - u); return u < 0.99 ? <g key={i} transform={`translate(${x + (u > 0.9 ? (0.9 - u) * 900 : 0)} ${y}) rotate(${a}) scale(${s} ${s * fl * (1 - 0.35 * Math.abs(w))})`}><Card k={i % 4} /></g> : null; })}</g>
        {N(3, (i) => <path key={i} d={`M${PX + 170 + i * 30} ${SLOT - 60 - i * 12}q26 -20 20 -52`} stroke={CR} strokeWidth={7} strokeLinecap="round" fill="none" opacity={gulp} />)}
        {GRAIN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.k > 0.4 ? CR : GN} opacity={0.35} />)}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
