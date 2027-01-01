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

/** kelip-kelip saling menjawab cahaya antara rumpun. */
export const U0792FireflyDiscovery: React.FC = () => { const t = useT(); const r = mulberry32(12); const F = ra(20, (i) => [120 + md(i * 0.7548) * 1680, 420 + md(i * 0.5698) * 330, r()]); const gl = (i: N) => { const d = md(t * 2 - i / 20); return Math.exp(-d * 9) * Math.min(1, d * 40) + 0.12; }; const pos = (i: N) => [F[i][0] + wave(t, 1, F[i][2]) * 34, F[i][1] + wave(t, 2, F[i][2] * 1.7) * 20]; return <><Sv><defs><LG id="s" c={['#071a1f', '#0c3330', '#1b5a48', '#3f8a62']} o={[0, 0.35, 0.58, 0.72]} /><LG id="w" c={['#2f7a5a', '#0e3a34', '#051a1c']} /><RG id="g" c="#fff27a" m="#d9f05a" a={0.95} /><RG id="mo" c="#dff5d0" a={0.35} /><LG id="fg" c={['#9fe0b000', '#9fe0b044', '#9fe0b000']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1480} cy={230} r={280} fill="url(#mo)" /><path d="M1480 150A82 82 0 1 0 1556 262A68 68 0 0 1 1480 150Z" fill="#f2f9df" />{ra(70, (i) => <circle key={i} cx={md(i * 0.7548) * 1920} cy={md(i * 0.5698) * 430} r={1.6 + i % 3} fill="#e6f7e0" opacity={0.35 + 0.35 * wave(t, 1 + i % 3, i * 0.37)} />)}
    <path d={'M0 720' + ra(33, (i) => `L${i * 60} ${640 - Math.abs(Math.sin(i * 1.7)) * 120 - (i % 3) * 22}`).join('') + 'V780H0Z'} fill="#0f4038" opacity={0.75} /><rect y={740} width={W} height={340} fill="url(#w)" />{ra(4, (i) => <rect key={i} x={0} y={600 + i * 46} width={W} height={120} fill="url(#fg)" opacity={0.5 + 0.3 * wave(t, 1, i * 0.25)} />)}{ra(30, (i) => <path key={i} d={`M${md(i * 0.7548) * 1920 + wave(t, 1, i * 0.3) * 26} ${770 + md(i * 0.5698) * 290}h${60 + i % 5 * 40}`} stroke="#a5e8c0" strokeWidth={3} strokeLinecap="round" opacity={0.16} />)}
    {ra(20, (i) => { const j = (i + 1) % 20, a = pos(i), b = pos(j), d = md(t * 2 - i / 20), q = cl(d / 0.05), o = d < 0.2 ? 1 - d / 0.2 : 0; if (o <= 0) return null; const mx2 = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - 150, P = (u: N) => [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * mx2 + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * my + u * u * b[1]]; return <g key={i}>{ra(24, (k) => { const u = k / 23; if (u > q) return null; const p = P(u); return <circle key={k} cx={p[0]} cy={p[1]} r={4} fill="#eaff9a" opacity={o * 0.8} />; })}</g>; })}
    {ra(20, (i) => { const [x, y] = pos(i), g = gl(i); return <g key={i}><ellipse cx={x} cy={1480 - y} rx={70 * (0.4 + g)} ry={26} fill="url(#g)" opacity={g * 0.5} /><circle cx={x} cy={y} r={46 + g * 110} fill="url(#g)" opacity={0.25 + g * 0.75} /><g transform={`translate(${x} ${y}) rotate(${wave(t, 2, F[i][2]) * 20})`}><ellipse cx={-9} cy={-11} rx={19} ry={7} fill="#dff5e6" opacity={0.5} transform={`rotate(${30 + wave(t, 60, i * 0.3) * 16})`} /><ellipse cx={-4} rx={14} ry={7} fill="#10251f" /><ellipse cx={10} cy={1} rx={10} ry={7} fill={mx('#8fa03a', '#fffbd0', cl(g))} /></g></g>; })}
    {ra(54, (i) => { const x = i * 37 - 20, h = 190 + md(i * 0.618) * 260, s = wave(t, 1, i * 0.05) * 20, side = Math.abs(x - 960) / 960, hh = h * (0.45 + side * 0.9), b = i % 4 === 0; return <g key={i}><path d={`M${x - 7} 1090Q${x} ${1090 - hh * 0.6} ${x + s + (i % 2 ? 26 : -26)} ${1090 - hh}Q${x + 12} ${1090 - hh * 0.55} ${x + 9} 1090Z`} fill={['#04171a', '#07221f', '#0a2c26'][i % 3]} />{b && <g><path d={`M${x + 4} 1090Q${x + 6} ${1090 - hh * 0.6} ${x + s * 1.1} ${1040 - hh}`} stroke="#07221f" strokeWidth={6} fill="none" /><rect x={-11} y={-86} width={22} height={88} rx={11} fill="#14261b" transform={`translate(${x + s * 1.1} ${1040 - hh}) rotate(${s * 0.3})`} /></g>}</g>; })}
  </Sv><Gr a={0.12} /></>; };
