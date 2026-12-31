import React from 'react';
import {f1, H, Lg, mulberry32, Rg, Svg, times, upDown, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Shyrdak: motif felt putih terangkat dari lubang felt merah, melayang, kemudian bertaut semula satu petak demi satu. */
const curl = (sx: number, sy: number) => `M0 0C${sx * 20} ${sy * 60} ${sx * 40} ${sy * 104} ${sx * 88} ${sy * 104}C${sx * 128} ${sy * 104} ${sx * 136} ${sy * 58} ${sx * 104} ${sy * 48}C${sx * 82} ${sy * 42} ${sx * 68} ${sy * 58} ${sx * 78} ${sy * 72}`;
const ALL = [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => curl(a, b)).join('') + 'M0 -128V128M-128 0H128';
const Motif: React.FC<{c: string; e: string; w?: number}> = ({c, e, w = 32}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={ALL} stroke={e} strokeWidth={w + 9} /><path d={ALL} stroke={c} strokeWidth={w} /><g transform="rotate(45)"><rect x={-26} y={-26} width={52} height={52} fill={c} stroke={e} strokeWidth={5} /></g></g>
);
const S = 330;
export const K412ShyrdakFelt: React.FC = () => {
  const t = useT(), r = mulberry32(5);
  const fib = (n: number, w: number, h: number, sd: number) => { const q = mulberry32(sd); return times(n, () => { const x = q() * w, y = q() * h, a = q() * 6.3; return `M${f1(x)} ${f1(y)}q${f1(12 * Math.cos(a))} ${f1(12 * Math.sin(a))} ${f1(22 * Math.cos(a + 0.8))} ${f1(22 * Math.sin(a + 0.8))}`; }).join(''); };
  const RUG = fib(700, 1130, 1130, 1), TB = fib(200, W, H, 2);
  return (
    <Svg bg="#c9b79a">
      <defs>
        <Lg id="tb" x2={1} s={[[0, '#e9ddc7'], [1, '#c5b08c']]} /><Lg id="rd" x2={1} s={[[0, '#c92a25'], [1, '#97171b']]} />
        <Rg id="so" s={[[0, '#2a0808', 0.55], [0.7, '#2a0808', 0.25], [1, '#2a0808', 0]]} />
      </defs>
      <rect width={W} height={H} fill="url(#tb)" /><path d={TB} stroke="#a58c62" strokeOpacity={0.4} strokeWidth={1.4} fill="none" />
      <g transform="translate(-60 -30) rotate(-3 600 540)">
        <rect x={34} y={44} width={1130} height={1130} rx={20} fill="#3a2410" opacity={0.28} />
        <rect width={1130} height={1130} rx={18} fill="#1f1b1c" /><rect x={18} y={18} width={1094} height={1094} rx={12} fill="url(#rd)" />
        {/* sempadan gigi tanduk */}
        {times(4, (e) => <g key={e} transform={`rotate(${e * 90} 565 565)`}>{times(13, (i) => <path key={i} transform={`translate(${84 + i * 80} 60)`} d="M0 26C-26 26 -30 -6 -8 -8C6 -8 6 10 -4 10M0 26C26 26 30 -6 8 -8M0 26V-22" fill="none" stroke="#f3ead8" strokeWidth={9} strokeLinecap="round" />)}</g>)}
        <rect x={104} y={104} width={922} height={922} fill="none" stroke="#1f1b1c" strokeWidth={10} />
        {times(9, (k) => {
          const i = k % 3, j = Math.floor(k / 3), x = 104 + 154 + i * 307, y = 104 + 154 + j * 307, d = ((i + j) / 5) * 0.62, u = upDown(t, 0.04 + d * 0.6, 0.18 + d * 0.6, 0.55 + d * 0.6, 0.7 + d * 0.6), alt = (i + j) % 2;
          const lift = u * 1, s = (S / 330) * (0.94 + 0.1 * lift);
          return (
            <g key={k} transform={`translate(${x} ${y})`}>
              {alt === 1 && <rect x={-150} y={-150} width={300} height={300} fill="#23201f" />}
              <Motif c={alt ? '#0e0c0c' : '#5e0d12'} e={alt ? '#c92a25' : '#f3ead8'} />
              {u > 0.01 && <g transform={`translate(${f1(26 * lift)} ${f1(34 * lift)}) scale(${1 + 0.06 * lift})`} opacity={0.4}><path d={ALL} stroke="#1a0506" strokeWidth={36} fill="none" strokeLinecap="round" /></g>}
              <g transform={`translate(${f1(-16 * lift)} ${f1(-26 * lift)}) rotate(${f1(lift * 7 + lift * 1.5 * wave(t, 3, k * 0.2))}) scale(${f1(s * 1000) / 1000})`}><Motif c={alt ? '#e4552d' : '#f6eee0'} e={alt ? '#a8261d' : '#cdbfa6'} /><path d={ALL} fill="none" stroke={alt ? '#ffb08a' : '#ffffff'} strokeWidth={3} strokeDasharray="7 11" strokeOpacity={0.75} strokeLinecap="round" /></g>
            </g>
          );
        })}
        <path d={RUG} stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} fill="none" />
      </g>
      {/* gulungan benang bulu + gunting ringkas di kanan bawah */}
      <g transform="translate(1640 850)"><ellipse cx={14} cy={86} rx={150} ry={40} fill="#3a2410" opacity={0.3} /><g transform={`rotate(${f1(8 * wave(t, 1))})`}><circle r={104} fill="#1f6d6b" />{times(7, (i) => <path key={i} d={`M-100 ${-24 + i * 9}Q0 ${-110 + i * 24} 100 ${-24 + i * 9}`} stroke="#54a59b" strokeWidth={5} fill="none" />)}{times(6, (i) => <path key={i} d={`M${-60 + i * 12} -84Q${20 + i * 12} 0 ${-50 + i * 14} 88`} stroke="#124846" strokeWidth={4} fill="none" />)}</g><path d={`M96 40C160 90 200 30 ${f1(250 + 10 * wave(t, 1))} 70S330 60 360 100`} stroke="#1f6d6b" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      {times(0, () => r())}<Vig c="#3a2410" o={0.34} />
    </Svg>
  );
};
