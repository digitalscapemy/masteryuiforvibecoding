import React from 'react';
import {f1, H, Lg, mix, mulberry32, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Jubin Delft: setiap jubin membalik (diskala mendatar) dan bertukar gambar haiwan; sepertiga kanan jubin putih kosong. */
const B = '#1f3f93', L = '#6f8fd0', P = '#c9d8f2';
const gnd = <g><path d="M-62 44C-30 36 30 38 62 44C40 52 -40 52 -62 44Z" fill={L} opacity={0.6} /><path d="M-50 44l-4 -14M-44 44l1 -11M46 44l4 -15M52 44l2 -9" stroke={B} strokeWidth={3} strokeLinecap="round" /></g>;
const ART: React.ReactNode[] = [
  <g key="sheep">{gnd}<path d="M-26 20V44M-14 22V44M12 22V44M24 20V44" stroke={B} strokeWidth={5} /><path d="M-38 6C-48 -4 -40 -20 -28 -18C-24 -32 -6 -34 0 -26C10 -36 28 -30 28 -18C40 -16 40 2 32 8C32 22 14 26 6 20C-4 28 -18 26 -22 18C-32 22 -42 16 -38 6Z" fill={P} stroke={B} strokeWidth={4} /><path d="M26 -20C40 -30 54 -20 52 -8C48 4 34 4 28 -4Z" fill={B} /><path d="M-24 -8q6 -8 12 0q6 -8 12 0q6 -8 12 0M-20 8q6 -8 12 0q6 -8 12 0" fill="none" stroke={L} strokeWidth={3} /></g>,
  <g key="cow">{gnd}<path d="M-36 14V44M-24 14V44M18 14V44M28 12V44" stroke={B} strokeWidth={6} /><path d="M-46 -18C-20 -26 10 -24 26 -28L42 -38L60 -26C62 -14 54 -8 44 -8L36 6C34 20 20 20 10 18H-34C-46 16 -48 0 -46 -18Z" fill={P} stroke={B} strokeWidth={4} strokeLinejoin="round" /><path d="M-34 -14C-22 -20 -14 -8 -22 0C-32 6 -42 -4 -34 -14ZM0 -18C12 -22 20 -10 12 -4C4 2 -8 -10 0 -18Z" fill={B} /><path d="M40 -36C34 -46 38 -52 44 -54M50 -34C54 -44 60 -46 64 -44M-46 -14C-58 -6 -56 10 -58 18" fill="none" stroke={B} strokeWidth={4} strokeLinecap="round" /></g>,
  <g key="goat">{gnd}<path d="M-30 12L-34 44M-20 14V44M16 12V44M24 8L30 44" stroke={B} strokeWidth={5} /><path d="M-40 -8C-24 -16 2 -14 16 -20L28 -46L50 -36C52 -28 46 -24 38 -24C34 -4 30 12 14 16H-30C-40 12 -42 2 -40 -8Z" fill={P} stroke={B} strokeWidth={4} strokeLinejoin="round" /><path d="M30 -46C22 -64 4 -66 -6 -56M36 -46C32 -66 16 -74 2 -70" fill="none" stroke={B} strokeWidth={5} strokeLinecap="round" /><path d="M42 -26l4 14M-40 -8l-10 -10M-24 -2h8M-6 -4h8M-16 6h8" stroke={B} strokeWidth={4} strokeLinecap="round" /></g>,
  <g key="camel">{gnd}<path d="M-32 8V44M-22 10V44M14 10V44M24 6V44" stroke={B} strokeWidth={5} /><path d="M-40 -8C-34 -22 -22 -18 -16 -26C-10 -42 6 -42 10 -24C18 -16 28 -14 32 -28L36 -48L58 -44C60 -36 54 -34 46 -34C44 -10 36 6 22 12H-28C-40 10 -44 2 -40 -8Z" fill={P} stroke={B} strokeWidth={4} strokeLinejoin="round" /><path d="M-22 -16C-10 -10 4 -10 14 -16M-14 -2h20" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /></g>,
  <g key="mill">{gnd}<path d="M-14 40L-8 -10H8L14 40Z" fill={P} stroke={B} strokeWidth={4} /><path d="M-10 -10L0 -22L10 -10Z" fill={B} /><path d="M0 -12L-34 -44M0 -12L34 -44M0 -12L-32 18M0 -12L32 18" stroke={B} strokeWidth={4} /><path d="M-34 -44l12 -4l22 32zM34 -44l4 12l-32 22zM32 18l-12 4l-20 -30zM-32 18l-4 -12l32 -20z" fill={L} /></g>,
  <g key="tulip">{gnd}<path d="M0 44V-4M0 34C-20 28 -28 10 -30 -4C-14 2 -4 14 0 30C4 14 14 2 30 -4C28 10 20 28 0 34" fill={L} stroke={B} strokeWidth={4} strokeLinejoin="round" /><path d="M0 -4C-22 -6 -22 -34 -18 -48L-8 -36L0 -54L8 -36L18 -48C22 -34 22 -6 0 -4Z" fill={P} stroke={B} strokeWidth={4} strokeLinejoin="round" /></g>,
];
const S = 180, corner = 'M0 0H34C30 12 20 10 18 18C10 20 12 30 0 34Z';
export const K415DelftHerdTiles: React.FC = () => {
  const t = useT(), r = mulberry32(17);
  return (
    <Svg bg="#b9b3a6">
      <defs><Lg id="gz" x2={1} s={[[0, '#ffffff', 0.55], [0.45, '#ffffff', 0], [1, '#1f3f93', 0.08]]} /><Lg id="swp" x2={1} y2={0} s={[[0, '#ffffff', 0], [0.5, '#ffffff', 0.5], [1, '#ffffff', 0]]} /></defs>
      {times(66, (k) => {
        const i = k % 11, j = Math.floor(k / 11), x = i * S + S / 2 - 30, y = j * S + S / 2, tone = mix('#f4f2ea', '#e6e9ee', r()), a = Math.floor(r() * 6), b = (a + 1 + Math.floor(r() * 5)) % 6, plain = i >= 7 && !(i === 7 && j % 2 === 0);
        // dua kali balik setiap loop: a->b, b->a
        const p = (i * 0.045 + j * 0.03), q = ((t - p) % 1 + 1) % 1, fl = (c: number) => { const u = (q - c) / 0.09; return u > 0 && u < 1 ? u : -1; };
        const u1 = fl(0.05), u2 = fl(0.55), u = u1 >= 0 ? u1 : u2, sx = plain || u < 0 ? 1 : Math.abs(Math.cos(Math.PI * u)), art = q > 0.095 && q <= 0.595 ? b : a;
        return (
          <g key={k} transform={`translate(${x} ${y})`}><rect x={-S / 2 + 3} y={-S / 2 + 3} width={S - 6} height={S - 6} fill="#8d8677" />
            <g transform={`scale(${f1(Math.max(0.02, sx) * 1000) / 1000} ${1 + (1 - sx) * 0.05})`}>
              <rect x={-S / 2 + 3} y={-S / 2 + 3} width={S - 6} height={S - 6} rx={4} fill={tone} />
              {!plain && <g>{times(4, (c) => <path key={c} transform={`rotate(${c * 90}) translate(${-S / 2 + 5} ${-S / 2 + 5})`} d={corner} fill={B} />)}<circle r={70} cy={-2} fill="none" stroke={L} strokeWidth={2} strokeDasharray="2 6" /><g transform={`scale(${(k * 7) % 3 ? 1.06 : -1.06} 1.06)`}>{ART[art]}</g></g>}
              <rect x={-S / 2 + 3} y={-S / 2 + 3} width={S - 6} height={S - 6} rx={4} fill="url(#gz)" /><path d={`M${-S / 2 + 5} ${S / 2 - 6}V${-S / 2 + 6}H${S / 2 - 6}`} stroke="#fff" strokeOpacity={0.8} strokeWidth={2.4} fill="none" />
              {sx < 1 && <rect x={-S / 2 + 3} y={-S / 2 + 3} width={S - 6} height={S - 6} fill="#16264f" opacity={(1 - sx) * 0.45} />}
            </g>
          </g>
        );
      })}
      <g transform={`translate(${f1(-900 + t * 3800)} 0) skewX(-20)`}><rect width={420} height={H} fill="url(#swp)" opacity={0.7} /></g>
      <ellipse cx={1600} cy={540} rx={10} ry={10} fill="none" opacity={0.5 + 0.1 * wave(t, 1)} /><Vig c="#101c3c" o={0.36} cx={0.6} />
    </Svg>
  );
};
