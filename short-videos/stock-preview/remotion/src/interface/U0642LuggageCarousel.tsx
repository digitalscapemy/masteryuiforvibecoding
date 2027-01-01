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

/** karusel bagasi dengan beg berisi pelayan keluar dari terowong awan. */
export const U0642LuggageCarousel: React.FC = () => { const t = useT(); const L = 620, R = 250, P = 2 * L + TAU * R; const at = (s: N) => { let d = md(s, P); if (d < L) return [-L / 2 + d, -R, 0]; d -= L; if (d < Math.PI * R) { const a = d / R - Math.PI / 2; return [L / 2 + Math.cos(a) * R, Math.sin(a) * R, d / R * 180 / Math.PI]; } d -= Math.PI * R; if (d < L) return [L / 2 - d, R, 180]; d -= L; const a = d / R + Math.PI / 2; return [-L / 2 + Math.cos(a) * R, Math.sin(a) * R, 180 + d / R * 180 / Math.PI]; }; const C = ['#ffc43d', '#1ba39c', '#ef6f5e', '#3b6fd4', '#f4efe4'], ns = 64, v = P * t;
  return <><Sv bg="#c9ced8">{ra(13, (i) => ra(8, (j) => <rect key={i + '-' + j} x={i * 150 - 6} y={j * 150 - 20} width={144} height={144} fill={(i + j) % 2 ? '#d3d8e1' : '#cbd1dc'} />))}<g transform="translate(960 560)">
    <path d={`M${-L / 2} ${-R - 110}H${L / 2}A${R + 110} ${R + 110} 0 0 1 ${L / 2} ${R + 110}H${-L / 2}A${R + 110} ${R + 110} 0 0 1 ${-L / 2} ${-R - 110}Z`} fill="#8b93a5" transform="translate(12 22)" opacity={0.6} /><path d={`M${-L / 2} ${-R - 110}H${L / 2}A${R + 110} ${R + 110} 0 0 1 ${L / 2} ${R + 110}H${-L / 2}A${R + 110} ${R + 110} 0 0 1 ${-L / 2} ${-R - 110}Z`} fill="#eef1f6" /><path d={`M${-L / 2} ${-R}H${L / 2}A${R} ${R} 0 0 1 ${L / 2} ${R}H${-L / 2}A${R} ${R} 0 0 1 ${-L / 2} ${-R}Z`} fill="none" stroke="#2b3142" strokeWidth={184} />
    {ra(ns, (i) => { const p = at(i * P / ns + v); return <path key={i} d="M0 -92Q16 0 0 92" stroke="#4a5266" strokeWidth={5} fill="none" transform={`translate(${p[0]} ${p[1]}) rotate(${p[2]})`} />; })}<path d={`M${-L / 2} ${-R + 92}H${L / 2}A${R - 92} ${R - 92} 0 0 1 ${L / 2} ${R - 92}H${-L / 2}A${R - 92} ${R - 92} 0 0 1 ${-L / 2} ${-R + 92}Z`} fill="#eef1f6" stroke="#b6bdcb" strokeWidth={6} />
    {ra(14, (i) => { const p = at(i * P / 14 + v), c = C[i % 5], w = 130 + (i * 7 % 3) * 16, h = 104; return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2] + [6, -9, 3, -4][i % 4]})`}><rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={16} fill="#11151f" opacity={0.4} />{i % 3 === 1 ? <><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={9} fill="#39415a" />{ra(4, (k) => <g key={k}><rect x={-w / 2 + 9} y={-h / 2 + 9 + k * 22} width={w - 18} height={17} rx={4} fill="#566184" /><circle cx={w / 2 - 20} cy={-h / 2 + 17 + k * 22} r={4} fill={wave(t, 4, k * 0.3 + i * 0.1) > 0 ? '#7dffcf' : '#2b3142'} /></g>)}</> : <><rect x={-24} y={-h / 2 - 15} width={48} height={22} rx={8} fill="none" stroke="#2b3142" strokeWidth={7} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={c} /><path d={`M${-w * 0.27} ${-h / 2}V${h / 2}M${w * 0.27} ${-h / 2}V${h / 2}`} stroke={mx(c, '#2b1a3a', 0.25)} strokeWidth={9} /><circle r={19} fill="#fff" /><path d={cd(28, 14, 3, 2)} fill={mx(c, '#2b1a3a', 0.3)} transform="translate(0 7)" /></>}</g>; })}
    <g transform={`translate(0 ${-R + 120})`}><path d={cd(520, 330, 6, 20)} fill="#7f889c" opacity={0.5} transform="translate(12 24)" /><path d={cd(520, 330, 6, 20)} fill="#fff" /><path d={cd(430, 250, 5, 9)} fill="#e6ecf6" transform="translate(-10 -14)" /><path d="M0 -190L46 -140H18V-90H-18V-140H-46Z" fill="#1ba39c" /></g>
    {ra(4, (i) => <path key={i} d="M-40 20L0 -14L40 20" transform={`translate(0 ${100 - md(t * 4 + i / 4) * 130})`} opacity={0} />)}{ra(3, (i) => <circle key={i} cx={-120 + i * 120} cy={60} r={22} fill={C[i]} />)}</g>
  </Sv><Gr a={0.05} /></>; };
