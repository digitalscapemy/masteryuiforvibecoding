import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 640, CL = ['#ff6a3d', '#ffc93c', '#3fc7b4', '#ff5fa8'];
const BR = (() => { const o: {y: number; a: number; L: number; l: number}[] = []; for (let l = 0; l < 13; l++) { const n = 9, y = 250 + l * 47; for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1; o.push({y, a: 90 - u * 74, L: (70 + l * 23) * (1 - 0.52 * (1 - Math.abs(u))), l}); } } return o; })();
const fr = (L: number, s: number) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < L / 5; i++) { const x = 10 + i * 5, h = 15 + r() * 8; d += `M${x} 0l${(6 + r() * 7).toFixed(1)} ${(-h).toFixed(1)}M${x} 0l${(6 + r() * 7).toFixed(1)} ${h.toFixed(1)}`; } for (let k = 0; k < 9; k++) d += `M${L - 4} 0l${(Math.cos((k - 4) * 0.4) * 24).toFixed(1)} ${(Math.sin((k - 4) * 0.4) * 24).toFixed(1)}`; return d; };
const FD = BR.map((b, i) => fr(b.L, i + 1));
export const X0031TinselTree: React.FC = () => {
  const t = useT();

  const p = mod(t * 2) * 4, k = Math.floor(p), f = ss(0.55, 1, p - k), C = mix(CL[k % 4], CL[(k + 1) % 4], f);
  return (
    <Svg bg="#2b6f72">
      <defs><RG id="b" c={['#4a9a97', '#2b6f72 .55', '#17464c']} x={0.33} y={0.45} r={0.85} /><RG id="h" c={[`${C} 0 .75`, `${C} .5 .25`, `${C} 1 0`]} /><LG id="wd" c={['#a5603a', '#7a4026']} /><LG id="bm" h c={[`${C} 0 .12`, `${C} 1 .5`]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(12).map((i) => seq(6).map((j) => <path key={`${i}-${j}`} transform={`translate(${i * 170 + (j % 2) * 85} ${j * 150 + 50})`} d="M0 -34Q8 -8 34 0Q8 8 0 34Q-8 8 -34 0Q-8 -8 0 -34Z" fill="#fff" opacity={0.055} />))}
      <circle cx={CX} cy={520} r={620} fill="url(#h)" opacity={0.8} />
      <g transform="translate(1560 270)">{seq(24).map((i) => <path key={i} transform={`rotate(${i * 15})`} d={`M0 -56V${i % 2 ? -104 : -140}`} stroke="#e9b450" strokeWidth={i % 2 ? 5 : 8} strokeLinecap="round" />)}<circle r={54} fill="#f6ead2" stroke="#e9b450" strokeWidth={8} />{seq(12).map((i) => <circle key={i} cx={Math.sin(i * TAU / 12) * 40} cy={-Math.cos(i * TAU / 12) * 40} r={3} fill="#7a4026" />)}<path d="M0 0V-34" stroke="#3b2a24" strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 360})`} /><path d="M0 0V-22" stroke="#3b2a24" strokeWidth={7} strokeLinecap="round" transform="rotate(-50)" /><circle r={6} fill="#e8553a" /></g>
      <rect y={900} width={W} height={180} fill="url(#wd)" /><rect y={884} width={W} height={18} fill="#e9dcc0" /><ellipse cx={CX} cy={985} rx={470} ry={52} fill="#f0e2c4" /><ellipse cx={CX} cy={985} rx={400} ry={40} fill="none" stroke="#e8553a" strokeWidth={12} /><ellipse cx={CX} cy={985} rx={330} ry={30} fill={C} opacity={0.3} />
      <g transform="translate(1250 700)"><rect width={560} height={150} rx={10} fill="#a5603a" /><rect x={14} y={14} width={250} height={122} fill="#7a4026" /><rect x={280} y={14} width={266} height={122} fill="#c98250" />{seq(13).map((i) => <path key={i} d={`M${24 + i * 19} 18V132`} stroke="#c98250" strokeWidth={4} />)}<circle cx={413} cy={75} r={9} fill="#e9b450" /><path d="M40 150L10 245M520 150L550 245" stroke="#4b2a1b" strokeWidth={14} strokeLinecap="round" /><path d="M420 0C380 -40 390 -120 430 -130C470 -120 480 -40 440 0Z" fill="#e8553a" /><path d="M430 -130Q400 -200 370 -220M430 -130Q440 -210 470 -240M430 -130V-250" stroke="#3b2a24" strokeWidth={4} fill="none" />{[[370, -224], [470, -244], [430, -254]].map(([x, y], i) => <circle key={i} cx={x + 3 * wave(t, 1, i / 3)} cy={y} r={15} fill={['#e9b450', '#f6ead2', '#3fc7b4'][i]} />)}</g>
      <path d={`M${CX - 8} 210L${CX - 10} 950H${CX + 10}L${CX + 8} 210Z`} fill="#aab4bb" /><path d={`M${CX} 900L${CX - 90} 984M${CX} 900L${CX + 90} 984M${CX} 900V990`} stroke="#8a949c" strokeWidth={12} strokeLinecap="round" />
      {BR.map((b, i) => { const g = 0.5 + 0.5 * wave(t, 4, i * 0.137), base = mix('#aebac4', C, 0.5), s = 0.8 * wave(t, 1, b.l * 0.06); return <g key={i} transform={`translate(${CX} ${b.y}) rotate(${b.a + s})`} fill="none"><path d={FD[i]} stroke={mix(base, '#1f3c48', 0.35)} strokeWidth={3} transform="translate(2 3)" /><path d={FD[i]} stroke={mix(base, '#ffffff', 0.15 + 0.55 * g)} strokeWidth={2.4} /></g>; })}
      {BR.filter((_, i) => i % 9 !== 4 && i % 4 === 1).map((b, i) => { const a = (b.a * Math.PI) / 180, c = ['#e8553a', '#e9b450', '#2f6fb5'][i % 3]; return <g key={i} transform={`translate(${CX + Math.cos(a) * (b.L - 6)} ${b.y + Math.sin(a) * (b.L - 6) + 18})`}><circle r={18} fill={c} /><circle r={18} fill={C} opacity={0.25} /><circle cx={-6} cy={-6} r={5.5} fill="#fff" opacity={0.85} /></g>; })}
      <g transform={`translate(${CX} 196)`}>{seq(12).map((i) => <path key={i} transform={`rotate(${i * 30 + t * 60})`} d={`M0 0L-5 -14L0 ${i % 2 ? -46 : -82}L5 -14Z`} fill={mix('#ffffff', C, 0.25)} />)}<circle r={14} fill="#e8553a" /></g>
      <g transform="translate(1090 960)"><path d={`M-20 -18L-330 -640L-150 -690Z`} fill="url(#bm)" opacity={0} /><path d="M-52 40H52L34 12H-34Z" fill="#3b2a24" /><rect x={-7} y={-22} width={14} height={40} fill="#3b2a24" /><g transform={`translate(-6 -66) rotate(${t * 360})`}>{CL.map((c, i) => <path key={i} d={`M0 0L${Math.cos(i * TAU / 4) * 60} ${Math.sin(i * TAU / 4) * 60}A60 60 0 0 1 ${Math.cos((i + 1) * TAU / 4) * 60} ${Math.sin((i + 1) * TAU / 4) * 60}Z`} fill={c} stroke="#3b2a24" strokeWidth={5} />)}<circle r={9} fill="#3b2a24" /></g><path d="M-6 -66m-30 -16l-40 -14v60l40 -14z" fill="#22282c" opacity={0} /></g>
    </Svg>
  );
};
