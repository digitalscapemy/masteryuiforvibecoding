import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Minimal pastel: jaring penuai kabus di rabung kering, kabus menembusi jaring dan titisan turun ke palung. */
const r = mulberry32(29);
const FOG = Array.from({length: 17}, () => ({y: 250 + r() * 560, s: 0.8 + r() * 1.3, ph: r(), k: 1, o: 0.28 + r() * 0.35, z: r()}));
const DROP = Array.from({length: 96}, () => ({u: r(), v: r(), k: 1 + Math.floor(r() * 2), ph: r(), s: 4 + r() * 6}));
// jaring: dua panel dalam perspektif lembut
const A = [[770, 250], [1720, 330], [1720, 700], [770, 790]] as const; // kiri dekat, kanan jauh
const Q = (u: number, v: number): [number, number] => { const g = u / (u + (1 - u) * 0.72 * 1.0 + 0) * 1; const x = A[0][0] + (A[1][0] - A[0][0]) * g, y0 = A[0][1] + (A[1][1] - A[0][1]) * g, y1 = A[3][1] + (A[2][1] - A[3][1]) * g; return [x, y0 + (y1 - y0) * v]; };
export const F337FogNet: React.FC = () => {
  const t = useT();
  const bl = (u: number, v: number): [number, number] => { const q = Q(u, v), b = Math.sin(u * Math.PI * 3) ** 2 * Math.sin(v * Math.PI), w = (14 + 8 * wave(t, 2, -u * 0.6)) * b; return [q[0] + w * 1.2, q[1] + w * 0.35]; };
  const P = (u: number, v: number) => bl(u, v).map((n) => n.toFixed(1)).join(' ');
  const posts = [0, 1 / 3, 2 / 3, 1];
  const gut = (u: number, d = 0) => { const q = Q(u, 1); return [q[0], q[1] + 24 + d] as const; };
  const fog = (f: (typeof FOG)[number], i: number) => { const u = (t * f.k + f.ph) % 1, x = -520 + u * 2960; return <g key={i} transform={`translate(${x} ${f.y + wave(t, 1, f.ph) * 14}) scale(${f.s})`} opacity={f.o * Math.min(1, u * 5, (1 - u) * 5) * (x > 1200 ? Math.max(0.35, 1 - (x - 1200) / 1100) : 1)}><ellipse rx={330} ry={72} fill="url(#fg)" /><ellipse cx={-140} cy={26} rx={220} ry={48} fill="url(#fg)" /><ellipse cx={150} cy={-24} rx={240} ry={54} fill="url(#fg)" /></g>; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#e9e6e1'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9d6da" /><stop offset="0.6" stopColor="#f1e6da" /><stop offset="1" stopColor="#f3dccb" /></linearGradient>
        <radialGradient id="fg"><stop offset="0" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#ffffff" stopOpacity="0.5" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
        <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9b9a2" /><stop offset="1" stopColor="#b98e78" /></linearGradient>
        <radialGradient id="dp" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#8fd0d8" /><stop offset="1" stopColor="#3d8fa3" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <circle cx={330} cy={250} r={96} fill="#fffaf0" opacity={0.85} />
      <path d="M0 640C260 540 480 620 760 560C1060 500 1400 590 1920 500V1080H0Z" fill="#d5cfd0" /><path d="M0 720C320 640 620 730 980 660C1320 600 1620 690 1920 620V1080H0Z" fill="#cdbcb4" />
      {FOG.filter((f) => f.z < 0.45).map(fog)}
      <path d="M0 960C260 900 520 880 800 860C1120 836 1500 800 1920 760V1080H0Z" fill="url(#h1)" />
      {Array.from({length: 26}, (_, i) => { const x = (i * 263) % 1920, y = 1060 - x * 0.12 - ((i * 47) % 70) + 0; return <ellipse key={i} cx={x} cy={Math.max(y, 960 - x * 0.09)} rx={10 + (i * 7) % 22} ry={4 + (i % 4) * 2} fill="#8f6552" opacity={0.4} />; })}
      {/* tali tambat */}
      {[[0, 540, 940], [1, 1880, 800]].map(([u, x, y], i) => <path key={i} d={`M${Q(u, 0)}L${x} ${y}`} stroke="#6b5a52" strokeWidth={4} />)}
      {posts.map((u, i) => { const a = Q(u, 0), b = Q(u, 1); return <g key={i}><path d={`M${a[0] + 60} ${b[1] + 96}L${b[0]} ${b[1] + 92}`} stroke="#8f6552" strokeWidth={13} opacity={0.35} strokeLinecap="round" /><path d={`M${a[0]} ${a[1] - 26}V${b[1] + 100 - i * 6}`} stroke="#4f4540" strokeWidth={17 - i * 2.4} strokeLinecap="round" /><path d={`M${a[0] - 3} ${a[1] - 24}V${b[1] + 96 - i * 6}`} stroke="#a58f82" strokeWidth={5 - i * 0.8} strokeLinecap="round" /></g>; })}
      {/* jaring */}
      {[0, 1, 2].map((k) => { const a = k / 3, n = 14; const edge = [...Array.from({length: n + 1}, (_, i) => P(a + (i / n) / 3, 0)), ...Array.from({length: n + 1}, (_, i) => P(a + 1 / 3, i / n)), ...Array.from({length: n + 1}, (_, i) => P(a + 1 / 3 - (i / n) / 3, 1)), ...Array.from({length: n + 1}, (_, i) => P(a, 1 - i / n))]; return <path key={k} d={`M${edge.join('L')}Z`} fill="#4f8f7c" opacity={0.3 + 0.05 * wave(t, 2, k * 0.2)} />; })}
      {Array.from({length: 73}, (_, i) => <path key={i} d={`M${Array.from({length: 11}, (_, j) => P(i / 72, j / 10)).join('L')}`} stroke="#3f7a69" strokeWidth={1.8} fill="none" opacity={0.62} />)}
      {Array.from({length: 21}, (_, j) => <path key={j} d={`M${Array.from({length: 49}, (_, i) => P(i / 48, j / 20)).join('L')}`} stroke="#3f7a69" strokeWidth={j % 20 ? 1.8 : 7} fill="none" opacity={j % 20 ? 0.62 : 1} />)}
      {/* titisan meluncur di jaring */}
      {DROP.map((d, i) => { const f = (t * d.k + d.ph) % 1, v = d.v * 0.5 + f * (1 - d.v * 0.5), grow = Math.min(1, f * 3), p = bl(d.u, v), k = 1 - 0.35 * d.u; return <g key={i}><path d={`M${P(d.u, Math.max(0, v - 0.09 * grow))}L${p}`} stroke="#ffffff" strokeWidth={2.6 * k} opacity={0.6} strokeLinecap="round" /><ellipse cx={p[0]} cy={p[1]} rx={d.s * grow * k} ry={d.s * 1.25 * grow * k} fill="url(#dp)" opacity={Math.min(1, (1 - f) * 14)} /></g>; })}
      {/* palung + aliran */}
      <path d={`M${gut(0)}L${gut(1)}L${gut(1, 26)}L${gut(0, 36)}Z`} fill="#c9d3d4" stroke="#6f8086" strokeWidth={4} /><path d={`M${gut(0, 9)}L${gut(1, 7)}`} stroke="#4fa9bb" strokeWidth={11} /><path d={`M${gut(1, 7)}L${gut(0, 9)}`} stroke="#eafcff" strokeWidth={4} strokeDasharray="30 44" strokeDashoffset={-((t * 7) % 1) * 74} strokeLinecap="round" />
      {/* tangki */}
      {(() => { const g = gut(0, 20), x = g[0] - 90; return <g><path d={`M${g[0] + 6} ${g[1] - 8}H${x + 10}V${g[1] + 34}`} stroke="#6f8086" strokeWidth={17} fill="none" strokeLinejoin="round" /><path d={`M${x + 10} ${g[1] + 38}V${g[1] + 78}`} stroke="#4fa9bb" strokeWidth={9} strokeLinecap="round" strokeDasharray="13 8" strokeDashoffset={-((t * 14) % 1) * 21} /><ellipse cx={x + 40} cy={g[1] + 226} rx={150} ry={20} fill="#8f6552" opacity={0.4} /><path d={`M${x - 84} ${g[1] + 70}V${g[1] + 206}C${x - 84} ${g[1] + 236} ${x + 104} ${g[1] + 236} ${x + 104} ${g[1] + 206}V${g[1] + 70}Z`} fill="#6fa392" /><path d={`M${x - 84} ${g[1] + 70}V${g[1] + 206}C${x - 80} ${g[1] + 218} ${x - 60} ${g[1] + 224} ${x - 40} ${g[1] + 226}V${g[1] + 82}Z`} fill="#9cc7b6" /><ellipse cx={x + 10} cy={g[1] + 70} rx={94} ry={22} fill="#35695a" /><ellipse cx={x + 10} cy={g[1] + 74} rx={78} ry={15} fill="#4fa9bb" />{[0, 1].map((k) => { const u = (t * 5 + k / 2) % 1; return <ellipse key={k} cx={x + 10} cy={g[1] + 74} rx={8 + u * 62} ry={2 + u * 11} fill="none" stroke="#eafcff" strokeWidth={3.5 * (1 - u)} />; })}</g>; })()}
      {/* pucuk hijau di kaki jaring */}
      {Array.from({length: 13}, (_, i) => { const u = i / 12, q = Q(0.04 + u * 0.92, 1), y = q[1] + 118 - u * 26, s = 1 - u * 0.4, w = wave(t, 2, i * 0.13) * 5; return <g key={i} transform={`translate(${q[0]} ${y}) scale(${s})`}><path d={`M0 0C-26 -10 -34 -30 ${-30 + w} -44C-12 -38 -2 -22 0 0C2 -26 14 -44 ${32 + w} -50C36 -32 24 -10 0 0Z`} fill={i % 2 ? '#7fae8a' : '#5a9576'} /></g>; })}
      {FOG.filter((f) => f.z >= 0.45).map(fog)}
      <rect y={960} width={W} height={120} fill="#fff" opacity={0.06} />
    </svg>
  );
};
void H; void TAU;
