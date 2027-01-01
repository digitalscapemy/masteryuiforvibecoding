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

/** Tetingkap pelayar generik w x h berpusat, kandungan bar tanpa tulisan. v = variasi susunan. */
const Wn: React.FC<{x?: N; y?: N; w?: N; h?: N; s?: N; a?: N; v?: N; c?: string; b?: string; p?: string[]; st?: string; sw?: N; r?: N}> = ({x = 0, y = 0, w = 300, h = 200, s = 1, a = 0, v = 0, c = '#fff', b = '#dde3f0', p = ['#ff6b5e', '#4c7dff', '#ffc145'], st, sw = 4, r = 14}) => { const q = h - 62, L = -w / 2 + 18, T = -h / 2 + 46, B = w - 36; return (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={c} /><path d={`M${-w / 2} ${-h / 2 + 32}V${-h / 2 + r}a${r} ${r} 0 0 1 ${r} ${-r}H${w / 2 - r}a${r} ${r} 0 0 1 ${r} ${r}V${-h / 2 + 32}Z`} fill={b} />
    {ra(3, (i) => <circle key={i} cx={-w / 2 + 20 + i * 17} cy={-h / 2 + 16} r={5.5} fill={p[i]} />)}<rect x={-w / 2 + 76} y={-h / 2 + 9} width={w - 96} height={14} rx={7} fill={c} />
    {v === 0 && <><rect x={L} y={T} width={B} height={q * 0.46} rx={8} fill={p[1]} /><path d={`M${L + 12} ${T + q * 0.4}l${B * 0.24} ${-q * 0.28}l${B * 0.14} ${q * 0.16}l${B * 0.12} ${-q * 0.1}l${B * 0.2} ${q * 0.22}Z`} fill={p[2]} />{ra(3, (i) => <rect key={i} x={L + i * (B / 3)} y={T + q * 0.56} width={B / 3 - 10} height={q * 0.4} rx={6} fill={b} />)}</>}
    {v === 1 && <><rect x={L} y={T} width={B * 0.26} height={q * 0.96} rx={8} fill={p[0]} />{ra(4, (i) => <rect key={i} x={L + B * 0.32} y={T + i * q * 0.25} width={B * [0.66, 0.5, 0.6, 0.36][i]} height={q * 0.13} rx={5} fill={i ? b : p[2]} />)}</>}
    {v === 2 && ra(6, (i) => <rect key={i} x={L + (i % 3) * (B / 3)} y={T + Math.floor(i / 3) * q * 0.5} width={B / 3 - 10} height={q * 0.44} rx={8} fill={[p[2], b, p[1], b, p[0], b][i]} />)}
    {v === 3 && <>{ra(6, (i) => <rect key={i} x={L + i * (B / 6)} y={T + q * (0.9 - [0.3, 0.5, 0.42, 0.66, 0.58, 0.84][i])} width={B / 6 - 9} height={q * [0.3, 0.5, 0.42, 0.66, 0.58, 0.84][i]} rx={4} fill={p[i % 3]} />)}</>}
    {st && <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="none" stroke={st} strokeWidth={sw} />}
  </g>); };

/** tetingkap pelayar bersayap terbang laju. */
export const U0713WingedWindow: React.FC = () => { const t = useT(); const f = wave(t, 8), y = 500 - wave(t, 8, -0.2) * 22 + wave(t, 1) * 26; const Wg: React.FC<{s: N; d: N}> = ({s, d}) => <g transform={`scale(${s} 1)`}>{[[0, 250, 0], [1, 220, 1], [2, 180, 2]].map(([k, l], q) => <g key={q}>{ra(7 - q, (i) => { const a = (-62 + i * 15 + q * 6 + f * (34 - i * 3)) * Math.PI / 180, L = (l as N) - i * 19; return <path key={i} d={`M0 0Q${Math.cos(a - 0.22) * L * 0.6} ${Math.sin(a - 0.22) * L * 0.6} ${Math.cos(a) * L} ${Math.sin(a) * L}Q${Math.cos(a + 0.28) * L * 0.72} ${Math.sin(a + 0.28) * L * 0.72} 0 26Z`} fill={d ? ['#a9c4e6', '#bdd3ee', '#cfe0f5'][q] : ['#dfeafa', '#f1f6fe', '#ffffff'][q]} stroke="#9ab6dc" strokeWidth={3} strokeLinejoin="round" />; })}</g>)}</g>;
  return <><Sv><defs><LG id="s" c={['#3f8fe8', '#86c4f7', '#dff1ff']} /><LG id="c" c={['#fff', '#cfe3f8']} /><RG id="g" c="#fff6d9" a={0.9} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1700} cy={150} r={340} fill="url(#g)" />
    {ra(6, (i) => { const q = md(i * 0.1667 + t * 2); return <path key={i} d={cd(340 + i * 30, 110, 6, i + 2)} fill="#fff" opacity={0.5} transform={`translate(${2300 - q * 2900} ${140 + (i * 0.618 % 1) * 740})`} />; })}{ra(16, (i) => { const q = md(i * 0.618 + t * 5); return <rect key={i} x={2000 - q * 2500} y={90 + i * 61} width={190 + i % 4 * 80} height={6} rx={3} fill="#fff" opacity={0.4} />; })}
    <g transform={`translate(${1060 + wave(t, 1, 0.3) * 30} ${y}) rotate(-7)`}>{ra(5, (i) => { const q = md(i / 5 + t * 6); return <rect key={i} x={-270 - q * 330} y={-90 + i * 46} width={150 * (1 - q)} height={13} rx={6} fill="#fff" opacity={1 - q} />; })}<g transform="translate(-70 -70) rotate(8)"><Wg s={-1} d={1} /></g>
      <rect x={-210} y={-140} width={420} height={300} rx={30} fill="#2f62b0" transform="translate(12 16)" opacity={0.5} /><Wn w={420} h={300} v={0} c="#ffffff" b="#ffb56b" p={['#ff6f61', '#4c9dff', '#ffd25e']} r={28} /><path d="M-196 -120Q-190 -136 -170 -138H120" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.7} />{[-44, 44].map((x) => <circle key={x} cx={x} cy={-60} r={0} />)}
      <g transform="translate(60 20) rotate(-6)"><Wg s={-1} d={0} /></g></g>
    {ra(4, (i) => { const q = md(i * 0.25 + t * 3); return <path key={i} d={cd(620 + i * 60, 190, 7, i + 12)} fill="url(#c)" transform={`translate(${2500 - q * 3200} ${[1080, 190, 1120, 1060][i]})`} opacity={i === 1 ? 0.75 : 0.95} />; })}
  </Sv><Gr a={0.04} /></>; };
