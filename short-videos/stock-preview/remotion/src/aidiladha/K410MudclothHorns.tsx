import React from 'react';
import {clamp, f1, H, mulberry32, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Bogolan: petak berlambang tanduk, zigzag dan titik; warna petak songsang bergilir seperti lumpur meresap dari tengah. */
const S = 300, D = '#22160f', L = '#eadfc8';
const jag = (seed: number) => { const r = mulberry32(seed); return (d: number) => (r() - 0.5) * d; };
/** garis tangan: poligon bergetar tetap */
const ln = (p: number[][], seed: number) => { const j = jag(seed); let d = `M${f1(p[0][0])} ${f1(p[0][1])}`; for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 22)); for (let k = 1; k <= n; k++) d += `L${f1(a[0] + ((b[0] - a[0]) * k) / n + j(4))} ${f1(a[1] + ((b[1] - a[1]) * k) / n + j(4))}`; } return d; };
const spiral = (x: number, y: number, r: number, dir: number, a0: number, turns: number) => times(26, (i) => { const k = i / 25, a = a0 + dir * k * TAU * turns, q = r * (1 - k * 0.86); return [x + q * Math.cos(a), y + q * Math.sin(a)]; });
const SYM = [
  (s: number) => ln([[0, 100], [0, 10]], s) + ln([[0, 14], [-40, -36], ...spiral(-70, -36, 34, -1, 0, 1.25)], s + 1) + ln([[0, 14], [40, -36], ...spiral(70, -36, 34, 1, Math.PI, 1.25)], s + 2) + ln([[-42, 60], [0, 86], [42, 60]], s + 3),
  (s: number) => times(4, (k) => ln(times(9, (i) => [-108 + i * 27, -78 + k * 52 + (i % 2 ? -20 : 14)]), s + k)).join(''),
  (s: number) => ln([[0, -104], [104, 0], [0, 104], [-104, 0], [0, -104]], s) + ln([[0, -62], [62, 0], [0, 62], [-62, 0], [0, -62]], s + 1) + ln([[-20, 0], [20, 0]], s + 2) + ln([[0, -20], [0, 20]], s + 3),
  (s: number) => times(5, (k) => ln([[-104, -88 + k * 44], [104, -88 + k * 44]], s + k)).join('') + times(4, (k) => ln([[-78 + k * 52, -88], [-78 + k * 52, 88]], s + 9 + k)).join(''),
  (s: number) => ln([[-100, -100], [100, 100]], s) + ln([[100, -100], [-100, 100]], s + 1) + [[0, -76], [76, 0], [0, 76], [-76, 0]].map(([x, y], i) => ln([[x - 14, y], [x + 14, y]], s + 4 + i)).join(''),
];
const GRID = [[0, 1, 2, 0, 3, 1, 4], [3, 0, 4, 1, 0, 2, 0], [2, 4, 0, 3, 1, 0, 3]];
export const K410MudclothHorns: React.FC = () => {
  const t = useT(), r = mulberry32(8);
  return (
    <Svg bg={D}>
      <defs>
        <Rg id="mud" cx={0.4} cy={0.4} r={0.8} s={[[0, '#3a2517'], [1, '#1b110b']]} />
        <pattern id="wv" width={7} height={7} patternUnits="userSpaceOnUse"><path d="M0 1.5H7M1.5 0V7" stroke="#fff" strokeOpacity={0.07} strokeWidth={1.4} /><path d="M0 5H7M5 0V7" stroke="#000" strokeOpacity={0.2} strokeWidth={1.4} /></pattern>
        {GRID.flatMap((g, j) => g.map((_, i) => <clipPath key={`${i}-${j}`} id={`c${i}-${j}`}><rect x={-S / 2 + 5} y={-S / 2 + 5} width={S - 10} height={S - 10} /></clipPath>))}
      </defs>
      <rect width={W} height={H} fill="url(#mud)" />
      {GRID.flatMap((g, j) => g.map((n, i) => {
        const x = -90 + i * S + S / 2 - (j % 2 ? 60 : 0), y = 90 + j * S + S / 2, base = (i + j) % 2, sd = i * 31 + j * 77 + 3;
        const w = clamp(0.5 + 1.1 * wave(t, 1, -(i * 0.13 + j * 0.21))), R = w * 235, d = SYM[n](sd), A = base ? L : D, B = base ? D : L;
        return (
          <g key={`${i}-${j}`} transform={`translate(${x} ${y})`} clipPath={`url(#c${i}-${j})`}>
            <rect x={-S / 2} y={-S / 2} width={S} height={S} fill={A} /><path d={d} fill="none" stroke={B} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            {R > 1 && <g><clipPath id={`k${i}-${j}`}><path d={times(28, (k) => { const a = (k / 28) * TAU, q = R * (1 + 0.09 * Math.sin(k * 2.4 + sd)); return `${k ? 'L' : 'M'}${f1(q * Math.cos(a))} ${f1(q * Math.sin(a))}`; }).join('') + 'Z'} /></clipPath><g clipPath={`url(#k${i}-${j})`}><rect x={-S / 2} y={-S / 2} width={S} height={S} fill={B} /><path d={d} fill="none" stroke={A} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g></g>}
          </g>
        );
      }))}
      {[45, 1035].map((y) => <g key={y}><rect y={y - 45} width={W} height={90} fill="#a4552b" /><path d={times(49, (i) => `M${f1(i * 40 - 20 + ((t * 80 * (y < 500 ? 1 : -1)) % 40))} ${y + 20}l20 -40l20 40`).join('')} fill="none" stroke={L} strokeWidth={9} strokeLinejoin="round" /><path d={`M0 ${y + (y < 500 ? 45 : -45)}H${W}`} stroke={D} strokeWidth={8} /></g>)}
      {times(300, (i) => <circle key={i} cx={f1(r() * W)} cy={f1(r() * H)} r={f1(1 + r() * 3.4)} fill={i % 3 ? '#1b110b' : '#a4552b'} opacity={0.16} />)}
      <rect width={W} height={H} fill="url(#wv)" /><Vig o={0.42} />
    </Svg>
  );
};
