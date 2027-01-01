import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const BC = ['#ff4a3f', '#ffc42e', '#3fd06b', '#3f9bff', '#ff6ac8', '#ff8a3a'];
const CU = (() => { const P: number[][] = []; const n = 1500; for (let i = 0; i <= n; i++) { const u = i / n, a = u * TAU * 1, b = u * TAU * 23; const rx = 690 + 90 * Math.sin(a * 3 + 1), ry = 345 + 50 * Math.cos(a * 4), k = 88 + 26 * Math.sin(a * 5); P.push([960 + Math.cos(a) * rx + Math.cos(b + Math.sin(a * 7)) * k, 540 + Math.sin(a) * ry + Math.sin(b) * k * 0.95]); } return P; })();
const LEN = CU.slice(1).reduce((o: number[], p, i) => { o.push(o[i] + Math.hypot(p[0] - CU[i][0], p[1] - CU[i][1])); return o; }, [0]), TOT = LEN[LEN.length - 1], NB = 96;
const BU = seq(NB).map((i) => { const L = (i / NB) * TOT; let j = LEN.findIndex((q) => q >= L); j = Math.max(1, j); const p = CU[j], q = CU[j - 1], a = (Math.atan2(p[1] - q[1], p[0] - q[0]) * 180) / Math.PI, h = Math.sin(i * 91.7) * 43758.5; return {x: p[0], y: p[1], a: a + 90 * (i % 2 ? 1 : -1) + (h - Math.floor(h) - 0.5) * 60, i}; });
const WP = poly(CU, true);
export const X0071LightStringTangle: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#2a1a14">
      <defs><RG id="v" c={['#000 .3 0', '#0b0504 1 .75']} r={0.75} />{BC.map((c, i) => <RG key={i} id={`g${i}`} c={[`${c} 0 .8`, `${c} .35 .3`, `${c} 1 0`]} />)}</defs>
      {seq(8).map((i) => <g key={i}><rect y={i * 140 - 10} width={W} height={138} fill={['#4a2f22', '#543628', '#43291d', '#4f3325'][i % 4]} /><path d={`M0 ${i * 140 + 128}H1920`} stroke="#1a0d08" strokeWidth={5} />{seq(4).map((k) => <path key={k} d={`M0 ${i * 140 + 14 + k * 30}C400 ${i * 140 + 4 + k * 32} 1100 ${i * 140 + 26 + k * 28} 1920 ${i * 140 + 12 + k * 30}`} stroke="#2a170f" strokeWidth={2} fill="none" opacity={0.5} />)}<path d={`M${(i * 530) % 1900} ${i * 140 - 10}v138`} stroke="#1a0d08" strokeWidth={4} /></g>)}
      <rect width={W} height={H} fill="url(#v)" />
      {BU.map((b) => { const c = b.i % 6, k = 0.22 + 0.78 * (0.5 + 0.5 * wave(t, 4, -b.i / 6)) ** 1.6; return <circle key={b.i} cx={b.x} cy={b.y} r={120} fill={`url(#g${c})`} opacity={k * 0.62} />; })}
      <path d={WP} stroke="#0a0504" strokeWidth={13} fill="none" opacity={0.55} transform="translate(7 11)" strokeLinejoin="round" /><path d={WP} stroke="#0f3324" strokeWidth={10} fill="none" strokeLinejoin="round" /><path d={WP} stroke="#2f7a55" strokeWidth={4} fill="none" strokeDasharray="12 8" strokeLinejoin="round" transform="translate(-1 -1.5)" />
      {BU.map((b) => { const c = BC[b.i % 6], k = 0.22 + 0.78 * (0.5 + 0.5 * wave(t, 4, -b.i / 6)) ** 1.6; return <g key={b.i} transform={`translate(${b.x} ${b.y}) rotate(${b.a + 90})`}><path d="M-12 -18C-20 -40 -12 -62 0 -76C12 -62 20 -40 12 -18Z" fill="#0a0504" opacity={0.45} transform="translate(8 10)" /><rect x={-11} y={-22} width={22} height={27} rx={4} fill="#174a34" /><path d="M-11 -13H11M-11 -5H11" stroke="#0d2c1f" strokeWidth={2.5} /><path d="M-11 -20C-20 -40 -12 -62 0 -76C12 -62 20 -40 11 -20Z" fill={mix(mix(c, '#3a1410', 0.45), mix(c, '#fff6d8', 0.5), k)} /><path d="M-7 -28C-10 -42 -6 -54 -1 -62" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.35 + 0.5 * k} /></g>; })}
    </Svg>
  );
};
