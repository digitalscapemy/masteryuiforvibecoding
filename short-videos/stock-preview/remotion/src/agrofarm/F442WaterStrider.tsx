import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Zen dari atas: pengayuh air meluncur di permukaan kolam jed, setiap kayuhan meninggalkan riak bulat; daun terapung. */
const r = mulberry32(442);
type S = {cx: number; cy: number; a: number; b: number; p: number; d: number; s: number; n: number; w: number};
const ST: S[] = [{cx: 720, cy: 520, a: 430, b: 270, p: 0.02, d: 1, s: 1.5, n: 8, w: 0.5}, {cx: 420, cy: 700, a: 230, b: 190, p: 0.4, d: -1, s: 0.95, n: 6, w: 1.4}, {cx: 1010, cy: 300, a: 260, b: 150, p: 0.7, d: 1, s: 0.8, n: 6, w: 2.2}];
// gerak kayuh: laju selepas setiap kayuhan, kemudian perlahan
const ease = (s: S, t: number) => { const k = t * s.n, i = Math.floor(k), f = k - i; return (i + (1 - (1 - f) ** 2.6)) / s.n; };
const pos = (s: S, t: number): [number, number, number] => { const g = (q: number) => { const a = TAU * (s.d * q + s.p); return [s.cx + Math.cos(a) * s.a + 50 * Math.sin(a * 2 + s.w), s.cy + Math.sin(a) * s.b + 34 * Math.sin(a * 3 + s.w)]; }, e = ease(s, t), [x, y] = g(e), [x2, y2] = g(e + 0.004); return [x, y, Math.atan2(y2 - y, x2 - x)]; };
const PADS = [[1660, 250, 210, 40], [1810, 560, 150, 160], [1500, 910, 190, 250], [120, 130, 170, 100], [1760, 950, 120, 20], [60, 990, 150, 300]];
const caus = Array.from({length: 34}, () => ({x: r() * W, y: r() * H, s: 70 + r() * 150, p: r(), a: r() * 360}));
const peb = Array.from({length: 130}, () => ({x: r() * W, y: r() * H, s: 12 + r() * 46, a: r() * 360, c: Math.floor(r() * 4)}));
const fish = [{cx: 760, cy: 560, a: 620, b: 330, p: 0.1, s: 1.15, c: 0}, {cx: 760, cy: 560, a: 560, b: 280, p: 0.17, s: 0.9, c: 1}];

export const F442WaterStrider: React.FC = () => {
  const t = useT();
  const rip: React.ReactNode[] = [];
  ST.forEach((s, j) => { for (let k = 0; k < s.n; k++) { const age = (((t - k / s.n) % 1) + 1) % 1, u = age / 0.42; if (u > 1) continue; const [x, y, a] = pos(s, k / s.n), nx = -Math.sin(a), ny = Math.cos(a); for (const d of [-1, 1]) for (let q = 0; q < 3; q++) { const v = u - q * 0.12; if (v <= 0) continue; const R = 14 + v * 165 * s.s ** 0.6, o = (1 - u) ** 1.4 * (0.75 - q * 0.2) * Math.min(1, v * 14), px = x + nx * d * 62 * s.s, py = y + ny * d * 62 * s.s; rip.push(<g key={`${j}${k}${d}${q}`}><ellipse cx={px + 2} cy={py + 4} rx={R} ry={R} fill="none" stroke="#0a4a48" strokeOpacity={o * 0.55} strokeWidth={5} /><ellipse cx={px} cy={py} rx={R} ry={R} fill="none" stroke="#f3fff8" strokeOpacity={o} strokeWidth={3.4 * (1 - u * 0.5)} /></g>); } } });
  const drops = [[1180, 780, 0.1], [260, 380, 0.55], [1330, 480, 0.8]].map(([x, y, p], j) => Array.from({length: 4}, (_, q) => { const u = ((((t * 2 + p) % 1) + 1) % 1) / 0.8 - q * 0.1; return u > 0 && u < 1 ? <circle key={`${j}${q}`} cx={x} cy={y} r={u * 130} fill="none" stroke="#eafff6" strokeOpacity={(1 - u) ** 1.5 * 0.55 * Math.min(1, u * 12)} strokeWidth={3} /> : null; }));
  return (
    <AbsoluteFill style={{background: '#1f7a72'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.38" cy="0.45" r="0.85"><stop offset="0" stopColor="#7fcab4" /><stop offset="0.5" stopColor="#3f9f90" /><stop offset="1" stopColor="#14595a" /></radialGradient>
          <radialGradient id="ca"><stop offset="0.6" stopColor="#eafff0" stopOpacity="0" /><stop offset="0.86" stopColor="#eafff0" stopOpacity="0.3" /><stop offset="1" stopColor="#eafff0" stopOpacity="0" /></radialGradient>
          <radialGradient id="pd" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#c3e07c" /><stop offset="0.6" stopColor="#6fb050" /><stop offset="1" stopColor="#3a7f44" /></radialGradient>
          <radialGradient id="dm"><stop offset="0" stopColor="#0b3f40" stopOpacity="0.75" /><stop offset="0.6" stopColor="#0b3f40" stopOpacity="0.4" /><stop offset="0.85" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a6a4a" /><stop offset="0.5" stopColor="#3a2a22" /><stop offset="1" stopColor="#17110f" /></linearGradient>
          <radialGradient id="lt" cx="0.3" cy="0.2" r="0.7"><stop offset="0" stopColor="#fffde0" stopOpacity="0.4" /><stop offset="1" stopColor="#fffde0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {peb.map((p, i) => <g key={i} transform={`translate(${p.x + 3 * wave(t, 2, p.x / 900)} ${p.y}) rotate(${p.a})`} opacity={0.22}><ellipse rx={p.s} ry={p.s * 0.72} fill={['#0f4f50', '#cfe8c8', '#2a7a70', '#8fbfa0'][p.c]} /><ellipse cx={-p.s * 0.2} cy={-p.s * 0.2} rx={p.s * 0.5} ry={p.s * 0.3} fill="#fff" opacity={0.25} /></g>)}
        {fish.map((f, i) => { const g = (q: number) => { const a = TAU * (q + f.p); return [f.cx + Math.cos(a) * f.a, f.cy + Math.sin(a) * f.b + 40 * Math.sin(a * 2)]; }, seg = Array.from({length: 11}, (_, k) => { const [x, y] = g(t - k * 0.0085 * f.s), [x2, y2] = g(t - k * 0.0085 * f.s + 0.003), a = Math.atan2(y2 - y, x2 - x), w = 13 * (k / 10) * wave(t, 12, -k * 0.09); return [x - Math.sin(a) * w, y + Math.cos(a) * w, a]; }), wd = [6, 21, 27, 28, 26, 22, 17, 12, 8, 6, 5].map((q) => q * f.s), L = seg.map((q, k) => `${(q[0] - Math.sin(q[2]) * wd[k]).toFixed(1)} ${(q[1] + Math.cos(q[2]) * wd[k]).toFixed(1)}`), R = seg.map((q, k) => `${(q[0] + Math.sin(q[2]) * wd[k]).toFixed(1)} ${(q[1] - Math.cos(q[2]) * wd[k]).toFixed(1)}`), e = seg[10], hd = (e[2] * 180) / Math.PI; return <g key={i} opacity={0.55}><path d={'M' + L.join('L') + 'L' + R.reverse().join('L') + 'Z'} fill={f.c ? '#e8efe0' : '#f0894a'} stroke={f.c ? '#e8efe0' : '#f0894a'} strokeWidth={8} strokeLinejoin="round" /><path transform={`translate(${e[0]} ${e[1]}) rotate(${hd + 16 * wave(t, 12, -1)}) scale(${f.s})`} d="M6 0C-20 -8 -46 -34 -62 -30C-54 -12 -54 12 -62 30C-46 34 -20 8 6 0Z" fill={f.c ? '#f6fbf0' : '#f7a86a'} />{f.c ? null : <ellipse cx={seg[4][0]} cy={seg[4][1]} rx={26} ry={16} transform={`rotate(${(seg[4][2] * 180) / Math.PI} ${seg[4][0]} ${seg[4][1]})`} fill="#fff4e0" />}</g>; })}
        {caus.map((c, i) => <ellipse key={i} cx={c.x + 34 * wave(t, 1, c.p)} cy={c.y + 26 * wave(t, 1, c.p + 0.25)} rx={c.s * (1 + 0.14 * wave(t, 2, c.p))} ry={c.s * 0.7 * (1 - 0.14 * wave(t, 2, c.p))} transform={`rotate(${c.a} ${c.x} ${c.y})`} fill="url(#ca)" opacity={0.6} />)}
        <rect width={W} height={H} fill="url(#lt)" />
        {drops}{rip}
        {PADS.map(([x, y, R, a], i) => <g key={i} transform={`translate(${x + 7 * wave(t, 1, i * 0.23)} ${y + 6 * wave(t, 1, i * 0.23 + 0.25)}) rotate(${a + 2.5 * wave(t, 1, i * 0.31)})`}><path d={`M0 0L${R * 0.97} ${-R * 0.2}A${R} ${R} 0 1 0 ${R * 0.97} ${R * 0.2}Z`} fill="#0a3f40" opacity={0.36} transform="translate(14 20)" /><path d={`M0 0L${R * 0.97} ${-R * 0.2}A${R} ${R} 0 1 0 ${R * 0.97} ${R * 0.2}Z`} fill="url(#pd)" stroke="#d9ee9c" strokeWidth={4} strokeLinejoin="round" />{Array.from({length: 13}, (_, k) => { const b = 0.42 + (k / 12) * (TAU - 0.84); return <path key={k} d={`M${Math.cos(b) * 12} ${Math.sin(b) * 12}L${Math.cos(b) * R * 0.86} ${Math.sin(b) * R * 0.86}`} stroke="#e6f5b0" strokeOpacity={0.55} strokeWidth={3.6} />; })}<circle r={9} fill="#e6f5b0" />{[[-0.4, -0.3], [-0.2, 0.45], [0.2, -0.55]].map(([u, v], k) => <g key={k}><circle cx={u * R} cy={v * R} r={9 + k * 3} fill="#eafff4" opacity={0.6} /><circle cx={u * R - 3} cy={v * R - 4} r={3} fill="#fff" /></g>)}</g>)}
        <g transform={`translate(1700 330) rotate(${3 * wave(t, 1)})`}>{[0, 1, 2].map((k) => Array.from({length: 9}, (_, q) => <path key={`${k}${q}`} transform={`rotate(${q * 40 + k * 20}) scale(${1 - k * 0.24})`} d="M0 0C-24 -30 -22 -80 0 -108C22 -80 24 -30 0 0Z" fill={['#f7b8cc', '#fbd3df', '#fff0f4'][k]} stroke="#e08aa8" strokeOpacity={0.5} strokeWidth={2} />))}<circle r={17} fill="#f7c843" />{Array.from({length: 10}, (_, q) => <circle key={q} cx={Math.cos(q * 0.628) * 21} cy={Math.sin(q * 0.628) * 21} r={4} fill="#e89a2a" />)}</g>
        {ST.map((s, i) => {
          const [x, y, a] = pos(s, t), k = t * s.n, f = k - Math.floor(k), st = f < 0.24 ? Math.sin((f / 0.24) * Math.PI * 0.5) : Math.cos(((f - 0.24) / 0.76) * Math.PI * 0.5), sw = -34 * st;
          const legs = [[14, 40, 62, 40], [2, 12, 104 , 26 + sw * 1.6], [-14, -46, 66, -84]].flatMap(([hx, kx, ky, fx], q) => [-1, 1].map((d) => ({q, d, h: [hx, d * 7], k: [q === 1 ? kx + sw * 0.6 : kx, d * ky * 0.56], f: [fx, d * ky]})));
          return <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI}) scale(${s.s})`}>
            <g transform={`rotate(${(-a * 180) / Math.PI}) translate(16 26) rotate(${(a * 180) / Math.PI})`} opacity={0.32}><ellipse rx={42} ry={9} fill="#063436" />{legs.map((l, n) => <ellipse key={n} cx={l.f[0]} cy={l.f[1]} rx={19} ry={13} fill="#063436" />)}</g>
            {legs.map((l, n) => <g key={n}><ellipse cx={l.f[0]} cy={l.f[1]} rx={20} ry={13} fill="url(#dm)" /></g>)}
            {legs.map((l, n) => <path key={n} d={`M${l.h}L${l.k}L${l.f}`} stroke="#241a16" strokeWidth={l.q === 0 ? 3.6 : 4.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
            <path d="M46 0C44 -8 30 -11 12 -10C-14 -10 -36 -6 -50 0C-36 6 -14 10 12 10C30 11 44 8 46 0Z" fill="url(#bs)" /><path d="M-40 0H20M-6 -8L-34 -2M-6 8L-34 2" stroke="#c9a57a" strokeWidth={2} strokeLinecap="round" opacity={0.8} /><circle cx={42} cy={-6} r={4.4} fill="#120c0a" /><circle cx={42} cy={6} r={4.4} fill="#120c0a" /><path d="M47 -3Q60 -10 70 -20M47 3Q60 10 70 20" stroke="#241a16" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          </g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
