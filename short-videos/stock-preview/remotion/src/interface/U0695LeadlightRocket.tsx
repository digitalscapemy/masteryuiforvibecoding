import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** tingkap kaca warna roket dan bulan. */
export const U0695LeadlightRocket: React.FC = () => { const t = useT(); const sw = (x: N, y: N) => 0.75 * pulse((x + y * 0.5) / 2400, md(t), 0.08) + 0.12 * wave(t, 2, x / 900 + y / 700); const Gz = (p: N[][], c: string, k: N | string) => { const x = p.reduce((a, q) => a + q[0], 0) / p.length, y = p.reduce((a, q) => a + q[1], 0) / p.length; return <path key={k} d={pg(p)} fill={mx(c, '#ffffff', cl(sw(x, y)))} stroke="#14121a" strokeWidth={9} strokeLinejoin="round" />; };
  const r = mulberry32(4); const ring = (cx: N, cy: N, r0: N, r1: N, n: N, o: N, c: (i: N) => string, k: string) => ra(n, (i) => { const a = (i + o) / n * TAU, b = (i + 1 + o) / n * TAU, m = ra(5, (q) => lp(a, b, q / 4)); return Gz([...m.map((z) => [cx + Math.cos(z) * r1, cy + Math.sin(z) * r1]), ...m.slice().reverse().map((z) => [cx + Math.cos(z) * r0, cy + Math.sin(z) * r0])], c(i), k + i); }); const bl = ['#14306e', '#1c4a96', '#2b6bb8', '#17407f', '#3a86c9', '#102456'];
  return <><Sv bg="#14121a">{ra(7, (k) => ring(1340, 400, 190 + k * 200, 390 + k * 200, 14 + k * 5, k * 0.5, () => bl[Math.floor(r() * 6)], 'r' + k + '-'))}{ring(1340, 400, 130, 190, 12, 0, (i) => ['#f2b33a', '#e0932a'][i % 2], 'm')}{ring(1340, 400, 0, 130, 7, 0.3, (i) => ['#ffd76a', '#f7c24a', '#ffe59a'][i % 3], 'n')}
    <g>{[['#f0562a', 0, 250], ['#f79a2b', 60, 190], ['#ffd76a', 110, 130]].map(([c, x, h], i) => <g key={i}>{Gz([[470 + (x as N) * 0.7, 800], [560, 800], [560, 800 + (h as N) * (1 + 0.05 * wave(t, 4, i * 0.3))]], c as string, 'a' + i)}{Gz([[650 - (x as N) * 0.7, 800], [560, 800], [560, 800 + (h as N) * (1 + 0.05 * wave(t, 4, i * 0.3))]], mx(c as string, '#7a1a0a', 0.16), 'b' + i)}</g>)}
      {Gz([[456, 560], [330, 760], [350, 820], [466, 760]], '#b3202a', 'f1')}{Gz([[664, 560], [790, 760], [770, 820], [654, 760]], '#8f1620', 'f2')}
      {Gz([[560, 120], [500, 210], [470, 300], [560, 300]], '#d9303a', 'c1')}{Gz([[560, 120], [620, 210], [650, 300], [560, 300]], '#a81f2a', 'c2')}
      {Gz([[470, 300], [560, 300], [560, 400], [452, 430]], '#f4f0e6', 'd1')}{Gz([[650, 300], [560, 300], [560, 400], [668, 430]], '#cfd6e6', 'd2')}{Gz([[452, 430], [560, 400], [560, 560], [450, 600]], '#e9e2d0', 'd3')}{Gz([[668, 430], [560, 400], [560, 560], [670, 600]], '#b9c3da', 'd4')}{Gz([[450, 600], [560, 560], [560, 690], [460, 710]], '#d9303a', 'd5')}{Gz([[670, 600], [560, 560], [560, 690], [660, 710]], '#a81f2a', 'd6')}{Gz([[460, 710], [560, 690], [560, 800], [480, 800]], '#f4f0e6', 'd7')}{Gz([[660, 710], [560, 690], [560, 800], [640, 800]], '#cfd6e6', 'd8')}{ring(560, 450, 0, 58, 6, 0, (i) => ['#5fc9e0', '#2f9ac0', '#9fe4f0'][i % 3], 'w')}{ring(560, 450, 58, 76, 8, 0, (i) => ['#f2b33a', '#d9932a'][i % 2], 'v')}</g>
    <path d="M0 0H1920V1080H0ZM34 34V1046H1886V34Z" fill="#14121a" fillRule="evenodd" />{ra(5, (i) => <path key={i} d={`M${md(t + i * 0.2) * 3400 - 900} 0h${90 + i * 20}l-420 1080h${-160 - i * 10}Z`} fill="#fff" opacity={0.06} />)}
  </Sv><Gr a={0.06} /></>; };
