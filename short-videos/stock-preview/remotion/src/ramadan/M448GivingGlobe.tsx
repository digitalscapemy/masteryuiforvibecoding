import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Glob titik berputar; lengkung hati menghubungkan titik-titik dunia, konsep sedekah sejagat. */
const CX = 1290, CY = 545, RG = 415, TL = 0.32;
// poligon benua kasar [lon, lat]
const LAND: [number, number][][] = [
  [[-17, 15], [-16, 22], [-10, 30], [-5, 36], [10, 37], [20, 32], [32, 31], [35, 27], [43, 12], [51, 12], [48, 4], [40, -4], [40, -15], [35, -24], [28, -33], [18, -34], [12, -18], [13, -6], [9, 4], [-4, 5], [-10, 6]],
  [[-10, 37], [-9, 44], [-1, 47], [3, 51], [8, 57], [6, 62], [18, 70], [30, 70], [45, 67], [60, 69], [75, 73], [105, 77], [140, 73], [178, 68], [175, 62], [160, 60], [155, 52], [140, 54], [135, 44], [127, 39], [121, 38], [121, 30], [110, 20], [108, 11], [103, 10], [102, 2], [98, 10], [94, 17], [88, 22], [80, 14], [77, 8], [73, 18], [67, 25], [57, 26], [58, 20], [45, 13], [38, 22], [35, 32], [36, 37], [27, 38], [22, 38], [15, 40], [8, 44], [0, 40]],
  [[96, 5], [104, -6], [115, -8], [120, -5], [118, 5], [109, 1], [103, 3]], [[120, 18], [126, 8], [122, 7]], [[131, -1], [141, -3], [150, -10], [140, -8]],
  [[114, -22], [114, -34], [130, -32], [138, -35], [149, -38], [153, -28], [146, -18], [142, -11], [136, -13], [130, -12], [122, -18]],
  [[-165, 62], [-160, 70], [-130, 70], [-95, 72], [-80, 68], [-78, 62], [-60, 56], [-65, 48], [-75, 38], [-81, 26], [-90, 30], [-97, 26], [-96, 18], [-87, 20], [-84, 10], [-95, 15], [-106, 22], [-115, 31], [-124, 41], [-130, 54], [-150, 60]],
  [[-80, 8], [-60, 9], [-50, 1], [-35, -6], [-39, -16], [-48, -26], [-58, -36], [-66, -46], [-70, -54], [-75, -48], [-71, -20], [-81, -5]],
  [[-50, 62], [-42, 60], [-22, 70], [-20, 80], [-55, 81], [-68, 77]], [[-6, 50], [1, 51], [-3, 58], [-6, 56]], [[131, 32], [141, 36], [143, 44], [138, 38]], [[44, -16], [50, -15], [47, -25]],
];
const inside = (x: number, y: number) => LAND.some((p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; });
type V = [number, number, number];
const vec = (lon: number, lat: number): V => { const a = (lon * TAU) / 360, b = (lat * TAU) / 360; return [Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)]; };
const NP = 5200;
const DOTS = Array.from({length: NP}, (_, i) => { const y = 1 - (2 * (i + 0.5)) / NP, lat = (Math.asin(y) * 360) / TAU, lon = ((i * 137.50776) % 360) - 180; return {v: vec(lon, lat), l: inside(lon, lat), i}; }).filter((d) => d.l || d.i % 5 === 0);
const CITY: [number, number][] = [[101, 3], [39, 21], [28, 41], [-3, 40], [3, 7], [77, 28], [116, 39], [-74, 41], [-47, -16], [31, -20], [145, -36], [107, -6], [-100, 20], [60, 56]];
const ARC = [[0, 1], [1, 2], [3, 4], [5, 0], [6, 5], [7, 3], [8, 4], [9, 1], [10, 11], [12, 7], [13, 2], [4, 8]].map(([a, b], i) => ({a: vec(...CITY[a]), b: vec(...CITY[b]), p: (i * 0.618) % 1}));
const slerp = (a: V, b: V, u: number): V => { const d = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))), s = Math.sin(d) || 1, p = Math.sin((1 - u) * d) / s, q = Math.sin(u * d) / s, h = 1 + 0.26 * Math.min(1, d) * Math.sin(Math.PI * u); return [(a[0] * p + b[0] * q) * h, (a[1] * p + b[1] * q) * h, (a[2] * p + b[2] * q) * h]; };
const HRT = 'M0 9C-15 -1 -10 -12 0 -5C10 -12 15 -1 0 9Z';
export const M448GivingGlobe: React.FC = () => {
  const t = useT(), ro = TAU * t + 5.1, cr = Math.cos(ro), sr = Math.sin(ro), ct = Math.cos(TL), stl = Math.sin(TL);
  const pj = (v: V): V => { const x = v[0] * cr + v[2] * sr, z = -v[0] * sr + v[2] * cr; return [CX + x * RG, CY - (v[1] * ct - z * stl) * RG, z * ct + v[1] * stl]; };
  const land: string[] = ['', '', ''], sea: string[] = ['', ''];
  DOTS.forEach((d) => { const [x, y, z] = pj(d.v); if (z < 0.02) return; const r = (d.l ? 5.4 : 2.3) * (0.35 + 0.65 * z), s = `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0`; if (d.l) land[z < 0.35 ? 0 : z < 0.7 ? 1 : 2] += s; else sea[z < 0.5 ? 0 : 1] += s; });
  const vis = (q: V) => q[2] > 0.0 || Math.hypot(q[0] - CX, q[1] - CY) > RG;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7fbff" /><stop offset="1" stopColor="#cfe3f7" /></linearGradient>
          <radialGradient id="gb" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e3f0fc" /><stop offset="1" stopColor="#9fc3e8" /></radialGradient>
          <radialGradient id="at"><stop offset="0.7" stopColor="#7fb4f0" stopOpacity={0.4} /><stop offset="0.86" stopColor="#7fb4f0" stopOpacity={0.12} /><stop offset="1" stopColor="#7fb4f0" stopOpacity={0} /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3f6fa8" stopOpacity={0.38} /><stop offset="1" stopColor="#3f6fa8" stopOpacity={0} /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* gelang orbit nipis */}
        {[560, 690, 830].map((r, i) => <g key={r} transform={`rotate(${-18 + i * 7} ${CX} ${CY})`}><ellipse cx={CX} cy={CY} rx={r} ry={r * 0.94} fill="none" stroke="#8fb8e0" strokeWidth={2.4} strokeDasharray="3 14" strokeLinecap="round" opacity={0.6} strokeDashoffset={-t * 17 * 12 * (i % 2 ? -1 : 1)} />{(() => { const a = TAU * ((i % 2 ? -1 : 1) * t + i * 0.37); return <g transform={`translate(${CX + Math.cos(a) * r} ${CY + Math.sin(a) * r * 0.94})`}><circle r={26} fill="#fff" stroke="#c7dcf2" strokeWidth={3} /><path d={HRT} transform="scale(1.4)" fill={['#ff6f61', '#3f7fd8', '#ffb84d'][i]} /></g>; })()}</g>)}
        <ellipse cx={CX} cy={1020} rx={330} ry={30} fill="url(#sh)" /><circle cx={CX} cy={CY} r={RG * 1.24} fill="url(#at)" /><circle cx={CX} cy={CY} r={RG} fill="url(#gb)" />
        <path d={sea[0]} fill="#a9c8e8" opacity={0.55} /><path d={sea[1]} fill="#8fb8e0" opacity={0.7} /><path d={land[0]} fill="#7ea8dc" /><path d={land[1]} fill="#4f86d6" /><path d={land[2]} fill="#2f6bd0" />
        <circle cx={CX} cy={CY} r={RG} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} /><path d={`M${CX - 330} ${CY - 170}A372 372 0 0 1 ${CX - 150} ${CY - 342}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.75} />
        {/* bandar */}
        {CITY.map((c, i) => { const q = pj(vec(...c)); if (q[2] < 0.05) return null; const p = (t * 4 + i * 0.29) % 1; return <g key={i} transform={`translate(${q[0]} ${q[1]}) scale(${0.5 + 0.5 * q[2]})`}><circle r={8 + p * 34} fill="none" stroke="#ff6f61" strokeWidth={5 * (1 - p)} opacity={1 - p} /><circle r={10} fill="#ff6f61" stroke="#fff" strokeWidth={4} /></g>; })}
        {/* lengkung + hati bergerak */}
        {ARC.map((a, i) => {
          const M = 36, pt = Array.from({length: M + 1}, (_, k) => pj(slerp(a.a, a.b, k / M))), p = (t * 2 + a.p) % 1, h = pj(slerp(a.a, a.b, p)); let d = '', on = false;
          pt.forEach((q) => { if (vis(q)) { d += `${on ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`; on = true; } else on = false; });
          return <g key={i}><path d={d} stroke="#ff8f7f" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.75} strokeDasharray="1 11" />{vis(h) && <g transform={`translate(${h[0]} ${h[1]}) scale(${(1.9 + 0.7 * h[2]) * Math.min(1, p * 8, (1 - p) * 8)})`}><path d={HRT} fill="#ff4f5e" stroke="#fff" strokeWidth={2.2} strokeLinejoin="round" /></g>}</g>;
        })}
        {[[150, 200, 0.9, 0], [560, 130, 0.6, 0.3], [330, 900, 1.1, 0.6], [690, 860, 0.7, 0.8]].map(([x, y, s, p], i) => <path key={i} d={HRT} transform={`translate(${x} ${y + 20 * wave(t, 1, p)}) scale(${s * 2.4}) rotate(${10 * wave(t, 1, p + 0.2)})`} fill={i % 2 ? '#ffb8b0' : '#b9d4f2'} opacity={0.75} />)}
      </svg>
    </AbsoluteFill>
  );
};
