import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(741), TN = (p: number[][], j: number) => pl(p.flatMap((a, i) => { const b = p[(i + 1) % p.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 22)); return seq(n, (k) => [lerp(a[0], b[0], k / n) + (r() - 0.5) * j, lerp(a[1], b[1], k / n) + (r() - 0.5) * j]); }));
const ell = (cx: number, cy: number, a: number, b: number) => seq(26, (i) => [cx + Math.cos(i / 26 * TAU) * a, cy + Math.sin(i / 26 * TAU) * b]);
const BODY = TN([[-70, -20], [-88, -110], [-72, -210], [-40, -264], [0, -278], [42, -262], [74, -206], [88, -108], [70, -18], [30, 0], [-30, 0]], 5), BELLY = TN([[-44, -22], [-58, -100], [-48, -180], [0, -206], [48, -180], [58, -100], [44, -20], [0, -8]], 5), BERG = [[[0, 0], [70, -190], [150, -250], [230, -160], [300, -210], [400, 0]], [[0, 0], [60, -120], [170, -300], [250, -210], [330, -90], [380, 0]]].map((p) => TN(p, 7)), SNOW = TN([[-20, 30], ...seq(16, (i) => [i * 130, 20 * Math.sin(i * 1.9)]), [1960, 30], [1960, 320], [-20, 320]], 8), SUN = TN(ell(0, 0, 105, 105), 6), FL = seq(60, () => [r(), r(), 5 + r() * 12, 1 + Math.floor(r() * 2)]);
const PG = [[-150, 0, 1.05, '#ff6b5e'], [190, 1, 0.9, '#ffc53d'], [520, 2, 1.18, '#2fb5a0'], [880, 3, 0.95, '#8f6fe0'], [1210, 4, 1.1, '#ff8fb3'], [1560, 5, 0.86, '#3f9be8'], [1880, 6, 1.02, '#ff9f4a']] as const;
/** Penguin berselendang terkedek-kedek berlari; kolaj kertas koyak. */
export const P0721PenguinFunRun: React.FC = () => {
  const t = useT(), Sh = ({d, c, e = 7}: {d: string; c: string; e?: number}) => <g><path d={d} fill="#1b3a55" opacity={0.2} transform={`translate(${e} ${e * 1.2})`} /><path d={d} fill={c} /></g>;
  return (
    <Sv bg="#9fd8ee">
      {seq(50, (i) => <path key={i} d={`M${fr(i * 0.618) * W} ${fr(i * 0.377) * 640}l${30 + (i % 4) * 14} ${(i % 3) * 4 - 4}`} stroke="#c6eaf6" strokeWidth={4} strokeLinecap="round" />)}
      <g transform={`translate(1500 230) rotate(${7 * wave(t, 1)})`}><Sh d={SUN} c="#fff6d2" /><g transform="scale(.8)"><path d={SUN} fill="#ffcf5c" /></g></g>
      <g transform={`translate(${-fr(t) * 960} 0)`}>{seq(4, (q) => <g key={q} transform={`translate(${q * 960} 690)`}><g transform="translate(60 0)"><Sh d={BERG[0]} c="#e8f6fc" /><path d={pl([[150, -250], [230, -160], [200, -60], [160, -120]])} fill="#b9dff0" /></g><g transform="translate(520 0) scale(.9)"><Sh d={BERG[1]} c="#d6eef8" /><path d={pl([[170, -300], [250, -210], [230, -70], [180, -160]])} fill="#a5d3e8" /></g></g>)}</g>
      <rect y={680} width={W} height={60} fill="#3f8fc0" /><g transform={`translate(${-fr(t * 2) * 130} 690)`}>{seq(17, (i) => <path key={i} d={`M${i * 130} 14q32 -18 65 0t65 0`} stroke="#8fcbe8" strokeWidth={7} fill="none" />)}</g>
      <g transform="translate(0 740)"><Sh d={SNOW} c="#ffffff" e={-5} /></g>
      <g transform={`translate(${-fr(t * 4) * 480} 0)`}>{seq(6, (i) => <g key={i}><path d={`M${i * 480 + 60} 1010l90 -6l80 10l-70 12Z`} fill="#d6eef8" /><path d={`M${i * 480 + 300} 800l60 -5l56 8l-50 9Z`} fill="#d6eef8" /><g transform={`translate(${i * 480 + 420} 790)`}><path d="M-5 0V-120H5V0Z" fill="#a8703f" /><path d={`M4 -118L74 ${-96 + 8 * wave(t, 4, i * 0.0)}L4 -70Z`} fill="#ff6b5e" /></g></g>)}</g>
      {[...PG].sort((a, b) => a[2] - b[2]).map(([x0, k, s, c]) => { const a = TAU * (7 * t + k * 0.17), tl = 11 * Math.sin(a), hop = 22 * Math.abs(Math.sin(a)), y = lerp(880, 1040, (s - 0.86) / 0.32), x = x0 + 26 * wave(t, 1, k * 0.23), ft = (d: number) => { const q = Math.sin(a) * d, u = Math.max(0, q); return <g key={d} transform={`translate(${d * 34 + q * 20} ${-16 * u}) rotate(${-18 * u})`}><path d="M-26 6Q-22 -18 4 -18Q30 -16 44 6Z" fill="#1b3a55" opacity={0.2} transform="translate(4 6)" /><path d="M-26 6Q-22 -18 4 -18Q30 -16 44 6L26 2L12 8L-2 2Z" fill="#ff9f2e" /></g>; }; return (
        <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cx={4} cy={10} rx={92 - hop * 0.6} ry={12} fill="#1b3a55" opacity={0.18} />{ft(-1)}{ft(1)}
          <g transform={`translate(0 ${-hop - 8}) rotate(${tl})`}>
            <g transform={`rotate(${30 + 26 * Math.sin(a * 2)} -72 -190)`}><Sh d="M-72 -196Q-120 -150 -116 -70Q-84 -96 -62 -140Z" c="#22384c" e={4} /></g>
            <Sh d={BODY} c={mix('#22384c', '#3b566e', k * 0.07)} /><path d={BELLY} fill="#fffdf6" />
            <g transform={`rotate(${-30 - 26 * Math.sin(a * 2)} 72 -190)`}><Sh d="M72 -196Q120 -150 116 -70Q84 -96 62 -140Z" c="#22384c" e={4} /></g>
            <path d="M-50 -236Q0 -262 50 -236Q62 -196 30 -186Q0 -180 -30 -186Q-62 -196 -50 -236Z" fill="#fffdf6" /><circle cx={-14} cy={-222} r={7} fill="#1b2a38" /><circle cx={30} cy={-222} r={7} fill="#1b2a38" /><path d="M-4 -208L40 -200L2 -188Z" fill="#ff9f2e" /><circle cx={-28} cy={-206} r={9} fill="#ffb3b3" /><circle cx={46} cy={-208} r={7} fill="#ffb3b3" />
            {/* selendang kibar */}<Sh e={4} d={`M-66 -186Q0 -160 68 -186L72 -162Q0 -134 -70 -162Z`} c={c} /><Sh e={4} d={`M-58 -178Q-110 ${-196 + 14 * Math.sin(a + 1)} -168 ${-176 + 20 * Math.sin(a + 2)}L-164 ${-148 + 20 * Math.sin(a + 2)}Q-108 ${-164 + 14 * Math.sin(a + 1)} -54 -152Z`} c={mix(c, '#000000', 0.1)} />{seq(3, (i) => <path key={i} d={`M${-90 - i * 26} ${-184 + 12 * Math.sin(a + 1 + i * 0.4)}v22`} stroke="#fff" strokeWidth={7} opacity={0.8} />)}
          </g>
        </g>); })}
      {FL.map(([x, p, s, k], i) => { const u = fr(p + t * k); return <circle key={i} cx={fr(x - t) * 2000 - 40 + 30 * Math.sin(TAU * u * 2)} cy={u * 1120 - 20} r={s} fill="#fff" opacity={0.9} />; })}
      <path d={`M0 ${H}`} opacity={0} />
    </Sv>
  );
};
