import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Eskalator pusat beli-belah musim raya: dua laluan bertentangan membawa beg, hadiah dan tanglung; geometri minimal. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const PE = '#ffd3bd', PI = '#ff9f8c', PU = '#6f57a5', PD = '#4a3a7a', CR = '#fff6ea', YE = '#ffc857', TE = '#4fb3a8';
const CRS = 'M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z';
const SW = 84, SH = 50; // anak tangga
const Load: React.FC<{k: number; t: number; p: number}> = ({k, t, p}) => {
  const j = wave(t, 6, p) * 1.3;
  switch (k) {
    case 0: return <g transform={`rotate(${j})`}><path d="M-34 0V-84H34V0Z" fill={PI} /><path d="M12 -84H34V0H12Z" fill="#e87f70" /><path d="M-18 -84C-18 -116 18 -116 18 -84" stroke={PD} strokeWidth={6} fill="none" /><path transform="translate(-4 -40) scale(0.2) rotate(-20)" d={CRS} fill={CR} /></g>;
    case 1: return <g transform={`rotate(${j})`}><rect x={-38} y={-62} width={76} height={62} fill={TE} /><rect x={10} y={-62} width={28} height={62} fill="#3a9489" /><rect x={-8} y={-62} width={15} height={62} fill={YE} /><path d="M0 -62C-34 -92 -44 -56 0 -62C34 -92 44 -56 0 -62Z" fill={YE} /><rect x={-26} y={-100} width={0} height={0} /></g>;
    case 2: return <g transform={`rotate(${j * 1.6})`}><path d="M-24 -20H24L38 -62L24 -104H-24L-38 -62Z" fill={YE} /><path d="M-10 -20L-15 -62L-10 -104M10 -20L15 -62L10 -104M-38 -62H38" stroke={PU} strokeWidth={5} fill="none" /><path d="M-30 -104L0 -134L30 -104Z" fill={PU} /><rect x={-22} y={-20} width={44} height={20} fill={PU} /></g>;
    case 3: return <g transform={`rotate(${j})`}><rect x={-36} y={-40} width={72} height={40} fill={PU} /><rect x={-28} y={-74} width={56} height={34} fill={PI} /><rect x={-19} y={-102} width={38} height={28} fill={CR} /><path d="M-5 -102H5V0H-5Z" fill={YE} /><path d="M0 -102C-20 -122 -26 -98 0 -102C20 -122 26 -98 0 -102Z" fill={YE} /></g>;
    default: return <g transform={`rotate(${j})`}><path d="M-26 0L-34 -44H34L26 0Z" fill={PI} />{N(7, (i) => <path key={i} transform={`translate(0 -42) rotate(${-60 + i * 20 + wave(t, 2, i * 0.1 + p) * 5})`} d="M0 0C-10 -24 -8 -52 0 -70C8 -52 10 -24 0 0Z" fill={i % 2 ? TE : '#7fcbb8'} />)}</g>;
  }
};
/** eskalator: dari (0,0) bawah ke kanan atas; n anak tangga kelihatan */
const Esc: React.FC<{t: number; dir: number; items: number[]; c: string; id: string}> = ({t, dir, items, c, id}) => {
  const n = 13, u = ((dir * t * 6) % 1 + 1) % 1, cyc = 6; // 6 anak tangga setiap 10 s, corak barang berulang setiap 6
  const L = n * SW, HT = n * SH;
  return <g>
    <path d={`M-170 40H20L${L + 20} ${-HT + 40}H${L + 210}V${-HT + 150}H${L + 60}L60 150H-170Z`} fill={PD} />
    <clipPath id={id}><path d={`M-150 -260H0L${L} ${-HT - 260}H${L + 190}V${-HT + 60}H${L + 20}L20 60H-150Z`} /></clipPath>
    <g clipPath={`url(#${id})`}>{N(n + 9, (i) => { const q = i - 4 + u, x = q * SW, flat0 = Math.max(0, Math.min(1, q)), y = -Math.max(0, Math.min(n, q)) * SH, idx = ((i - Math.floor(dir * t * 6 + 1e-6) + 600) % cyc); void flat0; return <g key={i} transform={`translate(${x} ${y})`}>{items[idx] >= 0 && <g transform={`translate(${SW / 2} 2)`}><Load k={items[idx]} t={t} p={idx * 0.17} /></g>}<rect x={0} y={0} width={SW + 1} height={SH + 60} fill={c} /><rect x={0} y={0} width={SW + 1} height={9} fill={CR} /><path d={N(6, (k) => `M${9 + k * 13} 14v${SH - 8}`).join('')} stroke={PD} strokeWidth={4} opacity={0.35} /></g>; })}</g>
    {/* panel kaca + pemegang tangan */}
    <path d={`M-160 40V-96C-160 -126 -140 -140 -110 -140H-10L${L + 10} ${-HT - 140}H${L + 150}C${L + 180} ${-HT - 140} ${L + 200} ${-HT - 126} ${L + 200} ${-HT - 96}V${-HT + 40}H${L + 20}L20 40Z`} fill={CR} opacity={0.26} /><path d={N(6, (i) => { const x = 60 + i * L / 6, y = -x / SW * SH; return `M${x} ${y + 20}L${x + 60} ${y - 160}`; }).join('')} stroke={CR} strokeWidth={9} opacity={0.35} />
    <path d={`M-160 40V-96C-160 -126 -140 -140 -110 -140H-10L${L + 10} ${-HT - 140}H${L + 150}C${L + 180} ${-HT - 140} ${L + 200} ${-HT - 126} ${L + 200} ${-HT - 96}V${-HT + 40}`} stroke={PD} strokeWidth={24} fill="none" strokeLinejoin="round" /><path d={`M-110 -140H-10L${L + 10} ${-HT - 140}H${L + 150}`} stroke={PI} strokeWidth={8} fill="none" strokeDasharray="42 42" strokeDashoffset={-dir * t * 588} />
    <path d={`M-170 40H20L${L + 20} ${-HT + 40}H${L + 210}`} stroke={YE} strokeWidth={9} fill="none" /></g>;
};
export const M378MallEscalator: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: PE}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe6d6" /><stop offset="1" stopColor="#ffbfa8" /></linearGradient><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f3478" /><stop offset="1" stopColor="#b06a98" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* tingkap atrium besar */}
        {N(4, (i) => { const x = 150 + i * 330; return <g key={i}><path d={`M${x} 760V250C${x} 150 ${x + 95} 130 ${x + 140} 50C${x + 185} 130 ${x + 280} 150 ${x + 280} 250V760Z`} fill="url(#sk)" opacity={0.92} /><path d={`M${x + 140} 60V760M${x} 330H${x + 280}M${x} 545H${x + 280}`} stroke={PE} strokeWidth={11} /></g>; })}
        <g transform="translate(1000 230) rotate(-22) scale(0.7)"><path d={CRS} fill={YE} /></g>{N(18, (i) => <circle key={i} cx={[190, 250, 330, 390, 520, 580, 640, 720, 850, 900, 1050, 1180, 1240, 1300, 1360, 1400, 700, 230][i]} cy={[260, 420, 300, 480, 240, 390, 180, 460, 300, 440, 420, 300, 210, 430, 280, 480, 620, 640][i]} r={4 + 2 * wave(t, 2, i * 0.21)} fill={CR} opacity={0.85} />)}
        {/* hiasan gantung */}
        {[[1640, 250, 1.1], [1480, 150, 0.75], [1800, 130, 0.8], [90, 180, 0.7]].map(([x, l, s], i) => <g key={i} transform={`translate(${x} -10) rotate(${wave(t, 1, i * 0.27) * 4})`}><path d={`M0 0V${l}`} stroke={PU} strokeWidth={5} /><g transform={`translate(0 ${l}) scale(${s})`}>{i % 2 ? <path d="M0 0L16 34L52 38L25 62L33 98L0 80L-33 98L-25 62L-52 38L-16 34Z" fill={PI} /> : <g><path d="M-34 14H34L62 80L34 148H-34L-62 80Z" fill={YE} /><path d="M-14 14L-22 80L-14 148M14 14L22 80L14 148M-62 80H62" stroke={PU} strokeWidth={7} fill="none" /><path d="M-44 14L0 -30L44 14ZM-30 148H30L16 176H-16Z" fill={PU} /></g>}</g></g>)}
        {/* lantai atas kanan */}
        <path d="M1500 420H1940V474H1500Z" fill={PU} /><path d="M1500 420H1940V434H1500Z" fill={YE} /><path d="M1560 330H1940M1560 330V420M1690 330V420M1820 330V420" stroke={PD} strokeWidth={11} fill="none" /><rect x={1560} y={336} width={380} height={84} fill={CR} opacity={0.35} />
        <path d="M1560 474H1940V1090H1560Z" fill="#ffb49c" />{N(2, (i) => <g key={i}><path d={`M${1620 + i * 170} 1000V680C${1620 + i * 170} 620 ${1666 + i * 170} 612 ${1690 + i * 170} 570C${1714 + i * 170} 612 ${1760 + i * 170} 620 ${1760 + i * 170} 680V1000Z`} fill={i ? TE : PU} /><path d={`M${1640 + i * 170} 1000V690C${1640 + i * 170} 642 ${1676 + i * 170} 634 ${1690 + i * 170} 606C${1704 + i * 170} 634 ${1740 + i * 170} 642 ${1740 + i * 170} 690V1000Z`} fill={CR} opacity={0.85 + 0.12 * wave(t, 1, i * 0.4)} /><g transform={`translate(${1690 + i * 170} 1000) scale(1.05)`}><Load k={i ? 3 : 0} t={t} p={0} /></g></g>)}
        <rect y={1000} width={W} height={90} fill={PU} /><rect y={1000} width={W} height={12} fill={YE} />{N(16, (i) => <path key={i} d={`M${i * 128 - 20} 1080L${i * 128 + 40} 1012H${i * 128 + 100}L${i * 128 + 40} 1080Z`} fill={PD} opacity={0.35} />)}
        <g transform="translate(560 1002) scale(0.78)" opacity={0.96}><g transform="translate(1210 -10) scale(-1 1)"><Esc t={t} dir={1} items={[2, -1, 3, 0, -1, 4]} c="#a893d6" id="e2" /></g></g>
        <g transform="translate(330 962)"><Esc t={t} dir={1} items={[0, -1, 1, 4, -1, 2]} c="#8a74c2" id="e1" /></g>
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
