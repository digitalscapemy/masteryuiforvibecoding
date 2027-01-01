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

/** meja putar landasan menghala gerabak ke laluan lain. */
export const U0733TurntableReroute: React.FC = () => { const t = md(useT() + 0.14); const cx = 1060, cy = 540, R = 270, A = [180, 20, -25, 65], K = '#26282f'; const ph = t * 3, k = Math.floor(ph), f = ph - k, tg = A[1 + k]; const inn = es(f / 0.24), tr = es((f - 0.27) / 0.25), out = Math.pow(cl((f - 0.55) / 0.27), 1.4), bk = es((f - 0.84) / 0.15); const ang = lp(0, tg, tr) - tg * bk; const C = ['#e0704f', '#2f9a94', '#f0b93f'][k]; const d = -lp(1500, 0, inn) + out * 1500; const wx = f < 0.27 ? cx + d : cx + Math.cos(tg * Math.PI / 180) * out * 1500 + (f < 0.55 ? 0 : 0), wy = f < 0.27 ? cy : cy + Math.sin(tg * Math.PI / 180) * out * 1500, wa = f < 0.27 ? 0 : f < 0.55 ? ang : tg;
  const Tk: React.FC<{a: N; l0: N; l1: N; on?: N}> = ({a, l0, l1, on = 0}) => <g transform={`translate(${cx} ${cy}) rotate(${a})`}>{ra(Math.floor((l1 - l0) / 44), (i) => <rect key={i} x={l0 + i * 44 + 8} y={-58} width={20} height={116} rx={4} fill="#5a4636" />)}{[-36, 36].map((y) => <path key={y} d={`M${l0} ${y}H${l1}`} stroke={mx('#8b919e', '#ffe08a', on)} strokeWidth={12} />)}</g>;
  return <><Sv bg="#b9ab94">{ra(1000, (i) => <circle key={i} cx={md(i * 0.7548) * W} cy={md(i * 0.5698) * H} r={2.6 + i % 4} fill={['#a99b84', '#c9bca6', '#9c8f78'][i % 3]} />)}<path d={`M${cx + 560} 1100A760 760 0 0 0 ${cx + 560} -20H1960V1100Z`} fill="#b5573c" />{ra(13, (i) => <path key={i} d={`M1500 ${i * 90}H1960`} stroke="#93422b" strokeWidth={6} />)}<path d={`M${cx + 540} 1100A760 760 0 0 0 ${cx + 540} -20`} stroke="#e9dcc4" strokeWidth={24} fill="none" />
    <Tk a={180} l0={R} l1={1200} on={f < 0.27 ? 1 : 0} />{[20, -25, 65].map((a, i) => <Tk key={a} a={a} l0={R} l1={1200} on={i === k ? (f > 0.27 && f < 0.84 ? 1 : 0) : 0} />)}{[20, -25, 65].map((a, i) => { const q = a * Math.PI / 180; return <g key={a} transform={`translate(${cx + Math.cos(q + 0.3) * 360} ${cy + Math.sin(q + 0.3) * 360})`}><circle r={30} fill={K} /><circle r={19} fill={i === k && f > 0.5 && f < 0.84 ? '#3fe08a' : '#ff5a4a'} /></g>; })}
    <circle cx={cx + 9} cy={cy + 14} r={R + 16} fill="#000" opacity={0.25} /><circle cx={cx} cy={cy} r={R + 16} fill="#7f858f" /><circle cx={cx} cy={cy} r={R} fill="#565c67" /><circle cx={cx} cy={cy} r={R - 26} fill="none" stroke="#9aa0ab" strokeWidth={7} strokeDasharray="5 13" />{ra(36, (i) => <path key={i} d={`M0 ${-R - 12}V${-R + 2}`} stroke={K} strokeWidth={4} transform={`translate(${cx} ${cy}) rotate(${i * 10})`} />)}
    <g transform={`translate(${cx} ${cy}) rotate(${ang})`}><rect x={-R + 8} y={-84} width={R * 2 - 16} height={168} rx={14} fill="#39404c" stroke={K} strokeWidth={6} />{ra(24, (i) => <rect key={i} x={-R + 16 + i * 22} y={-74} width={12} height={148} fill="#6b5846" />)}{[-36, 36].map((y) => <path key={y} d={`M${-R + 8} ${y}H${R - 8}`} stroke="#dfe3ea" strokeWidth={12} />)}<path d={`M${-R + 20} -80H${R - 20}M${-R + 20} 80H${R - 20}`} stroke="#f0b93f" strokeWidth={9} strokeDasharray="22 16" /></g>
    <g transform={`translate(${wx} ${wy}) rotate(${wa})`}><rect x={-166} y={-64} width={346} height={146} rx={16} fill="#000" opacity={0.3} /><rect x={-196} y={-9} width={392} height={18} rx={6} fill={K} /><rect x={-172} y={-70} width={344} height={140} rx={16} fill={C} stroke={K} strokeWidth={7} />{ra(9, (i) => <path key={i} d={`M${-136 + i * 34} -64V64`} stroke="#000" strokeOpacity={0.14} strokeWidth={8} />)}<rect x={-104} y={-40} width={208} height={80} rx={40} fill="#fffaf0" stroke={K} strokeWidth={6} /><circle cx={-62} r={17} fill={C} /><rect x={-32} y={-9} width={100} height={18} rx={9} fill={C} /></g>
  </Sv><Gr a={0.09} s={2} /></>; };
