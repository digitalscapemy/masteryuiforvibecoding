import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** bukit kentang lecek dengan kuah | kuah mengalir dari puncak seperti lava | pinggan | sisi | diorama landskap | krim, coklat | atas */
export const X0242GravyVolcano: React.FC = () => {
  const t = useT();
  const w1 = 6 * wave(t, 2), GV = S([[866, 404], [980, 384], [1094, 404], [1150, 500], [1232, 610], [1330, 760 + w1], [1420, 900], [1400, 990], [1240, 980], [1190, 850 - w1], [1130, 740], [1090, 760], [1100, 880], [1120, 990], [900, 995], [890, 860], [880, 720 + w1], [830, 700], [770, 790], [720, 900], [690, 985], [560, 985], [570, 900], [660, 770 - w1], [750, 620], [820, 500]]);
  return <Sv bg="#f7c98b"><defs><G id="b" v s="0 #f28a5b, .45 #f9bd7f, 1 #fde6b8" /><G id="m" d="0.2 0 0.9 1" s="0 #fffbe8, .5 #f8e6b4, 1 #d9b877" /><G id="g" v s="0 #c9792c, .6 #b5651d, 1 #94501a" /><clipPath id="gc"><path d={GV} /></clipPath></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1480} cy={420} r={150} fill="#fff2cd" opacity={0.8} /><circle cx={1480} cy={420} r={220} fill="#fff2cd" opacity={0.3} />
    {[[0.1, 200, 0.9], [0.55, 130, 1.2], [0.8, 290, 0.7]].map(([p, y, s], i) => <g key={i} transform={tr(-260 + fr(p + t) * 2440, y, s)}><path d="M-120 30Q-160 -6 -104 -26Q-90 -80 -30 -62Q20 -110 64 -56Q130 -56 124 -10Q160 20 120 30Z" fill="#fff8e6" opacity={0.85} /></g>)}
    <path d="M0 800Q200 640 420 740Q560 640 700 760L700 1080H0ZM1920 780Q1740 620 1540 740Q1420 660 1260 800V1080H1920Z" fill="#eecb8a" />
    <path d={S([[420, 960], [560, 800], [690, 690], [770, 540], [850, 440], [900, 396], [980, 384], [1070, 398], [1130, 460], [1200, 590], [1300, 700], [1440, 820], [1560, 960], [1000, 1040]])} fill="url(#m)" />
    {[[640, 790, 130, -34], [760, 620, 110, -56], [1230, 690, 120, 50], [1350, 830, 130, 36], [860, 860, 90, -20], [1180, 880, 110, 24], [590, 900, 110, -24]].map(([x, y, w, a], i) => <g key={i} transform={tr(x, y, 1, a)}><path d={`M${-w} 0Q0 -34 ${w} 0`} stroke="#c9a561" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} /><path d={`M${-w} 13Q0 -20 ${w} 13`} stroke="#fffdf0" strokeWidth={10} fill="none" strokeLinecap="round" /></g>)}
    <ellipse cx={980} cy={990} rx={780} ry={70} fill="#7a3a10" /><ellipse cx={980} cy={980} rx={760} ry={58} fill="#94501a" />
    <path d={GV} fill="#7c4212" opacity={0.35} transform="translate(10 14)" /><path d={GV} fill="url(#g)" /><g clipPath="url(#gc)">{N(16).map((i) => { const k = fr(i / 16 + t * 2), x0 = 980 + (i - 7.5) * 9, x1 = 980 + (i - 7.5) * 62, q = (u: number) => [lp(x0, x1, u ** 1.3) + 14 * Math.sin(u * 7 + i), 410 + u * 580]; return <path key={i} d={S(N(6).map((m) => q(cl(k * 1.2 - 0.1 + m * 0.03))), false)} stroke={i % 3 ? '#e8a14c' : '#ffe0a6'} strokeWidth={(i % 3 ? 20 : 9) * (0.5 + k)} strokeLinecap="round" fill="none" opacity={0.75 * Math.sin(k * Math.PI)} />; })}</g><path d="M872 440Q850 520 820 590M1096 450Q1130 540 1180 600" stroke="#ffe0a6" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.8} />
    <ellipse cx={980} cy={410} rx={118} ry={34} fill="#d9b877" /><ellipse cx={980} cy={416} rx={100} ry={26} fill="#8a4714" />{N(6).map((i) => { const k = fr(i / 6 + t * 3); return <circle key={i} cx={980 + 70 * Math.cos(i * 2.2)} cy={416 + 14 * Math.sin(i * 2.2)} r={4 + 18 * k} fill="#c9792c" stroke="#ffd79a" strokeWidth={3} opacity={Math.sin(k * Math.PI)} />; })}
    {N(5).map((i) => { const k = fr(i / 5 + t); return <circle key={i} cx={980 + 46 * Math.sin(k * 5 + i)} cy={370 - k * 330} r={22 + 60 * k} fill="#fff6e0" opacity={0.28 * Math.sin(k * Math.PI)} />; })}
    {[[250, 950, 1.1], [420, 1000, 0.85], [90, 1000, 0.9], [1640, 960, 1.15], [1800, 1000, 0.95], [1500, 1010, 0.75]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) ${rot(2 * wave(t, 1, i / 6))}`}><path d="M-22 40Q-16 -30 -34 -90L0 -60L36 -96Q16 -30 24 40Z" fill="#a9cc7a" />{[[-60, -110, 50], [0, -160, 62], [62, -112, 52], [-26, -90, 44], [30, -84, 42]].map(([a, b, r], j) => <g key={j}><circle cx={a} cy={b} r={r} fill={j % 2 ? '#3f8a3a' : '#4f9c45'} />{N(7).map((k) => <circle key={k} cx={a + r * 0.6 * Math.cos(k * 1.9)} cy={b + r * 0.6 * Math.sin(k * 1.9) - 6} r={r * 0.2} fill="#7cc062" opacity={0.8} />)}</g>)}</g>)}
    {rnd(5, 22, 3).map((q, i) => { const a = (i / 22) * Math.PI, x = 980 - 640 * Math.cos(a), y = 984 + 44 * Math.sin(a) + 10; return <g key={i} transform={`translate(${x} ${y + 3 * wave(t, 2, q[0])})`}><circle r={24} fill="#5da83e" /><circle cx={-7} cy={-8} r={7} fill="#c9f09a" /></g>; })}
  </Sv>;
};
