import React from 'react';
import {f1, H, Lg, mod, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Tenunan sadu: motif grid dilukis sebagai jalur pakan (weft) individu; tiga jalur bergerak menegak. */
const U = 13, K = '#1b1512', R = '#b3231f', O = '#e07a2c', C = '#f4e9d6';
const CAMEL = ['..............', '.........##...', '.........###..', '....#....#....', '...###...#....', '..#####.##....', '.#########....', '.########.....', '#.######......', '..#.#..#.#....', '..#.#..#.#....', '..#.#..#.#....', '..............'];
type Cell = string;
/** kembali warna pada (kolum, baris) untuk satu jalur lebar n, period p baris */
const camelBand = (c: number, r: number): Cell => {
  const n = 28, q = mod(r, 40);
  if (c < 3 || c >= n - 3) return (Math.floor(r / 2) + c) % 2 ? K : C;
  if (c === 3 || c === n - 4) return R;
  if (q < 6) { const z = Math.abs(((c - 4) % 10) - 5); return q === z ? O : q < z ? K : R; }
  if (q >= 20 && q < 26) { const z = Math.abs(((c - 4) % 10) - 5); return q - 20 === z ? O : q - 20 > z ? K : R; }
  const y = q < 20 ? q - 6 : q - 27, x = q < 20 ? c - 7 : n - 8 - c;
  return CAMEL[y]?.[x] === '#' ? C : K;
};
const diamond = (c: number, r: number): Cell => {
  const n = 20; if (c === 0 || c === n - 1) return C; if (c === 1 || c === n - 2) return K;
  const d = Math.abs(c - 9.5) + Math.abs(mod(r, 20) - 9.5); return d < 2 ? C : d < 4.1 ? K : d < 6.1 ? O : d < 8.1 ? R : d < 10.1 ? K : (Math.floor(r / 2) % 2 ? R : C);
};
const teeth = (c: number, r: number): Cell => { const n = 14; if (c < 1 || c >= n - 1) return K; const q = mod(r, 8), z = Math.abs(q - 4) + 1; return c < 1 + z || c >= n - 1 - z ? C : c < 2.5 + z || c >= n - 2.5 - z ? K : R; };
const BANDS = [{x: 40, n: 14, f: teeth, p: 8, k: 5, d: 1}, {x: 238, n: 20, f: diamond, p: 20, k: 2, d: -1}, {x: 514, n: 28, f: camelBand, p: 40, k: 1, d: 1}, {x: 894, n: 20, f: diamond, p: 20, k: 2, d: -1}, {x: 1170, n: 14, f: teeth, p: 8, k: 5, d: 1}];
const strips = BANDS.map((b) => {
  // gabung sel sewarna mendatar supaya elemen sedikit; satu period sahaja
  const m: Record<string, string> = {}, r0 = mulberry32(b.x);
  for (let r = 0; r < b.p; r++) for (let c = 0; c < b.n;) { const v = b.f(c, r); let e = c + 1; while (e < b.n && b.f(e, r) === v) e++; m[v] = (m[v] ?? '') + `M${c * U} ${r * U + 0.6 + r0() * 0.6}h${(e - c) * U}v${U - 1.6}h${-(e - c) * U}z`; c = e; }
  return m;
});
export const K405SaduCamelBand: React.FC = () => {
  const t = useT();
  return (
    <Svg bg="#7a1714">
      <defs>
        <Lg id="wall" x2={1} y2={0} s={[[0, '#8d1d19'], [0.72, '#a32a20'], [1, '#6d1411']]} />
        <pattern id="rib" width={U} height={U} patternUnits="userSpaceOnUse"><path d={`M0 ${U - 0.8}H${U}`} stroke="#000" strokeOpacity={0.38} strokeWidth={1.8} /><path d={`M0 2.4H${U}`} stroke="#fff" strokeOpacity={0.16} strokeWidth={2} /><path d={`M1 3v7M7.5 3v7`} stroke="#000" strokeOpacity={0.13} strokeWidth={1.3} /></pattern>
        <Lg id="bs" x2={1} y2={0} s={[[0, '#000000', 0.45], [0.08, '#000000', 0], [0.5, '#ffffff', 0.07], [0.92, '#000000', 0], [1, '#000000', 0.5]]} />
        <Rg id="lamp" s={[[0, '#ffd48a', 0.5], [1, '#ffd48a', 0]]} />
      </defs>
      <rect width={W} height={H} fill="url(#wall)" /><rect width={W} height={H} fill="url(#rib)" />
      {BANDS.map((b, i) => {
        const L = b.p * U, off = mod(b.d * t * b.k) * L;
        return (
          <g key={i}><rect x={b.x + 10} y={0} width={b.n * U} height={H} fill="#000" opacity={0.3} />
            {times(Math.ceil(H / L) + 2, (n) => <g key={n} transform={`translate(${b.x} ${f1((n - 1) * L + off)})`}>{Object.entries(strips[i]).map(([c, d]) => <path key={c} d={d} fill={c} />)}<rect width={b.n * U} height={L} fill="url(#rib)" /></g>)}
            <rect x={b.x} y={0} width={b.n * U} height={H} fill="url(#bs)" />
          </g>
        );
      })}
      <circle cx={1660} cy={380} r={620} fill="url(#lamp)" opacity={0.75 + 0.2 * wave(t, 2)} />
      {/* jumbai di tepi kanan jalur */}
      {times(20, (i) => { const y = 34 + i * 54, s = wave(t, 2, i * 0.08) * 16; return <g key={i}><circle cx={1366} cy={y} r={9} fill={C} /><path d={`M1370 ${y}q34 ${f1(4 + s * 0.4)} 58 ${f1(18 + s)}M1370 ${y}q36 ${f1(10 + s * 0.4)} 52 ${f1(27 + s)}M1370 ${y}q36 ${f1(-4 + s * 0.4)} 62 ${f1(9 + s)}`} stroke={i % 2 ? O : C} strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
      <Vig o={0.45} cx={0.45} />
    </Svg>
  );
};
