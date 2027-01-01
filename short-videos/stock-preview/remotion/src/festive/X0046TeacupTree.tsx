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
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 1320, CU = [[952, 236, 128, '#9fd6c2'], [838, 196, 112, '#f7c6c4'], [738, 160, 98, '#fdf3e0'], [650, 130, 86, '#9fd6c2'], [574, 102, 74, '#f7c6c4'], [509, 78, 62, '#fdf3e0']] as [number, number, number, string][];
const Cup: React.FC<{y: number; w: number; h: number; c: string; i: number; t: number}> = ({y, w, h, c, i, t}) => { const s = i % 2 ? -1 : 1, d = mix(c, '#6a4a6a', 0.28); return <g transform={`translate(${CX} ${y}) rotate(${(i % 2 ? 1 : -1) * (0.9 + 0.7 * wave(t, 1, i * 0.1))})`}>
  <ellipse cx={0} cy={2} rx={w * 1.34} ry={w * 0.16} fill={d} opacity={0.55} /><ellipse cx={0} cy={-5} rx={w * 1.32} ry={w * 0.15} fill={c} /><ellipse cx={0} cy={-7} rx={w * 1.1} ry={w * 0.105} fill={mix(c, '#ffffff', 0.4)} /><ellipse cx={0} cy={-5} rx={w * 1.32} ry={w * 0.15} fill="none" stroke="#e2b25a" strokeWidth={3} />
  <path d={`M${s * w * 0.8} ${-h * 0.82}C${s * w * 1.44} ${-h * 1} ${s * w * 1.42} ${-h * 0.24} ${s * w * 0.62} ${-h * 0.3}`} fill="none" stroke={d} strokeWidth={w * 0.13} strokeLinecap="round" /><path d={`M${s * w * 0.8} ${-h * 0.84}C${s * w * 1.42} ${-h * 1.02} ${s * w * 1.4} ${-h * 0.26} ${s * w * 0.62} ${-h * 0.32}`} fill="none" stroke={c} strokeWidth={w * 0.09} strokeLinecap="round" />
  <path d={`M${-w * 0.94} ${-h}C${-w * 0.92} ${-h * 0.3} ${-w * 0.5} ${-h * 0.1} ${-w * 0.36} -6H${w * 0.36}C${w * 0.5} ${-h * 0.1} ${w * 0.92} ${-h * 0.3} ${w * 0.94} ${-h}Z`} fill={c} /><path d={`M${w * 0.3} ${-h}H${w * 0.94}C${w * 0.92} ${-h * 0.3} ${w * 0.5} ${-h * 0.1} ${w * 0.36} -6H${w * 0.1}C${w * 0.4} ${-h * 0.3} ${w * 0.4} ${-h * 0.7} ${w * 0.3} ${-h}Z`} fill="#6a4a6a" opacity={0.13} /><path d={`M${-w * 0.74} ${-h * 0.82}C${-w * 0.7} ${-h * 0.42} ${-w * 0.56} ${-h * 0.3} ${-w * 0.46} ${-h * 0.22}`} stroke="#fff" strokeWidth={w * 0.07} fill="none" strokeLinecap="round" opacity={0.75} />
  {seq(5).map((k) => { const x = (k - 2) * w * 0.32, yy = -h * 0.58 + Math.abs(k - 2) * -4; return <g key={k} transform={`translate(${x} ${yy}) scale(${w / 230})`}>{i % 3 === 0 ? <>{seq(5).map((j) => <ellipse key={j} transform={`rotate(${j * 72})`} cy={-15} rx={9} ry={13} fill="#e8767a" />)}<circle r={8} fill="#ffe09a" /><path d="M22 10q18 -2 24 14q-20 4 -24 -14Z" fill="#4f9a80" /></> : i % 3 === 1 ? <path d={star(0, 0, 24, 10)} fill="#fff" /> : <><path d="M0 -26L20 6H-20Z" fill="#4f9a80" /><path d="M0 -10L26 26H-26Z" fill="#5fae92" /></>}</g>; })}
  <ellipse cy={-h} rx={w * 0.94} ry={w * 0.11} fill={d} /><ellipse cy={-h} rx={w * 0.94} ry={w * 0.11} fill="none" stroke="#e2b25a" strokeWidth={4} /><ellipse cy={-h + 3} rx={w * 0.8} ry={w * 0.075} fill="#b5683a" /></g>; };
const steam = (x: number, y: number, t: number, p: number, k: number) => { const q = seq(18).map((i) => { const u = i / 17; return [x + Math.sin(u * 7 - TAU * (t * 2 + p)) * (6 + u * 26) * k, y - u * 190 * k]; }); return poly(q, false); };
export const X0046TeacupTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#f6dcd8">
      <defs><RG id="b" c={['#fff6f0', '#fbe0dc .55', '#e6b3b4']} x={0.68} y={0.4} r={0.85} /><LG id="tb" c={['#ffffff', '#ecdcd6']} /><LG id="sm" c={['#ffffff 0 0', '#ffffff .5 .8', '#ffffff 1 .2']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(20).map((i) => <rect key={i} x={i * 100} width={50} height={930} fill="#fff" opacity={0.2} />)}
      <path d="M0 930H1920V1080H0Z" fill="url(#tb)" />{seq(33).map((i) => <path key={i} d={`M${i * 60 - 10} 1006q30 46 60 0`} fill="#fff" stroke="#e6c2bd" strokeWidth={3} />)}<path d="M0 1006H1920" stroke="#e6c2bd" strokeWidth={3} /><ellipse cx={CX + 14} cy={962} rx={370} ry={30} fill="#8a5560" opacity={0.25} />
      <g transform="translate(330 950)"><ellipse cx={10} cy={6} rx={190} ry={20} fill="#8a5560" opacity={0.25} /><path d="M-170 -6H170L150 10H-150Z" fill="#fdf3e0" /><ellipse cy={-6} rx={170} ry={16} fill="#fff" stroke="#e2b25a" strokeWidth={3} />{[[-90, 0, '#f2a7ad'], [0, 0, '#a7d9c6'], [90, 0, '#f6d58c'], [-46, -46, '#a7d9c6'], [46, -46, '#f2a7ad'], [0, -92, '#f6d58c']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${+y - 32 + (i === 5 ? -Math.abs(wave(t, 2)) * 16 : 0)})`}><path d="M-44 -2C-44 -32 44 -32 44 -2Z" fill={c as string} /><rect x={-42} y={-3} width={84} height={12} rx={6} fill="#fff6e6" /><path d="M-44 9H44C44 28 -44 28 -44 9Z" fill={mix(c as string, '#8a5560', 0.12)} /><path d="M-26 -14q12 -8 24 -8" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.7} /></g>)}</g>
      {CU.map(([y, w, h, c], i) => <Cup key={i} y={y} w={w} h={h} c={c} i={i} t={t} />)}
      {[[CX - 30, 430, 0, 1], [CX + 34, 436, 0.4, 0.9]].map(([x, y, p, k], i) => <path key={i} d={steam(x, y, t, p, k)} stroke="url(#sm)" strokeWidth={16} fill="none" strokeLinecap="round" />)}{CU.slice(0, 5).map(([y, w, h], i) => { const s = i % 2 ? 1 : -1; return <path key={i} d={steam(CX + s * w * 0.8, y - h - 6, t, i * 0.23, 0.55)} stroke="url(#sm)" strokeWidth={11} fill="none" strokeLinecap="round" />; })}
      <g transform={`translate(${CX} ${376 + 3 * wave(t, 1)}) rotate(${8 * wave(t, 1, 0.2)})`}><path d={star(0, 0, 60, 27)} fill="#f2bf55" stroke="#f2bf55" strokeWidth={16} strokeLinejoin="round" /><path d={star(-2, -3, 42, 19)} fill="#ffdf95" /></g>
      {rg(8, 22, (r, i) => { const p = mod(r() - t); return <path key={i} d={star(80 + r() * 1760, 80 + p * 850, 8 + r() * 10, 4)} fill="#fff" opacity={Math.sin(p * Math.PI) * 0.8} />; })}
    </Svg>
  );
};
