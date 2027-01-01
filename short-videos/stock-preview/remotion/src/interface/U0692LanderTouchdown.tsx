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

/** pendarat bulan menurunkan tetingkap app. */
export const U0692LanderTouchdown: React.FC = () => { const t = md(useT() + 0.58); const d = hold(t, 0.06, 0.4, 0.78, 0.98), y = lp(250, 596, d), sq = pulse(t, 0.42, 0.025) * 16, th = cl(Math.sin(Math.PI * cl((t - 0.02) / 0.4)) * 3) + cl(Math.sin(Math.PI * cl((t - 0.76) / 0.22)) * 3), K = '#2b2140', w = hold(t, 0.46, 0.58, 0.68, 0.76), du = cl((t - 0.26) / 0.3), dv = cl((t - 0.77) / 0.2);
  return <><Sv><defs><LG id="s" c={['#1f1638', '#4a2f6b', '#8a5a8a']} /><LG id="m" c={['#cfc2d6', '#8f80a3']} /><LG id="f" c={['#fff3b8', '#ff9a3c', '#ff6a3c00']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(80, (i) => <path key={i} d="M0 -7L1.6 -1.6L7 0L1.6 1.6L0 7L-1.6 1.6L-7 0L-1.6 -1.6Z" fill="#ffe9c9" opacity={0.3 + 0.6 * Math.abs(wave(t, 1 + i % 3, i * 0.17))} transform={`translate(${i * 173 % 1920} ${i * 89 % 680}) scale(${0.5 + i % 3 * 0.4})`} />)}
    <g transform="translate(430 270)"><circle r={150} fill="#ff9a5c" /><path d="M-148 -24Q0 20 148 -24V20Q0 66 -148 20Z" fill="#ffc98a" opacity={0.8} /><path d="M-126 80Q0 110 126 80Q60 150 0 150T-126 80Z" fill="#d9683f" /><ellipse rx={250} ry={46} fill="none" stroke="#ffe2b8" strokeWidth={15} transform="rotate(-14)" strokeDasharray="560 200" strokeDashoffset={-390} /></g>
    <path d="M0 830Q300 770 640 820T1240 800T1920 830V1080H0Z" fill="#6f5f8a" /><path d="M0 900Q480 850 960 880T1920 870V1080H0Z" fill="url(#m)" />{[[260, 970, 120], [620, 1010, 70], [1560, 990, 150], [1790, 930, 60], [900, 1040, 90]].map(([x, yy, r], i) => <g key={i}><ellipse cx={x} cy={yy} rx={r} ry={r * 0.24} fill="#75678c" /><path d={`M${x - r} ${yy}a${r} ${r * 0.24} 0 0 0 ${r * 2} 0a${r} ${r * 0.18} 0 0 1 ${-r * 2} 0Z`} fill="#e3d9ea" /></g>)}
    <ellipse cx={1150} cy={915} rx={lp(90, 240, d)} ry={lp(8, 20, d)} fill="#3b2f55" opacity={0.25 + d * 0.3} />
    {[du, dv].map((q, z) => q > 0 && q < 1 && ra(20, (i) => { const s = i % 2 ? 1 : -1, k = cl(q * 1.3 - (i % 5) * 0.05); return k > 0 && <circle key={z + '-' + i} cx={1150 + s * (60 + k * (160 + i * 31 % 420))} cy={896 - Math.sin(k * 2.6) * (16 + i * 17 % 70)} r={(20 + i % 4 * 12) * Math.sin(Math.PI * k)} fill={i % 3 ? '#e3d9ea' : '#b3a4c6'} />; }))}
    <g transform={`translate(${1150 + wave(t, 3) * 5 * (1 - d)} ${y + sq}) rotate(${wave(t, 2) * 2 * (1 - d)})`}>{th > 0.02 && <path d={`M-36 160Q${-60} ${200 + th * 40} 0 ${200 + th * (90 + wave(t, 31) * 20)}Q60 ${200 + th * 40} 36 160Z`} fill="url(#f)" opacity={th} />}
      {[1, -1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d={`M90 90L220 ${300 - sq}M90 140L220 ${300 - sq}M50 150L190 ${250 - sq * 0.6}`} stroke={K} strokeWidth={11} /><path d={`M176 ${306 - sq}H266`} stroke="#ffc98a" strokeWidth={17} strokeLinecap="round" /><rect x={92} y={-20} width={54} height={80} rx={8} fill="#5a7fb0" stroke={K} strokeWidth={8} /><path d="M100 6h38M100 32h38" stroke={K} strokeWidth={5} /></g>)}
      <path d="M-120 70H120L96 160H-96Z" fill="#ffb24a" stroke={K} strokeWidth={10} strokeLinejoin="round" />{ra(5, (i) => <path key={i} d={`M${-88 + i * 44} 74L${-72 + i * 36} 156`} stroke={K} strokeWidth={5} />)}<path d="M-44 160L-30 184H30L44 160Z" fill={K} /><path d="M-100 70C-112 -40 -60 -110 0 -110S112 -40 100 70Z" fill="#f4ead8" stroke={K} strokeWidth={10} /><circle cy={-14} r={42} fill="#5fb0c9" stroke={K} strokeWidth={10} /><path d="M-20 -24a26 26 0 0 1 20 -16" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M0 -110V-176M-34 -160Q0 -206 34 -160" stroke={K} strokeWidth={8} fill="none" /><circle cy={-180} r={10} fill={wave(t, 6) > 0 ? '#ff6a4a' : '#7a2f3a'} /></g>
    {w > 0.01 && <g transform={`translate(${lp(1150, 1560, w)} ${lp(760, 800, w) - Math.sin(Math.PI * w) * 120}) scale(${w})`}><path d="M0 70V120M-50 120H50" stroke={K} strokeWidth={12} strokeLinecap="round" /><Wn w={300} h={200} v={0} c="#f4ead8" b="#ffc98a" p={['#ff6a4a', '#5fb0c9', '#ffb24a']} st={K} sw={10} /></g>}
  </Sv><Gr a={0.13} s={2.2} n={34000} /></>; };
