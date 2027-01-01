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

/** tiang kuil marmar naik turun sebagai lajur data. */
export const U0762MarbleColumnStore: React.FC = () => { const t = useT(); const n = 7, gy = 900; return <><Sv><defs><LG id="s" c={['#3f6fb0', '#8fb8dc', '#f6d9b0', '#ffe9c9']} /><LG id="m" c={['#b5ada6', '#f7f2ea', '#ffffff', '#ded6cc', '#9a9189']} h o={[0, 0.25, 0.45, 0.75, 1]} /><LG id="st" c={['#f4eee4', '#cfc6ba']} /><LG id="gd" c={['#f6dc97', '#c9952f']} /><RG id="g" c="#ffe7b0" m="#fff" a={0.85} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1500} cy={560} r={560} fill="url(#g)" />{ra(5, (i) => <ellipse key={i} cx={md(i * 0.23 + t) * 2500 - 300} cy={150 + i * 70} rx={240} ry={22} fill="#fff" opacity={0.35} />)}<path d="M0 860Q400 760 900 830T1920 790V960H0Z" fill="#a9b5a0" opacity={0.7} />
    {[0, 1, 2].map((i) => <g key={i}><rect x={210 - i * 70} y={gy + i * 46} width={1500 + i * 140} height={48} fill="url(#st)" /><rect x={210 - i * 70} y={gy + i * 46} width={1500 + i * 140} height={7} fill="#fff" /></g>)}<rect y={gy + 138} width={W} height={60} fill="#d9c7a8" />
    {ra(n, (i) => { const x = 330 + i * 210, v = 0.5 + 0.5 * wave(t, 1, i / n) * 0.75 + 0.18 * wave(t, 2, i * 0.37), h = 190 + v * 440, y = gy - h, hl = cl((v - 0.72) * 5); return <g key={i}><path d={`M${x + 62} ${gy}L${x + 62 - 170} ${gy + 138}H${x - 62 - 170}L${x - 62} ${gy}Z`} fill="#6b5f55" opacity={0.18} /><circle cx={x} cy={y - 30} r={150} fill="url(#g)" opacity={hl} /><rect x={x - 54} y={y} width={108} height={h} fill="url(#m)" />{ra(6, (k) => <path key={k} d={`M${x - 42 + k * 17} ${y + 8}V${gy - 34}`} stroke="#8f867c" strokeWidth={4} opacity={0.35} />)}<rect x={x - 68} y={gy - 34} width={136} height={34} rx={6} fill="url(#m)" /><rect x={x - 62} y={gy - 50} width={124} height={18} rx={9} fill="url(#m)" /><rect x={x - 62} y={y - 14} width={124} height={17} rx={8} fill="url(#gd)" /><path d={`M${x - 76} ${y - 46}H${x + 76}V${y - 14}H${x - 76}Z`} fill="url(#m)" />{[-1, 1].map((s) => <g key={s} transform={`translate(${x + s * 70} ${y - 22}) scale(${s} 1)`}><circle r={23} fill="#f4eee4" stroke="#a89f94" strokeWidth={4} /><path d="M10 0A10 10 0 1 1 0 -10A15 15 0 0 0 -14 4" stroke="#a89f94" strokeWidth={4} fill="none" /></g>)}<rect x={x - 88} y={y - 62} width={176} height={18} fill="url(#st)" /><g transform={`translate(${x} ${y - 104 - hl * 10})`}><path d="M0 -34L30 -17V17L0 34L-30 17V-17Z" fill={mx('#8fb0d0', '#f0c04a', hl)} /><path d="M0 -34L30 -17L0 0L-30 -17Z" fill={mx('#c9dcec', '#ffe7a0', hl)} /><path d="M0 0L30 -17V17L0 34Z" fill={mx('#5f86ad', '#c98f24', hl)} /></g></g>; })}
  </Sv><Gr a={0.07} /></>; };
