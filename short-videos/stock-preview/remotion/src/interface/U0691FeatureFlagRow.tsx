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

/** deretan bendera warna kosong dinaikkan satu demi satu. */
export const U0691FeatureFlagRow: React.FC = () => { const t = md(useT() + 0.45); const n = 8, C = ['#ef7f63', '#2f7f6b', '#f2b950', '#4f9fb5', '#e59aa8', '#2f7f6b', '#ef7f63', '#f2b950']; return <><Sv><defs><LG id="s" c={['#fbf3e0', '#f5e3c4']} /><LG id="h" c={['#9cc49a', '#5f9a7c']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1480} cy={300} r={120} fill="#f7cf86" /><path d="M0 820Q520 690 1080 780T1920 740V1080H0Z" fill="#cfe0bd" /><path d="M0 930Q760 770 1920 900V1080H0Z" fill="url(#h)" />
    {ra(n, (i) => { const x = 235 + i * 207, gy = 930 - 160 * Math.sin(Math.PI * cl((x + 200) / 2300)) + 30, H0 = 400, on = hold(t, 0.04 + i * 0.055, 0.14 + i * 0.055, 0.6 + i * 0.045, 0.69 + i * 0.045), fy = gy - 70 - on * (H0 - 100); const fl = ra(13, (k) => { const u = k / 12; return [x + 6 + u * 138, Math.sin(TAU * (t * 5 - u * 0.9 + i * 0.13)) * 13 * u * (0.3 + on * 0.7) + u * 26 * (1 - on)]; }); return <g key={i}><ellipse cx={x + 40} cy={gy + 6} rx={80} ry={9} fill="#3f7a5f" opacity={0.35} /><path d={`M${x} ${gy + 4}V${gy - H0}`} stroke="#6b5a4a" strokeWidth={10} strokeLinecap="round" /><circle cx={x} cy={gy - H0 - 6} r={12} fill={mx('#b8a78f', '#f2b950', on)} /><path d={pg([...fl.map((p) => [p[0], fy + p[1]]), ...fl.slice().reverse().map((p) => [p[0], fy + p[1] + 92])])} fill={mx('#d9cfbd', C[i], es(on * 1.6))} />{ra(4, (k) => { const a = fl[k * 3], b = fl[k * 3 + 2]; return <path key={k} d={pg([[a[0], fy + a[1]], [b[0], fy + b[1]], [b[0], fy + b[1] + 92], [a[0], fy + a[1] + 92]])} fill="#000" opacity={0.06 + 0.06 * Math.sin(TAU * (t * 5 - k * 0.22 + i * 0.13))} />; })}<path d={`M${x + 9} ${fy}V${gy}`} stroke="#8a7763" strokeWidth={2.5} opacity={0.6} /></g>; })}
    {ra(5, (i) => <path key={i} d={`M${md(i * 0.23 + t) * 2300 - 300} ${180 + i * 52}q60 -24 130 0t130 0`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />)}
  </Sv><Gr a={0.05} /></>; };
