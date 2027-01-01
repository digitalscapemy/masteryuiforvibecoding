import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** pencuci mulut Mont Blanc krim berangan | bebenang krim melilit jadi gunung | piring | sisi | woodcut | coklat, krim, jingga | atas */
export const X0222MontBlancPiping: React.FC = () => {
  const t = useT();
  const k = win(t, 0.04, 0.6, 0.82, 0.98), cx = 960, by = 850, NS = 300, tot = 9, pt = (u: number) => { const a = u * tot * TAU, h = u ** 0.92, r = 300 * (1 - h) ** 0.8 + 14; return [cx + r * Math.cos(a), by - 40 - h * 360 + r * 0.2 * Math.sin(a), Math.sin(a)]; };
  const pts = N(NS + 1).map((i) => pt(i / NS)), n = Math.floor(NS * k), tip = pt(k), rows = N(tot).map((j) => pts.slice(Math.round((j * NS) / tot), Math.min(n + 1, Math.round(((j + 1) * NS) / tot) + 1)));
  const pip = seg(t, 0, 0.04) - seg(t, 0.62, 0.68);
  return <Sv bg="#f0a24a"><defs><clipPath id="d"><circle cx={960} cy={520} r={430} /></clipPath></defs>
    <circle cx={960} cy={520} r={430} fill="#f8e6c0" /><g clipPath="url(#d)">{N(44).map((i) => <path key={i} d={`M500 ${100 + i * 20}H1420`} stroke="#e07a2e" strokeWidth={2 + 7 * (i / 44)} opacity={0.5} />)}</g>
    {N(40).map((i) => { const a = (i / 40) * TAU + (TAU * t) / 40 * 2, r1 = 450, r2 = i % 2 ? 520 : 560; return <path key={i} d={`M${960 + r1 * Math.cos(a)} ${520 + r1 * Math.sin(a)}L${960 + r2 * Math.cos(a)} ${520 + r2 * Math.sin(a)}`} stroke="#3b1a10" strokeWidth={i % 2 ? 6 : 11} strokeLinecap="round" />; })}
    <path d="M0 900H1920V1080H0Z" fill="#3b1a10" />{N(8).map((i) => <path key={i} d={P(N(40).map((q) => [q * 50, 922 + i * 21 + 5 * Math.sin(q * 0.9 + i * 2)]), false)} stroke="#b8642a" strokeWidth={3 + (i % 3)} fill="none" />)}
    <ellipse cx={cx} cy={884} rx={470} ry={50} fill="#f8e6c0" stroke="#3b1a10" strokeWidth={10} /><ellipse cx={cx} cy={872} rx={380} ry={34} fill="none" stroke="#3b1a10" strokeWidth={5} />{N(40).map((i) => { const a = (i / 40) * Math.PI; return <path key={i} d={`M${cx - 400 * Math.cos(a)} ${880 + 40 * Math.sin(a)}l${-34 * Math.cos(a)} ${5 * Math.sin(a)}`} stroke="#3b1a10" strokeWidth={4} />; })}
    <path d={`M${cx - 290} ${by}Q${cx - 290} ${by - 60} ${cx} ${by - 64}Q${cx + 290} ${by - 60} ${cx + 290} ${by}Q${cx} ${by + 50} ${cx - 290} ${by}Z`} fill="#d98436" stroke="#3b1a10" strokeWidth={8} />{N(20).map((i) => <path key={i} d={`M${cx - 260 + i * 27} ${by - 36}v${40 + 10 * Math.sin(i)}`} stroke="#3b1a10" strokeWidth={4} />)}
    {rows.map((r, j) => r.length > 1 && <g key={j} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={P(r, false)} stroke="#3b1a10" strokeWidth={60 - j * 2} /><path d={P(r, false)} stroke="#a8561f" strokeWidth={46 - j * 2} />{[-14, -4, 7].map((d, m) => <path key={m} d={P(r.map((p) => [p[0], p[1] + d]), false)} stroke={m === 0 ? '#f8e6c0' : '#3b1a10'} strokeWidth={m === 0 ? 5 : 3} />)}</g>)}
    <g transform={`translate(${cx} ${by - 430}) scale(${Math.max(0.001, win(t, 0.64, 0.7, 0.8, 0.84))})`}><path d="M-120 60Q-90 -10 -30 -50Q0 -96 34 -48Q92 -6 124 60Q92 84 70 50Q48 100 14 56Q-18 104 -44 54Q-76 92 -120 60Z" fill="#fffaf0" stroke="#3b1a10" strokeWidth={8} /><path d="M-60 20Q-34 -10 -10 -24M20 40Q30 0 50 -10" stroke="#3b1a10" strokeWidth={4} fill="none" /><path d="M-44 -60Q-46 -110 0 -132Q46 -110 44 -60Q0 -40 -44 -60Z" fill="#8a3d16" stroke="#3b1a10" strokeWidth={7} /><path d="M-24 -84Q-20 -106 0 -114" stroke="#f8e6c0" strokeWidth={6} fill="none" /></g>
    <g transform={`translate(${tip[0]} ${tip[1] - 34 - 500 * (1 - pip)})`}><path d="M-20 0L-34 -60H34L20 0Z" fill="#f8e6c0" stroke="#3b1a10" strokeWidth={7} /><path d="M-36 -60L-110 -290Q0 -330 110 -290L36 -60Z" fill="#e07a2e" stroke="#3b1a10" strokeWidth={8} />{N(6).map((i) => <path key={i} d={`M${-20 + i * 8} -70L${-70 + i * 28} -280`} stroke="#3b1a10" strokeWidth={4} />)}<path d="M-110 -290Q-60 -350 -50 -420Q0 -380 50 -420Q60 -350 110 -290Q0 -320 -110 -290Z" fill="#f8e6c0" stroke="#3b1a10" strokeWidth={8} /></g>
    {[[260, 870], [400, 905], [1530, 890], [1690, 860]].map(([x, y], i) => <g key={i} transform={tr(x, y, 1.25, i * 14 - 20)}><path d="M-50 20Q-56 -40 0 -62Q56 -40 50 20Q0 44 -50 20Z" fill="#a8461a" stroke="#3b1a10" strokeWidth={7} /><path d="M-48 12Q0 -6 48 12Q0 42 -48 12Z" fill="#f2cf98" stroke="#3b1a10" strokeWidth={5} /><path d="M-26 -14Q-20 -36 0 -46M-8 -12Q-4 -28 6 -38" stroke="#f8e6c0" strokeWidth={4} fill="none" /></g>)}
  </Sv>;
};
