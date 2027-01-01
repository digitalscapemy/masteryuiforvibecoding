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

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

/** forklift mengangkut palet app ke rak tinggi. */
export const U0700ForkliftPallets: React.FC = () => { const t = useT(); const go = hold(t, 0.06, 0.34, 0.66, 0.94), x = lp(330, 980, go), lift = hold(t, 0.34, 0.46, 0.56, 0.66), has = t < 0.505, fy = lp(0, -330, lift) + (t > 0.5 && t < 0.56 ? 14 : 0), v = Math.sin(TAU * t) ; const wr = (x - 330) / 60 * 180 / Math.PI; const C = ['#ffc62e', '#4fb0ff', '#ff7a5c', '#6fe0b0', '#c79bff']; const Pl: React.FC<{x: N; y: N; k: N}> = ({x, y, k}) => <g transform={`translate(${x} ${y})`}><rect x={-96} y={-16} width={192} height={16} fill="#b07a45" /><path d="M-90 -2H-64M-14 -2H14M64 -2H90" stroke="#7a5230" strokeWidth={14} />{ra(3, (i) => <Ap key={i} x={-62 + (i % 2) * 124 * (i < 2 ? 1 : 0) + (i === 2 ? 62 : 0)} y={i < 2 ? -74 : -176} s={1.02} k={k + i * 2} c={C[(k + i) % 5]} r={14} g="#14171f" />)}</g>;
  const nw = t > 0.9 ? seg(t, 0.9, 0.99) : 1;
  return <><Sv><defs><LG id="s" c={['#1a1e29', '#262c3b']} /><LG id="l" c={['#ffe9a8', '#ffe9a800']} /></defs><rect width={W} height={H} fill="url(#s)" />{[330, 960, 1590].map((q, i) => <g key={q}><path d={`M${q - 60} 90H${q + 60}L${q + 300} 940H${q - 300}Z`} fill="url(#l)" opacity={0.1 + 0.015 * wave(t, 3, i * 0.3)} /><path d={`M${q - 70} 92L${q - 40} 52H${q + 40}L${q + 70} 92Z`} fill="#3a4257" /><rect x={q - 60} y={88} width={120} height={10} fill="#fff3c8" /><path d={`M${q} 52V0`} stroke="#3a4257" strokeWidth={9} /></g>)}
    <rect y={930} width={W} height={150} fill="#12151d" /><path d="M0 1000H1920" stroke="#ffc62e" strokeWidth={9} strokeDasharray="60 40" opacity={0.7} />
    {[1270, 1530, 1790].map((q) => <path key={q} d={`M${q} 190V930`} stroke="#ff7a3c" strokeWidth={17} />)}<path d="M2050 190V930" stroke="#ff7a3c" strokeWidth={17} />{[290, 600, 920].map((y, r) => <g key={y}><rect x={1262} y={y} width={700} height={15} fill="#ff9a5c" />{[0, 1].map((c) => r === 1 && c === 0 ? null : <Pl key={c} x={1400 + c * 260} y={y} k={r * 3 + c} />)}</g>)}
    {!has && <g opacity={1 - seg(t, 0.86, 0.95)}><Pl x={1400} y={600} k={4} /></g>}
    <g transform={`translate(${x} 0)`}><ellipse cx={60} cy={934} rx={300} ry={14} fill="#05070b" opacity={0.6} /><path d="M250 940V330M284 940V330" stroke="#59627a" strokeWidth={17} /><path d={`M250 ${690 + fy * 0.9}H284M250 ${500 + fy * 0.5}H284`} stroke="#59627a" strokeWidth={12} /><path d={`M300 ${700 + fy}V${914 + fy}H520`} stroke="#c3cbdd" strokeWidth={17} fill="none" strokeLinejoin="round" />{has ? <g><Pl x={420} y={906 + fy} k={4} /></g> : t > 0.9 && <g transform="translate(420 906)" opacity={nw}><Pl x={0} y={0} k={4} /></g>}
      <path d="M-170 880V690Q-170 660 -140 660H-60L-20 760H170Q210 760 220 800V880Z" fill="#ffc62e" /><path d="M-170 880V690Q-170 660 -140 660H-120V880Z" fill="#d99c14" /><path d="M-100 660L-70 430H130L190 760M-70 430V440M-90 560H-60" stroke="#7d88a6" strokeWidth={17} fill="none" strokeLinejoin="round" /><rect x={-90} y={416} width={240} height={19} rx={8} fill="#9aa5c2" /><path d="M-30 760V650Q-30 630 -10 630H0V730H90V760Z" fill="#4a5470" /><path d="M120 760L86 660M70 668L104 650" stroke="#2b3142" strokeWidth={11} strokeLinecap="round" /><rect x={-150} y={790} width={90} height={18} rx={8} fill="#2b3142" /><circle cx={30} cy={396} r={15} fill={wave(t, 8) > 0 ? '#ffb02e' : '#7a4a12'} /><path d="M222 800h16v30h-16Z" fill="#fff3c8" /><path d="M238 800L420 750V900L238 830Z" fill="#fff3c8" opacity={0.1} />
      {[[-100, 52], [150, 60]].map(([q, r]) => <g key={q} transform={`translate(${q} ${934 - r})`}><circle r={r} fill="#0b0d13" /><circle r={r * 0.55} fill="#c3cbdd" /><g transform={`rotate(${wr * 60 / r})`}>{ra(5, (i) => <circle key={i} cy={-r * 0.34} r={r * 0.09} fill="#0b0d13" transform={`rotate(${i * 72})`} />)}</g><circle r={r * 0.12} fill="#0b0d13" /></g>)}</g>
  </Sv><Gr a={0.05} /></>; };
