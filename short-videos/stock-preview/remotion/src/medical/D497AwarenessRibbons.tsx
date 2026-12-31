import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Reben kesedaran pelangi pastel seperti sutera berbaris, setiap satu melambai halus dengan kilauan bergerak. Ruang teks bawah. */
const CL = [['#ff9fc0', '#e8638f', '#ffd6e4'], ['#ffb98a', '#ea8148', '#ffe0c8'], ['#ffe08a', '#e2b33a', '#fff4cc'], ['#a6e6b0', '#57b56c', '#dcf8e0'], ['#8fdcea', '#3ea6bd', '#d3f4fa'], ['#a9b9ff', '#6377dc', '#dde3ff'], ['#d3aaf6', '#9b63cf', '#efdfff']];
const L = 64, w = 31;
export const D497AwarenessRibbons: React.FC = () => {
  const t = useT();
  const ctr = (k: number) => Array.from({length: L + 1}, (_, i) => { const u = i / L, a = Math.PI * (u * 1.0), f = Math.abs(u - 0.5) * 2; // gelung: kaki kiri -> puncak -> kaki kanan bersilang
    const lx = Math.sin((u - 0.5) * Math.PI * 2 * 0.5) , y = -205 * Math.cos((u - 0.5) * Math.PI) ** 0.9 + 0, cross = u < 0.5 ? 1 : -1, leg = Math.max(0, f - 0.42) / 0.58; void a; void lx; const lp = Math.min(1, f / 0.42), x0 = Math.sin(lp * Math.PI * 0.62) * 84 * (1 - leg) - leg * 128 + 0, Y = f < 0.42 ? -210 + (1 - Math.cos(lp * Math.PI * 0.5)) * 118 : -92 + leg * 330; void y; const sw = Math.sin(TAU * (u * 1.2 + t * 2 + k * 0.17)) * 12 * (0.2 + leg); return [-cross * x0 + sw, Y + Math.sin(TAU * (t + k * 0.13)) * 6, f]; });
  const rib = (p: number[][], a: number, b: number, o1: number, o2: number) => { const A: string[] = [], B: string[] = []; for (let i = a; i <= b; i++) { const q = p[Math.max(0, i - 1)], r = p[Math.min(L, i + 1)], l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, nx = -(r[1] - q[1]) / l, ny = (r[0] - q[0]) / l; A.push(`${(p[i][0] + nx * o1).toFixed(1)} ${(p[i][1] + ny * o1).toFixed(1)}`); B.push(`${(p[i][0] + nx * o2).toFixed(1)} ${(p[i][1] + ny * o2).toFixed(1)}`); } return `M${A.join('L')}L${B.reverse().join('L')}Z`; };
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#fdf6fb,#f3f1fd 55%,#fff8f2)'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bk"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
      {CL.map((c, i) => <ellipse key={i} cx={150 + i * 270} cy={420 + wave(t, 1, i / 7) * 60} rx={270} ry={360} fill={c[2]} opacity={0.4} />)}<ellipse cx={960} cy={1000} rx={1300} ry={300} fill="url(#bk)" />
      {CL.map((c, k) => { const p = ctr(k), h = L / 2, x = 960 + (k - 3) * 262, y = 400 + (k % 2 ? 44 : -10), g = (t * 2 + k / 7) % 1; const part = (a: number, b: number, back: boolean) => <g><path d={rib(p, a, b, w, -w)} fill={back ? c[1] : c[0]} /><path d={rib(p, a, b, w, w * 0.35)} fill={back ? c[0] : c[2]} opacity={0.55} /><path d={rib(p, a, b, -w * 0.55, -w)} fill={c[1]} opacity={back ? 0.9 : 0.5} /></g>;
        const gi = Math.floor(g * L), g0 = Math.max(0, gi - 5), g1 = Math.min(L, gi + 5); return <g key={k} transform={`translate(${x} ${y}) rotate(${wave(t, 1, k / 7) * 5})`}><g transform="translate(16 26)" opacity={0.13}><path d={rib(p, 0, L, w, -w)} fill="#5b3f73" /></g>{part(h, L, true)}<path d={rib(p, 0, 26, w + 5, -w - 5)} fill="#5b3f73" opacity={0.13} transform="translate(5 8)" />{part(0, h, false)}{Array.from({length: 14}, (_, q) => <path key={q} d={rib(p, h - 14 + q, h - 13 + q, w + 0.5, -w - 0.5)} fill={c[1]} opacity={(q / 14) ** 1.6} />)}{[0, 1, 2, 3, 4, 5, 6].map((q) => <path key={`h${q}`} d={rib(p, h - 9 + q, h + 9 - q, w, -w)} fill={c[2]} opacity={0.09} />)}
          {[0, 1, 2, 3, 4].map((q) => { const a = Math.min(L - 1, Math.max(0, gi - 5 + q * 2)), v = Math.sin(Math.PI * g) * Math.sin(((q + 0.5) / 5) * Math.PI), on = a < h; return on ? <path key={q} d={rib(p, a, Math.min(h, a + 2), w, -w)} fill="#fff" opacity={0.6 * v} /> : null; })}{void g0 as never}{void g1 as never}</g>; })}
      {Array.from({length: 26}, (_, i) => { const u = (i * 0.381 + t) % 1, o = Math.sin(Math.PI * u); return <circle key={i} cx={(i * 397) % 1920 + wave(t, 1, i * 0.1) * 26} cy={1060 - u * 1000} r={4 + (i % 4) * 2.4} fill={CL[i % 7][0]} opacity={0.5 * o} />; })}
    </svg></AbsoluteFill>
  );
};
