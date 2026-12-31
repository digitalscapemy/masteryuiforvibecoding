import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik mainan: tali sawat menuang garam ke atas bukit garam di jeti, kapal tongkang menunggu. */
const OX = 1090, OY = 560;
const iso = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const pt = (...a: [number, number, number?][]) => a.map((q) => iso(q[0], q[1], q[2] ?? 0).map((v) => v.toFixed(1)).join(' ')).join('L');
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z = 0, w, d, h, c}) => (
  <g strokeLinejoin="round"><path d={`M${pt([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])}Z`} fill={c[1]} /><path d={`M${pt([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])}Z`} fill={c[2]} /><path d={`M${pt([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])}Z`} fill={c[0]} /></g>
);
const Y: [string, string, string] = ['#ffd25a', '#f0a92c', '#d18516'], ST: [string, string, string] = ['#7b8aa3', '#56647e', '#434f67'], WD: [string, string, string] = ['#e9d3b0', '#c9a97d', '#ab8a60'];
const cone = (cx: number, cy: number, R: number, h: number, seed: number) => {
  const r = mulberry32(seed), top = iso(cx, cy, h), n = 40, p = Array.from({length: n + 1}, (_, i) => { const a = (i / n) * TAU, k = R * (1 + (i % n ? (r() - 0.5) * 0.06 : 0)); return iso(cx + Math.cos(a) * k, cy + Math.sin(a) * k, 0); });
  return p.slice(0, n).map((q, i) => { const a = ((i + 0.5) / n) * TAU, l = Math.max(0, Math.cos(a - 2.7)) , v = Math.sin(a + 0.8); return {d: `M${top}L${q}L${p[i + 1]}Z`, c: `rgb(${[176, 196, 222].map((b) => Math.round(b + (255 - b) * Math.min(1, 0.16 + l * 0.9 + (i % 3) * 0.07 + Math.max(0, Math.sin(a * 5)) * 0.1))).join(',')})`, o: v}; });
};
const PILE = cone(140, 120, 235, 270, 3), P2 = cone(-330, 250, 120, 130, 7), P3 = cone(-250, 420, 90, 96, 9);
export const F308SaltHopper: React.FC = () => {
  const t = useT();
  const A: [number, number, number] = [140, -560, 60], B: [number, number, number] = [140, 96, 430];
  const L = (u: number, dx = 0, dz = 0): [number, number, number] => [A[0] + dx, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + dz];
  const r = mulberry32(2);
  const grains = Array.from({length: 46}, () => ({ph: r(), k: 5 + Math.floor(r() * 3), dx: (r() - 0.5) * 40, dy: (r() - 0.5) * 40, s: 3 + r() * 5}));
  const slide = Array.from({length: 60}, () => ({ph: r(), a: r() * TAU, k: 2 + Math.floor(r() * 2), s: 3 + r() * 5}));
  const bob = wave(t, 1) * 7;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#8fd0e6'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bfe8f2" /><stop offset="0.55" stopColor="#7cc6df" /><stop offset="1" stopColor="#4aa2c6" /></linearGradient>
        <linearGradient id="belt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2f3a4f" /><stop offset="1" stopColor="#4b5872" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 34}, (_, i) => { const x = (i * 337) % 1900, y = (i * 191) % 1080, o = 0.5 + 0.5 * wave(t, 1 + (i % 2), i * 0.17); return <path key={i} d={`M${x} ${y}q22 -12 44 0t44 0`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={o * 0.45} />; })}
      {/* jeti */}
      <path d={`M${pt([-470, -640, -90], [470, -640, -90], [470, 560, -90], [-470, 560, -90])}Z`} fill="#1d6f95" opacity={0.35} transform="translate(-30 60)" />
      <Box x={-470} y={-640} z={-70} w={940} d={1200} h={70} c={WD} />
      {Array.from({length: 23}, (_, i) => <path key={i} d={`M${pt([-470, -590 + i * 50], [470, -590 + i * 50])}`} stroke="#cdb189" strokeWidth={3} />)}
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${pt([-440 + i * 110, 560, -70], [-440 + i * 110, 560, -150])}`} stroke="#8d6d47" strokeWidth={20} strokeLinecap="round" />)}
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${pt([470, -600 + i * 112, -70], [470, -600 + i * 112, -150])}`} stroke="#775a39" strokeWidth={20} strokeLinecap="round" />)}
      {/* bukit kecil + sodok */}
      {[P3, P2].map((c, i) => <g key={i}><ellipse {...(() => { const q = iso(i ? -330 : -250, i ? 250 : 420); return {cx: q[0] - 30, cy: q[1] + 22, rx: i ? 150 : 110, ry: i ? 70 : 52}; })()} fill="#7a5a34" opacity={0.28} />{c.map((q, k) => <path key={k} d={q.d} fill={q.c} stroke={q.c} />)}</g>)}
      {/* corong suap di belakang */}
      <Box x={60} y={-620} w={160} d={150} h={64} c={ST} />
      <path d={`M${pt([70, -470, 64], [210, -470, 64], [260, -440, 170], [20, -440, 170])}Z`} fill="#f0a92c" /><path d={`M${pt([210, -470, 64], [210, -600, 64], [260, -640, 170], [260, -440, 170])}Z`} fill="#d18516" /><path d={`M${pt([20, -640, 170], [260, -640, 170], [260, -440, 170], [20, -440, 170])}Z`} fill="#ffe08a" /><path d={`M${pt([40, -620, 170], [240, -620, 170], [240, -460, 170], [40, -460, 170])}Z`} fill="#f4faff" />
      {/* bukit utama */}
      <ellipse cx={iso(140, 120)[0] - 50} cy={iso(140, 120)[1] + 34} rx={300} ry={140} fill="#7a5a34" opacity={0.3} />
      {PILE.map((q, k) => <path key={k} d={q.d} fill={q.c} stroke={q.c} />)}
      {slide.map((g, i) => { const u = (t * g.k + g.ph) % 1, R = 235 * u; const q = iso(140 + Math.cos(g.a) * R, 120 + Math.sin(g.a) * R, 270 * (1 - u) + 4); if (Math.sin(g.a + 0.8) < -0.35) return null; return <circle key={i} cx={q[0]} cy={q[1]} r={g.s} fill="#fff" opacity={Math.min(1, u * 6, (1 - u) * 6) * 0.95} />; })}
      {/* tiang penyokong */}
      {[0.35, 0.72].map((u) => { const q = L(u); return <g key={u} stroke="#d18516" strokeWidth={13} strokeLinecap="round"><path d={`M${pt([q[0] - 60, q[1] - 40, 0], [q[0] - 30, q[1], q[2]])}`} /><path d={`M${pt([q[0] + 70, q[1] - 40, 0], [q[0] + 34, q[1], q[2]])}`} /><path d={`M${pt([q[0] - 46, q[1] - 22, q[2] * 0.45], [q[0] + 52, q[1] - 22, q[2] * 0.45])}`} strokeWidth={8} /></g>; })}
      {/* garam jatuh */}
      {grains.map((g, i) => { const u = (t * g.k + g.ph) % 1, q = iso(140 + g.dx * 0.6, 100 + g.dy * 0.6 + 16, 432 - u * u * 166); return <circle key={i} cx={q[0]} cy={q[1]} r={g.s * Math.min(1, u * 8)} fill={i % 3 ? '#fff' : '#d9e6f5'} />; })}
      {/* tali sawat */}
      <path d={`M${pt(L(0, 44, -26), L(1, 44, -26), L(1, 44, 6), L(0, 44, 6))}Z`} fill="#d18516" /><path d={`M${pt(L(0, -44), L(0, 44), L(1, 44), L(1, -44))}Z`} fill="url(#belt)" />
      {Array.from({length: 20}, (_, i) => { const u = ((i + t * 14) / 20) % 1; return <path key={i} d={`M${pt(L(u, -40, 1), L(u, 40, 1))}`} stroke="#6f7f9e" strokeWidth={5} />; })}
      {Array.from({length: 20}, (_, i) => { const u = ((i + 0.5 + t * 14) / 20) % 1, q = iso(...L(u, 0, 14)), k = Math.min(1, u * 12, (1 - u) * 14); return <g key={i} transform={`translate(${q[0]} ${q[1]}) scale(${k})`}><ellipse rx={27} ry={16} fill="#c9d9ec" /><ellipse cx={-3} cy={-6} rx={22} ry={13} fill="#fff" /></g>; })}
      <path d={`M${pt(L(0, 44, 10), L(1, 44, 10))}M${pt(L(0, -44, 10), L(1, -44, 10))}`} stroke="#ffd25a" strokeWidth={12} strokeLinecap="round" />
      {[0, 1].map((u) => { const q = iso(...L(u, 44, -6)); return <g key={u} transform={`translate(${q[0]} ${q[1]}) skewY(-30) rotate(${t * 360 * 5})`}><circle r={26} fill="#434f67" /><circle r={18} fill="#7b8aa3" /><path d="M-18 0H18M0 -18V18" stroke="#434f67" strokeWidth={6} /></g>; })}
      {/* tongkang */}
      <g transform={`translate(-60 ${40 + bob})`}>
        <ellipse cx={iso(-60, 760)[0]} cy={iso(-60, 760)[1] + 40} rx={330} ry={80} fill="#1d6f95" opacity={0.3} />
        <path d={`M${pt([-280, 650, 0], [-280, 830, 0], [120, 830, 0], [190, 740, 0], [120, 650, 0])}Z`} fill="#c94b3a" transform="translate(0 -20)" /><Box x={-280} y={650} z={0} w={400} d={180} h={50} c={['#f4f7fb', '#e25b45', '#b93f30']} /><path d={`M${pt([120, 650, 50], [190, 740, 50], [120, 830, 50])}Z`} fill="#f4f7fb" /><path d={`M${pt([120, 830, 0], [190, 740, 0], [190, 740, 50], [120, 830, 50])}Z`} fill="#b93f30" /><path d={`M${pt([-250, 674, 51], [60, 674, 51], [60, 806, 51], [-250, 806, 51])}Z`} fill="#7c98b4" />
        {cone(-95, 740, 64, 70, 5).map((q, k) => <path key={k} d={q.d} fill={q.c} stroke={q.c} transform="translate(0 -46)" />)}
      </g>
    </svg>
  );
};
