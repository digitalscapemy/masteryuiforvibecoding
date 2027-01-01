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

/** penunjuk angin atas bangsal berpusing ke arah laman menyala. */
export const U0701WindVaneRouting: React.FC = () => { const t = useT(); const a = wave(t, 1) * 0.9 + wave(t, 2, 0.1) * 0.25, c = Math.cos(a), g = Math.pow(Math.max(0, Math.cos(a - 0.55)), 14), g2 = Math.pow(Math.max(0, Math.cos(a + 0.75)), 14); const K = '#3b2a35';
  const Vil: React.FC<{x: N; y: N; s: N; on: N; v: N}> = ({x, y, s, on, v}) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={260} cy={-90} fill="url(#g)" opacity={on} /><path d="M-90 0V60M90 0V60" stroke={K} strokeWidth={14} /><Wn y={-90} w={300} h={200} v={v} c={mx('#d9d2c0', '#fffdf2', on)} b={mx('#b5ab98', '#ffd98a', on)} st={K} sw={10} /></g>;
  return <><Sv><defs><LG id="s" c={['#6fb7e0', '#c3e6ee', '#fdf0cf']} /><RG id="g" c="#ffe07a" a={0.95} m="#fff" /><LG id="h1" c={['#8fc46a', '#5f9a4f']} /><LG id="h2" c={['#6aa84f', '#3f7a3f']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(5, (i) => <path key={i} d={cd(300 + i * 30, 84, 6, i + 2)} fill="#fff" opacity={0.9} transform={`translate(${md(i * 0.22 + t) * 2600 - 340} ${150 + i * 74})`} />)}{ra(4, (i) => <path key={i} d={`M${md(i * 0.29 + t * 2) * 2600 - 500} ${240 + i * 90}h220q40 0 40 -26t-36 -24`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />)}
    <path d="M0 760Q420 600 900 720T1920 640V1080H0Z" fill="#b5d98a" /><Vil x={1660} y={630} s={0.72} on={g} v={0} /><path d="M0 860Q600 690 1200 800T1920 740V1080H0Z" fill="url(#h1)" /><Vil x={370} y={740} s={0.66} on={g2} v={2} />
    {ra(9, (i) => { const x = [90, 190, 560, 640, 1250, 1340, 1500, 1820, 1880][i], y = [800, 790, 800, 810, 800, 806, 790, 760, 770][i]; return <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, x / 1900) * 3})`}><path d="M0 0V-60" stroke={K} strokeWidth={9} /><circle cy={-92} r={44} fill={i % 2 ? '#4f8f45' : '#5fa34f'} /><circle cx={-12} cy={-104} r={20} fill="#8fc46a" opacity={0.6} /></g>; })}
    <path d="M0 960Q700 850 1920 930V1080H0Z" fill="url(#h2)" /><path d="M700 1090V790L960 640L1220 790V1090Z" fill="#c2473a" /><path d="M660 806L960 620L1260 806L1236 836L960 668L684 836Z" fill="#7a2f33" /><path d="M880 1090V910H1040V1090M880 910L1040 1090M1040 910L880 1090" stroke="#fbeed3" strokeWidth={11} fill="#a63a30" /><rect x={914} y={750} width={92} height={76} fill="#fbeed3" /><path d="M960 750v76M914 788h92" stroke="#7a2f33" strokeWidth={8} />
    <path d="M960 640V260" stroke={K} strokeWidth={15} /><path d="M930 640H990L976 600H944Z" fill={K} /><g stroke={K} strokeWidth={9} strokeLinecap="round"><path d={`M${960 - 110} 470H${960 + 110}`} /><path d="M902 444L1018 496" /></g>{[[-120, 470], [120, 470], [-66, 440], [66, 500]].map(([x, y], i) => <circle key={i} cx={960 + x} cy={y} r={15} fill="#e0a93c" stroke={K} strokeWidth={6} />)}
    <g transform={`translate(960 330)`}><g transform={`scale(${c} 1)`}><path d="M-240 0H230" stroke={K} strokeWidth={15} /><path d="M210 -50L320 0L210 50Z" fill="#e0a93c" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M-240 0L-310 -56V56Z" fill="#e0a93c" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M-220 0L-270 -40V40Z" fill={K} /></g><circle r={24} fill="#e0a93c" stroke={K} strokeWidth={9} /></g><circle cx={960} cy={252} r={22} fill="#e0a93c" stroke={K} strokeWidth={9} />
    {ra(36, (i) => { const x = i * 56, s = wave(t, 2, x / 1400) * 10; return <path key={i} d={`M${x} 1090Q${x + 4} 1050 ${x + 8 + s} ${1016 - i * 37 % 30}`} stroke={i % 2 ? '#2f6a35' : '#8fc46a'} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
  </Sv><Gr a={0.1} s={2} /></>; };
