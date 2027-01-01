import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** roda dan rod engkol lokomotif kayu | rod bergerak sepadan roda | studio | makro sisi | makro realistik | merah, loyang | atas */
export const X0254LocoCrankRods: React.FC = () => {
  const t = useT();
  const a = TAU * 4 * t, wy = 720, R0 = 190, cr = 88, xs = [330, 800, 1270], px = (x: number) => x + cr * Math.cos(a), py = wy + cr * Math.sin(a), cxh = 1640, rodL = 300, cp = px(1270) + Math.sqrt(rodL * rodL - (py - 690) ** 2);
  return <Sv bg="#efe0c8"><defs><G id="b" v s="0 #fbf1de, .6 #ecd9ba, 1 #cdb083" /><G id="br" v s="0 #fff0b8, .35 #e0a83c, .7 #a36a14, 1 #e8bb5c" /><R id="wh" x={0.38} y={0.32} r={0.8} s="0 #f2604c, .55 #c9302a, 1 #801418" /><G id="bl" v s="0 #5a6a78, .3 #2f3b47, 1 #151c24" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(8).map((i) => { const k = fr(i / 8 + t * 2); return <circle key={i} cx={1690 - k * 520 + 40 * Math.sin(i * 2)} cy={470 - k * 380} r={40 + 120 * k} fill="#fff" opacity={0.55 * Math.sin(k * Math.PI)} />; })}
    <path d="M-20 380H1500V560H-20Z" fill="#2f8a5c" /><path d="M-20 380H1500V400H-20Z" fill="#6fc795" /><path d="M-20 520H1500V536H-20Z" fill="url(#br)" />{N(9).map((i) => <circle key={i} cx={60 + i * 170} cy={460} r={12} fill="url(#br)" />)}
    <path d="M-20 560H1900V640H-20Z" fill="url(#bl)" /><g transform="translate(262 0)"><path d="M1480 540H1830Q1860 540 1860 570V800Q1860 830 1830 830H1480Q1450 830 1450 800V570Q1450 540 1480 540Z" fill="#c9302a" /><path d="M1480 556H1830" stroke="#ff9a84" strokeWidth={14} strokeLinecap="round" /><path d="M1450 620H1860V640H1450ZM1450 740H1860V760H1450Z" fill="url(#br)" /><circle cx={1655} cy={690} r={60} fill="url(#br)" /><circle cx={1655} cy={690} r={40} fill="#801418" /></g>
    <rect y={930} width={W} height={26} fill="#8a929c" /><rect y={930} width={W} height={8} fill="#eef2f5" />{N(12).map((i) => <rect key={i} x={i * 170 + 20} y={956} width={100} height={40} rx={6} fill="#9a6337" />)}<rect y={990} width={W} height={90} fill="#c7a877" />{rnd(4, 120, 3).map((q, i) => <ellipse key={i} cx={q[0] * 1920} cy={1000 + q[1] * 80} rx={7 + q[2] * 15} ry={5 + q[2] * 7} fill={i % 2 ? '#a98a58' : '#e2c896'} />)}
    {xs.map((x, i) => <g key={i}><ellipse cx={x + 10} cy={934} rx={130} ry={10} fill="#3b2a18" opacity={0.4} /><g transform={`translate(${x} ${wy}) rotate(${(a * 180) / Math.PI})`}><circle r={R0 + 18} fill="#22303a" /><circle r={R0 + 6} fill="#7c8894" /><circle r={R0} fill="#22303a" />{N(12).map((k) => <path key={k} d={`M-9 -40L-14 ${-R0 + 6}H14L9 -40Z`} fill="#c9302a" transform={rot(k * 30)} />)}<path d={`M${-R0 * 0.94} 0A${R0 * 0.94} ${R0 * 0.94} 0 0 1 ${-R0 * 0.5} ${-R0 * 0.8}L${-R0 * 0.36} ${-R0 * 0.56}A${R0 * 0.66} ${R0 * 0.66} 0 0 0 ${-R0 * 0.66} 0Z`} fill="#e5483f" /></g><circle cx={x} cy={wy} r={R0 - 10} fill="none" stroke="url(#wh)" strokeWidth={30} /><circle cx={x} cy={wy} r={54} fill="url(#wh)" /><circle cx={x} cy={wy} r={24} fill="url(#br)" /></g>)}
    <rect x={cp - 10} y={676} width={1730 - cp} height={28} fill="#c3ccd4" /><rect x={cp - 10} y={680} width={1730 - cp} height={7} fill="#fff" /><rect x={1694} y={664} width={30} height={52} rx={6} fill="url(#br)" />
    <g strokeLinecap="round"><path d={`M${px(330)} ${py + 8}H${px(1270)}`} stroke="#3b2208" strokeWidth={50} opacity={0.35} /><path d={`M${px(330)} ${py}H${px(1270)}`} stroke="#8a5a10" strokeWidth={48} /><path d={`M${px(330)} ${py}H${px(1270)}`} stroke="#e0a83c" strokeWidth={38} /><path d={`M${px(330)} ${py - 9}H${px(1270)}`} stroke="#fff0b8" strokeWidth={9} /><path d={`M${px(1270)} ${py}L${cp} 690`} stroke="#5f6c78" strokeWidth={46} /><path d={`M${px(1270)} ${py}L${cp} 690`} stroke="#c3ccd4" strokeWidth={34} /><path d={`M${px(1270)} ${py - 8}L${cp} 682`} stroke="#fff" strokeWidth={7} /></g>
    {xs.map((x, i) => <g key={i}><circle cx={px(x)} cy={py} r={36} fill="url(#br)" stroke="#7a4e0c" strokeWidth={5} /><circle cx={px(x)} cy={py} r={14} fill="#5c3a0a" /></g>)}<rect x={cp - 44} y={654} width={88} height={72} rx={12} fill="url(#br)" stroke="#7a4e0c" strokeWidth={5} /><circle cx={cp} cy={690} r={15} fill="#5c3a0a" />
    {N(5).map((i) => { const k = fr(i / 5 + t * 8); return <circle key={i} cx={1860 + k * 60} cy={820 + 60 * k} r={14 + 50 * k} fill="#fff" opacity={0.6 * (1 - k)} />; })}
  </Sv>;
};
