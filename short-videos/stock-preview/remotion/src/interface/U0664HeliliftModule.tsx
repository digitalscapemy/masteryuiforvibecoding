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

/** helikopter kren menurunkan modul pelayan ke bumbung. */
export const U0664HeliliftModule: React.FC = () => { const t = useT(); const d = 0.5 - 0.5 * Math.cos(TAU * t), hx = 1200 + wave(t, 1, 0.3) * 14, hy = 300 + wave(t, 2) * 9, L = lp(200, 372, d), sw = wave(t, 3) * 2 * (1 - d * 0.8); const rt = Math.abs(Math.cos(TAU * t * 25)) * 330 + 40;
  const Bd: React.FC<{x: N; y: N; w: N; h: N; c: string; n: N}> = ({x, y, w, h, c, n}) => <g><path d={pg([[x, y], [x + w * 0.6, y + 26], [x + w * 0.6, 1100], [x, 1100]])} fill={c} /><path d={pg([[x + w * 0.6, y + 26], [x + w, y], [x + w, 1100], [x + w * 0.6, 1100]])} fill={mx(c, '#2b1f4a', 0.35)} /><path d={pg([[x, y], [x + w * 0.4, y - 22], [x + w, y], [x + w * 0.6, y + 26]])} fill={mx(c, '#ffffff', 0.35)} />{ra(Math.floor(h / 44), (j) => ra(3, (i) => <path key={i + '-' + j} d={pg([[x + w * (0.08 + i * 0.17), y + 46 + j * 44 + i * 5], [x + w * (0.19 + i * 0.17), y + 50 + j * 44 + i * 5], [x + w * (0.19 + i * 0.17), y + 70 + j * 44 + i * 5], [x + w * (0.08 + i * 0.17), y + 66 + j * 44 + i * 5]])} fill={(i * 5 + j * 3 + n) % 4 ? mx(c, '#2b1f4a', 0.25) : '#ffe3a8'} />))}</g>;
  return <><Sv><defs><LG id="s" c={['#5f6fb8', '#e59ab0', '#ffc9a8', '#ffe5c8']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(9, (i) => <path key={i} d={pg([[i * 260 - 200, 900], [i * 260 - 20, 560 - i * 47 % 120], [i * 260 + 200, 900]])} fill={i % 2 ? '#c98fb4' : '#b983ad'} />)}{ra(5, (i) => { const x = md(i * 0.21 + t) * 2400 - 250, y = 130 + i * 62; return <g key={i} transform={`translate(${x} ${y})`}><path d="M-110 20L-60 -24L0 -10L30 -40L110 20Z" fill="#fff" opacity={0.75} /><path d="M0 -10L30 -40L110 20H40Z" fill="#f2c9d3" opacity={0.8} /></g>; })}
    {ra(11, (i) => <Bd key={i} x={i * 190 - 80} y={650 + (i * 83 % 190)} w={170} h={440} c={['#9a86c4', '#7f9cc9', '#c48fb0'][i % 3]} n={i} />)}<Bd x={260} y={730} w={300} h={380} c="#5fa3b8" n={2} /><Bd x={1610} y={690} w={260} h={400} c="#e0967f" n={1} />
    <path d="M880 850L1140 800L1520 850L1230 920Z" fill="#8fd0cf" /><path d="M880 850L1230 920V1100H880Z" fill="#4d97a3" /><path d="M1230 920L1520 850V1100H1230Z" fill="#346e80" /><path d="M1000 850L1150 824L1400 852L1236 890Z" fill="none" stroke="#fff" strokeWidth={6} /><g transform="translate(960 846)"><path d="M0 0V-70L44 -80V-8Z" fill="#dfeeee" /><path d="M0 -70L-26 -76L18 -86L44 -80Z" fill="#fff" /><path d="M0 0V-70L-26 -76V-6Z" fill="#a9c6c9" /></g>{ra(5, (i) => <path key={i} d={pg([[905 + i * 62, 880 + i * 12], [940 + i * 62, 887 + i * 12], [940 + i * 62, 1100], [905 + i * 62, 1100]])} fill="#6fb6bf" opacity={0.6} />)}
    <ellipse cx={1200} cy={858} rx={120} ry={18} fill="#16384a" opacity={0.15 + d * 0.35} />
    <g transform={`translate(${hx} ${hy + 50}) rotate(${sw})`}><path d={`M0 0L-76 ${L}M0 0L76 ${L}M0 0L0 ${L - 12}`} stroke="#2b2748" strokeWidth={4} /><path d={pg([[-90, L], [-20, L + 18], [-20, L + 146], [-90, L + 124]])} fill="#3f4a86" /><path d={pg([[-20, L + 18], [90, L], [90, L + 124], [-20, L + 146]])} fill="#2b3468" /><path d={pg([[-90, L], [20, L - 16], [90, L], [-20, L + 18]])} fill="#7f8fd6" />{ra(5, (i) => <g key={i}><path d={pg([[-10, L + 30 + i * 23], [80, L + 15 + i * 21], [80, L + 29 + i * 21], [-10, L + 45 + i * 23]])} fill="#5564ad" /><circle cx={66} cy={L + 24 + i * 21} r={4.5} fill={wave(t, 5, i * 0.23) > 0 ? '#6fffc9' : '#ffcf5a'} /></g>)}</g>
    <g transform={`translate(${hx} ${hy}) rotate(${wave(t, 1) * 2})`}><path d="M90 -20L430 -58L430 -34L100 40Z" fill="#c8503f" /><path d="M90 -20L430 -58L420 -46L96 4Z" fill="#ff8a6b" /><path d="M420 -46L470 -130L486 -124L446 -34Z" fill="#a33b33" /><g transform="translate(470 -96)"><path d="M0 -50V50" stroke="#2b2748" strokeWidth={8} transform={`rotate(${t * 360 * 15})`} /></g><path d="M-190 0L-130 -62L60 -70L110 -14L80 52L-120 56Z" fill="#ff8a6b" /><path d="M-190 0L-120 56L80 52L20 10Z" fill="#d85f48" /><path d="M-190 0L-130 -62L-50 -66L-60 4L-120 10Z" fill="#bfe8f2" /><path d="M-130 -62L-50 -66L-60 4Z" fill="#e6fbff" /><path d="M-36 -48L40 -50L50 -4L-40 0Z" fill="#8fc4d6" /><path d="M-10 -68L-4 -104H14L20 -70Z" fill="#7a2f33" /><path d={`M${-rt} -106H${rt}`} stroke="#2b2748" strokeWidth={9} strokeLinecap="round" opacity={0.85} /><ellipse cy={-106} rx={370} ry={9} fill="#2b2748" opacity={0.15} /><path d="M-120 92H80M-80 56L-90 92M50 54L60 92" stroke="#2b2748" strokeWidth={8} strokeLinecap="round" /></g>
  </Sv><Gr a={0.05} /></>; };
