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

/** teleskop mencari bintang berbentuk tetingkap. */
export const U0747ObservatoryFinder: React.FC = () => { const t = useT(); const TG = [[330, 210], [760, 130], [1150, 250]], sg = t * 3, k = Math.floor(sg), f = sg - k, a = TG[k], b = TG[(k + 1) % 3], m = es(f / 0.42), lk = hold(f, 0.42, 0.54, 0.9, 1); const P = [lp(a[0], b[0], m), lp(a[1], b[1], m)], c = [1440, 700], an = Math.atan2(P[1] - c[1], P[0] - c[0]); const G = '#e0b455';
  return <><Sv><defs><LG id="s" c={['#07102e', '#0f2358', '#1f3f86', '#3f5fa0']} /><LG id="g" c={['#fff0b8', '#d9a441', '#8a6118']} /><linearGradient id="bm" x1="0" x2="1"><stop stopColor="#ffe9a8" stopOpacity=".7" /><stop offset="1" stopColor="#ffe9a8" stopOpacity=".05" /></linearGradient><RG id="gl" c="#ffd76a" m="#fff" a={0.9} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(15, (i) => <path key={i} d={pg([[1440, 960], [1440 + Math.cos(Math.PI + (i + 0.5) / 15 * Math.PI) * 2200, 960 + Math.sin(Math.PI + (i + 0.5) / 15 * Math.PI) * 2200], [1440 + Math.cos(Math.PI + (i + 1) / 15 * Math.PI) * 2200, 960 + Math.sin(Math.PI + (i + 1) / 15 * Math.PI) * 2200]])} fill="#8fb0e6" opacity={0.06} />)}{ra(5, (i) => <path key={i} d={`M${1440 - 560 - i * 170} 960A${560 + i * 170} ${560 + i * 170} 0 0 1 ${1440 + 560 + i * 170} 960`} stroke={G} strokeOpacity={0.3} strokeWidth={3} fill="none" />)}
    {ra(70, (i) => <path key={i} d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z" fill="#fff3cf" opacity={0.3 + 0.6 * Math.abs(wave(t, 1 + i % 3, i * 0.17))} transform={`translate(${md(i * 0.7548) * W} ${md(i * 0.5698) * 720}) scale(${0.5 + i % 4 * 0.3})`} />)}
    <g transform={`translate(${c[0]} ${c[1]}) rotate(${an * 180 / Math.PI})`}><path d={`M330 -20L${Math.hypot(P[0] - c[0], P[1] - c[1])} ${-90}V90L330 20Z`} fill="url(#bm)" opacity={0.28 + lk * 0.35} /></g>
    {TG.map(([x, y], i) => { const o = i === (k + 1) % 3 ? lk : 0; return <g key={i} transform={`translate(${x} ${y}) scale(${1 + o * 0.5})`}><circle r={130} fill="url(#gl)" opacity={0.2 + o * 0.7} /><Wn w={150} h={106} v={i} c={mx('#4f6aa8', '#fff8e0', o)} b={mx('#6f88c0', '#e0b455', o)} p={['#d9583f', '#2f6fb0', '#e0b455']} st={mx('#8fa8dc', '#fff0b8', o)} sw={5} />{o > 0.1 && ra(8, (q) => <path key={q} d="M0 -104V-132" stroke="#fff0b8" strokeWidth={6} strokeLinecap="round" opacity={o} transform={`rotate(${q * 45 + t * 90})`} />)}</g>; })}
    <path d="M0 980Q400 860 820 940T1920 900V1080H0Z" fill="#0a1a42" /><path d="M0 1030Q600 940 1920 1000V1080H0Z" fill="#050d26" />
    <path d="M1080 960H1800V780H1080Z" fill="#12265c" stroke={G} strokeWidth={6} />{ra(9, (i) => <path key={i} d={`M${1120 + i * 80} 960V820a30 30 0 0 1 60 0V960`} fill={i % 2 ? '#1a3474' : '#ffdf96'} stroke={G} strokeWidth={4} opacity={i % 2 ? 1 : 0.9} transform="scale(1)" />)}<path d="M1060 780H1820V752H1060Z" fill="url(#g)" /><path d="M1100 752A340 340 0 0 1 1780 752Z" fill="#1f3f86" stroke={G} strokeWidth={7} />{ra(5, (i) => <path key={i} d={`M1440 412Q${1160 + i * 140} 520 ${1168 + i * 136} 752`} stroke={G} strokeWidth={4} fill="none" opacity={0.6} />)}
    <g transform={`translate(${c[0]} ${c[1]}) rotate(${an * 180 / Math.PI})`}><path d="M40 -74H420V74H40Z" fill="#07102e" /><rect x={-70} y={-46} width={250} height={92} rx={12} fill="url(#g)" stroke="#5a3f0e" strokeWidth={5} /><rect x={150} y={-58} width={220} height={116} rx={12} fill="url(#g)" stroke="#5a3f0e" strokeWidth={5} /><rect x={344} y={-70} width={44} height={140} rx={10} fill="url(#g)" stroke="#5a3f0e" strokeWidth={5} /><rect x={-118} y={-28} width={52} height={56} rx={8} fill="url(#g)" stroke="#5a3f0e" strokeWidth={5} /><path d="M10 -46V46M190 -58V58" stroke="#5a3f0e" strokeWidth={5} /></g><path d="M1400 752L1424 690H1456L1480 752Z" fill="url(#g)" stroke="#5a3f0e" strokeWidth={5} /><circle cx={1440} cy={700} r={30} fill="url(#g)" stroke="#5a3f0e" strokeWidth={6} />
    <path d="M30 30H1890V1050H30Z" fill="none" stroke={G} strokeWidth={6} /><path d="M48 48H1872V1032H48Z" fill="none" stroke={G} strokeWidth={2.5} />
  </Sv><Gr a={0.08} /></>; };
