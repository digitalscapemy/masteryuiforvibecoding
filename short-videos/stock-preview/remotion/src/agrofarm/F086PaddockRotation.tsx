import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ragutan bergilir isometrik: 8 petak padang; kawanan pindah petak demi petak, rumput pendek tumbuh tinggi semula di belakangnya. */
const C = 0.866, S = 0.5, OX = 1130, OY = 330, U = 186;
const iso = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * C * U, OY + (x + y) * S * U - z];
const P = (...v: [number, number, number][]) => 'M' + v.map((q) => iso(...q).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
/** Susunan gelung petak (4×2). */
const RING = [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [2, 1], [1, 1], [0, 1]];
const r = mulberry32(86);
const TUFT = RING.map(() => Array.from({length: 92}, () => ({x: 0.05 + r() * 0.9, y: 0.05 + r() * 0.9, h: 0.7 + r() * 0.6, l: (r() - 0.5) * 12, c: r()})).sort((a, b) => a.x + a.y - b.x - b.y));
const HERD = Array.from({length: 13}, () => ({x: 0.14 + r() * 0.72, y: 0.14 + r() * 0.72, a: r() > 0.5 ? 1 : -1, c: ['#8a4a2a', '#5a3322', '#c98a52', '#f1e2cc', '#3d2a26'][Math.floor(r() * 5)], ph: r(), lag: r() * 0.16})).sort((a, b) => a.x + a.y - b.x - b.y);
const mix = (a: number[], b: number[], u: number) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',') + ')';
const ease = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
const TREES = [[-0.75, 0.3], [-0.6, 1.2], [4.5, -0.4], [4.75, 0.7], [1.2, -0.7], [2.6, -0.75], [-0.5, 2.3], [-0.7, 1.7]];

const Cow: React.FC<{c: string; t: number; ph: number; f: number; walk: number}> = ({c, t, ph, f, walk}) => {
  const st = Math.sin(TAU * (t * 24 + ph)) * 5 * walk, g = (1 - walk) * (6 + wave(t, 8, ph) * 3);
  return (
    <g transform={`scale(${f} 1)`}><ellipse cx={4} cy={2} rx={30} ry={11} fill="#1f3a16" opacity={0.35} />
      {[-17, -8, 9, 17].map((x, i) => <path key={x} d={`M${x} -14L${x + (i % 2 ? st : -st)} 1`} stroke={c} strokeWidth={6} strokeLinecap="round" />)}
      <path d="M-25 -28C-20 -40 14 -40 24 -34C30 -28 28 -14 20 -11C4 -8 -14 -9 -22 -13C-28 -18 -28 -24 -25 -28Z" fill={c} /><path d="M-10 -38C0 -40 8 -38 10 -32C4 -24 -8 -26 -12 -31Z" fill="#fff" opacity={0.4} />
      <g transform={`translate(26 ${-32 + g * 1.7}) rotate(${g * 4})`}><path d="M-6 -6C0 -11 12 -8 17 0C18 6 10 9 4 6L-6 6Z" fill={c} /><path d="M-1 -8l-5 -8M4 -9l4 -8" stroke="#f1e2cc" strokeWidth={3} strokeLinecap="round" /></g>
      <path d={`M-25 -28Q-33 -20 ${-31 + wave(t, 6, ph) * 4} -9`} stroke={c} strokeWidth={3} fill="none" /></g>
  );
};

export const F086PaddockRotation: React.FC = () => {
  const t = useT(), h = t * 8;
  /** Tinggi rumput petak k: 1 = penuh; jatuh ketika kawanan di situ, tumbuh semula sepanjang 7 langkah. */
  const grass = (k: number) => { const q = (((h - k) % 8) + 8) % 8; return q < 1 ? 1 - ease((q - 0.1) / 0.9) * 0.86 : 0.14 + 0.86 * ease((q - 1) / 6.2); };
  const order = RING.map((p, k) => ({p, k})).sort((a, b) => a.p[0] + a.p[1] - b.p[0] - b.p[1]);
  const herd = HERD.map((c, i) => {
    const q = h - c.lag, k = Math.floor(q), u = ease((q - k - 0.72) / 0.28), a = RING[((k % 8) + 8) % 8], b = RING[(((k + 1) % 8) + 8) % 8], jx = wave(t, 3, c.ph) * 0.05, jy = wave(t, 2, c.ph + 0.3) * 0.05;
    const x = a[0] + (b[0] - a[0]) * u + c.x + jx, y = a[1] + (b[1] - a[1]) * u + c.y + jy, dir = b[0] - a[0] - (b[1] - a[1]);
    return {i, c, x, y, w: u > 0 && u < 1 ? 1 : 0, f: u > 0 && u < 1 ? (dir >= 0 ? 1 : -1) : c.a};
  });
  return (
    <AbsoluteFill style={{background: '#e9e2c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f5f0dc" /><stop offset="1" stopColor="#d5cfa9" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M-40 ${150 + i * 150}C400 ${110 + i * 150 + wave(t, 1, i * 0.12) * 14} 900 ${230 + i * 140} 1960 ${120 + i * 150}`} stroke="#c9c294" strokeWidth={3} fill="none" opacity={0.55} />)}
        <path d={P([-0.35, -0.35, -30], [4.35, -0.35, -30], [4.35, 2.35, -30], [-0.35, 2.35, -30])} fill="#8a8258" opacity={0.3} transform="translate(26 34)" />
        {/* tapak tanah */}
        <path d={P([-0.25, 2.25, 0], [4.25, 2.25, 0], [4.25, 2.25, -64], [-0.25, 2.25, -64])} fill="#8a5a36" /><path d={P([4.25, -0.25, 0], [4.25, 2.25, 0], [4.25, 2.25, -64], [4.25, -0.25, -64])} fill="#5f3b24" /><path d={P([-0.25, 2.25, -14], [4.25, 2.25, -14], [4.25, 2.25, -24], [-0.25, 2.25, -24])} fill="#b07c4c" /><path d={P([-0.25, -0.25, 0], [4.25, -0.25, 0], [4.25, 2.25, 0], [-0.25, 2.25, 0])} fill="#d8b780" />
        {TREES.filter((q) => q[0] + q[1] < 1.3).map(([x, y], i) => { const p = iso(x, y); return <g key={i} transform={`translate(${p})`}><ellipse cx={14} cy={4} rx={50} ry={18} fill="#5f5a34" opacity={0.3} /><rect x={-7} y={-44} width={14} height={48} fill="#7a5236" /><g transform={`translate(${wave(t, 1, i * 0.2) * 4} 0)`}><circle cy={-80} r={48} fill="#5b8f45" /><circle cx={-14} cy={-94} r={28} fill="#7fb25a" /></g></g>; })}
        {order.map(({p: [x, y], k}) => {
          const g = grass(k), m = 0.035, z = 4 + g * 24, hp = herd.filter((c) => Math.floor(Math.min(3.99, Math.max(0, c.x))) === x && Math.floor(Math.min(1.99, Math.max(0, c.y))) === y);
          return (
            <g key={k}>
              <path d={P([x + m, y + 1 - m, 0], [x + 1 - m, y + 1 - m, 0], [x + 1 - m, y + 1 - m, z], [x + m, y + 1 - m, z])} fill={mix([176, 142, 66], [64, 122, 46], g)} /><path d={P([x + 1 - m, y + m, 0], [x + 1 - m, y + 1 - m, 0], [x + 1 - m, y + 1 - m, z], [x + 1 - m, y + m, z])} fill={mix([140, 108, 48], [40, 88, 36], g)} />
              <path d={P([x + m, y + m, z], [x + 1 - m, y + m, z], [x + 1 - m, y + 1 - m, z], [x + m, y + 1 - m, z])} fill={mix([222, 196, 104], [112, 176, 66], g)} />
              {TUFT[k].map((q, i) => { const a = iso(x + q.x, y + q.y, z - 2), l = (5 + g * 30) * q.h, s = q.l * g + wave(t, 2, -(x + q.x) / 3 - (y + q.y) / 5) * 5 * g; return <path key={i} d={`M${a[0] - 3.4} ${a[1]}Q${a[0]} ${a[1] - l * 0.6} ${a[0] + s} ${a[1] - l}Q${a[0] + 3} ${a[1] - l * 0.5} ${a[0] + 3.4} ${a[1]}Z`} fill={mix(q.c > 0.5 ? [190, 158, 74] : [236, 212, 126], q.c > 0.5 ? [62, 128, 46] : [156, 208, 88], g)} />; })}
              {hp.map((c) => { const a = iso(c.x, c.y, z); return <g key={c.i} transform={`translate(${a[0]} ${a[1]}) scale(1.16)`}><Cow c={c.c.c} t={t} ph={c.c.ph} f={c.f} walk={c.w} /></g>; })}
            </g>
          );
        })}
        {/* pagar antara petak */}
        {[[0, 1, 4, 1], [1, 0, 1, 2], [2, 0, 2, 2], [3, 0, 3, 2], [0, 2, 4, 2], [4, 0, 4, 2]].map(([a, b, c, d], i) => { const n = Math.round(Math.hypot(c - a, d - b) * 4), posts = Array.from({length: n + 1}, (_, k) => iso(a + ((c - a) * k) / n, b + ((d - b) * k) / n)); return <g key={i} opacity={i > 3 ? 1 : 0.92}>{[16, 30].map((z) => <path key={z} d={'M' + posts.map((p) => `${p[0]} ${p[1] - z}`).join('L')} stroke="#fff8e4" strokeWidth={3.4} fill="none" />)}{posts.map((p, k) => <path key={k} d={`M${p[0]} ${p[1]}v-38`} stroke="#fff8e4" strokeWidth={6} strokeLinecap="round" />)}</g>; })}
        {/* takungan air tengah */}
        {(() => { const p = iso(2, 1); return <g transform={`translate(${p[0]} ${p[1] - 14})`}><ellipse cx={8} cy={18} rx={52} ry={25} fill="#1f3a16" opacity={0.35} /><path d="M-46 -4V10A46 22 0 0 0 46 10V-4Z" fill="#8aa0a8" /><ellipse cy={-4} rx={46} ry={22} fill="#c7d5da" /><ellipse cy={-4} rx={37} ry={16} fill="#4fa9c9" />{[0, 1].map((k) => { const q = (t * 4 + k / 2) % 1; return <ellipse key={k} cy={-4} rx={37 * q} ry={16 * q} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - q} />; })}</g>; })()}
        {TREES.filter((q) => q[0] + q[1] >= 1.3).map(([x, y], i) => { const p = iso(x, y); return <g key={i} transform={`translate(${p})`}><ellipse cx={14} cy={4} rx={50} ry={18} fill="#5f5a34" opacity={0.3} /><rect x={-7} y={-44} width={14} height={48} fill="#7a5236" /><g transform={`translate(${wave(t, 1, i * 0.2 + 0.4) * 4} 0)`}><circle cy={-80} r={48} fill="#5b8f45" /><circle cx={-14} cy={-94} r={28} fill="#7fb25a" /></g></g>; })}
        {/* anak panah gelung kecil penunjuk pusingan */}
        <g transform="translate(300 850)" fill="none" stroke="#7fa054" strokeWidth={15} strokeLinecap="round"><circle r={78} strokeDasharray="196 49" strokeDashoffset={-t * 490} opacity={0.9} /><circle r={48} strokeDasharray="4 26.2" strokeWidth={9} stroke="#c9a34a" strokeDashoffset={t * 301.6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
