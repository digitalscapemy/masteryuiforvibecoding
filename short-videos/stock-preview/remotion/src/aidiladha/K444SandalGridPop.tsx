import React from 'react';
import {f1, H, Lg, lit, sm, Svg, times, useT, W} from './K401CounterchangeCamels';

/** Grid pop art sandal: setiap petak sandal melangkah kiri/kanan; bulatan warna baru mengembang dari tengah petak (dua tukar setiap loop). */
const S = 270, BG = [['#ff5fa2', '#22c7d6'], ['#ffd23f', '#ff6b4a'], ['#2fd0a0', '#7a5cff'], ['#4a8bff', '#ffd23f'], ['#ff8a3c', '#2f3fd6']], SC = [['#2f3fd6', '#ffd23f'], ['#ff2e63', '#fff7e0'], ['#fff7e0', '#ff5fa2'], ['#ff6b4a', '#fff7e0'], ['#22c7d6', '#ff2e63']];
const Sandal: React.FC<{c: string; st: string; f: number}> = ({c, st, f}) => (
  <g transform={`scale(${f} 1)`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-2 98C-30 98 -34 66 -30 34C-28 12 -42 -14 -38 -52C-34 -88 -6 -104 16 -96C40 -86 40 -46 34 -14C28 16 32 42 28 66C24 88 14 98 -2 98Z" fill={c} stroke="#17131f" strokeWidth={7} /><path d="M-2 82C-18 82 -20 62 -18 40C-16 14 -28 -16 -25 -48C-22 -74 -4 -88 12 -83" fill="none" stroke={lit(c, 0.45)} strokeWidth={7} />
    <path d="M-37 -18C-26 -46 -8 -58 4 -66C16 -52 28 -36 35 -10" fill="none" stroke="#17131f" strokeWidth={24} /><path d="M-36 -18C-26 -44 -8 -56 4 -64C16 -50 28 -36 34 -10" fill="none" stroke={st} strokeWidth={12} /><circle cx={4} cy={-66} r={8} fill="#17131f" />
  </g>
);
export const K444SandalGridPop: React.FC = () => {
  const t = useT();
  return (
    <Svg bg="#fff3d6">
      <defs><pattern id="ht" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={9} cy={9} r={4} fill="#17131f" opacity={0.13} /></pattern><pattern id="hp" width={24} height={24} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={12} cy={12} r={5} fill="#ff5fa2" /></pattern><Lg id="fd" x1={0} y1={1} x2={0.5} y2={0} s={[[0, '#fff3d6', 0], [0.6, '#fff3d6', 1]]} />{times(20, (k) => <clipPath key={k} id={`q${k}`}><rect x={-S / 2} y={-S / 2} width={S} height={S} /></clipPath>)}</defs>
      <rect width={570} height={H} fill="#fff3d6" /><rect y={620} width={570} height={460} fill="url(#hp)" /><rect y={600} width={570} height={480} fill="url(#fd)" />
      {times(20, (k) => {
        const i = k % 5, j = Math.floor(k / 5), n = (i * 2 + j * 3) % 5, x = 570 + i * S + S / 2, y = j * S + S / 2, d = (i + j) * 0.045, q = (((t - d + 0.3) % 1) + 1) % 1, u1 = sm(q / 0.12), u2 = sm((q - 0.5) / 0.12), A = BG[n], base = q < 0.5 ? A[1] : A[0], top = q < 0.5 ? A[0] : A[1], u = q < 0.5 ? u1 : u2;
        const w = q > 0.055 && q < 0.555, st = Math.sin(6.28318 * (4 * t - d * 2)), l = Math.max(0, st), rr = Math.max(0, -st);
        return (
          <g key={k} transform={`translate(${x} ${y})`} clipPath={`url(#q${k})`}>
            <rect x={-S / 2} y={-S / 2} width={S} height={S} fill={base} />{u > 0.001 && <circle r={f1(u * 196)} fill={top} />}<rect x={-S / 2} y={-S / 2} width={S} height={S} fill="url(#ht)" />
            {[[-48, l, 1], [48, rr, -1]].map(([dx, h, f], z) => <g key={z}><g transform={`translate(${dx + 9 + h * 10} ${12 + h * 14}) scale(${0.86})`} opacity={0.32}><path transform={`scale(${f} 1)`} d="M-2 98C-30 98 -34 66 -30 34C-28 12 -42 -14 -38 -52C-34 -88 -6 -104 16 -96C40 -86 40 -46 34 -14C28 16 32 42 28 66C24 88 14 98 -2 98Z" fill="#17131f" /></g><g transform={`translate(${dx} ${f1(-h * 26)}) rotate(${f1(f * -4 - f * h * 7)}) scale(${f1((0.86 + h * 0.08) * 1000) / 1000})`}><Sandal c={SC[n][w ? 0 : 1] === (w ? A[0] : A[1]) ? '#fff7e0' : SC[n][w ? 0 : 1]} st={SC[n][w ? 1 : 0]} f={f} /></g></g>)}
            <rect x={-S / 2} y={-S / 2} width={S} height={S} fill="none" stroke="#17131f" strokeWidth={8} />
          </g>
        );
      })}
      <path d={`M570 0V${H}`} stroke="#17131f" strokeWidth={12} />
      <rect x={4} y={4} width={W - 8} height={H - 8} fill="none" stroke="#17131f" strokeWidth={8} />
    </Svg>
  );
};
