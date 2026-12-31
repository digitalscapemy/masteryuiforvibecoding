import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan tanah: bintil akar kekacang mengikat nitrogen udara; molekul masuk, bertukar, naik melalui akar ke pokok. */
type P = [number, number];
const r = mulberry32(426);
const bez = (p: P[], u: number): P => { const v = 1 - u; return [v ** 3 * p[0][0] + 3 * v * v * u * p[1][0] + 3 * v * u * u * p[2][0] + u ** 3 * p[3][0], v ** 3 * p[0][1] + 3 * v * v * u * p[1][1] + 3 * v * u * u * p[2][1] + u ** 3 * p[3][1]]; };
const MAIN: P[] = [[640, 232], [700, 480], [560, 760], [640, 1120]];
const SIDE: {p: P[]; w: number}[] = [
  {p: [[655, 380], [800, 420], [960, 400], [1130, 520]], w: 30}, {p: [[640, 420], [500, 440], [330, 430], [150, 560]], w: 28},
  {p: [[618, 640], [780, 660], [900, 760], [1090, 800]], w: 24}, {p: [[606, 700], [470, 720], [330, 800], [170, 830]], w: 24}, {p: [[612, 880], [720, 900], [800, 980], [880, 1100]], w: 18}, {p: [[606, 900], [500, 940], [430, 1010], [330, 1100]], w: 16},
];
const taper = (p: P[], w0: number, w1: number) => { const a: string[] = [], b: string[] = []; for (let i = 0; i <= 30; i++) { const u = i / 30, q = bez(p, u), n = bez(p, u + 0.01), l = Math.hypot(n[0] - q[0], n[1] - q[1]) || 1, w = (w0 + (w1 - w0) * u) / 2, nx = -(n[1] - q[1]) / l, ny = (n[0] - q[0]) / l; a.push(`${(q[0] + nx * w).toFixed(1)} ${(q[1] + ny * w).toFixed(1)}`); b.push(`${(q[0] - nx * w).toFixed(1)} ${(q[1] - ny * w).toFixed(1)}`); } return `M${a.join('L')}L${b.reverse().join('L')}Z`; };
type N = {s: number; u: number; R: number; d: number; cut: boolean};
const NOD: N[] = [{s: 0, u: 0.42, R: 108, d: 1, cut: true}, {s: 0, u: 0.8, R: 52, d: -1, cut: false}, {s: 1, u: 0.34, R: 58, d: 1, cut: false}, {s: 1, u: 0.66, R: 74, d: -1, cut: true}, {s: 2, u: 0.4, R: 50, d: -1, cut: false}, {s: 2, u: 0.76, R: 70, d: 1, cut: true}, {s: 3, u: 0.44, R: 62, d: -1, cut: true}, {s: 3, u: 0.8, R: 40, d: 1, cut: false}, {s: 4, u: 0.55, R: 36, d: 1, cut: false}, {s: 5, u: 0.5, R: 38, d: -1, cut: false}];
const NP = NOD.map((n) => { const s = SIDE[n.s], q = bez(s.p, n.u), m = bez(s.p, n.u + 0.01), l = Math.hypot(m[0] - q[0], m[1] - q[1]), w = s.w * (1 - n.u * 0.7) / 2; return {...n, x: q[0] - ((m[1] - q[1]) / l) * n.d * (n.R + w - 8), y: q[1] + ((m[0] - q[0]) / l) * n.d * (n.R + w - 8), a: q as P}; });
const stones = Array.from({length: 130}, () => ({x: r() * W, y: 270 + r() * 820, s: 5 + r() * r() * 34, a: r() * 360, c: Math.floor(r() * 4)}));
const specks = Array.from({length: 420}, () => [r() * W, 250 + r() * 840, 1 + r() * 3.4, r()]);
const mol = Array.from({length: 26}, (_, i) => { const n = [0, 0, 3, 5, 6, 0, 3, 5][i % 8], a = r() * TAU; return {n, a: a, d: 220 + r() * 190, p: (i * 0.381) % 1, s: 0.8 + r() * 0.35, k: r()}; });
const hairs = SIDE.flatMap((s, k) => Array.from({length: 46}, (_, i) => { const u = 0.06 + (i / 46) * 0.92, q = bez(s.p, u), m = bez(s.p, u + 0.01), l = Math.hypot(m[0] - q[0], m[1] - q[1]) || 1, d = i % 2 ? 1 : -1, h = 18 + r() * 26; void k; return `M${q[0].toFixed(1)} ${q[1].toFixed(1)}q${(((-(m[1] - q[1]) / l) * d * h) / 2 + (r() - 0.5) * 12).toFixed(1)} ${((((m[0] - q[0]) / l) * d * h) / 2).toFixed(1)} ${((-(m[1] - q[1]) / l) * d * h).toFixed(1)} ${(((m[0] - q[0]) / l) * d * h).toFixed(1)}`; })).join('');

export const F426RootNodules: React.FC = () => {
  const t = useT();
  const pul = (i: number) => 1 + 0.045 * wave(t, 3, i * 0.17);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7b5138" /><stop offset="0.3" stopColor="#5a3826" /><stop offset="1" stopColor="#2b1912" /></linearGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe5ee" /><stop offset="1" stopColor="#f0f7e2" /></linearGradient>
          <linearGradient id="rt" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor="#fff0cf" /><stop offset="0.5" stopColor="#e7c795" /><stop offset="1" stopColor="#b58a58" /></linearGradient>
          <radialGradient id="nd" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffe9c8" /><stop offset="0.55" stopColor="#e0b482" /><stop offset="1" stopColor="#96643e" /></radialGradient>
          <radialGradient id="pk" cx="0.42" cy="0.38" r="0.7"><stop offset="0" stopColor="#ffb3ae" /><stop offset="0.55" stopColor="#e8646f" /><stop offset="1" stopColor="#a92c4c" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ff8f8f" stopOpacity="0.55" /><stop offset="1" stopColor="#ff8f8f" stopOpacity="0" /></radialGradient>
          <radialGradient id="n2" cx="0.34" cy="0.3"><stop offset="0" stopColor="#d5f1ff" /><stop offset="0.5" stopColor="#5cb6ee" /><stop offset="1" stopColor="#1f6bb0" /></radialGradient>
          <radialGradient id="am" cx="0.34" cy="0.3"><stop offset="0" stopColor="#f2ffc4" /><stop offset="0.5" stopColor="#a8dc4a" /><stop offset="1" stopColor="#4f8f22" /></radialGradient>
          <linearGradient id="dk" x1="0.5" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1d0f0a" stopOpacity="0" /><stop offset="0.6" stopColor="#1d0f0a" stopOpacity="0.45" /></linearGradient>
        </defs>
        <rect width={W} height={300} fill="url(#sk)" />
        <path d={`M0 250C300 226 520 246 800 236C1200 224 1500 252 1920 232V1080H0Z`} fill="url(#so)" />
        {specks.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill={s[3] > 0.6 ? '#b98a62' : '#1f110b'} opacity={0.5} />)}
        {stones.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.s})`}><path d="M-1 .2L-.6 -.7L.3 -.85L1 -.2L.7 .7L-.4 .8Z" fill={['#8d6a52', '#6f4e3b', '#a98566', '#4a2e22'][s.c]} opacity={0.75} /><path d="M-.6 -.7L.3 -.85L.1 -.2L-.7 -.05Z" fill="#fff" opacity={0.13} /></g>)}
        <path d={`M0 250C300 226 520 246 800 236C1200 224 1500 252 1920 232V1080H0Z`} fill="url(#dk)" />
        <path d={`M0 250C300 226 520 246 800 236C1200 224 1500 252 1920 232V262C1500 280 1200 252 800 264C520 274 300 256 0 280Z`} fill="#3a2217" opacity={0.6} />
        {Array.from({length: 120}, (_, i) => { const x = i * 16.2, b = 5 * wave(t, 3, -x / 900) + ((i * 37) % 11) - 5, h = 16 + ((i * 53) % 26); return Math.abs(x - 640) < 40 ? null : <path key={i} d={`M${x - 4} 250Q${x} ${240 - h * 0.5} ${x + b} ${242 - h}Q${x + 4} ${240 - h * 0.4} ${x + 5} 250Z`} fill={i % 3 ? '#6fae42' : '#93c958'} />; })}
        <path d={hairs} stroke="#e8cfa2" strokeOpacity={0.5} strokeWidth={2} fill="none" />
        {SIDE.map((s, i) => <g key={i}><path d={taper(s.p, s.w, 7)} fill="#1d0f0a" opacity={0.4} transform="translate(8 12)" /><path d={taper(s.p, s.w, 7)} fill="url(#rt)" /></g>)}
        <path d={taper(MAIN, 66, 26)} fill="#1d0f0a" opacity={0.4} transform="translate(12 10)" /><path d={taper(MAIN, 66, 26)} fill="url(#rt)" /><path d={taper(MAIN, 24, 9)} fill="#c5e07c" opacity={0.6} />
        {SIDE.map((s, i) => <path key={i} d={taper(s.p, s.w * 0.34, 2)} fill="#c5e07c" opacity={0.6} />)}
        {/* pucuk soya */}
        <g transform={`translate(640 244) rotate(${2.2 * wave(t, 2)})`}><path d="M-15 8C-12 -80 -6 -160 0 -262L8 -262C10 -160 14 -80 17 8Z" fill="#8fbf4e" />{[[-70, -1, 1], [-104, 1, 1.05], [-176, -1, 0.86], [-196, 1, 0.8]].map(([y, d, s], i) => <g key={i} transform={`translate(2 ${y}) scale(${d * s} ${s}) rotate(${-14 + 3 * wave(t, 2, i * 0.2)})`}><path d="M0 0L104 -8" stroke="#7bab42" strokeWidth={7} />{[[96, -10, -58], [104, -8, 4], [96, -2, 62]].map(([x, yy, a], k) => <g key={k} transform={`translate(${x} ${yy}) rotate(${a})`}><path d="M0 0C24 -46 90 -50 128 0C90 44 24 42 0 0Z" fill={k === 1 ? '#6fb545' : '#4f9839'} /><path d="M4 0H112" stroke="#c9ec95" strokeWidth={3} /></g>)}</g>)}</g>
        {NP.map((n, i) => (
          <g key={i} transform={`translate(${n.x} ${n.y}) scale(${n.cut ? pul(i) : 1})`}>
            {n.cut && <circle r={n.R * 1.7} fill="url(#gl)" opacity={0.6 + 0.4 * wave(t, 3, i * 0.17)} />}
            <circle cx={7} cy={11} r={n.R} fill="#1d0f0a" opacity={0.4} /><circle r={n.R} fill="url(#nd)" />
            {n.cut ? <><circle r={n.R * 0.84} fill="#f3d3a4" /><circle r={n.R * 0.74} fill="url(#pk)" />{Array.from({length: 34}, (_, k) => { const a = k * 2.4 + i, d = n.R * 0.66 * Math.sqrt((k + 0.5) / 34); return <g key={k} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) rotate(${k * 67 + 30 * wave(t, 1, k * 0.13)})`}><rect x={-n.R * 0.072} y={-n.R * 0.026} width={n.R * 0.144} height={n.R * 0.052} rx={n.R * 0.026} fill="#ffe0d2" opacity={0.85} /></g>; })}<path d={`M${-n.R * 0.6} ${-n.R * 0.42}A${n.R * 0.74} ${n.R * 0.74} 0 0 1 ${n.R * 0.1} ${-n.R * 0.72}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={n.R * 0.05} fill="none" strokeLinecap="round" /></> : Array.from({length: 9}, (_, k) => <circle key={k} cx={Math.cos(k * 2.3) * n.R * 0.6} cy={Math.sin(k * 2.3) * n.R * 0.6} r={n.R * 0.06} fill="#a9774b" opacity={0.6} />)}
          </g>
        ))}
        {mol.map((m, i) => {
          const n = NP[m.n], p = (t * 1 + m.p) % 1, s = SIDE[n.s];
          if (p < 0.5) { const q = p / 0.5, e = 1 - q * q, d = n.R * 0.5 + (m.d + n.R * 0.4) * e, a = m.a + 0.5 * Math.sin(q * 5 + i), x = n.x + Math.cos(a) * d, y = Math.max(300, n.y + Math.sin(a) * d), o = Math.min(1, q * 7) * Math.min(1, (1 - q) * 9); return <g key={i} transform={`translate(${x} ${y}) rotate(${m.k * 360 + q * 260}) scale(${m.s * o})`}><circle cx={-12} r={16} fill="url(#n2)" /><circle cx={12} r={16} fill="url(#n2)" /></g>; }
          const q = (p - 0.5) / 0.5; let x: number, y: number;
          if (q < 0.12) { const z = q / 0.12; x = n.x + (n.a[0] - n.x) * z; y = n.y + (n.a[1] - n.y) * z; } else if (q < 0.55) { [x, y] = bez(s.p, n.u * (1 - (q - 0.12) / 0.43)); } else { const uu = [0.2, 0.24, 0.45, 0.5, 0.68, 0.7][n.s], z = (q - 0.55) / 0.45; if (uu * (1 - z * 1.5) > 0) [x, y] = bez(MAIN, uu * (1 - z * 1.5)); else { x = 644; y = 236 - (z * 1.5 - 1) * 320; } }
          const o = Math.min(1, q * 9) * Math.min(1, (1 - q) * 6); return <g key={i} transform={`translate(${x} ${y}) scale(${0.62 * m.s * o})`}><circle r={30} fill="#eaffb0" opacity={0.28} /><circle cx={-13} cy={11} r={8} fill="#fff" /><circle cx={13} cy={11} r={8} fill="#fff" /><circle cy={-16} r={8} fill="#fff" /><circle r={15} fill="url(#am)" /></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
