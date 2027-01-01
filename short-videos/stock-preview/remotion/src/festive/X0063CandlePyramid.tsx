import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 660;
const DEER = 'M-34 0L-30 -40C-44 -46 -40 -66 -22 -66H14L26 -88L22 -108M26 -88L38 -106M14 -66L30 -92L46 -84L30 -66L26 -44L30 0H20L16 -36H-18L-24 0Z';
const TREE = 'M0 -120L34 -66H18L46 -24H8V0H-8V-24H-46L-18 -66H-34Z';
const STAR = 'M0 -96L10 -70L38 -70L16 -53L24 -26L0 -42L-24 -26L-16 -53L-38 -70L-10 -70Z';
const CO = ['#c9302f', '#2f7a55', '#e0aa45', '#f3e4c6'];
const Tier: React.FC<{y: number; R: number; n: number; s: number; t: number; dir: number; f: boolean}> = ({y, R, n, s, t, dir, f}) => <g>{seq(n).map((i) => { const a = (i / n) * TAU + dir * TAU * t, z = Math.sin(a), x = Math.cos(a), sx = Math.sin(a) * dir; return z > 0 === f && {z, e: <g key={i} transform={`translate(${CX + x * R} ${y + z * R * 0.16}) scale(${s * (0.8 + 0.2 * z)})`}><ellipse rx={38} ry={7} fill="#3a1f10" opacity={0.5} /><g transform={`scale(${i % 3 === 0 ? (Math.abs(sx) < 0.2 ? 0.2 * Math.sign(sx || 1) : sx) : 0.35 + 0.65 * Math.abs(sx)} 1)`}><path d={i % 3 === 0 ? DEER : i % 3 === 1 ? TREE : STAR} fill={f ? CO[i % 4] : mix(CO[i % 4], '#3a1f10', 0.5)} stroke={f ? '#5c2f18' : '#2a150a'} strokeWidth={3} strokeLinejoin="round" /></g></g>}; }).filter(Boolean).sort((a, b) => (a as {z: number}).z - (b as {z: number}).z).map((q) => (q as {e: React.ReactNode}).e)}</g>;
const Disc: React.FC<{y: number; R: number; h: number}> = ({y, R, h}) => <g><path d={`M${CX - R} ${y}V${y + h}A${R} ${R * 0.16} 0 0 0 ${CX + R} ${y + h}V${y}Z`} fill="url(#wd)" /><ellipse cx={CX} cy={y} rx={R} ry={R * 0.16} fill="#dfae76" /><path d={`M${CX - R} ${y + h * 0.5}A${R} ${R * 0.16} 0 0 0 ${CX + R} ${y + h * 0.5}`} stroke="#b8302c" strokeWidth={5} fill="none" strokeDasharray="14 10" /></g>;
export const X0063CandlePyramid: React.FC = () => {
  const t = useT();

  const CN = [[-330, 0], [330, 0], [-190, 1], [190, 1]];
  const post = (f: boolean) => [[-236, 0], [236, 0], [-150, 1], [150, 1]].filter((p) => (p[1] === 1) === f).map(([x], i) => <g key={i}><path d={`M${CX + x} ${f ? 930 : 900}L${CX + x * 0.34} ${f ? 372 : 352}`} stroke={f ? '#c98a52' : '#8a5630'} strokeWidth={f ? 15 : 12} />{seq(4).map((k) => <circle key={k} cx={CX + x * (1 - k * 0.19)} cy={(f ? 930 : 900) - k * 150 - 40} r={f ? 12 : 9} fill={f ? '#b8302c' : '#7a2420'} />)}</g>);
  return (
    <Svg bg="#2b3a45">
      <defs><RG id="b" c={['#7d5a44', '#3d3a40 .5', '#1a2028']} x={0.36} y={0.55} r={0.8} /><LG id="wd" h c={['#8a5630', '#dfae76 .35', '#b87a46 .7', '#6b3f20']} /><RG id="g" c={['#ffe2a0 0 .95', '#ffb85a .3 .35', '#ff9a4a 1 0']} /><LG id="tb" c={['#a87850', '#6b4428']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(9).map((i) => <path key={i} d={`M${i * 240 + 40} 0V920`} stroke="#fff" strokeWidth={2} opacity={0.05} />)}
      <rect y={930} width={W} height={150} fill="url(#tb)" /><path d="M0 930H1920" stroke="#dfae76" strokeWidth={4} /><ellipse cx={CX} cy={1008} rx={520} ry={40} fill="#2a150a" opacity={0.5} /><circle cx={CX} cy={760} r={620} fill="url(#g)" opacity={0.28 + 0.03 * wave(t, 5)} />
      <path d={`M${CX - 430} 930H${CX + 430}L${CX + 460} 1004H${CX - 460}Z`} fill="url(#wd)" /><path d={`M${CX - 430} 930H${CX + 430}`} stroke="#f0cfa0" strokeWidth={5} /><ellipse cx={CX} cy={930} rx={428} ry={56} fill="#dfae76" /><path d={`M${CX - 446} 970H${CX + 446}`} stroke="#b8302c" strokeWidth={9} strokeDasharray="22 16" />
      {post(false)}<Tier y={868} R={196} n={9} s={0.94} t={t} dir={1} f={false} /><Disc y={872} R={222} h={18} /><rect x={CX - 9} y={250} width={18} height={640} fill="#b87a46" /><Tier y={868} R={196} n={9} s={0.94} t={t} dir={1} f />
      <Tier y={646} R={134} n={6} s={0.82} t={t} dir={1} f={false} /><Disc y={650} R={156} h={16} /><rect x={CX - 8} y={460} width={16} height={180} fill="#b87a46" /><Tier y={646} R={134} n={6} s={0.82} t={t} dir={1} f />
      <Tier y={478} R={84} n={3} s={0.62} t={t} dir={1} f={false} /><Disc y={480} R={104} h={14} /><rect x={CX - 7} y={250} width={14} height={230} fill="#b87a46" /><Tier y={478} R={84} n={3} s={0.62} t={t} dir={1} f />
      {post(true)}<path d={`M${CX - 96} 372Q${CX} 340 ${CX + 96} 372L${CX + 88} 392Q${CX} 362 ${CX - 88} 392Z`} fill="url(#wd)" />
      {seq(14).map((i) => { const a = (i / 14) * TAU + TAU * t, z = Math.sin(a); return {z, e: <path key={i} d={(() => { const p = (r: number, q: number, h: number) => [CX + Math.cos(a + q) * r, 236 + Math.sin(a + q) * r * 0.17 + h]; return poly([p(34, 0, 0), p(330, -0.1, -15), p(338, 0.1, 15), p(36, 0.16, 5)]); })()} fill={mix('#c98a52', '#ffe0ac', 0.5 + 0.5 * Math.cos(a + 0.6))} stroke="#6b3f20" strokeWidth={2.5} />}; }).sort((a, b) => a.z - b.z).map((q) => q.e)}
      <ellipse cx={CX} cy={232} rx={42} ry={12} fill="#b8302c" /><path d={`M${CX - 20} 230Q${CX - 24} 190 ${CX} 168Q${CX + 24} 190 ${CX + 20} 230Z`} fill="url(#wd)" /><path d={star(CX, 138, 38, 16)} fill="#e8b548" stroke="#a87420" strokeWidth={3} />
      {CN.map(([x, f], i) => <g key={i} transform={`translate(${CX + x} ${f ? 968 : 936})`}><circle cy={-112} r={120} fill="url(#g)" opacity={0.75 + 0.12 * wave(t, 5, i * 0.3)} /><path d="M-26 0H26L18 -16H-18Z" fill="#b8302c" /><rect x={-11} y={-90} width={22} height={76} rx={4} fill="#fbf0d8" /><path d={`M0 -92C-13 -106 ${-5 + 3 * wave(t, 5, i * 0.2)} -126 ${4 * wave(t, 4, i * 0.3)} -146C${9} -124 13 -106 0 -92Z`} fill="#ffb347" /><path d="M0 -94C-5 -102 -1 -114 1 -122C5 -112 5 -102 0 -94Z" fill="#fff6d0" /></g>)}
    </Svg>
  );
};
