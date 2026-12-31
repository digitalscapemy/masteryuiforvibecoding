import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: paip mengalir ke singki, sabun buku berbuih atas dulang. Tiada tangan. */
const r = mulberry32(308);
const blob = (seed: number, R: number, j: number, n = 12) => { const q = mulberry32(seed), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, d = R * (1 - j / 2 + q() * j); return [Math.cos(a) * d, Math.sin(a) * d]; }); return 'M' + p.map(([x, y], i) => { const [nx, ny] = p[(i + 1) % n], mx = ((x + nx) / 2).toFixed(1), my = ((y + ny) / 2).toFixed(1); return i ? `Q${x.toFixed(1)} ${y.toFixed(1)} ${mx} ${my}` : `${mx} ${my}`; }).join('') + `Q${p[0][0]} ${p[0][1]} ${(p[0][0] + p[1][0]) / 2} ${(p[0][1] + p[1][1]) / 2}Z`; };
/** Satu bentuk dicat tiga lapis lut sinar dengan tepi pigmen gelap. */
const Wc: React.FC<{d: string; c: string; e?: string; o?: number}> = ({d, c, e, o = 1}) => (<g opacity={o}><path d={d} fill={c} opacity={0.55} /><path d={d} fill={c} opacity={0.4} transform="translate(5 4)" /><path d={d} fill="none" stroke={e ?? c} strokeWidth={3} opacity={0.6} /></g>);
const FOAM = Array.from({length: 40}, (_, i) => ({a: r() * TAU, d: Math.sqrt(r()), s: 12 + r() * 30, p: r(), k: i}));
const RISE = Array.from({length: 16}, () => ({x: 1180 + r() * 470, p: r(), s: 10 + r() * 26, w: r()}));
const TILE = Array.from({length: 40}, (_, i) => ({x: (i % 10) * 200 - 20, y: Math.floor(i / 10) * 200 - 50, o: 0.12 + r() * 0.3, c: ['#8cc7cf', '#a7d6c8', '#7fb4d3', '#c3e2d6'][Math.floor(r() * 4)]}));
const SPLAT = Array.from({length: 60}, () => [r() * W, r() * H, 2 + r() * 8]);
const FIB = Array.from({length: 260}, () => [r() * W, r() * H, (r() - 0.5) * 18, (r() - 0.5) * 18]);

export const D308BasinTap: React.FC = () => {
  const t = useT();
  const strm = (dx: number) => { let L = '', Rr = ''; for (let i = 0; i <= 12; i++) { const y = 425 + i * 28, w = 21 - i * 0.6 + 2.6 * wave(t, 5, -i * 0.11); L += `${i ? 'L' : 'M'}${(985 + dx - w).toFixed(1)} ${y}`; Rr = `L${(985 + dx + w).toFixed(1)} ${y}` + Rr; } return L + Rr + 'Z'; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="p" cx="0.25" cy="0.4" r="1"><stop offset="0" stopColor="#fffefa" /><stop offset="1" stopColor="#eef4ef" /></radialGradient>
        <linearGradient id="fd"><stop offset="0" stopColor="#fffefa" /><stop offset="0.36" stopColor="#fffefa" stopOpacity="0.9" /><stop offset="0.62" stopColor="#fffefa" stopOpacity="0" /></linearGradient>
        <radialGradient id="bw" cx="0.5" cy="0.3"><stop offset="0" stopColor="#4f9fb8" stopOpacity="0.8" /><stop offset="1" stopColor="#a5d5dc" stopOpacity="0.45" /></radialGradient>
        <linearGradient id="br"><stop offset="0" stopColor="#b98a3c" /><stop offset="0.35" stopColor="#f3d58e" /><stop offset="1" stopColor="#8d6226" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#p)" />
      {TILE.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y})`} opacity={q.o + 0.1}><rect x={6} y={6} width={186} height={186} rx={10} fill={q.c} opacity={0.6} /><rect x={8} y={8} width={184} height={184} rx={12} fill="none" stroke={q.c} strokeWidth={4} /></g>)}
      <rect width={W} height={H} fill="url(#fd)" />
      {/* kaunter + singki */}
      <Wc d={`M560 760Q900 742 1300 748T${W + 40} 742V${H + 20}H520Z`} c="#d9c3a0" e="#a98a5c" />
      <ellipse cx={1010} cy={775} rx={420} ry={92} fill="#a98a5c" opacity={0.25} />
      <Wc d="M610 742Q640 1010 860 1030H1160Q1380 1010 1410 742Z" c="#cfe6e6" e="#6aa3ae" />
      <path d="M660 830Q700 980 880 1006" stroke="#fff" strokeWidth={24} fill="none" opacity={0.75} strokeLinecap="round" /><path d="M1360 830Q1330 960 1180 1004" stroke="#6aa3ae" strokeWidth={36} fill="none" opacity={0.25} strokeLinecap="round" />
      <ellipse cx={1010} cy={742} rx={402} ry={78} fill="#f4faf8" stroke="#6aa3ae" strokeWidth={4} /><ellipse cx={1010} cy={750} rx={358} ry={60} fill="url(#bw)" />
      {[0, 1, 2, 3].map((k) => { const q = (t * 3 + k / 4) % 1; return <ellipse key={k} cx={985} cy={762} rx={26 + q * 250} ry={5 + q * 38} fill="none" stroke="#fff" strokeWidth={7 * (1 - q) + 1} opacity={(1 - q) * Math.min(1, q * 7)} />; })}
      {/* paip loyang */}
      <g>
        <path d="M1130 730V360Q1130 232 1056 232Q985 232 985 330V400" fill="none" stroke="#7d5520" strokeWidth={66} strokeLinecap="butt" opacity={0.5} transform="translate(7 5)" /><path d="M1130 730V360Q1130 232 1056 232Q985 232 985 330V400" fill="none" stroke="#d9ad5c" strokeWidth={60} /><path d="M1116 730V360Q1116 248 1056 248Q972 250 972 330V400" fill="none" stroke="#fbe8b8" strokeWidth={11} opacity={0.85} /><path d="M1152 730V350Q1146 214 1056 210" fill="none" stroke="#8d6226" strokeWidth={10} opacity={0.5} />
        <rect x={946} y={392} width={78} height={34} rx={8} fill="url(#br)" /><path d="M1070 740Q1130 690 1190 740Z" fill="#c4923f" stroke="#8d6226" strokeWidth={3} />
        <g transform={`translate(1130 470)`}><rect x={-44} y={-24} width={88} height={48} rx={12} fill="url(#br)" /><g transform={`translate(66 0) rotate(${14 + 4 * wave(t, 1)})`}><path d="M-20 -14H40V14H-20Z" fill="#c4923f" /><path d="M42 0m-10 -62q24 -10 24 14v96q0 24 -24 14q-14 -6 -12 -40v-44q0 -34 12 -40Z" fill="#d9ad5c" stroke="#8d6226" strokeWidth={3} /></g></g>
      </g>
      <path d={strm(0)} fill="#8ccbe0" opacity={0.7} /><path d={strm(-5)} fill="#e8f8fb" opacity={0.75} transform="translate(492 0) scale(.5 1)" />
      {Array.from({length: 12}, (_, i) => { const q = (t * 4 + i / 12) % 1, a = (i * 2.4) % 3.1 - 1.55; return <circle key={i} cx={985 + Math.sin(a) * q * 120} cy={760 - Math.sin(q * Math.PI) * (34 + (i % 3) * 18)} r={7 * (1 - q) + 1} fill="#6fb8d2" opacity={0.7 * (1 - q)} />; })}
      {/* sabun */}
      <g transform="translate(1540 730)">
        <ellipse cx={8} cy={62} rx={226} ry={30} fill="#7d5520" opacity={0.25} /><Wc d="M-206 20Q-190 66 -120 68H130Q200 66 214 20Q0 50 -206 20Z" c="#e9efe6" e="#8fae9d" /><ellipse cx={4} cy={18} rx={210} ry={32} fill="#fbfdf8" stroke="#8fae9d" strokeWidth={3} />
        <Wc d="M-140 -10Q-146 -72 -90 -80H96Q150 -76 148 -14Q146 18 90 20H-84Q-134 20 -140 -10Z" c="#8fc79a" e="#4f8f66" /><path d="M-112 -46Q-108 -66 -78 -68H70" stroke="#f2fbf0" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} /><path d="M-40 -30q40 -26 80 0q-40 26 -80 0ZM-40 -30H40" fill="none" stroke="#4f8f66" strokeWidth={5} opacity={0.7} />
        {FOAM.map((f) => { const x = Math.cos(f.a) * f.d * 190, y = -58 + Math.sin(f.a) * f.d * 46 + (f.k > 26 ? 66 : 0), s = f.s * (0.82 + 0.18 * wave(t, 2, f.p)); return <g key={f.k} transform={`translate(${x} ${y})`}><circle r={s} fill="#fff" opacity={0.72} /><circle r={s} fill={['#cfe9f3', '#dff1e0', '#eadff2'][f.k % 3]} opacity={0.45} /><circle r={s} fill="none" stroke="#7fb4c7" strokeWidth={2.2} opacity={0.6} /><circle cx={-s * 0.35} cy={-s * 0.35} r={s * 0.18} fill="#fff" /></g>; })}
      </g>
      {RISE.map((b, i) => { const q = (t + b.p) % 1; return <g key={i} transform={`translate(${b.x + 34 * wave(t, 2, b.w)} ${690 - q * 640})`} opacity={Math.min(1, q * 6) * Math.min(1, (1 - q) * 4) * 0.9}><circle r={b.s} fill="#d6eef5" opacity={0.4} /><circle r={b.s} fill="none" stroke={['#7fb4d3', '#b99ad0', '#7fc3a5'][i % 3]} strokeWidth={3} opacity={0.7} /><path d={`M${-b.s * 0.6} 0A${b.s * 0.6} ${b.s * 0.6} 0 0 1 0 ${-b.s * 0.6}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>; })}
      {[[150, 960, 150, '#a7d6c8'], [420, 1050, 110, '#8cc7cf'], [70, 110, 120, '#c3e2d6']].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.4}><Wc d={blob(40 + i, s as number, 0.4)} c={c as string} /></g>)}
      {SPLAT.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} fill={i % 2 ? '#8cc7cf' : '#a7d6c8'} opacity={0.32} />)}
      {FIB.map((f, i) => <path key={i} d={`M${f[0]} ${f[1]}l${f[2]} ${f[3]}`} stroke={i % 2 ? '#8a9a92' : '#fff'} strokeWidth={1.1} opacity={0.2} />)}
    </svg>
  );
};
