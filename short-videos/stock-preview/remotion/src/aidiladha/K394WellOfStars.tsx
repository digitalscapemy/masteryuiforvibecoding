import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(94), CX = 1040, CY = 540, RG = [[640, 520, 22], [520, 420, 20], [420, 338, 18], [338, 272, 16]].map(([a, b, n], k) => ({a, b, n, k, off: r() * TAU, c: Array.from({length: n}, () => r())})), st = Array.from({length: 130}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 268; return [Math.cos(a) * d, Math.sin(a) * d, r(), r()]; });
const seg = (a: number, b: number, p: number, q: number, dx: number, dy: number, dx2: number, dy2: number) => { const n = 5, o: string[] = []; for (let i = 0; i <= n; i++) { const t = p + ((q - p) * i) / n; o.push(`${(Math.cos(t) * a + dx).toFixed(1)} ${(Math.sin(t) * a + dy).toFixed(1)}`); } for (let i = n; i >= 0; i--) { const t = p + ((q - p) * i) / n; o.push(`${(Math.cos(t) * b + dx2).toFixed(1)} ${(Math.sin(t) * b + dy2).toFixed(1)}`); } return 'M' + o.join('L') + 'Z'; };
export const K394WellOfStars: React.FC = () => {
  const t = useT(), px = wave(t, 1) * 16, py = wave(t, 1, 0.25) * 12, drop = (t * 2) % 1, hit = drop, big = 1 + 0.06 * wave(t, 3);
  /** Anjakan paralaks: gelang lebih dalam bergerak lebih banyak; riak memesongkan bintang. */
  const of = (k: number) => [px * k * 0.55, py * k * 0.55], rip = (x: number, y: number): [number, number] => { const d = Math.hypot(x, y) || 1, f = hit * 330, w = Math.exp(-(((d - f) / 34) ** 2)) * 20 * (1 - hit) * Math.min(1, hit * 7); return [x + (x / d) * w, y + (y / d) * w]; }, [wx, wy] = of(4);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k394b" cx="0.54" cy="0.5" r="0.75"><stop offset="0.5" stopColor="#4a5a4c" /><stop offset="1" stopColor="#2a3a34" /></radialGradient><radialGradient id="k394w" cx="0.5" cy="0.5" r="0.55"><stop offset="0" stopColor="#2a4fa8" /><stop offset="0.6" stopColor="#14265e" /><stop offset="1" stopColor="#070c26" /></radialGradient><radialGradient id="k394g"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.95" /><stop offset="0.2" stopColor="#ffe9a0" stopOpacity="0.5" /><stop offset="1" stopColor="#7fb0ff" stopOpacity="0" /></radialGradient><clipPath id="k394c"><circle r={274} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#k394b)" />{Array.from({length: 190}, (_, i) => { const a = i * 2.4, d = 660 + (i * 37) % 760, x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d; return <path key={i} transform={`translate(${x} ${y}) rotate(${(a * 57) % 360 + wave(t, 2, i * 0.07) * 7}) scale(${0.8 + (i % 5) * 0.16})`} d="M0 8C-5 -6 -9 -18 -16 -28C-5 -22 -2 -14 0 -6C1 -18 3 -30 8 -40C10 -26 7 -10 4 8Z" fill={['#6f9a58', '#4f7a4a', '#8fb36a'][i % 3]} />; })}
      <g transform={`translate(${CX} ${CY})`}>
        <circle r={664} fill="#0f1a18" opacity={0.45} cx={12} cy={18} /><circle r={646} fill="#2f3834" />
        {/* bibir batu luar dan gelang dalam */}
        {RG.map((g) => { const [ox, oy] = of(g.k), [ix, iy] = of(g.k + 1), l = 62 - g.k * 14; return <g key={g.k}>{g.c.map((c, i) => { const p = g.off + (i / g.n) * TAU + 0.012, q = g.off + ((i + 1) / g.n) * TAU - 0.012, m = (p + q) / 2, li = l + (c - 0.5) * 11 + Math.cos(m + 0.9) * 9; return <g key={i}><path d={seg(g.a - 4, g.b + 5, p, q, ox, oy, ix, iy)} fill={`hsl(${74 + c * 50} ${7 + c * 5}% ${li}%)`} /><path d={seg(g.a - 6, g.a - 17, p + 0.02, q - 0.02, ox, oy, ox, oy)} fill="#fff" opacity={0.14 + 0.1 * Math.max(0, Math.cos(m + 2.4))} />{c > 0.62 && <path d={seg(g.a - 26, g.a - 26 - 40 * c, p + 0.05, p + (q - p) * 0.6, ox, oy, (ox + ix) / 2, (oy + iy) / 2)} fill="#6f9a58" opacity={0.45} />}</g>; })}</g>; })}
        {/* pakis bibir telaga */}
        {[0.4, 1.5, 2.7, 3.6, 4.9, 5.7].map((a, i) => { const [ox, oy] = of(1); return <g key={i} transform={`translate(${Math.cos(a) * 516 + ox} ${Math.sin(a) * 516 + oy}) rotate(${(a * 180) / Math.PI + 90})`}>{[-42, -16, 10, 36].map((q, k) => <g key={k} transform={`rotate(${180 + q + wave(t, 2, i * 0.17 + k * 0.08) * 5})`}><path d="M0 0Q6 -46 0 -92" stroke="#3f7a44" strokeWidth={5} fill="none" />{[18, 34, 50, 66, 80].map((h) => <path key={h} d={`M2 -${h}l-17 -10M2 -${h}l17 -10`} stroke="#7fb868" strokeWidth={6} strokeLinecap="round" />)}</g>)}</g>; })}
        {/* permukaan air */}
        <g transform={`translate(${wx} ${wy})`}><circle r={278} fill="#04081c" /><g clipPath="url(#k394c)"><circle r={274} fill="url(#k394w)" /><path d="M-280 60Q-100 -80 60 -20T290 -120V-20Q150 40 20 70T-280 160Z" fill="#7a8fe0" opacity={0.17} />
          {st.map(([x, y, s, p], i) => { const [a, b] = rip(x, y); return <circle key={i} cx={a} cy={b} r={0.9 + s * 2.3} fill={p > 0.8 ? '#ffe3b0' : '#fff'} opacity={0.4 + 0.45 * wave(t, 2, p)} />; })}
          <g transform={`translate(${rip(20, -10).join(' ')})`}><circle r={210} fill="url(#k394g)" opacity={0.85 + 0.12 * wave(t, 2)} /><path transform={`scale(${big}) rotate(${wave(t, 1) * 5})`} d={`M0 ${-112 + 14 * wave(t, 6)}Q7 -8 ${104} 0Q7 8 0 ${112}Q-7 8 -104 0Q-7 -8 0 ${-112 + 14 * wave(t, 6)}Z`} fill="#fffbe6" /><path transform="rotate(45) scale(0.42)" d="M0 -112Q7 -8 104 0Q7 8 0 112Q-7 8 -104 0Q-7 -8 0 -112Z" fill="#fff0b8" /></g>
          {[0, 1, 2, 3, 4].map((i) => { const p = (hit + i) / 5, R = p * 330; return <g key={i}><circle r={R} fill="none" stroke="#dff0ff" strokeWidth={6 * (1 - p) + 1.5} strokeOpacity={(1 - p) * 0.65} /><circle r={R + 7} fill="none" stroke="#050a24" strokeWidth={6 * (1 - p) + 1} strokeOpacity={(1 - p) * 0.4} /></g>; })}
          <circle r={274} fill="none" stroke="#04081c" strokeOpacity={0.65} strokeWidth={40} /></g></g>
        {/* titisan jatuh dari atas (mengecil ke dalam) */}
        {drop > 0.6 && (() => { const p = (drop - 0.6) / 0.4, s = 5.5 * (1 - p) ** 1.6 + 0.5; return <g transform={`translate(${wx * p} ${wy * p}) scale(${s})`} opacity={Math.min(1, p * 3)}><circle r={13} fill="#bfe0ff" opacity={0.75} /><circle r={13} fill="none" stroke="#fff" strokeWidth={2} /><circle cx={-4} cy={-5} r={3.6} fill="#fff" /></g>; })()}
      </g>
    </svg>
  );
};
