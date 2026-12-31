import React from 'react';
import {f1, H, Lg, mulberry32, sm, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Kotak mancis vintaj: label haiwan tanpa tulisan; laci menggelongsor keluar menunjukkan batang mancis, kemudian masuk semula bergilir. */
const INK = '#23303f', RD = '#c8432f', YL = '#e8b04a', CR = '#f4e6c6', GN = '#4d7f6b';
const ART: [string, string, React.ReactNode][] = [
  [YL, RD, <g key="ram"><path d="M-46 62C-50 20 -30 -6 0 -8C30 -6 50 20 46 62Z" fill={CR} /><path d="M-24 -52C-24 -78 24 -78 24 -52C26 -20 14 14 0 18C-14 14 -26 -20 -24 -52Z" fill={INK} /><path d="M-18 -60C-54 -84 -80 -46 -62 -20C-50 -4 -30 -16 -36 -32M18 -60C54 -84 80 -46 62 -20C50 -4 30 -16 36 -32" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" /><circle cx={-9} cy={-34} r={4} fill={CR} /><circle cx={9} cy={-34} r={4} fill={CR} /></g>],
  [GN, YL, <g key="cam"><path d="M-62 58V8C-66 -20 -40 -24 -26 -26C-20 -62 16 -62 22 -26C36 -20 42 -28 44 -48C46 -68 56 -72 78 -62L74 -50L62 -50C62 -16 54 0 40 4V58H28V12H-48V58Z" fill={INK} /><path d="M-24 -28C-16 -52 10 -52 18 -28L10 -4H-16Z" fill={RD} /></g>],
  [RD, CR, <g key="cow"><path d="M-70 58V-10C-68 -26 -40 -28 20 -28L36 -44L60 -34C66 -20 58 -10 46 -10L42 10V58H28V18H-54V58Z" fill={INK} /><path d="M34 -44C26 -56 32 -66 42 -66M50 -40C52 -54 62 -58 70 -52" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-46 -18C-30 -26 -22 -10 -34 -2C-48 4 -58 -10 -46 -18ZM-6 -20C8 -24 14 -8 4 -2C-8 4 -18 -14 -6 -20Z" fill={CR} /></g>],
  [CR, GN, <g key="goat"><path d="M-54 58L-48 6C-54 -14 -36 -20 0 -18C14 -22 20 -34 28 -48L56 -40C60 -28 50 -22 40 -22C38 0 32 10 26 14L30 58H16L10 18H-32L-38 58Z" fill={INK} /><path d="M30 -48C16 -80 -8 -82 -24 -66M38 -50C32 -84 8 -96 -12 -88" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M46 -24l4 18" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>],
  [YL, GN, <g key="palm"><path d="M-10 58C-4 20 -4 -10 2 -30L12 -30C8 -4 10 24 14 58Z" fill={INK} />{times(7, (i) => <path key={i} transform={`translate(6 -30) rotate(${-190 + i * 33})`} d="M0 0C20 -18 50 -14 66 8C44 0 20 4 0 6Z" fill={INK} />)}<path d="M-60 58Q0 40 60 58Z" fill={RD} /></g>],
  [RD, YL, <g key="roo"><path d="M-4 40V58M12 40V58" stroke={INK} strokeWidth={7} /><path d="M-60 -34C-44 -14 -26 -18 -10 -22C10 -26 14 -40 18 -56C30 -70 50 -60 46 -42C48 -4 38 40 0 42C-40 42 -58 10 -60 -34Z" fill={INK} /><path d="M18 -58C14 -74 26 -76 30 -68C34 -80 48 -74 44 -62Z" fill={CR} /><path d="M46 -46l18 8l-18 6z" fill={CR} /></g>],
];
const BW = 250, BH = 300;
export const K447MatchboxLabels: React.FC = () => {
  const t = useT(), r = mulberry32(3);
  return (
    <Svg bg="#6d5640">
      <defs><Lg id="tb" x2={1} s={[[0, '#a78a66'], [0.6, '#86694a'], [1, '#5f4730']]} /><Lg id="wh" x2={1} s={[[0, '#ffffff', 0.22], [0.5, '#ffffff', 0], [1, '#000000', 0.16]]} /></defs>
      <rect width={W} height={H} fill="url(#tb)" />
      <path d={times(48, (i) => { const x = i * 41 + r() * 20, a = r() * 20; return `M${f1(x)} 0C${f1(x - a)} 360 ${f1(x + a)} 720 ${f1(x)} ${H}`; }).join('')} stroke="#4a341f" strokeOpacity={0.28} strokeWidth={3} fill="none" />
      {times(9, (k) => {
        const i = k % 3, j = Math.floor(k / 3), a = ART[(k * 5 + j) % 6], x = 100 + i * 400, y = 40 + j * 344, q = (((t - k * 0.085) % 1) + 1) % 1, o = sm(q / 0.12) * (1 - sm((q - 0.42) / 0.12)), dx = o * 128, h = BH;
        return (
          <g key={k} transform={`translate(${x} ${y}) rotate(${((k * 37) % 5) - 2} ${BW / 2} ${BH / 2})`}>
            <rect x={10} y={14} width={BW + dx} height={h} rx={6} fill="#1f1408" opacity={0.34} />
            {/* laci */}
            <g transform={`translate(${f1(dx)} 0)`}><rect x={6} y={8} width={BW - 8} height={h - 16} fill="#e9dcbd" stroke="#b39c72" strokeWidth={3} /><rect x={18} y={20} width={BW - 32} height={h - 40} fill="#8d7752" />{times(15, (m) => <g key={m} transform={`translate(0 ${26 + m * 17})`}><rect x={24} width={BW - 66} height={9} rx={2} fill={m % 2 ? '#f0d9a8' : '#e2c48c'} /><rect x={BW - 48} y={-2.5} width={24} height={14} rx={7} fill={m % 3 ? RD : '#8f2a1d'} /></g>)}</g>
            {/* sarung label */}
            <rect width={BW} height={h} rx={4} fill={CR} /><rect x={12} y={12} width={BW - 24} height={h - 24} fill={a[0]} stroke={INK} strokeWidth={5} /><circle cx={BW / 2} cy={h / 2 - 12} r={92} fill={a[1]} />
            <g transform={`translate(${BW / 2} ${h / 2 - 12}) rotate(${f1(t * 60)})`}>{times(12, (m) => <path key={m} transform={`rotate(${m * 30})`} d="M-7 -100L0 -116L7 -100Z" fill={INK} />)}</g>
            <g transform={`translate(${BW / 2} ${h / 2 - 8}) rotate(${f1(3 * wave(t, 1, k * 0.2))})`}>{a[2]}</g>
            {[[30, 30], [BW - 30, 30], [30, h - 30], [BW - 30, h - 30]].map(([u, v], m) => <path key={m} transform={`translate(${u} ${v})`} d="M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z" fill={INK} />)}<path d={`M40 ${h - 42}H${BW - 40}M58 ${h - 32}H${BW - 58}`} stroke={INK} strokeWidth={4} />
            <rect width={BW} height={h} rx={4} fill="url(#wh)" /><rect x={BW - 9} width={9} height={h} fill="#5b3a24" opacity={0.85} />
          </g>
        );
      })}
      {/* batang mancis longgar di ruang kanan */}
      {[[1420, 940, -14], [1560, 1000, 8], [1700, 925, -32]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={6} y={9} width={170} height={11} fill="#1f1408" opacity={0.35} /><rect width={160} height={11} rx={2} fill="#f0d9a8" /><rect x={148} y={-3} width={28} height={17} rx={8} fill={RD} /></g>)}
      <Vig c="#1a0f05" o={0.45} />
    </Svg>
  );
};
