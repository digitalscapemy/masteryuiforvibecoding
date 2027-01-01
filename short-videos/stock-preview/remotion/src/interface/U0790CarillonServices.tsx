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

/** menara loceng dengan setiap loceng berirama sendiri. */
export const U0790CarillonServices: React.FC = () => { const t = useT(); const cx = 1260, G = '#e3b04b', K = '#12100f'; const bl = [[-150, 330, 1, 0.9], [150, 330, 2, 0.9], [-190, 560, 2, 1.1], [0, 540, 1, 1.35], [190, 560, 3, 1.1]]; return <><Sv><defs><LG id="s" c={['#1b1512', '#3a1512', '#7a1f18']} /><LG id="g" c={['#fff0bd', '#e3b04b', '#8f6420']} /><LG id="gh" c={['#8f6420', '#fff0bd', '#e3b04b', '#6f4a14']} h o={[0, 0.3, 0.65, 1]} /><RG id="gl" c="#ffcf6a" a={0.5} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(30, (i) => { const a = -Math.PI + i / 30 * TAU + (i % 2 ? 0 : 0), b = a + TAU / 60; return <path key={i} d={pg([[cx, 460], [cx + Math.cos(a) * 2000, 460 + Math.sin(a) * 2000], [cx + Math.cos(b) * 2000, 460 + Math.sin(b) * 2000]])} fill={G} opacity={0.07 + 0.05 * wave(t, 1, i * 0.2)} />; })}<circle cx={cx} cy={460} r={560} fill="url(#gl)" />
    {bl.map(([x, y, f], i) => ra(2, (k) => { const q = md(t * f * 2 + k / 2 + i * 0.13); return <circle key={i + '-' + k} cx={cx + x} cy={y} r={90 + q * 420} fill="none" stroke={G} strokeWidth={5 * (1 - q) + 1} opacity={Math.sin(Math.PI * q) * 0.35} />; }))}
    {ra(9, (i) => { const x = -40 + i * 130, h = 90 + (i * 67) % 170; return <g key={i}><path d={`M${x} 1100V${940 - h}h40v-30h50v30h30V1100Z`} fill={K} /><path d={`M${x + 12} ${960 - h}V1100M${x + 60} ${940 - h}V1100`} stroke={G} strokeWidth={3} opacity={0.5} /></g>; })}
    <path d={`M${cx - 400} 1100V900H${cx - 330}V200H${cx - 280}V150H${cx - 210}V100H${cx - 110}V50H${cx - 40}V-20H${cx + 40}V50H${cx + 110}V100H${cx + 210}V150H${cx + 280}V200H${cx + 330}V900H${cx + 400}V1100Z`} fill={K} stroke="url(#g)" strokeWidth={9} /><path d={`M${cx - 290} 720V420Q${cx - 290} 180 ${cx} 180T${cx + 290} 420V720Z`} fill="#2b100d" stroke="url(#g)" strokeWidth={11} /><path d={`M${cx - 262} 712V424Q${cx - 262} 208 ${cx} 208T${cx + 262} 424V712`} fill="none" stroke={G} strokeWidth={3} />{ra(13, (i) => { const a = Math.PI + (i + 0.5) / 13 * Math.PI; return <path key={i} d={`M${cx + Math.cos(a) * 300} ${420 + Math.sin(a) * 250}L${cx + Math.cos(a) * 326} ${420 + Math.sin(a) * 276}`} stroke={G} strokeWidth={6} />; })}
    <path d={`M${cx - 262} 262H${cx + 262}M${cx - 280} 462H${cx + 280}`} stroke="url(#gh)" strokeWidth={17} />{bl.map(([x, y, f, s], i) => { const py = i < 2 ? 262 : 462, a = wave(t, f * 2, i * 0.13) * 21, cl2 = wave(t, f * 2, i * 0.13 - 0.08) * 26; return <g key={i} transform={`translate(${cx + x} ${py}) rotate(${a}) scale(${s})`}><rect x={-26} y={-12} width={52} height={24} rx={5} fill="url(#gh)" /><path d="M0 10V26" stroke={G} strokeWidth={11} /><g transform={`translate(0 30) rotate(${cl2 - a * 0.6})`}><path d="M0 0V104" stroke="#6f4a14" strokeWidth={7} /><circle cy={110} r={13} fill="#c9432e" stroke="#fff0bd" strokeWidth={3} /></g><path d="M0 22C-38 22 -40 62 -44 90Q-48 112 -66 124H66Q48 112 44 90C40 62 38 22 0 22Z" fill="url(#gh)" stroke="#3a2408" strokeWidth={4} /><path d="M-50 104H50M-40 72H40" stroke="#6f4a14" strokeWidth={4} /><path d="M-22 40Q-28 64 -30 96" stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" fill="none" /></g>; })}
    <path d={`M${cx - 330} 742H${cx + 330}M${cx - 330} 766H${cx + 330}`} stroke="url(#gh)" strokeWidth={9} />{ra(9, (i) => <g key={i}><path d={`M${cx - 272 + i * 68} 1080V820L${cx - 272 + i * 68 + 0} 800`} stroke={G} strokeWidth={6} /><path d={`M${cx - 300 + i * 68} 830L${cx - 272 + i * 68} 796L${cx - 244 + i * 68} 830`} stroke={G} strokeWidth={5} fill="none" /></g>)}{[-1, 1].map((s) => ra(5, (i) => <rect key={s + '-' + i} x={cx + s * 308 - 9} y={250 + i * 90} width={18} height={56} fill="#ffcf6a" opacity={0.55 + 0.45 * wave(t, 2, i * 0.2 + s * 0.1)} />))}
  </Sv><Gr a={0.09} /></>; };
