import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hablur fros bercabang dari tepi bingkai ke dalam, kemudian cair semula; siluet tanaman musim sejuk di belakang. */
const r = mulberry32(437);
type Seg = {x: number; y: number; x2: number; y2: number; s: number; e: number; w: number; d: number};
const SEG: Seg[] = [];
const go = (x: number, y: number, a: number, len: number, d: number, s: number, dir: number) => {
  // batang lurus dengan ranting 60 darjah
  const n = d === 0 ? 15 : d === 1 ? 8 : 3, sl = len / n; let cx = x, cy = y, ca = a, t = s;
  const sp = d === 0 ? 0.62 / n : (0.28 / n) * (1 - d * 0.2);
  for (let i = 0; i < n; i++) {
    ca += d === 0 ? (r() - 0.5) * 0.1 + dir * 0.075 : 0; const nx = cx + Math.cos(ca) * sl, ny = cy + Math.sin(ca) * sl; SEG.push({x: cx, y: cy, x2: nx, y2: ny, s: t, e: t + sp, w: [5, 2.4, 1.4][d] * (1 - (i / n) * 0.65), d});
    cx = nx; cy = ny; t += sp;
    if (d < 2) for (const k of [-1, 1]) if (r() > 0.1) go(cx, cy, ca + k * (Math.PI / 3), sl * (d === 0 ? 3.3 : 1.7) * (1 - (i / n) * 0.55) * (0.75 + r() * 0.5), d + 1, t, k);
  }
};
const edge = (n: number, f: (u: number) => [number, number, number]) => { for (let i = 0; i < n; i++) { const [x, y, a] = f((i + 0.5 + (r() - 0.5) * 0.5) / n), c = Math.min(1, Math.hypot((x - W / 2) / (W / 2), (y - H / 2) / (H / 2)) - 0.35); go(x, y, a + (r() - 0.5) * 0.5, (150 + 330 * c) * (0.55 + r() * 0.75), 0, r() * 0.1, r() > 0.5 ? 1 : -1); } };
edge(13, (u) => [u * W, H + 20, -Math.PI / 2 + (u - 0.5) * -0.7]); edge(12, (u) => [u * W, -20, Math.PI / 2 + (u - 0.5) * 0.7]); edge(7, (u) => [-20, u * H, (u - 0.5) * -0.6]); edge(7, (u) => [W + 20, u * H, Math.PI + (u - 0.5) * 0.6]);
const tMax = Math.max(...SEG.map((s) => s.e));
const spark = Array.from({length: 90}, () => { const s = SEG[Math.floor(r() * SEG.length)]; return {x: s.x2, y: s.y2, e: s.e, p: r(), k: 2 + Math.floor(r() * 3), s: 5 + r() * 12}; });
const snow = Array.from({length: 70}, () => ({x: r() * W, p: r(), s: 2 + r() * 5, w: r(), k: 1 + Math.floor(r() * 2)}));
const kale = [[300, 1090, 1.4, -8], [700, 1110, 1.0, 6], [1240, 1110, 1.1, -5], [1640, 1090, 1.5, 9]];

export const F437FrostCrystals: React.FC = () => {
  const t = useT(), g = (0.3 + 0.7 * (0.5 + 0.5 * Math.cos(TAU * t))) * (tMax + 0.03);
  const paths: string[][] = [[], [], []], n = [0, 0, 0]; let tips = '';
  SEG.forEach((s) => { if (g <= s.s) return; const q = Math.min(1, (g - s.s) / (s.e - s.s)), x = s.x + (s.x2 - s.x) * q, y = s.y + (s.y2 - s.y) * q; { const k = Math.floor(n[s.d]++ / 60); paths[s.d][k] = (paths[s.d][k] ?? '') + `M${s.x.toFixed(1)} ${s.y.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`; } if (q < 1 && s.d < 2) tips += `M${(x - 2.5).toFixed(1)} ${y.toFixed(1)}a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0`; });
  const Ps: React.FC<{d: string[]; stroke?: string; strokeWidth: number; strokeOpacity?: number}> = ({d, ...p}) => <g {...p}>{d.map((q, i) => <path key={i} d={q} />)}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#7db4dc" /><stop offset="0.45" stopColor="#3f78b4" /><stop offset="1" stopColor="#132f62" /></radialGradient>
          <radialGradient id="sn" cx="0.5" cy="0.42" r="0.5"><stop offset="0" stopColor="#f6fbff" stopOpacity="0.55" /><stop offset="1" stopColor="#e6f4ff" stopOpacity="0" /></radialGradient>
          <radialGradient id="ed" cx="0.5" cy="0.5" r="0.72"><stop offset="0.5" stopColor="#dff1ff" stopOpacity="0" /><stop offset="1" stopColor="#dff1ff" stopOpacity="0.42" /></radialGradient>
          <linearGradient id="kl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f8f8e" /><stop offset="1" stopColor="#1c4a66" /></linearGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#sn)" />
        <path d="M0 780C300 720 600 770 960 744C1300 720 1600 776 1920 734V1080H0Z" fill="#9cc6e4" opacity={0.35} /><path d="M0 880C400 830 800 890 1200 850C1500 824 1700 868 1920 846V1080H0Z" fill="#d6eafa" opacity={0.32} />
        {kale.map(([x, y, s, a], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${a + 1.5 * wave(t, 1, i * 0.2)})`} opacity={0.5}>{[-58, -34, -12, 12, 36, 60].map((b, k) => <g key={b} transform={`rotate(${b})`}><path d="M0 0C-16 -80 -50 -110 -44 -160C-66 -190 -40 -226 -24 -232C-26 -262 10 -280 20 -252C48 -250 58 -212 44 -190C60 -150 20 -90 6 0Z" fill="url(#kl)" stroke="#a9d3e4" strokeOpacity={0.5} strokeWidth={4} /><path d="M2 -10V-230M2 -90L-26 -140M2 -100L30 -150M2 -150L-22 -196M2 -160L26 -204" stroke="#bfe3ee" strokeOpacity={0.45} strokeWidth={4} fill="none" />{k > 9 ? null : null}</g>)}</g>)}
        {snow.map((s, i) => { const p = (t * s.k + s.p) % 1; return <circle key={i} cx={s.x + 40 * Math.sin(TAU * (p + s.w))} cy={-20 + p * (H + 40)} r={s.s} fill="#fff" opacity={0.42} />; })}
        <rect width={W} height={H} fill="url(#ed)" opacity={0.45 + 0.55 * (g / tMax)} />
        <g transform="translate(5 7)" stroke="#0f2c5e" strokeOpacity={0.35} fill="none" strokeLinecap="round"><Ps d={paths[0]} strokeWidth={8} /><Ps d={paths[1]} strokeWidth={4.5} /></g>
        <g fill="none" strokeLinecap="round"><Ps d={paths[0]} stroke="#8fd0f7" strokeOpacity={0.35} strokeWidth={22} /><Ps d={paths[2]} stroke="#e3f5ff" strokeWidth={1.7} strokeOpacity={0.88} /><Ps d={paths[1]} stroke="#eefaff" strokeWidth={2.8} /><Ps d={paths[0]} stroke="#bfe6fb" strokeWidth={7} /><Ps d={paths[0]} stroke="#ffffff" strokeWidth={3.4} /></g>
        <path d={tips} fill="#fff" />
        {spark.map((s, i) => { const o = g > s.e ? Math.max(0, wave(t, s.k, s.p)) ** 4 : 0; return o > 0.03 ? <g key={i} transform={`translate(${s.x} ${s.y})`} opacity={o}><circle r={s.s * 1.8} fill="url(#fl)" opacity={0.6} /><path d={`M0 ${-s.s * 2}L${s.s * 0.2} ${-s.s * 0.2}L${s.s * 2} 0L${s.s * 0.2} ${s.s * 0.2}L0 ${s.s * 2}L${-s.s * 0.2} ${s.s * 0.2}L${-s.s * 2} 0L${-s.s * 0.2} ${-s.s * 0.2}Z`} fill="#fff" /></g> : null; })}
      </svg>
    </AbsoluteFill>
  );
};
