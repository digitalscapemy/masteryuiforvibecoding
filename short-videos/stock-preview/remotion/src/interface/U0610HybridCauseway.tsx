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

const mk = (cx: N, cy: N, s: N) => (x: N, y: N, z = 0): N[] => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
type Is = ReturnType<typeof mk>;
const Bx: React.FC<{I: Is; x: N; y: N; z?: N; w: N; d: N; h: N; c: string; l?: string; r?: string; st?: string; sw?: N}> = ({I, x, y, z = 0, w, d, h, c, l, r, st, sw = 1.5}) => (
  <g stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round">
    <path d={pg([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={l ?? mx(c, '#1a1440', 0.22)} />
    <path d={pg([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={r ?? mx(c, '#1a1440', 0.42)} />
    <path d={pg([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c} />
  </g>
);
/** Matriks untuk melukis atas muka iso: a=atas, l=kiri (muka y+d), r=kanan (muka x+w). */
const fc = (I: Is, k: 'a' | 'l' | 'r', x: N, y: N, z: N) => { const o = I(x, y, z), u = k === 'r' ? I(x, y + 1, z) : I(x + 1, y, z), v = k === 'a' ? I(x, y + 1, z) : I(x, y, z - 1); return `matrix(${u[0] - o[0]} ${u[1] - o[1]} ${v[0] - o[0]} ${v[1] - o[1]} ${o[0]} ${o[1]})`; };

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** jambatan pusat data darat ke bandar awan dengan kereta paket. */
export const U0610HybridCauseway: React.FC = () => { const t = useT(); const I = mk(960, 250, 46); const Bl: React.FC<{x: N; y: N; w: N; d: N; h: N; c: string; z?: N; li?: string}> = ({x, y, w, d, h, c, z = 0, li = '#8ff5e0'}) => <g><Bx I={I} x={x} y={y} z={z} w={w} d={d} h={h} c={c} /><g transform={fc(I, 'l', x, y + d, z + h)}>{ra(Math.floor(h * 2), (j) => ra(Math.floor(w * 2), (i) => <rect key={i + '-' + j} x={0.16 + i * 0.5} y={0.2 + j * 0.5} width={0.28} height={0.2} fill={li} opacity={wave(t, 2 + (i + j) % 3, i * 0.37 + j * 0.21) > -0.1 ? 0.95 : 0.25} />))}</g></g>;
  const car = (i: N, dir: N) => { const p = md(i + t * dir), x = lp(-3.2, 11.2, p); return {x, v: Math.min(1, p * 10, (1 - p) * 10)}; };
  return <><Sv bg="#b8a6ee"><defs><LG id="s" c={['#cdbcf7', '#a08be0', '#7f6fd0']} /></defs><rect width={W} height={H} fill="url(#s)" />
    {ra(26, (i) => { const p = I(-14 + (i * 5.3 % 34), -6 + (i * 3.7 % 30)); return <path key={i} d={`M${p[0]} ${p[1]}q24 -12 48 0t48 0`} stroke="#d9ccff" strokeWidth={5} fill="none" opacity={0.35 + 0.35 * wave(t, 2, i * 0.13)} strokeLinecap="round" />; })}
    <g transform="translate(-120 150)">
    <Bx I={I} x={-9} y={0} z={-0.5} w={7} d={8} h={0.7} c="#f6cfa8" /><Bl x={-8.4} y={0.5} w={2.4} d={2.4} h={4.2} c="#4b4f9e" /><Bl x={-5.4} y={0.6} w={2.6} d={2} h={3} c="#5f64b8" /><Bl x={-8.4} y={3.8} w={2.2} d={2} h={2.6} c="#6a70c9" li="#ffd98a" /><Bl x={-5.2} y={5.4} w={2.6} d={1.8} h={1.5} c="#4b4f9e" />
    {ra(4, (i) => <Bx key={i} I={I} x={-1 + i * 3} y={3.5} z={-1.6} w={0.6} d={1.8} h={1.9} c="#8d82d6" />)}<Bx I={I} x={-2.4} y={3.2} z={0.1} w={12.8} d={2.4} h={0.35} c="#efe9ff" />
    <g transform={fc(I, 'a', -2.4, 3.2, 0.45)}><path d="M0 1.2H12.8" stroke="#a79be6" strokeWidth={0.09} strokeDasharray="0.5 0.3" strokeDashoffset={-0.8 * 6 * t} /></g>
    {ra(5, (i) => { const c = car(i / 5, 1), d = car(i / 5 + 0.1, -1); return <g key={i}><g opacity={d.v}><Bx I={I} x={d.x} y={3.55} z={0.5} w={0.8} d={0.55} h={0.55} c="#2fd0bd" /></g><g opacity={c.v}><Bx I={I} x={c.x} y={4.75} z={0.5} w={0.8} d={0.55} h={0.55} c="#ff8f6b" /></g></g>; })}
    {ra(4, (i) => { const a = I(-2.4 + i * 3.2, 5.6, 0.45), b = I(0.8 + i * 3.2, 5.6, 0.45), m = I(-0.8 + i * 3.2, 5.6, 1.5); return <path key={i} d={`M${a[0]} ${a[1]}Q${m[0]} ${m[1] - 50} ${b[0]} ${b[1]}`} stroke="#ff8f6b" strokeWidth={8} fill="none" />; })}
    <g transform={`translate(0 ${wave(t, 1) * 7})`}>{(() => { const p = I(14.2, 4.4, -0.4); return <><path d={cd(860, 260, 8, 6)} fill="#e9e3ff" transform={`translate(${p[0]} ${p[1] + 130})`} /><path d={cd(780, 200, 7, 15)} fill="#fff" transform={`translate(${p[0]} ${p[1] + 120})`} /></>; })()}
      <Bl x={11} y={0.6} w={2} d={2} h={4.6} c="#38c6c0" li="#fff" /><Bl x={13.6} y={0.8} w={2.2} d={2.2} h={3} c="#ffd0a6" li="#fff" /><Bl x={11.2} y={4} w={1.8} d={1.8} h={2.2} c="#ff9d7c" li="#fff" /><Bl x={13.8} y={4.2} w={2} d={2} h={3.4} c="#55d8cf" li="#fff" /></g></g>
  </Sv><Gr a={0.05} /></>; };
