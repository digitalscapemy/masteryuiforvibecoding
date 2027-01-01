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

/** tag harga gantung tanpa tulisan pada rel. */
export const U0728DomainSwingTags: React.FC = () => { const t = useT(); const TG: [N, N, N, string, N][] = [[640, 300, 1, '#f4ead8', 0], [900, 410, 1.15, '#3f6b57', 1], [1180, 280, 1, '#c98a5a', 2], [1440, 440, 1.2, '#f4ead8', 3], [1710, 310, 1, '#2f4a42', 1]]; return <><Sv><defs><LG id="s" c={['#efe2cc', '#d9c3a0']} /><LG id="r" c={['#fff0c0', '#c9973f', '#7a5418']} /><RG id="l" c="#fffaf0" a={0.95} /><RG id="v" c="#8a6a3c" a={0.0} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(9, (i) => <rect key={i} x={i * 230 + 20} y={-10} width={190} height={1100} fill="none" stroke="#c9b088" strokeWidth={3} opacity={0.5} />)}<ellipse cx={500} cy={280} rx={900} ry={620} fill="url(#l)" opacity={0.8} />
    <path d="M360 100H1960" stroke="#5a4020" strokeOpacity={0.25} strokeWidth={22} transform="translate(0 44)" /><path d="M360 100H1960" stroke="url(#r)" strokeWidth={1} /><rect x={350} y={88} width={1600} height={24} rx={12} fill="url(#r)" /><circle cx={352} cy={100} r={24} fill="url(#r)" stroke="#7a5418" strokeWidth={3} />{[520, 1060, 1600].map((x) => <rect key={x} x={x} y={-10} width={12} height={104} fill="url(#r)" />)}
    {TG.map(([x, l, s, c, v], i) => { const a = wave(t, 2, i * 0.19) * 7 + wave(t, 3, i * 0.4) * 2, tw = Math.cos(wave(t, 1, i * 0.23) * 0.75), lt = c === '#f4ead8', ink = lt ? '#3f6b57' : '#f4ead8'; return <g key={i}><g transform={`translate(${x + 30} 140) rotate(${a})`} opacity={0.2}><path d={`M0 0V${l - 70}`} stroke="#5a4020" strokeWidth={6} /><g transform={`translate(0 ${l - 70}) scale(${s * tw} ${s})`}><path d="M-54 0H54L100 56V330Q100 346 84 346H-84Q-100 346 -100 330V56Z" fill="#5a4020" /></g></g><g transform={`translate(${x} 100) rotate(${a})`}><circle r={22} fill="none" stroke="#7a5418" strokeWidth={8} /><path d={`M-3 20Q-${14} ${l * 0.5} 0 ${l - 50}M3 20Q14 ${l * 0.5} 0 ${l - 50}`} stroke="#8a6a3c" strokeWidth={4.5} fill="none" /><g transform={`translate(0 ${l - 70}) scale(${s * tw} ${s})`}><path d="M-54 0H54L100 56V330Q100 346 84 346H-84Q-100 346 -100 330V56Z" fill={mx(c, '#1a120a', 0.3)} transform="translate(5 6)" /><path d="M-54 0H54L100 56V330Q100 346 84 346H-84Q-100 346 -100 330V56Z" fill={c} /><path d="M-46 14H46L86 62V322Q86 332 76 332H-76Q-86 332 -86 322V62Z" fill="none" stroke={ink} strokeWidth={3} opacity={0.6} /><circle cy={38} r={17} fill="url(#r)" /><circle cy={38} r={9} fill="#5a4020" />
      <g transform="translate(0 150)">{v === 0 ? <Wn w={132} h={100} v={0} s={1} c={lt ? '#fff' : '#f4ead8'} b="#d9c3a0" p={['#c98a5a', '#3f6b57', '#e0b45a']} /> : v === 1 ? <g stroke={ink} strokeWidth={6} fill="none"><circle r={46} /><ellipse rx={19} ry={46} /><path d="M-46 0H46M-39 -24H39M-39 24H39" /></g> : v === 2 ? <g><rect x={-60} y={-22} width={120} height={44} rx={22} fill={ink} /><circle cx={-36} r={11} fill={c} /><rect x={-16} y={-6} width={60} height={12} rx={6} fill={c} /></g> : <path d="M0 -50L14 -16L50 -14L22 10L32 46L0 25L-32 46L-22 10L-50 -14L-14 -16Z" fill="#c98a5a" />}</g><rect x={-58} y={236} width={116} height={13} rx={6} fill={ink} opacity={0.85} /><rect x={-38} y={264} width={76} height={11} rx={5} fill={ink} opacity={0.45} /></g></g></g>; })}
  </Sv><Gr a={0.06} /></>; };
