import React from 'react';
import {clamp, f1, H, Lg, mulberry32, poly, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Bilik rumah Najdi: berkas cahaya dari lubang segi tiga dinding kiri menyapu lantai dan dinding; debu berkilau di dalam berkas. */
const TRI: [number, number, number][] = [...times(5, (i) => [120 + i * 92, 236 + (i % 2) * 6, 1] as [number, number, number]), ...times(4, (i) => [166 + i * 92, 330, 1] as [number, number, number]), ...times(3, (i) => [212 + i * 92, 424, 1] as [number, number, number])];
export const K472NajdiMudHouse: React.FC = () => {
  const t = useT(), r = mulberry32(11), a = wave(t, 1), FY = 800;
  /** lubang di dinding kiri (perspektif): x 0..640 → dinding menyerong */
  const P = (x: number, y: number): [number, number] => [x * 0.98, 540 + (y - 540) * (1.42 - (x / 640) * 0.42)];
  const patch = TRI.map(([x, y]) => { const cx = 900 + (x - 300) * 1.7 + a * 330, cy = FY + 40 + (430 - y) * 0.62 + 20 * a; return {p: P(x, y), cx, cy}; });
  return (
    <Svg bg="#6b4426">
      <defs>
        <Lg id="lw" x2={1} y2={0} s={[[0, '#7a4d2a'], [1, '#a06c3e']]} /><Lg id="bw" x2={1} s={[[0, '#c9925a'], [0.5, '#b67e48'], [1, '#8a5a32']]} /><Lg id="fl" s={[[0, '#a8713f'], [1, '#6b4224']]} /><Lg id="cl" s={[[0, '#3a2212'], [1, '#6b4226']]} />
        <Rg id="gl" s={[[0, '#ffdf9a', 0.55], [1, '#ffdf9a', 0]]} /><Lg id="bm" x2={1} y2={1} s={[[0, '#fff0c0', 0.5], [1, '#ffdc94', 0.08]]} />
      </defs>
      <path d={poly([[640, 156], [W, 156], [W, FY], [640, FY]])} fill="url(#bw)" /><path d={poly([[0, -60], [640, 156], [640, FY], [0, 1140]])} fill="url(#lw)" /><path d={poly([[0, 1140], [640, FY], [W, FY], [W, H], [0, H]])} fill="url(#fl)" /><path d={poly([[0, -60], [640, 156], [W, 156], [W, 0], [0, 0]])} fill="url(#cl)" />
      {times(15, (i) => <path key={i} d={`M${640 + i * 92} 156L${f1(640 + i * 92 - 90 + i * 16)} 0`} stroke="#8a5c34" strokeWidth={22} strokeLinecap="round" />)}{times(15, (i) => <circle key={i} cx={640 + i * 92} cy={162} r={13} fill="#5a3820" />)}
      {/* tekstur lumpur */}
      <path d={times(420, () => { const x = 640 + r() * 1280, y = 170 + r() * 620; return `M${f1(x)} ${f1(y)}q${f1(6 + r() * 14)} ${f1(-4 + r() * 8)} ${f1(14 + r() * 26)} 0`; }).join('')} stroke="#7a4d28" strokeOpacity={0.26} strokeWidth={3} fill="none" strokeLinecap="round" /><path d={times(180, () => { const x = 640 + r() * 1280, y = 170 + r() * 620; return `M${f1(x)} ${f1(y)}h.1`; }).join('')} stroke="#ecc088" strokeOpacity={0.4} strokeWidth={5} strokeLinecap="round" />
      {/* jalur plaster gypsum + bergerigi */}
      <path d={`M640 286H${W}M640 640H${W}`} stroke="#f0dcb8" strokeWidth={7} opacity={0.85} /><path d={times(27, (i) => `M${650 + i * 48} 286l24 34l24 -34z`).join('')} fill="#f0dcb8" opacity={0.85} />
      {/* pintu Najdi berlukis */}
      <g transform="translate(1660 420)"><rect x={-24} y={-24} width={248} height={404} fill="#5a3820" /><rect width={200} height={380} fill="#8a4a24" />{times(4, (j) => times(2, (i) => <g key={`${i}${j}`} transform={`translate(${50 + i * 100} ${50 + j * 93})`}><rect x={-42} y={-38} width={84} height={76} fill={(i + j) % 2 ? '#c4452f' : '#2f7a5c'} /><circle r={26} fill="#f2c14e" />{times(8, (k) => <path key={k} transform={`rotate(${k * 45})`} d="M-5 0L0 -24L5 0Z" fill="#23180f" />)}<circle r={7} fill="#fff4d8" /></g>))}<path d="M100 0V380" stroke="#3a2212" strokeWidth={6} /><circle cx={88} cy={200} r={9} fill="#e2b45a" /></g>
      {/* rak dinding + dallah */}
      <g transform="translate(1120 470)"><path d="M-150 100V-20L-90 -90H90L150 -20V100Z" fill="#5f3c20" /><path d="M-150 100H150" stroke="#f0dcb8" strokeWidth={7} />{[[-86, 1], [0, 1.25], [84, 0.9]].map(([x, s], i) => <g key={i} transform={`translate(${x} 96) scale(${s})`}><path d="M-22 0C-30 -24 -12 -40 -12 -58H12C12 -40 30 -24 22 0Z" fill="#d9a441" /><path d="M-12 -58L-42 -72L-22 -46M20 -20C44 -20 44 -56 12 -54" fill="none" stroke="#d9a441" strokeWidth={6} strokeLinecap="round" /><path d="M-10 -58L0 -80L10 -58Z" fill="#b9822c" /><path d={`M-6 -${50}q-4 24 -8 40`} stroke="#fff0c0" strokeOpacity={0.5 + 0.4 * wave(t, 1, i * 0.2)} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}</g>
      {/* permaidani + bantal */}
      <path d={poly([[780, 850], [1560, 850], [1800, 1030], [640, 1030]])} fill="#8e2a22" /><path d={poly([[806, 862], [1540, 862], [1742, 1014], [700, 1014]])} fill="none" stroke="#f0dcb8" strokeWidth={5} />{times(9, (i) => <path key={i} d={poly([[880 + i * 74, 900], [910 + i * 76, 934], [866 + i * 82, 972], [826 + i * 78, 934]])} fill={i % 2 ? '#e2a83a' : '#23180f'} />)}
      {times(4, (i) => <g key={i} transform={`translate(${760 + i * 196} 792)`}><rect x={-88} y={-44} width={176} height={74} rx={20} fill={i % 2 ? '#a8362a' : '#2f5f4c'} /><path d="M-70 -44v74M-40 -44v74M40 -44v74M70 -44v74" stroke="#f0dcb8" strokeWidth={6} opacity={0.75} /></g>)}
      {/* tompok cahaya di lantai */}
      {patch.map((q, i) => <g key={i}><path d={poly([[q.cx - 44, q.cy + 26], [q.cx + 12, q.cy - 30], [q.cx + 50, q.cy + 26]])} fill="#ffe7a8" opacity={0.62} /><path d={poly([[q.cx - 60, q.cy + 34], [q.cx + 12, q.cy - 42], [q.cx + 68, q.cy + 34]])} fill="#ffdf94" opacity={0.2} /></g>)}
      {/* berkas */}
      {patch.map((q, i) => <path key={i} d={poly([[q.p[0] - 18, q.p[1] + 22], [q.p[0] + 4, q.p[1] - 28], [q.cx + 14, q.cy - 30], [q.cx + 50, q.cy + 26], [q.cx - 44, q.cy + 26]])} fill="url(#bm)" opacity={0.34} />)}
      {/* lubang */}
      {patch.map((q, i) => { const s = 1.42 - (TRI[i][0] / 640) * 0.42; return <g key={i} transform={`translate(${f1(q.p[0])} ${f1(q.p[1])}) scale(${f1(s * 100) / 100})`}><path d="M-34 28L0 -36L34 28Z" fill="#4a2c16" /><path d="M-24 23L0 -24L25 23Z" fill="#fff8dc" /></g>; })}
      <circle cx={330} cy={330} r={520} fill="url(#gl)" opacity={0.8 + 0.12 * wave(t, 1)} />
      {/* debu */}
      {times(54, (i) => { const k = mulberry32(i + 3), u = k(), q = patch[Math.floor(k() * patch.length)], x = q.p[0] + (q.cx - q.p[0]) * u + 26 * wave(t, 1 + (i % 2), k()), y = q.p[1] + (q.cy - q.p[1]) * u + 22 * wave(t, 1, k()); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(1.6 + k() * 3)} fill="#fff6d8" opacity={f1(clamp(0.4 + 0.5 * wave(t, 2, k())) * 100) / 100} />; })}
      <Vig c="#1c0e05" o={0.5} />
    </Svg>
  );
};
