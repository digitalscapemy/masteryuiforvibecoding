import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dulang kuih isometrik: kuih lapis, seri muka, onde-onde, talam dan puteri ayu melantun bergilir. */
const U = 74, C = Math.cos(Math.PI / 6), S = 0.5;
const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * U * C, (x + y) * U * S - z];
const P = (...p: [number, number][]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const shade = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
// kotak iso berlapis: senarai [warna, tinggi] dari bawah
const Box: React.FC<{w: number; d: number; ls: [string, number][]; top?: React.ReactNode; diamond?: boolean}> = ({w, d, ls, top}) => {
  let z = 0; const o: React.ReactNode[] = [];
  ls.forEach(([c, h], i) => { const a = iso(-w, d, z), b = iso(w, d, z), e = iso(w, -d, z), a2 = iso(-w, d, z + h), b2 = iso(w, d, z + h), e2 = iso(w, -d, z + h); o.push(<g key={i}><path d={P(a, b, b2, a2)} fill={shade(c, -0.08)} /><path d={P(b, e, e2, b2)} fill={shade(c, -0.28)} /></g>); z += h; });
  const c = ls[ls.length - 1][0];
  return <g>{o}<path d={P(iso(-w, d, z), iso(w, d, z), iso(w, -d, z), iso(-w, -d, z))} fill={shade(c, 0.16)} /><path d={`M${iso(-w, d, z)}L${iso(w, d, z)}L${iso(w, -d, z)}`} stroke={shade(c, 0.6)} strokeWidth={3} fill="none" opacity={0.7} /><g transform={`translate(0 ${-z})`}>{top}</g></g>;
};
const COCO = (() => { const r = mulberry32(5); return Array.from({length: 46}, () => { const a = r() * TAU, d = Math.sqrt(r()); return {x: Math.cos(a) * d, y: Math.sin(a) * d, a: r() * 180, l: 6 + r() * 7}; }); })();
const Leaf: React.FC = () => <g><path d={P(iso(-0.6, 0.6), iso(0.6, 0.6), iso(0.6, -0.6), iso(-0.6, -0.6))} fill="#3f8f4a" /><path d={`M${iso(-0.6, 0.3)}L${iso(0.6, 0.3)}M${iso(-0.6, 0)}L${iso(0.6, 0)}M${iso(-0.6, -0.3)}L${iso(0.6, -0.3)}`} stroke="#7cc46a" strokeWidth={3} /></g>;

const Kuih: React.FC<{k: number}> = ({k}) => {
  if (k === 0) return <Box w={0.4} d={0.4} ls={[['#e84a7a', 10], ['#fff1f2', 10], ['#e84a7a', 10], ['#fff1f2', 10], ['#e84a7a', 10], ['#fff1f2', 10], ['#c9245a', 10]]} />;
  if (k === 1) return <Box w={0.42} d={0.42} ls={[['#fbf4e2', 36], ['#58b04c', 28]]} top={<g opacity={0.5}>{COCO.slice(0, 8).map((c, i) => <circle key={i} cx={c.x * 26} cy={c.y * 13} r={2.4} fill="#d8f5b8" />)}</g>} />;
  if (k === 2) return <g><circle cy={-34} r={36} fill="url(#ond)" />{COCO.map((c, i) => <path key={i} transform={`translate(${c.x * 32} ${-34 + c.y * 32}) rotate(${c.a})`} d={`M${-c.l / 2} 0H${c.l / 2}`} stroke="#fffdf2" strokeWidth={4.4} strokeLinecap="round" />)}</g>;
  if (k === 3) return <Box w={0.4} d={0.4} ls={[['#8a4a26', 34], ['#fff7e8', 24]]} top={<path d="M-20 0C-8 -10 10 -10 20 0C10 9 -8 9 -20 0Z" fill="#3f8f4a" />} />;
  // puteri ayu: silinder beralur
  return <g><path d="M-34 -6C-34 14 34 14 34 -6L40 -40H-40Z" fill="#4fa548" />{[-26, -13, 0, 13, 26].map((x) => <path key={x} d={`M${x * 0.9} ${6 - Math.abs(x) * 0.18}L${x * 1.2} -36`} stroke="#2f7a34" strokeWidth={4} />)}<ellipse cy={-40} rx={40} ry={19} fill="#fffdf4" />{COCO.slice(0, 24).map((c, i) => <path key={i} transform={`translate(${c.x * 32} ${-42 + c.y * 14}) rotate(${c.a})`} d={`M${-c.l / 2} 0H${c.l / 2}`} stroke={i % 2 ? '#e8dcc0' : '#fff'} strokeWidth={4} strokeLinecap="round" />)}</g>;
};
const N = 5, GAP = 1.22;

export const M023KuihTray: React.FC = () => {
  const t = useT();
  const items: {i: number; j: number}[] = []; for (let s = 0; s < N * 2; s++) for (let i = 0; i < N; i++) { const j = s - i; if (j >= 0 && j < N) items.push({i, j}); }
  const R = N * GAP / 2 + 0.24;
  return (
    <AbsoluteFill style={{background: '#ffc9c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd9cf" /><stop offset="1" stopColor="#f7a7ab" /></linearGradient>
          <radialGradient id="ond" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#a4e07c" /><stop offset="0.6" stopColor="#4ea344" /><stop offset="1" stopColor="#246a2c" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* jubin lantai iso */}
        <g transform="translate(1210 560)">{Array.from({length: 24}, (_, a) => Array.from({length: 24}, (_, b) => { const x = (a - 12) * 1.9, y = (b - 12) * 1.9, [px, py] = iso(x, y); if (Math.abs(px) > 1500 || Math.abs(py) > 760 || (a + b) % 2) return null; return <path key={a + '-' + b} d={P(iso(x - 0.95, y + 0.95), iso(x + 0.95, y + 0.95), iso(x + 0.95, y - 0.95), iso(x - 0.95, y - 0.95))} fill="#fff" opacity={0.17} />; }))}</g>
        <g transform="translate(1225 560) scale(1.38)">
          <path d={P(iso(-R - 0.1, R + 0.9, -70), iso(R + 0.9, R + 0.9, -70), iso(R + 0.9, -R - 0.1, -70), iso(-R - 0.1, -R - 0.1, -70))} fill="#a53b58" opacity={0.3} />
          {/* dulang rotan */}
          <path d={P(iso(-R, R, -52), iso(R, R, -52), iso(R, R, 14), iso(-R, R, 14))} fill="#c98a3f" /><path d={P(iso(R, R, -52), iso(R, -R, -52), iso(R, -R, 14), iso(R, R, 14))} fill="#96602a" />
          {Array.from({length: 27}, (_, i) => { const u = -R + (i + 0.5) * 2 * R / 27; return <g key={i}><path d={`M${iso(u - 0.08, R, -50)}L${iso(u + 0.08, R, 12)}M${iso(u + 0.08, R, -50)}L${iso(u - 0.08, R, 12)}`} stroke="#f2c47c" strokeWidth={4} /><path d={`M${iso(R, u - 0.08, -50)}L${iso(R, u + 0.08, 12)}M${iso(R, u + 0.08, -50)}L${iso(R, u - 0.08, 12)}`} stroke="#c48a45" strokeWidth={4} /></g>; })}
          <path d={P(iso(-R, R, 14), iso(R, R, 14), iso(R, -R, 14), iso(-R, -R, 14))} fill="#e8b46a" /><path d={P(iso(-R + 0.16, R - 0.16, 14), iso(R - 0.16, R - 0.16, 14), iso(R - 0.16, -R + 0.16, 14), iso(-R + 0.16, -R + 0.16, 14))} fill="#8a5524" /><path d={P(iso(-R + 0.16, R - 0.16, 2), iso(R - 0.16, R - 0.16, 2), iso(R - 0.16, -R + 0.4, 2), iso(-R + 0.4, -R + 0.4, 2))} fill="#f6d79a" />
          {items.map(({i, j}) => {
            const x = (i - (N - 1) / 2) * GAP, y = (j - (N - 1) / 2) * GAP, k = (i + j * 2) % 5, ph = (((t * 2 - (i + j) * 0.055 - (k === 2 ? 0.02 : 0)) % 1) + 1) % 1;
            const jump = ph < 0.36 ? Math.sin(Math.PI * ph / 0.36) : 0, land = ph >= 0.36 ? Math.exp(-(ph - 0.36) * 16) * Math.sin((ph - 0.36) * 60) * 0.11 : 0, pre = ph > 0.93 ? -Math.sin(Math.PI * (ph - 0.93) / 0.07) * 0.08 : 0, sq = 1 + jump * 0.05 - land + pre, [px, py] = iso(x, y, 2);
            return <g key={`${i}-${j}`} transform={`translate(${px} ${py})`}><Leaf /><ellipse rx={48 - jump * 16} ry={25 - jump * 8} cx={8} cy={3} fill="#1d4a24" opacity={0.4 - jump * 0.22} /><g transform={`translate(0 ${-jump * 74 + 4}) scale(${2 - sq} ${sq})`}><Kuih k={k} /></g></g>;
          })}
        </g>
        {/* kelopak pandan + bunga di kiri bawah */}
        <g transform={`translate(250 930) rotate(${wave(t, 1) * 3})`}>{[-64, -40, -16, 8, 32].map((a, i) => <path key={a} transform={`rotate(${a})`} d={`M-13 0C-22 -130 -12 -250 0 ${-330 + i * 16}C12 -250 22 -130 13 0Z`} fill={i % 2 ? '#3f8f4a' : '#57ab55'} />)}{[-64, -40, -16, 8, 32].map((a, i) => <path key={a} transform={`rotate(${a})`} d={`M0 0V${-300 + i * 16}`} stroke="#a5dd8c" strokeWidth={3} opacity={0.7} />)}<path d="M-34 -30Q0 -12 34 -30L30 6Q0 20 -30 6Z" fill="#e84a7a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
