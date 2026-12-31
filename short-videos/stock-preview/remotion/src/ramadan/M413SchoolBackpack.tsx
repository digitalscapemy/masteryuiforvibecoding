import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph: beg sekolah derma; alat tulis melompat keluar masuk bergilir. Tiga dakwat: pink neon, hijau laut, kuning. */
const PK = '#ff4f79', GR = '#0a7f78', YE = '#ffc21a', P = '#f8f1e2';
const R = mulberry32(91);
const GRAIN = Array.from({length: 1500}, () => `M${(R() * W).toFixed(0)} ${(R() * H).toFixed(0)}h${(1 + R() * 2.6).toFixed(1)}`).join('');
const dots = (id: string, c: string, g: number, r: number, a: number) => <pattern id={id} width={g} height={g} patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><circle cx={g / 2} cy={g / 2} r={r} fill={c} /></pattern>;
const M = {mixBlendMode: 'multiply' as const};
// barang: berdiri di y=0 (hujung bawah), naik ke atas
const Pencil = () => <g><path d="M-26 40V-230L0 -296L26 -230V40Z" fill={YE} /><path d="M-26 -230L0 -296L26 -230Z" fill={P} /><path d="M-9 -272L0 -296L9 -272Z" fill={GR} /><path d="M-9 -230V40M9 -230V40" stroke={PK} strokeWidth={5} style={M} /></g>;
const Ruler = () => <g><rect x={-34} y={-300} width={68} height={340} fill={PK} /><path d={Array.from({length: 13}, (_, i) => `M-34 ${-280 + i * 23}h${i % 3 ? 20 : 36}`).join('')} stroke={P} strokeWidth={6} /></g>;
const Book = () => <g><rect x={-92} y={-250} width={184} height={290} rx={8} fill={GR} /><rect x={-92} y={-250} width={34} height={290} fill="url(#d2)" style={M} /><path d="M-30 -190H66V-110H-30Z" fill={P} /><path d="M-12 -164H48M-12 -138H28" stroke={PK} strokeWidth={9} strokeLinecap="round" /></g>;
const Bottle = () => <g><rect x={-44} y={-216} width={88} height={256} rx={20} fill={PK} /><rect x={-28} y={-262} width={56} height={52} rx={8} fill={GR} /><rect x={-44} y={-140} width={88} height={64} fill={YE} style={M} /><path d="M0 -128C-20 -104 -16 -90 0 -88C16 -90 20 -104 0 -128Z" fill={P} /></g>;
const Brush = () => <g><path d="M-13 40L-8 -190H8L13 40Z" fill={GR} /><rect x={-15} y={-214} width={30} height={34} fill={P} /><path d="M-15 -214C-26 -256 -8 -284 4 -312C14 -280 26 -254 15 -214Z" fill={PK} /></g>;
const Note = () => <g><rect x={-74} y={-206} width={148} height={246} rx={6} fill={YE} /><path d={[-170, -140, -110, -80].map((y) => `M-46 ${y}H52`).join('')} stroke={GR} strokeWidth={6} /><path d={Array.from({length: 7}, (_, i) => `M${-60 + i * 20} -222v32`).join('')} stroke={PK} strokeWidth={8} strokeLinecap="round" /></g>;
const IT = [{c: Book, x: -96, a: -8}, {c: Ruler, x: 128, a: 12}, {c: Note, x: 40, a: 5}, {c: Pencil, x: -168, a: -16}, {c: Bottle, x: 176, a: 16}, {c: Brush, x: -30, a: -3}, {c: Pencil, x: 92, a: 9}];
export const M413SchoolBackpack: React.FC = () => {
  const t = useT(), CX = 1290, RIM = 520;
  const up = (i: number) => { const p = (((t * 2 - i / IT.length) % 1) + 1) % 1; return p < 0.5 ? Math.sin((p / 0.5) * Math.PI) : 0; };
  const tot = IT.reduce((s, _, i) => { const p = (((t * 2 - i / IT.length - 0.5) % 1) + 1) % 1; return s + (p < 0.12 ? Math.sin((p / 0.12) * Math.PI) : 0); }, 0) * 0.028;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{dots('d1', PK, 17, 4.4, 30)}{dots('d2', PK, 13, 4.6, 60)}{dots('d3', GR, 15, 4.6, 15)}{dots('d4', YE, 22, 7, 45)}<clipPath id="ab"><path d={`M0 -400H${W}V${RIM + 60}H0Z`} /></clipPath></defs>
        <rect width={W} height={H} fill={P} />
        <circle cx={CX} cy={480} r={430} fill="url(#d4)" style={M} /><circle cx={CX - 20} cy={466} r={330} fill={YE} style={M} opacity={0.85} />
        <path d={`M0 930C500 900 1300 950 ${W} 916V${H}H0Z`} fill={GR} style={M} /><path d={`M0 950C500 920 1300 970 ${W} 936V${H}H0Z`} fill="url(#d1)" style={M} />
        {/* bintang + planet kertas melayang di kiri */}
        {[[180, 210, 46, 0], [470, 130, 28, 0.3], [690, 330, 34, 0.6], [250, 690, 30, 0.8], [800, 120, 22, 0.5], [1780, 200, 30, 0.2]].map(([x, y, r, p], i) => <g key={i} transform={`translate(${x} ${y + 14 * wave(t, 1, p)}) rotate(${(i % 2 ? 1 : -1) * t * 72})`} style={M}><path d={Array.from({length: 10}, (_, k) => { const a = (k * TAU) / 10, q = k % 2 ? r * 0.46 : r; return `${k ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} fill={[PK, YE, GR][i % 3]} /></g>)}
        <g transform={`translate(0 ${940}) scale(${1 + tot} ${1 - tot}) translate(0 -940)`} style={{transformOrigin: `${CX}px 0px`}}>
          {/* tali atas + belakang */}
          <path d={`M${CX - 70} ${RIM - 66}C${CX - 70} ${RIM - 170} ${CX + 70} ${RIM - 170} ${CX + 70} ${RIM - 66}`} stroke={GR} strokeWidth={30} fill="none" />
          <path d={`M${CX - 236} ${RIM + 20}C${CX - 220} ${RIM - 90} ${CX + 220} ${RIM - 90} ${CX + 236} ${RIM + 20}Z`} fill={GR} /><path d={`M${CX - 236} ${RIM + 20}C${CX - 220} ${RIM - 90} ${CX + 220} ${RIM - 90} ${CX + 236} ${RIM + 20}Z`} fill="url(#d2)" style={M} />
          <g clipPath="url(#ab)">{IT.map((q, i) => { const u = up(i), C = q.c; return <g key={i} transform={`translate(${CX + q.x * (1 + 0.24 * u)} ${RIM + 150 - 40 * (i % 2) - 250 * u}) rotate(${q.a * (0.6 + 0.9 * u) + 5 * Math.sin(u * 5)})`}><g transform="translate(9 -7)" opacity={0.35} style={M}><C /></g><C /></g>; })}</g>
          {/* badan */}
          <path d={`M${CX - 252} ${RIM + 40}C${CX - 252} ${RIM} ${CX - 230} ${RIM - 8} ${CX - 200} ${RIM + 4}C${CX - 80} ${RIM + 46} ${CX + 80} ${RIM + 46} ${CX + 200} ${RIM + 4}C${CX + 230} ${RIM - 8} ${CX + 252} ${RIM} ${CX + 252} ${RIM + 40}L${CX + 270} 880Q${CX + 268} 940 ${CX + 206} 940H${CX - 206}Q${CX - 268} 940 ${CX - 270} 880Z`} fill={PK} /><path d={`M${CX + 90} ${RIM + 34}C${CX + 140} ${RIM + 24} ${CX + 180} ${RIM + 12} ${CX + 200} ${RIM + 4}C${CX + 230} ${RIM - 8} ${CX + 252} ${RIM} ${CX + 252} ${RIM + 40}L${CX + 270} 880Q${CX + 268} 940 ${CX + 206} 940H${CX + 90}Z`} fill="url(#d3)" style={M} />
          <path d={`M${CX - 226} ${RIM + 26}C${CX - 80} ${RIM + 72} ${CX + 80} ${RIM + 72} ${CX + 226} ${RIM + 26}`} stroke={P} strokeWidth={8} strokeDasharray="16 10" fill="none" />
          {[-1, 1].map((s) => <path key={s} d={`M${CX + s * 262} 700C${CX + s * 330} 700 ${CX + s * 330} 900 ${CX + s * 272} 900Z`} fill={GR} />)}
          <path d={`M${CX - 178} 700H${CX + 178}V864Q${CX + 178} 896 ${CX + 146} 896H${CX - 146}Q${CX - 178} 896 ${CX - 178} 864Z`} fill={YE} /><path d={`M${CX - 178} 700H${CX + 178}V864Q${CX + 178} 896 ${CX + 146} 896H${CX - 146}Q${CX - 178} 896 ${CX - 178} 864Z`} fill="url(#d1)" style={M} opacity={0.45} /><path d={`M${CX - 178} 734H${CX + 178}`} stroke={GR} strokeWidth={13} /><rect x={CX - 60 + 40 * wave(t, 2)} y={724} width={36} height={56} rx={8} fill={GR} />
          <g transform={`translate(${CX} 828) scale(${1 + 0.12 * Math.max(0, wave(t, 7))})`}><path d="M0 40C-64 -2 -42 -50 0 -18C42 -50 64 -2 0 40Z" fill={PK} /></g>
        </g>
        <path d={GRAIN} stroke={P} strokeWidth={2.4} opacity={0.75} />
      </svg>
    </AbsoluteFill>
  );
};
