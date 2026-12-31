import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Anak biri-biri tidur bergelung dalam jerami, krayon pastel malam: bulu gumpal kembang kempis, lampu bergoyang, bintang tingkap. */
const r = mulberry32(78);
const wob = (p: number[][], j: number, s: number) => { const q = mulberry32(s); return p.map(([x, y]) => [x + (q() - 0.5) * j, y + (q() - 0.5) * j]); };
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
/** Gumpal bulu: lingkaran pilin coretan. */
const curl = (s: number, d: number) => { let q = ''; for (let i = 0; i <= 16; i++) { const a = (i / 16) * TAU * 1.6 * d, R = s * (0.18 + (i / 16) * 0.82); q += `${i ? 'L' : 'M'}${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; } return q; };
const WOOL = Array.from({length: 330}, () => { const a = r() * TAU, q = Math.sqrt(r()), x = Math.cos(a) * q * 330, y = Math.sin(a) * q * 186 - (Math.cos(a) * q > 0 ? 14 : 0); return {x, y, s: 20 + r() * 22, d: r() > 0.5 ? 1 : -1, r: r() * 360, k: r(), v: -y / 190 + (r() - 0.5) * 0.7 - x / 900}; }).sort((a, b) => a.y - b.y);
const STRAW = Array.from({length: 420}, () => { const x = r() * W, d = Math.abs(x - 1000) / 900; return {x, y: 760 + d * d * 60 + r() * 330, l: 40 + r() * 100, a: r() * 60 - 30, c: ['#f2cf7a', '#d6a64f', '#fbe6a6', '#b98a4a', '#e8b95a'][Math.floor(r() * 5)], w: 5 + r() * 6}; }).sort((a, b) => a.y - b.y);
const HATCH = Array.from({length: 520}, () => ({x: r() * W, y: r() * 900, l: 60 + r() * 150, c: ['#5b4f8c', '#7266a8', '#3d3468', '#8a7cc0'][Math.floor(r() * 4)], o: 0.12 + r() * 0.26, w: 5 + r() * 9}));
const GRAIN = Array.from({length: 1500}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 1.9}));
const MOTE = Array.from({length: 24}, () => ({x: 520 + r() * 1000, ph: r(), s: 3 + r() * 6}));

export const F078LambSleep: React.FC = () => {
  const t = useT(), b = 0.5 - 0.5 * Math.cos(TAU * t * 3), sw = wave(t, 1) * 5, gl = 0.9 + 0.06 * wave(t, 3) + 0.04 * wave(t, 7), ear = Math.max(0, wave(t, 8)) * Math.max(0, wave(t, 1, 0.55)) ** 3 * 16;
  return (
    <AbsoluteFill style={{background: '#4a3f78'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3168" /><stop offset="0.7" stopColor="#6a5a98" /><stop offset="1" stopColor="#8a6a80" /></linearGradient>
          <radialGradient id="lg"><stop offset="0" stopColor="#ffe9a0" stopOpacity="0.85" /><stop offset="0.35" stopColor="#ffc978" stopOpacity="0.38" /><stop offset="1" stopColor="#ffb070" stopOpacity="0" /></radialGradient>
          <linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23346e" /><stop offset="1" stopColor="#5c86b8" /></linearGradient>
          <radialGradient id="vg" cx="0.55" cy="0.62" r="0.72"><stop offset="0.45" stopColor="#1c1540" stopOpacity="0" /><stop offset="1" stopColor="#1c1540" stopOpacity="0.6" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {HATCH.map((h, i) => <path key={i} d={`M${h.x} ${h.y}l${h.l * 0.5} ${-h.l}`} stroke={h.c} strokeWidth={h.w} opacity={h.o} strokeLinecap="round" />)}
        {[150, 420, 1240, 1560, 1830].map((x, i) => <g key={x}><path d={sp(wob([[x, -20], [x + 4, 260], [x - 4, 520], [x + 2, 860]], 8, i + 1), false)} stroke="#2e2654" strokeWidth={13} fill="none" opacity={0.7} /><path d={sp(wob([[x + 8, -20], [x + 12, 260], [x + 6, 520], [x + 10, 860]], 8, i + 9), false)} stroke="#8a7cc0" strokeWidth={4} fill="none" opacity={0.5} /></g>)}
        {/* tingkap */}
        <g transform="translate(290 270)"><rect x={-130} y={-150} width={260} height={300} fill="url(#nt)" />{Array.from({length: 15}, (_, i) => { const s = (4 + (i % 3) * 2) * (0.75 + 0.4 * wave(t, 1 + (i % 3), i * 0.21)); return <path key={i} transform={`translate(${-110 + ((i * 67) % 220)} ${-130 + ((i * 83) % 250)})`} d={`M0 ${-s * 1.7}L${s * 0.5} ${-s * 0.5}L${s * 1.7} 0L${s * 0.5} ${s * 0.5}L0 ${s * 1.7}L${-s * 0.5} ${s * 0.5}L${-s * 1.7} 0L${-s * 0.5} ${-s * 0.5}Z`} fill="#fff3c4" />; })}
          <path d="M-141 -160L142 -157L139 160L-138 157Z" strokeLinejoin="round" fill="none" stroke="#c09a78" strokeWidth={22} /><path d="M0 -150V150M-134 4H134" stroke="#c09a78" strokeWidth={14} /><path d="M-134 -152H130M-6 -140V144" stroke="#f0cfa4" strokeWidth={5} opacity={0.7} /></g>
        {/* tanglung */}
        <g transform={`translate(1610 -10) rotate(${sw})`}><path d="M0 0V250" stroke="#2e2654" strokeWidth={9} /><circle cy={350} r={430 * gl} fill="url(#lg)" /><path d="M-46 290L-62 420H62L46 290Z" fill="#ffe39a" opacity={0.92} /><path d={`M0 ${410}C-24 396 ${-14 + wave(t, 6) * 5} 360 ${wave(t, 5) * 6} ${330}C${18 + wave(t, 6) * 5} 364 24 396 0 410Z`} fill="#ff9a3c" /><path d="M-52 290H52L30 256H-30ZM-70 416H70V436H-70Z" fill="#4a3a5c" /><path d="M-46 290L-62 420M0 290V420M46 290L62 420" stroke="#4a3a5c" strokeWidth={8} /><path d="M-24 256C-24 224 24 224 24 256" stroke="#4a3a5c" strokeWidth={8} fill="none" /></g>
        {/* jerami belakang */}
        <path d={sp([[-60, 1160], [-60, 860], [360, 800], [700, 770], [1300, 770], [1640, 800], [1990, 860], [1990, 1160]])} fill="#a87b48" />
        {STRAW.slice(0, 190).map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} d={`M${-s.l} 3Q0 -10 ${s.l} 0`} stroke={s.c} strokeWidth={s.w} fill="none" strokeLinecap="round" opacity={0.9} />)}
        {/* anak biri-biri */}
        <g transform={`translate(1000 ${742 - b * 5})`}>
          <ellipse cx={10} cy={186} rx={400} ry={46} fill="#4a2c48" opacity={0.45} />
          <path d={sp([[-320, 40], [-300, -90], [-190, -180], [-20, -206], [160, -196], [290, -110], [330, 30], [290, 140], [120, 190], [-120, 190], [-280, 140]].map(([x, y]) => [x * (1 + b * 0.018), y * (1 + b * 0.045)]))} fill="#d9cbe0" />
          {WOOL.map((w, i) => <path key={i} transform={`translate(${w.x * (1 + b * 0.022)} ${w.y * (1 + b * 0.055)}) rotate(${w.r + b * w.d * 9}) scale(${1 + b * 0.05})`} d={curl(w.s, w.d)} stroke={w.v > 0.62 ? '#fffdf4' : w.v > 0.2 ? '#f6ecdf' : w.v > -0.25 ? '#dccfe2' : '#ab9cc8'} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.95} />)}
          {/* kaki depan + kepala */}
          <path d={sp([[-330, 120], [-220, 100], [-120, 128], [-110, 160], [-210, 176], [-330, 168]])} fill="#6b5570" /><path d={sp([[-350, 140], [-318, 120], [-300, 140], [-312, 170], [-350, 168]])} fill="#3d2f4c" />
          <g transform={`translate(-250 ${46 + b * 4}) rotate(-6)`}>
            <g transform={`rotate(${-ear * 0.5} 60 -30)`}><path d={sp([[56, -44], [110, -60], [168, -38], [182, -8], [140, 4], [80, -10]])} fill="#5a4666" /></g>
            <path d={sp([[70, -70], [10, -84], [-60, -58], [-116, -8], [-138, 34], [-120, 66], [-70, 76], [10, 66], [76, 34], [96, -20]])} fill="#75607c" /><path d={sp([[60, -66], [6, -78], [-60, -50], [-110, -6], [-96, 2], [-40, -30], [30, -46]])} fill="#9a86a0" opacity={0.8} />
            {[[36, -74], [66, -56], [10, -84], [84, -30], [46, -100]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${i * 70})`} d={curl(26, i % 2 ? 1 : -1)} stroke={i % 2 ? '#fffdf4' : '#efe2ea'} strokeWidth={9} fill="none" strokeLinecap="round" />)}
            <g transform={`rotate(${10 + ear} 66 0)`}><path d={sp([[60, -10], [120, 2], [176, 40], [180, 70], [136, 66], [76, 34]])} fill="#5a4666" /><path d={sp([[82, 6], [122, 16], [160, 44], [138, 50], [90, 28]])} fill="#c98a9c" /></g>
            <path d="M-46 4Q-22 24 6 10M-40 10l-8 12M-24 17l-4 13M-6 16l3 13" stroke="#2a1e38" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-128 26q12 -10 20 2q-6 12 -14 12Z" fill="#3d2f4c" /><path d="M-116 44Q-104 58 -84 52" stroke="#2a1e38" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-34} cy={46} r={18} fill="#d98a9c" opacity={0.4} />
            {/* nafas */}
            {[0, 1, 2].map((k) => { const p = (t * 3 + k * 0.33 + 0.5) % 1; return <circle key={k} cx={-150 - p * 90} cy={26 - p * 40 - k * 6} r={5 + p * 15} fill="none" stroke="#fff" strokeWidth={4} opacity={Math.sin(p * Math.PI) * 0.22} />; })}
          </g>
        </g>
        {STRAW.slice(190).map((s, i) => { const near = Math.exp(-(((s.x - 1000) / 420) ** 2)); return <path key={i} transform={`translate(${s.x} ${s.y + 96 - b * near * 5}) rotate(${s.a + b * near * 2.4 * (s.x > 1000 ? 1 : -1)})`} d={`M${-s.l} 3Q0 -10 ${s.l} 0`} stroke={s.c} strokeWidth={s.w + 1} fill="none" strokeLinecap="round" />; })}
        <circle cx={1610 + sw * -6} cy={360} r={980 * gl} fill="url(#lg)" opacity={0.42} />
        {MOTE.map((m, i) => { const p = (t + m.ph) % 1; return <circle key={i} cx={m.x + wave(t, 2, m.ph) * 40} cy={900 - p * 620} r={m.s * Math.sin(p * Math.PI)} fill="#ffe9a8" opacity={0.6} />; })}
        {GRAIN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={i % 2 ? '#2a2150' : '#fff'} opacity={0.2} />)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
