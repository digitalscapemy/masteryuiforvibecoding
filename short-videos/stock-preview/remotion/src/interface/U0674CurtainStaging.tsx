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

/** tirai teater kertas membuka tetingkap laman. */
export const U0674CurtainStaging: React.FC = () => { const t = md(useT() + 0.4); const o = hold(t, 0.06, 0.32, 0.74, 0.96); const Sh = ({d, c, o: q = 12}: {d: string; c: string; o?: N}) => <><path d={d} fill="#0a0f2c" opacity={0.3} transform={`translate(${q * 0.5} ${q})`} /><path d={d} fill={c} /></>; const cur = (s: N) => { const w = lp(640, 190, o), n = 7; return <g transform={`translate(${s > 0 ? 330 : 1590} 0) scale(${s} 1)`}>{ra(n, (i) => { const x0 = i * w / n, x1 = (i + 1) * w / n + 8, y = 850 + Math.sin(i * 1.3 + t * TAU) * 6 - o * i * 7; return <g key={i}><path d={`M${x0} 180H${x1}V${y}Q${(x0 + x1) / 2} ${y + 26} ${x0} ${y}Z`} fill={i % 2 ? '#d93a3a' : '#b72631'} />{<path d={`M${x0 + 4} 180V${y}`} stroke="#8c1724" strokeWidth={5} />}</g>; })}<path d={`M0 640Q${w * 0.5} ${690 - o * 30} ${w} ${600 + o * 30}L${w} ${640 + o * 30}Q${w * 0.5} ${734 - o * 30} 0 684Z`} fill="#f4b93e" opacity={o} /></g>; };
  return <><Sv><defs><LG id="s" c={['#1b2359', '#111640']} /><LG id="l" c={['#fff1b8', '#fff1b800']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(26, (i) => <path key={i} d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" fill="#f4b93e" opacity={0.5 + 0.5 * wave(t, 2, i * 0.17)} transform={`translate(${(i * 211) % 1920} ${40 + (i * 97) % 1000}) scale(${0.6 + i % 3 * 0.4})`} />)}
    <rect x={330} y={180} width={1260} height={690} fill="#27357f" />{ra(7, (i) => <path key={i} d={`M${330 + i * 180} 180V870`} stroke="#1f2b6c" strokeWidth={40} />)}<Sh d="M330 770H1590V880H330Z" c="#c98238" o={0} />{ra(12, (i) => <path key={i} d={pg([[330 + i * 114, 770], [200 + i * 138, 880]], false)} stroke="#a8692a" strokeWidth={5} />)}
    {[1, -1].map((s) => <path key={s} d="M-26 0H26L170 700H-170Z" fill="url(#l)" opacity={0.35 * o} transform={`translate(${960 + s * 420} 180) rotate(${s * (24 + wave(t, 2, s * 0.2) * 9)})`} />)}
    <g transform={`translate(960 ${lp(640, 510, es(o * 1.4 - 0.4))}) scale(${lp(0.82, 1, o)})`}><g opacity={0.3}><rect x={-286} y={-176} width={600} height={396} rx={18} fill="#0a0f2c" /></g><Wn w={600} h={396} v={0} c="#fff8e8" b="#f1d9a4" p={['#d93a3a', '#2b8f9e', '#f4b93e']} /><path d="M-110 198L-150 270H150L110 198Z" fill="#f1d9a4" /></g>
    {cur(1)}{cur(-1)}
    <Sh d={'M250 120H1670V250' + ra(10, (i) => `q-71 90 -142 0`).join('') + 'Z'} c="#b72631" o={20} /><Sh d={'M250 120H1670V206' + ra(10, (i) => `q-71 70 -142 0`).join('') + 'Z'} c="#d93a3a" o={10} /><Sh d="M210 90H1710V150H210Z" c="#f4b93e" /><Sh d="M210 130H340V920H210ZM1580 130H1710V920H1580Z" c="#e0a02e" />{[275, 1645].map((x) => ra(5, (i) => <circle key={x + '-' + i} cx={x} cy={230 + i * 150} r={20} fill={md(Math.floor(t * 10) + i, 2) ? '#fff3c4' : '#b87718'} />))}
    <Sh d="M150 870H1770V960H150Z" c="#e0a02e" o={18} /><Sh d="M90 950H1830V1100H90Z" c="#b72631" />{ra(11, (i) => <path key={i} d={`M${200 + i * 152} 960a40 40 0 0 1 80 0Z`} fill="#f4b93e" />)}
  </Sv><Gr a={0.07} /></>; };
