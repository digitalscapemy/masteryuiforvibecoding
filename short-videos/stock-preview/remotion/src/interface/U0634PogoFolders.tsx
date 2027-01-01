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

/** folder melompat dengan kayu pogo menaiki anak awan. */
export const U0634PogoFolders: React.FC = () => { const t = useT(); const n = 6, st = 8; const C = ['#ff9a5a', '#ffd15c', '#59c9b9', '#ff8fb0']; const pos = (k: N) => [1960 - k * 0 - (st - 1 - k) * 0 + (k - (st - 1)) * 310 + 60, 300 + (st - 1 - k) * 92];
  return <><Sv><defs><LG id="s" c={['#a99bea', '#d9cdfb', '#fff0e6']} /><LG id="c" c={['#fff', '#d8d3f5']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={330} cy={250} r={120} fill="#fff" opacity={0.5} />{ra(6, (i) => <path key={i} d={cd(240, 60, 5, i + 50)} fill="#fff" opacity={0.35} transform={`translate(${md(i * 0.19 + t) * 2300 - 200} ${100 + i * 150})`} />)}
    {ra(st, (k) => { const p = pos(k), sq = Math.max(...ra(st, (i) => { const q = md(i + t * 4, st); return k > 0 && Math.round(q) === k ? 1 - Math.min(1, Math.abs(q - k) * 5) : 0; })); return <g key={k} transform={`translate(${p[0]} ${p[1] + 60 + sq * 12}) scale(${1 + sq * 0.05} ${1 - sq * 0.1})`}><path d={cd(260, 84, 5, k + 2)} fill="#8f80d6" opacity={0.3} transform="translate(8 16)" /><path d={cd(260, 84, 5, k + 2)} fill="url(#c)" /></g>; })}
    {ra(n + 2, (i) => { const q = md(i * 1 + t * 4, st), k = Math.floor(q), f = q - k; if (k >= st - 1 && f > 0.98) return null; const a = pos(k), b = pos(k + 1), h = Math.sin(Math.PI * f), x = lp(a[0], b[0], f), y = lp(a[1], b[1], f) - h * 150 - 22, sq = 1 - Math.min(1, h * 2.4), c = C[i % 4], spr = 54 - sq * 26; return <g key={i} transform={`translate(${x} ${y}) rotate(${-Math.sin(TAU * f) * 11})`}><path d={`M0 0V${-spr}` } stroke="#5b4aa8" strokeWidth={9} /><path d={`M-13 -8` + ra(6, (z) => `L${z % 2 ? -13 : 13} ${-8 - (z + 0.5) * (spr - 10) / 6}`).join('')} stroke="#fff" strokeWidth={6} fill="none" strokeLinejoin="round" /><path d={`M0 ${-spr}V${-spr - 150}M-34 ${-spr - 4}H34M-36 ${-spr - 150}H36`} stroke="#5b4aa8" strokeWidth={11} strokeLinecap="round" />
      <g transform={`translate(0 ${-spr - 74}) scale(${1.3 + sq * 0.08} ${1.3 - sq * 0.1})`}><path d="M-50 32V-34a7 7 0 0 1 7 -7H-14l11 12H43a7 7 0 0 1 7 7V32Z" fill={mx(c, '#4a2a7a', 0.25)} /><rect x={-40} y={-31} width={80} height={40} rx={3} fill="#fff" /><rect x={-50} y={-14} width={100} height={54} rx={8} fill={c} /><circle cx={-16} cy={8} r={6} fill="#3b2a6b" /><circle cx={16} cy={8} r={6} fill="#3b2a6b" /><path d={h > 0.5 ? 'M-9 17a9 10 0 0 0 18 0Z' : 'M-9 19q9 8 18 0'} fill={h > 0.5 ? '#3b2a6b' : 'none'} stroke="#3b2a6b" strokeWidth={4} strokeLinecap="round" /></g></g>; })}
  </Sv><Gr a={0.05} /></>; };
