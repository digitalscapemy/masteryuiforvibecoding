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

/** periskop mencari bot berbentuk tetingkap pelayar. */
export const U0703PeriscopeLookup: React.FC = () => { const t = useT(); const a = wave(t, 1) * 0.85, px = 900, c = Math.sin(a), K = '#2b2a3a', P = '#fdf3dc'; const bx = [330, 620, 1230, 1540, 1770]; const look = px + Math.tan(a) * 700; const wl = (y: N, am: N, k: N, o: N) => `M-20 1100V${y}` + ra(49, (i) => `L${i * 41 - 20} ${y + Math.sin(TAU * (i / 12 + k * t + o)) * am}`).join('') + 'V1100Z';
  return <><Sv bg="#bfe3dc"><path d="M0 0H1920V560H0Z" fill="#d9efe4" /><circle cx={1480} cy={250} r={130} fill="#f2604a" /><circle cx={1480} cy={250} r={170} fill="none" stroke="#f2604a" strokeWidth={8} strokeDasharray="6 22" />{ra(4, (i) => <g key={i} transform={`translate(${md(i * 0.28 + t) * 2500 - 300} ${120 + i * 80})`}><path d="M-120 0Q-100 -50 -40 -40Q-10 -90 50 -60Q110 -70 120 0Z" fill={P} /><path d="M-90 20H60M-30 38H110" stroke={P} strokeWidth={9} strokeLinecap="round" /></g>)}
    <path d={wl(560, 5, 2, 0)} fill="#5fb5ae" />
    {bx.map((x, i) => { const on = Math.exp(-(((look - x) / 110) ** 2)), y = 560 + wave(t, 2, i * 0.21) * 7; return <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.21 + 0.25) * 3}) scale(${1 + on * 0.16})`}><path d="M0 -20V-60" stroke={K} strokeWidth={9} /><Wn y={-128} w={190} h={136} v={i % 4} c={P} b={on > 0.4 ? '#ffc94a' : '#d9cfb0'} p={['#f2604a', '#3f8f96', '#ffc94a']} st={K} sw={8} /><path d="M-112 -24H112L80 26H-80Z" fill={['#f2604a', '#3f8f96', '#ffc94a', '#7a5f9a', '#f2604a'][i]} stroke={K} strokeWidth={8} strokeLinejoin="round" />{on > 0.35 && <g opacity={on}><path d="M0 -290V-246M-16 -262L0 -240L16 -262" stroke="#f2604a" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${wave(t, 8) * 7})`} /></g>}</g>; })}
    <path d={wl(590, 8, 2, 0.3)} fill="#3f9a9a" /><path d={`M${px + c * 30} 470L${look - 210} 500V640L${px + c * 30} 540Z`} fill="#fff6c9" opacity={0} /><path d={pg([[px + c * 30, 436], [look - 130, 330], [look + 130, 330]])} fill="#fff6c9" opacity={0.35} />
    <g transform={`translate(0 ${wave(t, 2) * 9})`}><path d={`M${px - 42} 1100V500Q${px - 42} 400 ${px} 400T${px + 42} 500V1100Z`} fill="#f2c44a" stroke={K} strokeWidth={11} /><path d={`M${px + 14} 1090V470`} stroke="#c9932a" strokeWidth={22} /><rect x={px - 58} y={690} width={116} height={34} rx={9} fill="#f2604a" stroke={K} strokeWidth={9} /><path d={`M${px - 20} 400V350H${px + 20}V400`} fill={K} /><g transform={`translate(${px + c * 46} 446)`}><rect x={-62} y={-52} width={124} height={104} rx={26} fill="#f2c44a" stroke={K} strokeWidth={11} /><ellipse cx={c * 16} rx={40 * Math.max(0.4, Math.cos(a))} ry={38} fill="#1f4a5c" stroke={K} strokeWidth={9} /><ellipse cx={c * 16 - 10} cy={-12} rx={11} ry={9} fill="#fff" /></g></g>
    <path d={wl(830, 11, 3, 0.1)} fill="#2b7c86" opacity={0.93} /><path d={wl(930, 11, 2, 0.5)} fill="#1f5f70" />{[0, 1].map((i) => { const q = md(t * 3 + i / 2); return <ellipse key={i} cx={px} cy={842} rx={60 + q * 190} ry={9 + q * 22} fill="none" stroke={P} strokeWidth={7} opacity={1 - q} />; })}{ra(12, (i) => <path key={i} d={`M${md(i * 0.137 + t) * 2100 - 90} ${640 + i * 36}q24 -12 48 0t48 0`} stroke={P} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} />)}
    {ra(3, (i) => { const x = 250 + i * 70 + wave(t, 1, i * 0.2) * 50, y = 360 - i * 40, f = wave(t, 5, i * 0.3) * 14; return <path key={i} d={`M${x - 34} ${y - f}Q${x - 12} ${y - 16} ${x} ${y}Q${x + 12} ${y - 16} ${x + 34} ${y - f}`} stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" />; })}
  </Sv><Gr a={0.15} s={2.2} n={36000} /></>; };
