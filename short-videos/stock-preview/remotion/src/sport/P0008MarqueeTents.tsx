import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kampung hospitaliti kertas berlapis: khemah putih runcing, panji berkibar, lampu rentang berdenyut. */
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
const Tent: React.FC<{x: number; y: number; s: number; c: string; t: number; p: number}> = ({x, y, s, c, t, p}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-170 0V-128H170V0Z" fill="#1f5a4a" opacity={0.25} transform="translate(12 12)" /><path d="M-160 0V-130H160V0Z" fill="#fff8ea" /><path d="M-160 0V-130H-56Q-70 -50 -132 0ZM160 0V-130H56Q70 -50 132 0Z" fill="#ead9bd" /><path d="M-56 -130H56Q70 -50 132 0H-132Q-70 -50 -56 -130Z" fill="#35544c" /><path d="M-90 0H90V-34H-90Z" fill="#fffaf0" /><path d="M-90 -34H90V-26H-90Z" fill={c} />{[-50, 0, 50].map((a) => <g key={a}><circle cx={a} cy={-46} r={11} fill={c} /><circle cx={a - 9} cy={-40} r={8} fill="#7fb77a" /></g>)}<path d="M-186 -120Q-60 -170 -10 -330H10Q60 -170 186 -120Z" fill="#1f5a4a" opacity={0.22} transform="translate(9 10)" /><path d="M-186 -120Q-60 -170 -10 -330H10Q60 -170 186 -120Z" fill="#fffdf6" /><path d="M10 -330Q60 -170 186 -120H70Q20 -190 10 -330Z" fill="#e9dcc4" /><path d={`M-186 -120${A(8, () => 'q23 34 46.5 0').join('')}Z`} fill={c} /><rect x={-4} y={-400} width={8} height={74} fill="#c9a35c" /><path d={flagD(74, 40, t, 2, 7, true, p)} transform="translate(4 -398)" fill={c} /></g>;
const sag = (x0: number, x1: number, y: number, d: number, u: number) => [lp(x0, x1, u), y + d * 4 * u * (1 - u)];

export const P0008MarqueeTents: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#bfe3dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#8fd0cf', '#dff1e2', '#fff3d9']} /></defs><rect width={W} height={H} fill="url(#s)" />
        <circle cx={330} cy={250} r={120} fill="#e9b04f" opacity={0.2} transform="translate(10 12)" /><circle cx={330} cy={250} r={120} fill="#ffd977" /><circle cx={330} cy={250} r={86} fill="#ffe7a3" />
        {[[0, 200, 1], [0.45, 330, 0.7], [0.75, 130, 0.8]].map(([p, y, s], i) => { const x = fr(p + t) * 2400 - 240; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-160 30A50 50 0 0 1 -130 -50A80 80 0 0 1 10 -80A70 70 0 0 1 130 -30A32 32 0 0 1 140 30Z" fill="#4c9a94" opacity={0.25} transform="translate(8 10)" /><path d="M-160 30A50 50 0 0 1 -130 -50A80 80 0 0 1 10 -80A70 70 0 0 1 130 -30A32 32 0 0 1 140 30Z" fill="#fff" /></g>; })}
        {[[11, 560, 50, '#9fd3b4'], [17, 640, 36, '#74bb92'], [23, 700, 24, '#4fa276']].map(([s, y, a, c], i) => <g key={i}><path d={ridge(+s, +y, +a)} fill="#1f5a4a" opacity={0.18} transform="translate(0 -10)" /><path d={ridge(+s, +y, +a)} fill={String(c)} /></g>)}
        {A(13, (i) => { const x = 40 + i * 155, y = 730 + (i % 2) * 14, h = 120 + (i * 53) % 70; return <g key={i}><path d={`M${x} ${y}V${y - 40}`} stroke="#8a6238" strokeWidth={12} /><ellipse cx={x + 7} cy={y - h * 0.7 + 8} rx={46} ry={h * 0.6} fill="#1f5a4a" opacity={0.25} /><ellipse cx={x} cy={y - h * 0.7} rx={46} ry={h * 0.6} fill={i % 2 ? '#2f8763' : '#3c9a70'} /><path d={`M${x} ${y - 20}V${y - h * 1.1}M${x} ${y - h * 0.6}l20 -20M${x} ${y - h * 0.8}l-18 -18`} stroke="#9fd3b4" strokeWidth={3} /></g>; })}
        <path d="M0 790Q960 740 1920 790V1080H0Z" fill="#8cc97e" />
        <Tent x={700} y={850} s={0.84} c="#e2574c" t={t} p={0.2} /><Tent x={1040} y={850} s={0.84} c="#2f8f6b" t={t} p={0.5} /><Tent x={1380} y={850} s={0.84} c="#eeb13f" t={t} p={0.7} /><Tent x={420} y={930} s={1.18} c="#2f8f6b" t={t} p={0} /><Tent x={1660} y={930} s={1.18} c="#e2574c" t={t} p={0.35} />
        {[[420, 1040, 440, 110], [1040, 1660, 440, 110]].map(([a, b, y, d], k) => <g key={k}><path d={`M${a} ${y}Q${(a + b) / 2} ${y + 2 * d} ${b} ${y}`} stroke="#35544c" strokeWidth={4} fill="none" />{A(15, (i) => { const q = sag(a, b, y, d, (i + 0.5) / 15), g = 0.5 + 0.5 * wave(t, 2, i / 15); return <g key={i}><circle cx={q[0]} cy={q[1] + 16} r={24} fill="#fff1a8" opacity={0.5 * g} /><circle cx={q[0]} cy={q[1] + 16} r={10} fill={g > 0.4 ? '#fff6c9' : '#f4c24f'} /></g>; })}</g>)}
        <path d="M0 950Q480 900 960 960T1920 945V1080H0Z" fill="#1f5a4a" opacity={0.25} transform="translate(0 -10)" /><path d="M0 950Q480 900 960 960T1920 945V1080H0Z" fill="#5db069" /><path d="M0 1010Q500 970 1000 1020T1920 1000V1080H0Z" fill="#3f9458" />
        <g transform="translate(1000 1000)"><ellipse cx={4} cy={6} rx={24} ry={8} fill="#1f5a4a" opacity={0.35} /><circle cy={-18} r={24} fill="#fff" />{[[-8, -26], [4, -30], [10, -18], [-4, -14], [-14, -14], [4, -6]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3.4} fill="#dfe6e0" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
