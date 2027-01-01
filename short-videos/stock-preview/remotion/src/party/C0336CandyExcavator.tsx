import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** jengkaut mencedok gula-gula | lengan mencedok dan menuang | tapak binaan | sisi | vektor garis tebal | kuning, hitam, permen | kiri atas */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;


export const C0336CandyExcavator: React.FC = () => {
  const t = useT();
const K = '#2a2030', ph = TAU * t, b1 = -28 + Math.cos(ph) * 13, b2 = 62 + Math.sin(ph) * 20, sw = seg(t, 0.28, 0.45) - seg(t, 0.78, 0.95), cu = -20 + 58 * (seg(t, 0.12, 0.3) - seg(t, 0.52, 0.66)), full = seg(t, 0.14, 0.26) - seg(t, 0.53, 0.64);
  const C = ['#ff5f8a', '#3fc8e0', '#7ad85a', '#ff9a3a', '#b07bf0', '#ffffff'];
  const Ps = ({x, y, n, w, sd}: {x: number; y: number; n: number; w: number; sd: number}) => <g stroke={K} strokeWidth={5}>{many(n, sd, (r, i) => { const q = (r() - 0.5) * 2, h = (1 - Math.abs(q)) * w * 0.62 * r(); return [x + q * w, y - h, i]; }).sort((a, b) => a[1] - b[1]).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={25} fill={C[p[2] % 6]} />)}</g>;
  const lx = 1080, A = 430, B = 330, a1 = ((180 + 50 + b1 * 0.7 + sw * 14) * Math.PI) / 180, ex = lx + Math.cos(a1) * A, ey = 620 + Math.sin(a1) * A, a2 = ((180 - 62 + b2 * 0.35 - sw * 40) * Math.PI) / 180, wx = ex + Math.cos(a2) * B, wy = ey + Math.sin(a2) * B;
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#bfefff" />{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${i * 320 + 40} 0)`}><path d="M0 760V500H90V440H190V760Z" fill="#a5e0f5" /><path d="M60 700h24M60 640h24M120 700h24M120 640h24M120 580h24" stroke="#bfefff" strokeWidth={22} /></g>)}{[[300, 140], [1600, 190]].map((c, i) => <path key={i} transform={`translate(${c[0] + wave(t, 1, i * 0.4) * 40} ${c[1]})`} d="M-130 20H130A34 34 0 0 0 104 -24A58 58 0 0 0 0 -48A46 46 0 0 0 -80 -26A30 30 0 0 0 -130 20Z" fill="#fff" stroke={K} strokeWidth={7} />)}
    <path d="M-20 880Q480 850 960 874T1940 866V1100H-20Z" fill="#ffd9a8" stroke={K} strokeWidth={9} />{many(40, 4, (r) => [r() * W, 910 + r() * 150, r()]).map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}h${16 + p[2] * 24}`} stroke="#e8b070" strokeWidth={9} strokeLinecap="round" />)}
    <Ps x={330} y={890} n={120} w={290} sd={5} />
    <g transform="translate(0 0)" stroke={K} strokeWidth={9} strokeLinejoin="round"><path d={`M1000 800H1540Q1590 800 1590 850Q1590 905 1540 905H1000Q950 905 950 850Q950 800 1000 800Z`} fill="#4a4258" /><path d="M1000 824H1540Q1566 824 1566 850Q1566 880 1540 880H1000Q974 880 974 850Q974 824 1000 824Z" fill="#6a6078" />{[1010, 1110, 1210, 1310, 1410, 1520].map((x) => <g key={x} transform={`translate(${x} 852) rotate(${Math.sin(ph) * 20})`}><circle r={25} fill="#ffc933" /><path d="M-16 0H16M0 -16V16" strokeWidth={5} /></g>)}
      <g transform={`translate(${Math.sin(ph * 1) * 4} ${wave(t, 20) * 1.5})`}><path d="M1040 780V650Q1040 620 1070 620H1560Q1600 620 1600 660V780Z" fill="#ffc933" /><path d="M1360 620V580H1570Q1600 590 1600 660V700H1360Z" fill="#e8a61a" /><path d="M1480 580V500H1520V580Z" fill="#4a4258" /><path d="M1050 620L1080 420H1330L1340 620Z" fill="#ffc933" /><path d="M1090 590L1110 456H1200V590Z" fill="#d9f6ff" /><path d="M1226 590V456H1300L1306 590Z" fill="#d9f6ff" /><g strokeWidth={6}><circle cx={1158} cy={556} r={40} fill="#b8804a" /><circle cx={1128} cy={524} r={13} fill="#b8804a" /><circle cx={1188} cy={524} r={13} fill="#b8804a" /><g stroke="none" fill={K}><circle cx={1142} cy={552} r={5} /><circle cx={1168} cy={552} r={5} /><ellipse cx={1152} cy={566} rx={8} ry={6} /></g><path d="M1118 532Q1120 500 1158 498Q1196 500 1198 532Z" fill="#ff5f8a" /></g><path d="M1060 410H1346V432H1060Z" fill="#e8a61a" /><circle cx={1200} cy={398} r={17} fill={Math.floor(t * 12 + 1e-6) % 2 ? '#ff6a3a' : '#a83a1a'} /><path d="M1420 660H1560M1420 700H1560M1420 740H1560" strokeWidth={8} /></g></g>
    {[0, 1, 2].map((i) => { const u = md(t * 5 + i / 3); return <circle key={i} cx={1500 + u * 90} cy={480 - u * 170} r={14 + u * 34} fill="#fff" stroke={K} strokeWidth={5} opacity={1 - u} />; })}
    <g strokeLinecap="round"><path d={`M${lx} 640L${ex} ${ey}`} stroke={K} strokeWidth={84} /><path d={`M${lx} 640L${ex} ${ey}`} stroke="#ffc933" strokeWidth={66} /><path d={`M${lx - 20} 700L${lx + (ex - lx) * 0.55} ${640 + (ey - 640) * 0.55 + 40}`} stroke={K} strokeWidth={30} /><path d={`M${lx - 20} 700L${lx + (ex - lx) * 0.55} ${640 + (ey - 640) * 0.55 + 40}`} stroke="#c9ced8" strokeWidth={14} /><path d={`M${ex} ${ey}L${wx} ${wy}`} stroke={K} strokeWidth={70} /><path d={`M${ex} ${ey}L${wx} ${wy}`} stroke="#e8a61a" strokeWidth={52} /><circle cx={ex} cy={ey} r={25} fill="#fff" stroke={K} strokeWidth={8} /><circle cx={lx} cy={640} r={28} fill="#fff" stroke={K} strokeWidth={8} /></g>
    {full > 0.02 && t > 0.5 && t < 0.72 && many(16, 7, (r) => [r(), r(), r()]).map((p, i) => { const v = cl((t - 0.53 - p[0] * 0.08) / 0.1); return v > 0 && v < 1 ? <circle key={i} cx={wx - 50 + p[1] * 110} cy={wy + 90 + v * v * (760 - wy)} r={24} fill={C[i % 6]} stroke={K} strokeWidth={5} /> : null; })}
    <g transform={`translate(${wx} ${wy}) rotate(${cu})`} stroke={K} strokeWidth={9} strokeLinejoin="round">{full > 0.05 && <g strokeWidth={5} transform={`scale(${full})`}>{[[-70, 50], [-24, 40], [22, 44], [60, 56], [-46, 14], [0, 4], [40, 16], [-4, -24]].map((q, i) => <circle key={i} cx={q[0] - 8} cy={q[1] + 10} r={26} fill={C[i % 6]} />)}</g>}<path d="M-118 46H76L60 116Q20 170 -50 166Q-106 150 -118 46Z" fill="#ffc933" /><path d="M-118 46L-142 72L-112 80L-130 108L-98 112Z" fill="#c9ced8" /><path d="M-90 74H50" stroke="#fff" strokeWidth={10} opacity={0.6} /><circle r={21} fill="#fff" /><path d="M0 0L40 46" strokeWidth={17} /></g>
  </Svg></AbsoluteFill>;
};
