import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const LY = (y: number, a: number, s: number, n: number) => { const r = mulberry32(s), p: number[][] = []; for (let i = 0; i <= n; i++) p.push([(i / n) * W, y + (r() - 0.5) * a]); return p; };
const curve = (p: number[][]) => p.map(([x, y], i) => (i ? `C${(p[i - 1][0] + x) / 2} ${p[i - 1][1]} ${(p[i - 1][0] + x) / 2} ${y} ${x} ${y}` : `M${x} ${y}`)).join('') + `V1080H0Z`;
const Pap: React.FC<{d: string; f: string; o?: number}> = ({d, f, o = 10}) => <g><path d={d} fill="#050b24" opacity={0.28} transform={`translate(0 ${-o})`} /><path d={d} fill={f} /></g>;
const HS = [[250, 740, 0.78, 0], [470, 716, 0.66, 1], [690, 744, 0.8, 2], [1190, 730, 0.74, 1], [1400, 716, 0.64, 0], [1620, 744, 0.84, 2], [360, 884, 1.14, 2], [760, 912, 1.2, 0], [1180, 900, 1.16, 2], [1560, 894, 1.2, 1]];
const House: React.FC<{x: number; y: number; s: number; k: number; t: number; p: number}> = ({x, y, s, k, t, p}) => { const w = [120, 104, 136][k], h = [88, 110, 80][k], wn = ['#b0693f', '#8a4a30', '#c9824e'][k], lit = (i: number) => mix('#ffb84a', '#ffe9a8', 0.5 + 0.5 * wave(t, 2 + (i % 2), p + i * 0.23)); return <g transform={`translate(${x} ${y}) scale(${s})`}>
  {[0, 1, 2, 3].map((i) => { const q = mod(t * 2 + i / 4 + p); return <circle key={i} cx={w * 0.5 + 16 * Math.sin(q * 6) + q * 26} cy={-h - 84 - q * 130} r={9 + q * 20} fill="#c9d9f5" opacity={Math.sin(q * Math.PI) * 0.5} />; })}<rect x={w * 0.38} y={-h - 76} width={24} height={60} fill="#7a5a5a" /><rect x={w * 0.38 - 5} y={-h - 84} width={34} height={14} rx={6} fill="#fff" />
  <path d={`M${-w * 0.8} 0V${-h}L0 ${-h - 74}L${w * 0.8} ${-h}V0Z`} fill={wn} /><path d={`M${-w * 0.8} 0V-40H${w * 0.8}V0Z`} fill="#e9dcc8" /><path d={`M${-w * 0.8} -46H${w * 0.8}`} stroke="#5a3024" strokeWidth={9} />{seq(9).map((i) => <path key={i} d={`M${-w * 0.74 + i * w * 0.185} -46v-18`} stroke="#5a3024" strokeWidth={4} />)}<path d={`M${-w * 0.8} -64H${w * 0.8}`} stroke="#5a3024" strokeWidth={5} />
  {[-0.5, 0, 0.5].map((q, i) => <g key={i}><rect x={q * w - 15} y={-h - 4} width={30} height={32} rx={2} fill={lit(i)} /><path d={`M${q * w} ${-h - 4}v32M${q * w - 15} ${-h + 12}h30`} stroke="#5a3024" strokeWidth={3} /></g>)}<rect x={-w * 0.5} y={-34} width={30} height={24} fill={lit(4)} /><rect x={-13} y={-36} width={28} height={36} rx={3} fill="#5a3024" /><rect x={w * 0.32} y={-34} width={30} height={24} fill={lit(5)} /><circle cx={0} cy={-h - 36} r={9} fill={lit(6)} />
  <path d={`M${-w * 1.02} ${-h + 20}L0 ${-h - 104}L${w * 1.02} ${-h + 20}L${w * 0.9} ${-h + 34}L0 ${-h - 66}L${-w * 0.9} ${-h + 34}Z`} fill="#050b24" opacity={0.25} transform="translate(0 7)" /><path d={`M${-w * 1.02} ${-h + 20}C${-w * 0.6} ${-h - 40} ${-w * 0.2} ${-h - 90} 0 ${-h - 112}C${w * 0.2} ${-h - 90} ${w * 0.6} ${-h - 40} ${w * 1.02} ${-h + 20}L${w * 0.88} ${-h + 32}L0 ${-h - 70}L${-w * 0.88} ${-h + 32}Z`} fill="#f8fbff" /></g>; };
export const X0151AlpineVillage: React.FC = () => {
  const t = useT();

  const M0 = [[0, 560], [180, 400], [330, 500], [560, 250], [720, 420], [900, 330], [1120, 130], [1330, 400], [1480, 320], [1700, 480], [1920, 360]], fir = (x: number, y: number, s: number, c: string, k: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s}) rotate(${0.8 * wave(t, 2, k)})`}>{[0, 1, 2].map((i) => <path key={i} d={`M0 ${-150 + i * 40}L${30 + i * 13} ${-78 + i * 39}H${-30 - i * 13}Z`} fill={c} stroke="#050b24" strokeOpacity={0.12} strokeWidth={3} />)}<path d="M0 -150L14 -116L0 -124L-14 -116Z" fill="#fff" /></g>;
  return (
    <Svg bg="#16265c">
      <defs><LG id="s" c={['#101c4c', '#2a4a92 .55', '#6f86c9']} /><RG id="m" c={['#fff3cf 0 .7', '#fff3cf .3 .2', '#fff3cf 1 0']} /></defs><rect width={W} height={H} fill="url(#s)" />
      {rg(4, 90, (r, i) => <circle key={i} cx={r() * W} cy={r() * 420} r={1.3 + r() * 2.4} fill="#fff" opacity={0.35 + 0.65 * (0.5 + 0.5 * wave(t, 1 + (i % 4), r()))} />)}<circle cx={360} cy={190} r={210} fill="url(#m)" /><circle cx={360} cy={190} r={56} fill="#fff6da" />
      <Pap d={poly([...M0, [1920, 1080], [0, 1080]])} f="#7f9ad6" />{M0.map(([x, y], i) => y < 430 && <path key={i} d={poly([[x, y], [x + 74, y + 92], [x + 40, y + 80], [x + 14, y + 116], [x - 18, y + 78], [x - 46, y + 104], [x - 78, y + 86]])} fill="#f4f8ff" />)}
      <Pap d={curve(LY(600, 90, 3, 7))} f="#4f6dba" />{seq(26).map((i) => fir(i * 78 - 10, 640 + 20 * Math.sin(i * 2), 0.5, '#3a559c', i * 0.1))}<Pap d={curve(LY(672, 50, 5, 6))} f="#dbe7fb" />
      {HS.slice(0, 6).map((h, i) => <House key={i} x={h[0]} y={h[1]} s={h[2]} k={h[3]} t={t} p={i * 0.17} />)}
      <g transform="translate(950 744)"><rect x={-44} y={-210} width={88} height={210} fill="#efe6d8" /><path d="M-52 -208L0 -390L52 -208Z" fill="#8a3a3a" /><path d="M-52 -208L0 -390L0 -208Z" fill="#a84a48" /><path d="M-30 -284L0 -390L24 -300L8 -310L-8 -290Z" fill="#fff" /><circle cx={0} cy={-160} r={26} fill="#fff6da" stroke="#7a4a3a" strokeWidth={5} /><path d={`M0 -160L${17 * Math.sin(TAU * t)} ${-160 - 17 * Math.cos(TAU * t)}M0 -160v-12`} stroke="#3a2a2a" strokeWidth={4} strokeLinecap="round" /><path d="M-16 -96Q0 -124 16 -96V-56H-16Z" fill={mix('#ffb84a', '#ffe9a8', 0.5 + 0.5 * wave(t, 2))} /><path d="M40 0V-100L110 -148L180 -100V0Z" fill="#e2d6c4" /><path d="M28 -92L110 -160L192 -92L180 -82L110 -136L40 -82Z" fill="#f8fbff" />{[78, 126].map((x) => <path key={x} d={`M${x} -30V-66q10 -16 20 0V-30Z`} fill={mix('#ffb84a', '#ffe9a8', 0.5 + 0.5 * wave(t, 2, x))} />)}</g>
      <Pap d={curve(LY(800, 50, 9, 6))} f="#eaf1fd" />{[[90, 850, 1.1], [180, 870, 0.9], [560, 872, 0.9], [980, 860, 1], [1370, 866, 0.85], [1790, 850, 1.1], [1860, 874, 0.9]].map(([x, y, s], i) => fir(x, y, s, i % 2 ? '#1f5a5c' : '#2a6e68', i * 0.2))}
      {HS.slice(6).map((h, i) => <House key={i} x={h[0]} y={h[1]} s={h[2]} k={h[3]} t={t} p={0.3 + i * 0.21} />)}<Pap d={curve(LY(940, 40, 12, 6))} f="#ffffff" />{[[60, 1000, 1.5], [230, 1040, 1.2], [1700, 1030, 1.3], [1860, 1010, 1.6]].map(([x, y, s], i) => fir(x, y, s, i % 2 ? '#123f4c' : '#184c54', i * 0.3))}<Pap d={curve(LY(1020, 30, 15, 5))} f="#d5e2f8" /><Snow t={t} n={120} s={6} r={[3, 7]} />
    </Svg>
  );
};
