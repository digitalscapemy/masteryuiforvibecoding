import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const LD = '#1c2433';
const SKY = (() => { const r = mulberry32(14), nx = 15, ny = 6, P = seq(ny + 1).map((j) => seq(nx + 1).map((i) => [i * 128 + (i % nx ? (r() - 0.5) * 70 : 0), j * 102 + (j % ny ? (r() - 0.5) * 56 : 0)])); const o: {p: number[][]; c: number; x: number; y: number}[] = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = P[j][i], b = P[j][i + 1], d = P[j + 1][i + 1], e = P[j + 1][i]; for (const p of r() > 0.5 ? [[a, b, d], [a, d, e]] : [[a, b, e], [b, d, e]]) o.push({p, c: r(), x: (p[0][0] + p[1][0] + p[2][0]) / 3, y: (p[0][1] + p[1][1] + p[2][1]) / 3}); } return o; })();
const Swan: React.FC<{t: number; k: number}> = ({t, k}) => { const gl = (i: number, a: string, b: string) => mix(a, b, 0.5 + 0.5 * wave(t, 2, i * 0.13 + k)); const n = 5 * wave(t, 1, k); return <g stroke={LD} strokeWidth={6.5} strokeLinejoin="round"><path d="M-210 -10C-180 60 -80 84 40 80C140 76 190 40 186 -20C150 -60 60 -70 -40 -60C-110 -56 -170 -40 -210 -10Z" fill={gl(1, '#eef3f8', '#ffffff')} /><path d="M-210 -10C-250 -40 -270 -80 -262 -110C-220 -96 -160 -90 -110 -56Z" fill={gl(2, '#d6e2ee', '#f8fbfd')} />
  {[['M-190 -50C-150 -150 -60 -180 20 -150C-10 -100 -60 -60 -110 -40Z', 3], ['M-110 -40C-60 -60 -10 -100 20 -150C80 -130 110 -90 100 -40C60 -20 -40 -16 -110 -40Z', 4], ['M-110 -40C-40 -16 60 -20 100 -40C90 10 20 40 -60 30C-90 20 -106 0 -110 -40Z', 5]].map(([d, i]) => <path key={i} d={d as string} fill={gl(+i, '#c9d9ea', '#ffffff')} />)}<path d="M-150 -96C-110 -90 -70 -100 -30 -134M-60 -60C-10 -60 40 -70 80 -96M-70 -6C-20 4 30 0 70 -20" fill="none" strokeWidth={4.5} />
  <g transform={`rotate(${n * 0.35} 160 -20)`}><path d="M110 -40C170 -40 200 -80 176 -140C156 -190 150 -260 210 -280C240 -288 262 -276 270 -256C250 -250 226 -246 222 -216C218 -170 260 -120 236 -50C226 -10 206 20 186 24C160 10 130 -10 110 -40Z" fill={gl(6, '#f3f7fb', '#ffffff')} /><path d="M158 -190L224 -206M174 -140L240 -134M172 -76L242 -74" fill="none" strokeWidth={4.5} /><path d="M268 -262L332 -232L270 -228C262 -236 260 -252 268 -262Z" fill={gl(7, '#f2912f', '#ffb84a')} /><path d="M250 -270L272 -262C264 -250 262 -240 270 -228C254 -232 244 -248 250 -270Z" fill="#2a3140" /><circle cx={238} cy={-262} r={5} fill={LD} stroke="none" /></g></g>; };
export const X0144StainedSwans: React.FC = () => {
  const t = useT();

  const WV = (j: number, i: number, s: number) => { const x = i * 160 + (j % 2) * 80 - 160, y = 612 + j * 58, h = (q: number) => 14 * Math.sin(TAU * (t + q * 0.17 + j * 0.23)) * s; return `M${x} ${y + h(i)}Q${x + 80} ${y - 34 + h(i + 0.5)} ${x + 160} ${y + h(i + 1)}V${y + 62 + 0 * s}H${x}Z`; };
  const bob = (p: number) => 8 * wave(t, 2, p), dx = 44 * wave(t, 1);
  return (
    <Svg bg={LD}>
      <defs><RG id="g" c={['#fff6d0 0 .75', '#ffe29a .35 .35', '#ffe29a 1 0']} /></defs>
      {SKY.map((s, i) => { const d = Math.hypot(s.x - 960, s.y - 250), b = 0.5 + 0.5 * wave(t, 1 + (i % 2), s.c), q = cl(d / 950); return <path key={i} d={poly(s.p)} fill={d < 190 ? mix('#ffd25a', '#fff0b0', b) : mix(mix('#f7c987', '#3f78b5', cl(q * 1.7)), mix('#ffe6b8', '#7fb2dd', cl(q * 1.7)), b * 0.75)} stroke={LD} strokeWidth={5.5} strokeLinejoin="round" />; })}<circle cx={960} cy={250} r={146} fill="#ffe48a" stroke={LD} strokeWidth={8} />{seq(12).map((i) => <path key={i} d={`M960 250L${960 + 146 * Math.cos(i * TAU / 12)} ${250 + 146 * Math.sin(i * TAU / 12)}A146 146 0 0 1 ${960 + 146 * Math.cos((i + 1) * TAU / 12)} ${250 + 146 * Math.sin((i + 1) * TAU / 12)}Z`} fill={mix('#ffcf52', '#fff3bd', 0.5 + 0.5 * wave(t, 2, i / 12))} stroke={LD} strokeWidth={5} />)}
      {[[-20, 620, 340, 250], [250, 640, 300, 170], [1380, 640, 300, 180], [1620, 620, 360, 270]].map(([x, y, w, h], i) => <g key={i} stroke={LD} strokeWidth={6} strokeLinejoin="round"><path d={`M${x} ${y}L${x + w * 0.45} ${y - h}L${x + w * 0.5} ${y}Z`} fill={mix('#5f8fb8', '#8ab4d6', 0.5 + 0.5 * wave(t, 1, i * 0.2))} /><path d={`M${x + w * 0.45} ${y - h}L${x + w} ${y}H${x + w * 0.5}Z`} fill={mix('#3f6f9a', '#6a9cc4', 0.5 + 0.5 * wave(t, 1, i * 0.2 + 0.3))} /><path d={`M${x + w * 0.45} ${y - h}L${x + w * 0.22} ${y - h * 0.52}L${x + w * 0.38} ${y - h * 0.6}L${x + w * 0.47} ${y - h * 0.46}L${x + w * 0.6} ${y - h * 0.58}L${x + w * 0.7} ${y - h * 0.55}Z`} fill="#f6fafd" /></g>)}
      {seq(8).map((j) => <g key={j}>{seq(14).map((i) => { const cx = i * 160 + (j % 2) * 80 - 80, gold = cl(1 - Math.abs(cx - 960) / (190 + j * 50)), b = 0.5 + 0.5 * wave(t, 2, i * 0.19 + j * 0.31); return <path key={i} d={WV(j, i, 1)} fill={mix(mix('#2f6aa6', '#7fb8de', b), mix('#f2b548', '#ffe9a6', b), gold * 0.85)} stroke={LD} strokeWidth={5.5} strokeLinejoin="round" />; })}{j === 2 && <g transform={`translate(${1330 - dx} ${732 + bob(0.3)}) scale(-.92 .92)`}><Swan t={t} k={0.4} /></g>}{j === 3 && <g transform={`translate(${610 + dx} ${796 + bob(0)}) scale(1.16)`}><Swan t={t} k={0} /></g>}</g>)}
      <circle cx={960} cy={250} r={620} fill="url(#g)" opacity={0.75 + 0.2 * wave(t, 1)} /><rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke={LD} strokeWidth={18} />
    </Svg>
  );
};
