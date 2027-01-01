import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** salib kayu ringkas di bukit salji | matahari terbit di belakang, kabus | bukit | jauh | minimal gradient | peach, putih | kiri */
export const X0379HilltopCross: React.FC = () => {
  const t = useT();
  const s = 0.5 - 0.5 * Math.cos(t * TAU), sy = 690 - 90 * s;
  return <Sv bg="#f9dcc8"><defs><G id="b" v s="0 #a9c0e0, .35 #e9cfd8, .62 #ffd2b0, 1 #fff1e0" /><R id="g" s="0 #fffdf0, .08 #fff3cf .95, .3 #ffd9a0 .45, 1 #ffc890 0" /><R id="m" s="0 #fff .9, .6 #fff .4, 1 #fff 0" /><G id="h" d="0 0 1 1" s="0 #e9eef8, .5 #ffffff, 1 #cfd9ec" /><G id="w" s="0 #8a5c44, .45 #6b4434, 1 #4a2c26" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1380} cy={sy} r={780} fill="url(#g)" opacity={0.75 + 0.25 * s} />
    {N(14).map((i) => { const a = (i / 14) * TAU + (t * TAU) / 14; return <path key={i} d={P([[1380, sy], [1380 + 1500 * Math.cos(a - 0.045), sy + 1500 * Math.sin(a - 0.045)], [1380 + 1500 * Math.cos(a + 0.045), sy + 1500 * Math.sin(a + 0.045)]])} fill="#fffbe6" opacity={0.12 + 0.08 * s} />; })}<circle cx={1380} cy={sy} r={92} fill="#fffdf2" />
    {[[640, '#d9c3d6', 0.0042, 46, 0], [710, '#e3cfdb', 0.0056, 38, 2], [780, '#eedce2', 0.0038, 44, 4]].map(([y, c, f, a, p], i) => <g key={i}><path d={P([...N(49).map((k) => [k * 40, (y as number) + (a as number) * Math.sin(k * 40 * (f as number) + (p as number))]), [1920, 1080], [0, 1080]])} fill={c as string} />{rnd(20 + i, 7, 4).map((q, j) => { const k = fr(q[0] + (i % 2 ? -t : t)); return <ellipse key={j} cx={-460 + k * 2840} cy={(y as number) + 50 + q[1] * 36} rx={330 + q[2] * 220} ry={34 + q[3] * 24} fill="url(#m)" opacity={Math.sin(k * Math.PI)} />; })}</g>)}
    <path d="M420 1080Q900 960 1120 850Q1290 766 1440 770Q1620 780 1760 860T1940 920V1080Z" fill="url(#h)" /><path d="M1440 770Q1400 860 1180 950T760 1080H420Q900 960 1120 850Q1290 766 1440 770Z" fill="#dfe6f4" opacity={0.7} /><path d={`M1372 784L${1100 - 60 * s} 1000L${1150 - 60 * s} 1010L1398 786Z`} fill="#b9c3de" opacity={0.55} />
    <path d="M1362 790V330H1400V790Z" fill="url(#w)" /><path d="M1250 440H1512V478H1250Z" fill="url(#w)" /><path d="M1250 440H1512V449H1250Z" fill="#c9946a" /><path d="M1393 330H1400V790H1393Z" fill="#ffcf9a" opacity={0.6} />{[360, 420, 540, 610, 690, 750].map((y, i) => <path key={y} d={`M${1368 + (i % 3) * 7} ${y}v${30 + i * 4}`} stroke="#3a201c" strokeWidth={3} opacity={0.5} />)}<path d="M1356 332Q1380 312 1406 332V340H1356ZM1246 442Q1290 424 1362 434V444H1246ZM1400 434Q1470 424 1516 442V446H1400Z" fill="#fff" /><path d="M1310 800Q1350 768 1384 776T1460 800Q1384 820 1310 800Z" fill="#fff" />{rnd(7, 60, 4).map((q, i) => { const k = fr(q[0] + t); return <circle key={i} cx={700 + q[1] * 1220 + 60 * k} cy={980 - 700 * k} r={1.5 + q[2] * 3} fill="#fff" opacity={0.85 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
