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

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** gudang bawah tanah tiga tingkat suhu dengan tong arkib. */
export const U0649TieredWineCellar: React.FC = () => { const t = useT(); const Ti = [['#f2a65a', '#c9652f', '#7a3320'], ['#4fb0a5', '#25766f', '#123f42'], ['#4b6fc0', '#2b4489', '#151f4d']]; const Br: React.FC<{x: N; y: N; r: N; c: string; a: N}> = ({x, y, r, c, a}) => <g transform={`translate(${x} ${y})`}><ellipse cy={r} rx={r * 0.9} ry={8} fill="#000" opacity={0.25} /><circle r={r} fill="#8f5a34" /><circle r={r * 0.9} fill="#c98a52" /><g transform={`rotate(${a})`}>{ra(5, (i) => <path key={i} d={`M${-r * 0.88} ${(i - 2) * r * 0.34}H${r * 0.88}`} stroke="#8f5a34" strokeWidth={4} opacity={Math.abs(i - 2) === 2 ? 0.5 : 1} />)}<path d={cd(r * 1.05, r * 0.5, 4, 3)} fill={c} transform={`translate(0 ${r * 0.24})`} /></g><circle r={r * 0.95} fill="none" stroke="#4a3b46" strokeWidth={r * 0.1} /></g>;
  return <><Sv><defs>{Ti.map((c, i) => <LG key={i} id={'t' + i} c={[c[0], c[1]]} />)}<LG id="s" c={['#fbd9a0', '#f7b98a']} /><RG id="g" c="#ffe7a8" a={0.9} /></defs><rect width={W} height={H} fill="url(#s)" /><path d="M0 250Q480 200 960 244T1920 220V1080H0Z" fill="#5c3b36" />{ra(70, (i) => <ellipse key={i} cx={i * 137 % 1920} cy={270 + (i * 89 % 800)} rx={12 + i % 11} ry={7 + i % 6} fill="#704a42" opacity={0.7} />)}<path d="M0 250Q480 200 960 244T1920 220V256Q1400 250 960 282T0 290Z" fill="#7fae5f" />
    <g transform="translate(1500 232)"><path d="M-130 0V-110L0 -190L130 -110V0Z" fill="#f4ead2" /><path d="M-150 -104L0 -200L150 -104L130 -90L0 -172L-130 -90Z" fill="#b3452f" /><rect x={-30} y={-84} width={60} height={84} fill="#7a3320" /><rect x={-102} y={-80} width={46} height={40} fill="#4fb0a5" /><rect x={56} y={-80} width={46} height={40} fill="#4fb0a5" /></g>
    {Ti.map((c, k) => { const y = 310 + k * 252; return <g key={k}><path d={`M170 ${y + 220}V${y + 70}Q170 ${y} 260 ${y}H1660Q1750 ${y} 1750 ${y + 70}V${y + 220}Z`} fill={`url(#t${k})`} stroke="#3f2628" strokeWidth={12} />{ra(6, (i) => <path key={i} d={`M${330 + i * 240} ${y + 220}V${y + 80}Q${450 + i * 240} ${y - 20} ${570 + i * 240} ${y + 80}V${y + 220}`} fill={c[2]} opacity={0.3} />)}<rect x={164} y={y + 210} width={1592} height={16} fill={c[2]} />
      {ra(5, (i) => <g key={i}><path d={`M${420 + i * 260} ${y + 4}v26`} stroke="#3f2628" strokeWidth={5} /><circle cx={420 + i * 260} cy={y + 40} r={80} fill="url(#g)" opacity={(k ? 0.4 : 0.8) + 0.12 * wave(t, 3, i * 0.27 + k * 0.1)} /><circle cx={420 + i * 260} cy={y + 40} r={11} fill={k === 2 ? '#dff1ff' : '#fff3c8'} /></g>)}
      {ra(9, (i) => { const r = 46, sp = 1480 / 9, x = k === 1 ? 210 + md(i / 9 - t * 1 / 9 * 9 / 9 * 3 / 3 * 1, 1) * 1500 : 250 + md(i / 9 + (k ? 0 : t), 1) * 1420; const roll = k === 2 ? 0 : (k === 1 ? -1 : 1) * md(t, 1) * (k ? 1500 : 1420) / (TAU * r) * 360; const e = k === 2 ? 1 : Math.min(1, (x - (k === 1 ? 210 : 250)) / 40, ((k === 1 ? 1710 : 1670) - x) / 40); return e > 0.02 && <g key={i} transform={`translate(${x} ${y + 164}) scale(${e})`}><Br x={0} y={0} r={r} c={c[0]} a={Math.round(roll / 360) * 360 * (k === 2 ? 0 : t)} /></g>; })}
      {k === 2 && ra(26, (i) => <path key={i} d={`M${200 + i * 60} ${y + 6}l9 ${18 + i * 17 % 26}l9 ${-18 - i * 17 % 26}Z`} fill="#dff1ff" />)}{k === 0 && ra(8, (i) => { const p = md(i / 8 + t * 2); return <path key={i} d={`M${280 + i * 190} ${y + 110 - p * 80}q14 -16 0 -32t0 -32`} stroke="#ffe7c2" strokeWidth={6} fill="none" opacity={Math.sin(Math.PI * p) * 0.6} strokeLinecap="round" />; })}
      <g transform={`translate(1820 ${y + 30})`}><rect x={-17} width={34} height={150} rx={17} fill="#f4ead2" /><circle cy={156} r={30} fill="#f4ead2" /><circle cy={156} r={20} fill={c[1]} /><rect x={-7} y={132 - [104, 60, 22][k] - wave(t, 2, k * 0.3) * 6} width={14} height={[110, 66, 28][k] + wave(t, 2, k * 0.3) * 6 + 10} rx={7} fill={c[1]} /></g></g>; })}
  </Sv><Gr a={0.14} n={40000} s={2.2} /></>; };
