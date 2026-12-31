import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(400), INK = '#16130f', Y = '#f2b92e', X = 1210, G = 880;
type B = {k: number; L: number; a: number; w: number; c: B[]; q: number};
const mk = (k: number, L: number, a: number, w: number): B => ({k, L, a, w, q: r(), c: k > 5 ? [] : Array.from({length: k === 0 ? 3 : 2}, (_, i, n = k === 0 ? 3 : 2) => mk(k + 1, L * (0.7 + r() * 0.13), (i - (n - 1) / 2) * (0.78 - k * 0.05) + (r() - 0.5) * 0.24, w * 0.64))}), ROOT = mk(0, 190, -Math.PI / 2, 58);
const wind = Array.from({length: 40}, () => [r(), r(), r(), r()]), rain = Array.from({length: 90}, () => [r(), r(), r()]), lf = Array.from({length: 34}, () => [r(), r(), r(), r()]), cut = Array.from({length: 150}, () => [r(), r(), r()]);
export const K400StormTree: React.FC = () => {
  const t = useT(), gust = 0.62 + 0.24 * wave(t, 1) + 0.14 * wave(t, 3, 0.2), segs: string[][] = Array.from({length: 7}, () => []), hi: string[] = [], tips: [number, number, number, number][] = [];
  const go = (b: B, x: number, y: number, a: number) => { const bend = gust * (0.03 + b.k * 0.075) + wave(t, 4 + (b.k % 3), b.q) * 0.018 * b.k, e = a + (b.k ? b.a : 0) + bend * (Math.sin(-(a + b.a)) * 0.6 + 0.6), x1 = x + Math.cos(e) * b.L, y1 = y + Math.sin(e) * b.L, cx = x + Math.cos(e - bend) * b.L * 0.55, cy = y + Math.sin(e - bend) * b.L * 0.55; segs[b.k].push(`M${x.toFixed(1)} ${y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`); if (b.k < 4) hi.push(`M${(x - b.w * 0.2).toFixed(1)} ${y.toFixed(1)}Q${(cx - b.w * 0.2).toFixed(1)} ${cy.toFixed(1)} ${(x1 - b.w * 0.13).toFixed(1)} ${y1.toFixed(1)}`); if (!b.c.length) tips.push([x1, y1, e, b.q]); for (const c of b.c) go(c, x1, y1, e); };
  go(ROOT, X, G - 40, -Math.PI / 2);
  const fl = [0.18, 0.63].reduce((m, c) => Math.max(m, Math.exp(-(((t - c) / 0.012) ** 2)), 0.7 * Math.exp(-(((t - c - 0.035) / 0.01) ** 2))), 0);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={Y} /><rect width={W} height={H} fill="#fff6d6" opacity={fl * 0.75} />
      {/* awan ribut cukilan */}
      {[[0, 60, 1.5, 0], [620, 20, 1.3, 0.3], [1150, 70, 1.6, 0.55], [1750, 30, 1.4, 0.8]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 50} ${y}) scale(${s})`}><path d="M-300 -90H330V20C330 76 262 96 226 66C206 118 126 124 96 80C66 134 -26 132 -46 82C-84 126 -160 118 -172 68C-220 96 -300 76 -300 20Z" fill={INK} />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${-250 + k * 96} ${10 + (k % 2) * 12}q40 34 80 6M${-240 + k * 96} ${-22 + (k % 2) * 10}q34 24 66 4M${-226 + k * 96} ${40 + (k % 2) * 8}q26 20 50 4`} stroke={Y} strokeWidth={6.5} fill="none" strokeLinecap="round" />)}</g>)}
      {fl > 0.04 && <path d={t < 0.4 ? 'M430 170L380 330L438 322L370 500L520 290L454 298L510 170Z' : 'M700 160L640 300L700 294L620 470L776 262L712 270L776 160Z'} fill="#fffdf0" stroke={INK} strokeWidth={8} strokeLinejoin="round" opacity={Math.min(1, fl * 1.6)} />}
      {/* garis angin */}
      {wind.map(([p0, y, k, c], i) => { const n = k > 0.5 ? 2 : 1, p = (t * n + p0) % 1, x = -520 + p * 2900, yy = 250 + y * 600, L = 180 + c * 260; return <path key={i} d={c > 0.72 ? `M${x} ${yy}H${x + L}q58 0 58 -36t-36 -32q-26 2 -22 26` : `M${x} ${yy}q${L / 2} ${-16 + k * 26} ${L} 0`} stroke={INK} strokeWidth={4 + k * 5} fill="none" strokeLinecap="round" opacity={0.75} />; })}
      {/* tanah */}
      <path d="M-20 900Q300 850 700 884T1300 868T1940 900V1100H-20Z" fill={INK} />{cut.map(([a, b, c], i) => <path key={i} d={`M${a * W} ${920 + b * 150}q${20 + c * 30} ${-9 + c * 14} ${50 + c * 80} 0`} stroke={Y} strokeWidth={3 + c * 4.5} fill="none" strokeLinecap="round" />)}{Array.from({length: 74}, (_, i) => { const x = i * 27, y = 884 - 14 * Math.sin(x / 260), b = gust * 44 + wave(t, 4, i * 0.09) * 8; return <path key={i} d={`M${x - 9} ${y + 14}Q${x + b * 0.4} ${y - 30} ${x + b + 14} ${y - 38 - (i % 4) * 9}Q${x + b * 0.5 + 9} ${y - 18} ${x + 9} ${y + 14}Z`} fill={INK} />; })}
      {/* akar mencengkam + batang */}
      {[[-1, 210, 30], [-1, 120, 52], [1, 130, 54], [1, 230, 28]].map(([s, dx, dy], i) => <path key={i} d={`M${X + s * 14} ${G - 70}C${X + s * 26} ${G - 14} ${X + s * dx * 0.5} ${G - 6} ${X + s * dx} ${G + dy}C${X + s * dx * 0.5} ${G + 34} ${X + s * 10} ${G + 40} ${X} ${G + 10}Z`} fill={INK} stroke={i % 2 ? 'none' : Y} strokeWidth={3} />)}
      <g fill="none" stroke={INK} strokeLinecap="round">{segs.map((s, k) => <path key={k} d={s.join('')} strokeWidth={Math.max(5, 62 * 0.64 ** k)} />)}</g><path d={hi.join('')} stroke={Y} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="34 16 12 14" />
      {tips.map(([x, y, e, q], i) => <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((e * 180) / Math.PI + wave(t, 6, q) * 16).toFixed(1)}) scale(${0.85 + q * 0.6})`}><path d="M-8 0C10 -24 44 -24 62 0C44 22 10 22 -8 0Z" fill={INK} /><path d="M2 0H50M16 0l10 -9M16 0l10 9M30 0l9 -7M30 0l9 7" stroke={Y} strokeWidth={3.4} strokeLinecap="round" /></g>)}
      {/* daun terbang dan hujan serong */}
      {lf.map(([p0, y, k, c], i) => { const p = (t * (k > 0.5 ? 2 : 1) + p0) % 1; return <g key={i} transform={`translate(${1060 + p * 1100} ${330 + y * 440 + wave(t, 2, c) * 60 - p * 70}) rotate(${p * 1080 + c * 360}) scale(${Math.min(1, p * 9) * (0.6 + k * 0.6)})`}><path d="M-30 0C-14 -20 16 -20 32 0C16 18 -14 18 -30 0Z" fill={INK} /><path d="M-20 0H22" stroke={Y} strokeWidth={3.4} /></g>; })}
      {rain.map(([p0, x, k], i) => { const p = (t * (k > 0.5 ? 9 : 7) + p0) % 1; return <path key={i} d={`M${-300 + x * 2200 + p * 330} ${120 + p * 800}l${22 + k * 14} ${54 + k * 34}`} stroke={INK} strokeWidth={3 + k * 2} strokeOpacity={0.6 * Math.min(1, p * 6)} strokeLinecap="round" />; })}
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={INK} strokeWidth={12} /><circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
