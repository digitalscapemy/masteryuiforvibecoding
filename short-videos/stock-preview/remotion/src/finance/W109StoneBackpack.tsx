import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: beg galas sarat batu di puncak bukit, batu bertanda ikon jatuh ke dalam satu demi satu. */
const r = mulberry32(44);
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
type P2 = [number, number];
/** Isi poligon dengan segi tiga dari pusat bergegar; warna ikut arah cahaya kiri atas. */
const Poly: React.FC<{p: P2[]; a: number[]; b: number[]; seed: number; c?: P2; line?: string}> = ({p, a, b, seed, c, line}) => {
  const q = mulberry32(seed), m: P2 = c ?? [p.reduce((s, v) => s + v[0], 0) / p.length, p.reduce((s, v) => s + v[1], 0) / p.length];
  return <g>{p.map((v, i) => { const n = p[(i + 1) % p.length], mx = (v[0] + n[0]) / 2 - m[0], my = (v[1] + n[1]) / 2 - m[1], l = Math.hypot(mx, my) || 1, k = Math.min(1, Math.max(0, 0.5 + 0.42 * ((-mx * 0.6 - my * 0.8) / l) + (q() - 0.5) * 0.2)), f = mix(b, a, k); return <path key={i} d={`M${m[0]} ${m[1]}L${v[0]} ${v[1]}L${n[0]} ${n[1]}Z`} fill={f} stroke={line ?? f} strokeWidth={1.2} strokeLinejoin="round" />; })}</g>;
};
const ridge = (y: number, amp: number, n: number, seed: number) => { const q = mulberry32(seed); return Array.from({length: n + 1}, (_, i) => [(i / n) * (W + 200) - 100, y - q() * amp * (i % 2 ? 1 : 0.3)] as P2); };
const RG = [ridge(640, 260, 13, 3), ridge(760, 220, 11, 8)];
const Rock: React.FC<{s: number; seed: number; k: number}> = ({s, seed, k}) => {
  const q = mulberry32(seed), p = Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU; return [Math.cos(a) * s * (0.82 + q() * 0.3), Math.sin(a) * s * (0.76 + q() * 0.3)] as P2; });
  return <g><Poly p={p} a={[214, 208, 226]} b={[92, 84, 122]} seed={seed} c={[-s * 0.12, -s * 0.16]} />
    <g transform={`scale(${s / 62})`} fill="none" stroke="#3b2a55" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">{k === 0 ? <path d="M-24 4L0 -20L24 4M-16 0V24H16V0" /> : k === 1 ? <path d="M6 -26L-14 4H12L-6 28" /> : k === 2 ? <><rect x={-28} y={-18} width={56} height={38} rx={5} /><path d="M-28 -4H28" /></> : <path d="M-30 14V-2L-18 -4L-8 -18H12L22 -4L30 0V14ZM-14 16v6M16 16v6" />}</g></g>;
};
const STONES = [0, 1, 2, 3];

export const W109StoneBackpack: React.FC = () => {
  const t = useT(), X = 1240, B = 905;
  const hit = STONES.reduce((s, i) => { const u = (t - i / 4 - 0.17 + 2) % 1; return s + (u < 0.2 ? Math.exp(-u * 30) * Math.cos(u * 70) : 0); }, 0);
  const sx = 1 + hit * 0.035 + wave(t, 1) * 0.01, sy = 1 - hit * 0.045;
  const v = (x: number, y: number): P2 => [x, y];
  return (
    <AbsoluteFill style={{background: '#5a3d7c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stopColor="#3f2f6e" /><stop offset=".45" stopColor="#a0568d" /><stop offset=".75" stopColor="#f58e67" /><stop offset="1" stopColor="#ffd08a" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {Array.from({length: 7}, (_, i) => { const a = i * 0.33 - 0.2; return <path key={i} d={`M560 700L${560 + Math.cos(-a - 0.4) * 1900} ${700 + Math.sin(-a - 0.4) * 1900}L${560 + Math.cos(-a - 0.55) * 1900} ${700 + Math.sin(-a - 0.55) * 1900}Z`} fill="#ffd9a0" opacity={0.055} />; })}
        <Poly p={Array.from({length: 12}, (_, i) => [560 + Math.cos((i / 12) * TAU) * 110, 640 + Math.sin((i / 12) * TAU) * 110] as P2)} a={[255, 240, 190]} b={[255, 180, 110]} seed={2} />
        {RG.map((g, k) => <g key={k}>{g.slice(0, -1).map((p, i) => { const n = g[i + 1], up = p[1] > n[1], c = k ? [[116, 62, 116], [72, 40, 92]] : [[176, 98, 134], [128, 68, 122]]; return <g key={i}><path d={`M${p[0]} ${p[1]}L${n[0]} ${n[1]}L${n[0]} 1090H${p[0]}Z`} fill={mix(c[1], c[0], up ? 0.85 : 0.2)} /><path d={`M${p[0]} ${p[1]}L${n[0]} ${n[1]}L${(p[0] + n[0]) / 2} ${Math.max(p[1], n[1]) + 120}Z`} fill={mix(c[1], c[0], up ? 1.1 : 0.4)} /></g>; })}</g>)}
        {[[190, 250, 1], [760, 160, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.4) * 34} ${y}) scale(${s})`}><Poly p={[[-130, 26], [-90, -14], [-30, -44], [40, -34], [90, -8], [140, 26]]} a={[255, 214, 200]} b={[196, 122, 160]} seed={i + 4} c={[0, 4]} /></g>)}
        {/* puncak */}
        {[[300, 1090, 700, 960], [700, 960, 930, 900], [930, 900, 1560, 896], [1560, 896, 1760, 975], [1760, 975, 1980, 1060]].map(([a, b, c, d], i) => <g key={i}><path d={`M${a} ${b}L${c} ${d}V1090H${a}Z`} fill={['#6a4168', '#8a5272', '#a4627a', '#6d3f69', '#573360'][i]} /><path d={`M${a} ${b}L${c} ${d}L${(a + c) / 2 + 30} 1080Z`} fill={['#7f4f74', '#a9687f', '#c27d86', '#7d4a71', '#643a68'][i]} /></g>)}
        <path d="M980 912L1500 908L1420 944L1060 948Z" fill="#3c2148" opacity={0.6} />
        {/* batu jatuh (di belakang bibir beg) */}
        <g transform={`translate(${X} ${B}) scale(${sx} ${sy})`}>
          <Poly p={[v(-168, -470), v(-60, -516), v(80, -514), v(176, -466), v(120, -420), v(-110, -420)]} a={[120, 40, 40]} b={[70, 22, 40]} seed={9} />
          {[[-92, -486, 60, 1], [64, -500, 70, 0], [-14, -526, 58, 3]].map(([x, y, s, k], i) => <g key={i} transform={`translate(${x} ${y - hit * 10}) rotate(${i * 40 - 30})`}><Rock s={s} seed={60 + i} k={k} /></g>)}
        </g>
        {STONES.map((i) => { const u = (t - i / 4 + 1) % 1; if (u > 0.25) return null; const q = u / 0.25, y = q < 0.72 ? -90 + (q / 0.72) ** 2 * (B - 560 + 90) : B - 560 + (q - 0.72) * 330, s = 66 * (q > 0.72 ? 1 - ((q - 0.72) / 0.28) * 0.3 : 1); return q < 0.99 ? <g key={i} transform={`translate(${X + 10 + (i - 1.5) * 26} ${y}) rotate(${q * 150 * (i % 2 ? 1 : -1)})`}><Rock s={s} seed={i + 80} k={i} /></g> : null; })}
        <g transform={`translate(${X} ${B}) scale(${sx} ${sy})`}>
          <Poly p={[v(-250, -250), v(-196, -300), v(-180, -60), v(-228, -40), v(-268, -120)]} a={[255, 176, 84]} b={[190, 82, 48]} seed={11} /><Poly p={[v(250, -250), v(196, -300), v(180, -60), v(228, -40), v(268, -120)]} a={[214, 104, 52]} b={[120, 44, 48]} seed={12} />
          <Poly p={[v(-186, -462), v(-90, -428), v(20, -416), v(120, -430), v(188, -462), v(222, -250), v(216, -70), v(170, 2), v(-170, 2), v(-216, -70), v(-222, -250)]} a={[255, 142, 76]} b={[176, 52, 56]} seed={13} c={[-30, -260]} />
          <Poly p={[v(-150, -200), v(-60, -222), v(70, -220), v(152, -198), v(160, -60), v(120, -22), v(-120, -22), v(-160, -60)]} a={[255, 178, 92]} b={[206, 84, 58]} seed={14} c={[-20, -140]} /><path d="M-150 -196L0 -150L152 -194L150 -170L0 -120L-150 -172Z" fill="#8c2f3f" /><rect x={-20} y={-150} width={40} height={42} fill="#ffe2a0" />
          {[-104, 104].map((x) => <g key={x}><path d={`M${x - 15} -436L${x + 15} -432L${x + 13} -210H${x - 13}Z`} fill="#6b2140" /><rect x={x - 24} y={-330} width={48} height={40} fill="#ffe2a0" /><rect x={x - 11} y={-320} width={22} height={20} fill="#6b2140" /></g>)}
          {[-150, -60, 60, 150].map((x, i) => <path key={i} d={`M${x} ${-380 + (i % 2) * 14}l12 26l-14 22`} stroke="#6b2140" strokeWidth={5} fill="none" opacity={0.35 + 0.5 * Math.abs(hit)} />)}
        </g>
        {Array.from({length: 16}, (_, i) => { const k = i % 4, u = ((t - k / 4 - 0.16 + 2) % 1) * 4; return u < 1 ? <path key={i} transform={`translate(${X + (i % 8 - 3.5) * 74 * (0.7 + u)} ${B + 4 - Math.sin(Math.PI * u) * 46}) rotate(${u * 300}) scale(${1 - u})`} d="M-9 6L0 -10L10 6Z" fill="#ffd9a0" /> : null; })}

      </svg>
    </AbsoluteFill>
  );
};
