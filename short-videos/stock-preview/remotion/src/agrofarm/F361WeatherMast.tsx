import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran kayu: stesen cuaca ladang dilihat dari bawah, cawan anemometer berputar, bilah angin menoleh, awan digaris. */
const INK = '#1d1a17', CR = '#f4e8cf', RED = '#c8442e', BL = '#3b6f7c';
const r0 = mulberry32(61);
/** garis cukil: tirus di dua hujung */
const cut = (x: number, y: number, l: number, a: number, w: number) => { const c = Math.cos(a), s = Math.sin(a), nx = -s * w, ny = c * w; return `M${x} ${y}Q${x + c * l * 0.5 + nx} ${y + s * l * 0.5 + ny} ${x + c * l} ${y + s * l}Q${x + c * l * 0.5 - nx} ${y + s * l * 0.5 - ny} ${x} ${y}Z`; };
const hill = (x: number, k: number) => [770 + 60 * Math.sin(x / 330 + 0.6) + 20 * Math.sin(x / 120), 850 + 46 * Math.sin(x / 280 + 2.4), 946 + 34 * Math.sin(x / 360 + 4)][k];
const HP = [0, 1, 2].map((k) => 'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${hill(i * 40, k)}`).join('L') + `L${W} ${H}L0 ${H}Z`);
const HC = [0, 1, 2].map((k) => Array.from({length: [330, 330, 0][k]}, () => { const x = r0() * W, d = r0(), y = hill(x, k) + 8 + d * [105, 120, 60][k]; return cut(x, y, 26 + r0() * 46, 0.16 * Math.cos(x / 300) + (k ? 0.22 : -0.12), 1.4 + r0() * 2.6); }).join(''));
const SKY = Array.from({length: 40}, (_, i) => { const y = 20 + i * 18.5; let d = ''; let x = -80 + r0() * 90; while (x < W) { const l = 90 + r0() * 300; d += cut(x, y + Math.sin(x / 210 + i * 0.2) * 7, l, 0.02 * Math.sin(i), 1 + (1 - i / 40) * 2.7); x += l + 12 + r0() * (20 + i * 5); } return d; });

const Cloud: React.FC<{x: number; y: number; s: number; t: number; ph: number}> = ({x, y, s, t, ph}) => (
  <g transform={`translate(${x + wave(t, 1, ph) * 26} ${y}) scale(${s})`}>
    <path d="M-220 40C-260 20 -230 -40 -176 -34C-170 -90 -90 -110 -58 -66C-30 -130 70 -130 88 -62C130 -92 196 -60 188 -10C236 -8 246 40 200 48Z" fill={CR} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {Array.from({length: 26}, (_, i) => <path key={i} d={cut(-196 + i * 15, 38 - (i % 3) * 9, 44 + ((i * 17) % 40), -0.08, 2.6)} fill={INK} />)}
    {[[-150, -14, 40], [-40, -58, 52], [60, -62, 46], [140, -26, 36]].map(([a, b, r], i) => <path key={i} d={`M${a - r} ${b + 14}A${r} ${r} 0 0 1 ${a + r * 0.4} ${b - r * 0.7}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />)}
  </g>
);
const WHEAT = Array.from({length: 74}, (_, i) => ({x: i * 27 - 20 + r0() * 14, h: 118 + r0() * 90, p: r0() * 0.1}));

export const F361WeatherMast: React.FC = () => {
  const t = useT(), MX = 1330, spin = t * TAU * 6, vane = -14 + wave(t, 1) * 26 + wave(t, 3, 0.2) * 7;
  const cups = [0, 1, 2].map((k) => spin + (k * TAU) / 3).map((a) => ({x: Math.cos(a) * 126, z: Math.sin(a)})).sort((a, b) => a.z - b.z);
  const vx = Math.cos((vane * Math.PI) / 180);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={CR} />
      <rect width={W} height={760} fill="#e8d9b4" />
      {SKY.map((d, i) => <path key={i} d={d} fill={i % 6 === 2 ? BL : INK} opacity={0.82 - i * 0.014} transform={`translate(${wave(t, 1, i * 0.07) * 14} 0)`} />)}
      <defs><linearGradient id="cs" x1="0" y1="0" x2="1" y2="0"><stop offset="0.2" stopColor="#e8d9b4" stopOpacity="0.62" /><stop offset="1" stopColor="#e8d9b4" stopOpacity="0" /></linearGradient></defs><rect width={1250} height={760} fill="url(#cs)" />
      <circle cx={1330} cy={420} r={330} fill={RED} /><circle cx={1330} cy={420} r={330} fill="none" stroke={INK} strokeWidth={6} />
      {Array.from({length: 23}, (_, i) => { const y = 110 + i * 28, h = Math.sqrt(Math.max(0, 330 ** 2 - (y - 420) ** 2)); return i > 6 && <path key={i} d={cut(1330 - h, y, h * 2, 0, 1 + (i - 6) * 0.62)} fill={CR} />; })}
      <Cloud x={420} y={190} s={1} t={t} ph={0.1} /><Cloud x={1720} y={250} s={0.8} t={t} ph={0.5} /><Cloud x={900} y={580} s={0.62} t={t} ph={0.75} />
      {/* angin */}
      {[[150, 390, 0], [420, 470, 0.35], [690, 330, 0.68]].map(([x, y, p], i) => { const u = (t * 2 + p) % 1; return <path key={i} d={`M${x} ${y}C${x + 160} ${y - 26} ${x + 300} ${y + 22} ${x + 430} ${y - 4}C${x + 500} ${y - 20} ${x + 510} ${y - 82} ${x + 460} ${y - 82}C${x + 426} ${y - 80} ${x + 428} ${y - 42} ${x + 456} ${y - 44}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="230 1000" strokeDashoffset={230 - u * 980} opacity={Math.sin(Math.PI * u)} />; })}
      {[0, 1].map((k) => <g key={k}><path d={HP[k]} fill={k ? INK : '#2e2a24'} /><path d={HC[k]} fill={k ? '#d9b75c' : CR} /></g>)}
      {[120, 300, 520, 830, 1010].map((x, i) => <g key={x} transform={`translate(${x} ${hill(x, 0) + 12}) scale(${0.7 + (i % 3) * 0.2})`}><path d="M-5 0V-40C-44 -46 -40 -120 0 -134C40 -120 44 -46 5 -40V0Z" fill={INK} />{[0, 1, 2, 3, 4].map((q) => <path key={q} d={cut(4, -52 - q * 15, 24, -0.6, 2.8)} fill={CR} />)}</g>)}
      {/* tiang */}
      <path d={`M${MX - 9} 210L${MX - 17} 990H${MX + 17}L${MX + 9} 210Z`} fill={INK} /><path d={`M${MX - 4} 230L${MX - 9} 980H${MX - 3}L${MX} 230Z`} fill={CR} />
      <path d={`M${MX} 640L${MX - 210} 1010M${MX} 640L${MX + 210} 1010`} stroke={INK} strokeWidth={5} />
      {/* palang + bilah angin kiri, anemometer kanan */}
      <rect x={MX - 250} y={318} width={500} height={16} fill={INK} /><rect x={MX - 240} y={322} width={480} height={4} fill={CR} />
      <g transform={`translate(${MX - 230} 318)`}><rect x={-7} y={-120} width={14} height={120} fill={INK} /><g transform={`translate(0 -124) scale(${0.55 + 0.45 * Math.abs(vx)} 1) rotate(${vane * 0.5})`}><path d="M-150 -5H110V5H-150Z" fill={INK} /><path d="M-190 0L-128 -26V26Z" fill={INK} /><path d="M66 -6L104 -64H190L152 0L190 64H104L66 6Z" fill={CR} stroke={INK} strokeWidth={7} strokeLinejoin="round" />{[0, 1, 2, 3, 4].map((q) => <path key={q} d={cut(96 + q * 8, -46 + q * 18, 64 - q * 4, 0, 3.4)} fill={RED} />)}<circle r={17} fill={RED} stroke={INK} strokeWidth={6} /></g></g>
      <g transform={`translate(${MX + 230} 318)`}><rect x={-7} y={-92} width={14} height={92} fill={INK} />
        {cups.map((c, i) => <g key={i}><path d={`M0 -104L${c.x} ${-104 + c.z * 16}`} stroke={INK} strokeWidth={8} /><g transform={`translate(${c.x} ${-104 + c.z * 16}) scale(${1 + c.z * 0.14})`}><path d="M0 -34A34 34 0 0 1 0 34Z" fill={c.z > 0 ? CR : INK} stroke={INK} strokeWidth={6} transform={`scale(${c.z > 0 ? 1 : -1} 1)`} /><ellipse rx={9} ry={34} fill={c.z > 0 ? RED : '#5a4a3a'} stroke={INK} strokeWidth={5} /></g></g>)}
        <circle cy={-104} r={16} fill={CR} stroke={INK} strokeWidth={6} /></g>
      {/* suria, kotak, perisai suhu, tolok hujan */}
      <g transform={`translate(${MX} 470)`}><path d="M-150 -44L-22 -72L-22 18L-150 46Z" fill={BL} stroke={INK} strokeWidth={7} strokeLinejoin="round" />{[1, 2, 3].map((q) => <path key={q} d={`M${-150 + q * 32} ${-44 - q * 7}V${46 - q * 7}`} stroke={CR} strokeWidth={3} />)}<path d="M-150 1L-22 -27" stroke={CR} strokeWidth={3} /></g>
      <g transform={`translate(${MX + 70} 470)`}>{[0, 1, 2, 3, 4, 5].map((q) => <path key={q} d={`M-46 ${-58 + q * 22}C-46 ${-72 + q * 22} 46 ${-72 + q * 22} 46 ${-58 + q * 22}L36 ${-48 + q * 22}H-36Z`} fill={CR} stroke={INK} strokeWidth={5} />)}<rect x={-70} y={-4} width={30} height={8} fill={INK} /></g>
      <g transform={`translate(${MX} 640)`}><rect x={-54} y={-60} width={108} height={136} fill={CR} stroke={INK} strokeWidth={7} />{Array.from({length: 9}, (_, q) => <path key={q} d={cut(-6 + (q % 2) * 6, -46 + q * 13, 52, 0, 3)} fill={INK} />)}<circle cx={-28} cy={-34} r={10} fill={RED} opacity={0.35 + 0.65 * Math.max(0, wave(t, 5))} stroke={INK} strokeWidth={4} />{[0, 1, 2].map((q) => <rect key={q} x={-40} y={54 - (24 + 18 * (0.5 + 0.5 * wave(t, 2, q * 0.27)))} width={9} height={24 + 18 * (0.5 + 0.5 * wave(t, 2, q * 0.27))} transform={`translate(${q * 13} 0)`} fill={BL} />)}</g>
      {/* gandum depan */}
      <path d={HP[2]} fill={INK} />
      {WHEAT.map((w, i) => { const s = wave(t, 2, -w.x / 1400 + w.p) * 17 + 8, x = w.x + s, y = 1080 - w.h; return <g key={i}><path d={`M${w.x} 1090Q${w.x} ${1090 - w.h * 0.6} ${x} ${y}`} stroke="#d9b75c" strokeWidth={5} fill="none" /><g transform={`translate(${x} ${y}) rotate(${s * 0.9})`}>{[0, 1, 2, 3, 4].map((q) => <g key={q}><path d={`M0 ${-q * 15}q-19 -4 -15 -26q15 5 15 26Z`} fill="#e9c867" stroke={INK} strokeWidth={2.4} /><path d={`M0 ${-q * 15}q19 -4 15 -26q-15 5 -15 26Z`} fill={q % 2 ? RED : '#e9c867'} stroke={INK} strokeWidth={2.4} /></g>)}<path d="M0 -72l-7 -38M0 -74V-120M0 -72l7 -38" stroke="#e9c867" strokeWidth={2.6} /></g></g>; })}
    </svg>
  );
};
