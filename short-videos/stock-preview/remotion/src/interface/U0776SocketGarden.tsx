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

/** bunga palam tumbuh di soket bumi. */
export const U0776SocketGarden: React.FC = () => { const t = useT(); const Sh: React.FC<{d: string; c: string; o?: N}> = ({d, c, o = 10}) => <><path d={d} fill="#153a2c" opacity={0.25} transform={`translate(${o * 0.4} ${o})`} /><path d={d} fill={c} /></>; const fl = [[300, 560, 0], [620, 420, 1], [960, 350, 2], [1300, 460, 3], [1630, 540, 4]]; const PC = ['#ff8fb0', '#ffc94a', '#ff6f8f', '#ffd76a', '#ff9fbf'];
  return <><Sv><defs><LG id="s" c={['#fdf3dc', '#e6f3dc', '#c6e6cf']} /></defs><rect width={W} height={H} fill="url(#s)" /><Sh d="M-20 1100V720Q300 600 640 700T1300 660T1940 700V1100Z" c="#b5ddb8" /><Sh d="M-20 1100V800Q360 690 760 780T1500 750T1940 800V1100Z" c="#8cc99a" />
    {ra(3, (i) => <g key={i} transform={`translate(${md(i * 0.37 + t) * 2500 - 300} ${130 + i * 70})`}><Sh d={cd(260, 76, 6, i + 3)} c="#fff" o={7} /></g>)}
    {fl.map(([x, y, i]) => { const s = wave(t, 1, i * 0.17), hx = x + s * 46, hy = y + Math.abs(s) * 8, op = 0.5 + 0.5 * wave(t, 1, i * 0.21 + 0.4), c = PC[i], gy = 890 + (i % 2) * 24; const st = `M${x} ${gy}C${x + 30} ${gy - 130} ${x - 40 + s * 20} ${hy + 220} ${hx} ${hy + 60}`; return <g key={i}><path d={st} stroke="#153a2c" strokeWidth={22} fill="none" opacity={0.22} transform="translate(6 10)" /><path d={st} stroke="#2f7f54" strokeWidth={20} fill="none" strokeLinecap="round" /><path d={st} pathLength={100} stroke="#d9ff9a" strokeWidth={7} fill="none" strokeDasharray="6 94" strokeDashoffset={6 - md(t * 2 + i * 0.3) * 106} strokeLinecap="round" />{[[-1, 0.42], [1, 0.62]].map(([sg, q], k) => <g key={k} transform={`translate(${lp(x, hx, q) + (k ? -8 : 6)} ${lp(gy, hy + 60, q)}) rotate(${sg * (34 + s * 5)}) scale(${sg} 1)`}><Sh d="M0 0C40 -60 130 -70 170 -20C120 30 50 40 0 0Z" c={k ? '#57a86a' : '#3f9460'} o={7} /><path d="M10 -2Q80 -28 150 -20" stroke="#2f7f54" strokeWidth={5} fill="none" /></g>)}
      <g transform={`translate(${hx} ${hy}) rotate(${s * 9})`}>{ra(8, (k) => <g key={k} transform={`rotate(${k * 45 + 22.5}) scale(${0.72 + op * 0.28} ${0.86 + op * 0.14})`}><Sh d="M0 -40C50 -70 52 -150 0 -178C-52 -150 -50 -70 0 -40Z" c={k % 2 ? c : mx(c, '#ffffff', 0.25)} o={6} /></g>)}<circle r={64} fill="#153a2c" opacity={0.2} cy={8} /><circle r={64} fill="#fffaf0" /><circle r={50} fill="#f0e6d2" />{[-20, 20].map((q) => <g key={q}><rect x={q - 9} y={-40} width={18} height={52} rx={6} fill="#153a2c" opacity={0.25} transform="translate(3 6)" /><rect x={q - 9} y={-42} width={18} height={52} rx={6} fill="#b08a3a" /><rect x={q - 9} y={-42} width={7} height={52} rx={3} fill="#e8c56a" /></g>)}<circle cy={28} r={8} fill="#b08a3a" /></g></g>; })}
    <Sh d="M-20 1100V900Q300 850 700 890T1400 880T1940 900V1100Z" c="#57a86a" />{fl.map(([x, , i]) => { const gy = 918 + (i % 2) * 24; return <g key={i} transform={`translate(${x} ${gy})`}><Sh d="M-84 -26Q-84 -44 -66 -44H66Q84 -44 84 -26V40Q84 58 66 58H-66Q-84 58 -84 40Z" c="#fffaf0" o={9} /><rect x={-64} y={-28} width={128} height={70} rx={12} fill="#f0e6d2" /><path d="M-26 -8V20M26 -8V20" stroke="#3a4a3f" strokeWidth={12} strokeLinecap="round" /><circle cx={56} cy={-30} r={9} fill="#8fe05a" opacity={0.5 + 0.5 * wave(t, 2, i * 0.3)} /></g>; })}<Sh d="M-20 1100V1020Q240 980 560 1014T1200 1004T1940 1020V1100Z" c="#2f7f54" />{ra(34, (i) => <path key={i} d={`M${i * 58} 1030q${-8 + wave(t, 2, i * 0.13) * 8} -40 ${wave(t, 2, i * 0.13) * 16} -${56 + i % 4 * 12}q12 40 14 70Z`} fill={i % 2 ? '#57a86a' : '#226644'} />)}
    {ra(3, (i) => { const a = TAU * (t * (i === 1 ? -1 : 1) + i / 3), x = 960 + Math.cos(a) * (560 + i * 120), y = 290 + Math.sin(a * 2) * 90 + i * 20, fx = Math.abs(wave(t, 24, i * 0.3)) * 0.75 + 0.25; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(a) * 16})`}>{[-1, 1].map((q) => <path key={q} d="M0 0C14 -46 62 -52 60 -16C60 6 30 12 0 0C24 12 40 36 20 42C4 44 -2 18 0 0Z" fill={['#ff6f8f', '#ffc94a', '#7fb5f0'][i]} transform={`scale(${q * fx} 1)`} />)}<path d="M0 -14V18" stroke="#3a4a3f" strokeWidth={6} strokeLinecap="round" /></g>; })}
  </Sv><Gr a={0.07} /></>; };
