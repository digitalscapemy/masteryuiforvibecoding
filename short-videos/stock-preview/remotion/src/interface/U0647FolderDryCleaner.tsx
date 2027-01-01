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

/** folder bergantung pada rel penghantar kedai dobi. */
export const U0647FolderDryCleaner: React.FC = () => { const t = useT(); const G = '#d9b25f', n = 16; return <><Sv><defs><LG id="s" c={['#0e4f42', '#0a352e']} /><LG id="g" c={['#f6dc97', '#b98a36']} /><LG id="fl" c={['#14302b', '#0a1c19']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(13, (i) => <g key={i} transform={`translate(${i * 160} 0)`}><path d="M0 1080V330A80 80 0 0 1 160 330V1080" fill="none" stroke={G} strokeOpacity={0.28} strokeWidth={5} /><path d="M26 1080V340A54 54 0 0 1 134 340V1080" fill="none" stroke={G} strokeOpacity={0.14} strokeWidth={4} /></g>)}<rect y={900} width={W} height={180} fill="url(#fl)" /><rect y={894} width={W} height={8} fill={G} />
    {[620, 1560].map((x) => <g key={x}><path d={`M${x} 0V60`} stroke={G} strokeWidth={7} /></g>)}
    <path d="M-20 200H1940" stroke="#5f4a1c" strokeWidth={26} /><path d="M-20 194H1940" stroke="url(#g)" strokeWidth={22} />{ra(60, (i) => <rect key={i} x={md(i / 60 + t * 4 / 60 * 15 / 3, 1) * 2100 - 90} y={188} width={16} height={12} rx={4} fill="#5f4a1c" />)}
    {ra(n, (i) => { const q = md(i / n + t * 4 / n), x = -160 + q * 3000, pick = Math.exp(-(((x - 1290) / 120) ** 2)), sw = wave(t, 4, i * 0.25) * 3, c = ['#e9d9b0', '#c8564a', '#2f8f7a', '#e0a94b', '#7fb7a6'][i % 4]; return <g key={i} transform={`translate(${x} 206) rotate(${sw})`}><path d="M0 0q16 4 12 18q-4 12 -12 16L-74 78H74L0 34" stroke="url(#g)" strokeWidth={8} fill="none" strokeLinejoin="round" /><g transform={`translate(0 ${80 + pick * 26}) scale(${1 + pick * 0.1})`}><path d="M-98 30V-2a12 12 0 0 1 12 -12H-36L-18 10H86a12 12 0 0 1 12 12V330a12 12 0 0 1 -12 12H-86a12 12 0 0 1 -12 -12Z" fill={mx(c, '#0a1c19', 0.3)} /><rect x={-82} y={22} width={164} height={240} fill="#fff8e6" />{ra(5, (k) => <rect key={k} x={-64} y={38 + k * 9} width={120 - k * 14} height={4} fill={c} />)}<path d="M-98 70H98V330a12 12 0 0 1 -12 12H-86a12 12 0 0 1 -12 -12Z" fill={c} /><path d="M0 300l-34 -40h22v-42h24v42h22Z" fill="#fff8e6" opacity={0.9} transform="rotate(180 0 250)" /><path d={`M-112 0L-118 372H118L112 0`} fill="#eafff8" opacity={0.17} /><path d="M-70 20L-84 350M58 20L40 330" stroke="#fff" strokeWidth={6} opacity={0.35} /></g></g>; })}
    <path d="M1060 90H1520V140H1060Z" fill="url(#g)" opacity={0} />
    <g transform="translate(330 900)"><path d="M-330 0V-150H220L190 0Z" fill="#123f36" stroke={G} strokeWidth={6} />{ra(9, (i) => <path key={i} d={`M${-290 + i * 54} -130V-16`} stroke={G} strokeWidth={4} opacity={0.6} />)}<rect x={-340} y={-172} width={580} height={24} rx={6} fill="url(#g)" /><g transform="translate(90 -172)"><path d="M-44 0A44 44 0 0 1 44 0Z" fill="url(#g)" transform={`scale(1 ${1 - 0.16 * pulse(md(t * 4), 0.5, 0.06)})`} /><rect x={-54} y={-6} width={108} height={10} fill="#b98a36" /><circle cy={-50 + 6 * pulse(md(t * 4), 0.5, 0.06)} r={8} fill="#f6dc97" /></g></g>
  </Sv><Gr a={0.06} /></>; };
