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

/** telur bertingkat terbuka mendedahkan telur lebih kecil. */
export const U0742NestedEggNames: React.FC = () => { const t = md(useT() + 0.42); const SZ = [1, 0.74, 0.53, 0.35], X = [330, 800, 1190, 1490], C: [string, string, string][] = [['#c8342c', '#f6c445', '#f8ecd2'], ['#2f7f5f', '#f8ecd2', '#f6c445'], ['#2f5fa8', '#f6c445', '#f8ecd2'], ['#e0882f', '#c8342c', '#f8ecd2']]; const Rb = 300; const egg = (u: N, half: N) => { const w = 0.74 * Rb, pts = ra(25, (i) => { const a = half ? Math.PI * (i / 24) : Math.PI + Math.PI * (i / 24); return [Math.cos(a) * w, Math.sin(a) * (half ? 0.86 * Rb : 1.16 * Rb)]; }); return pg(pts); };
  const Ht: React.FC<{k: N; top: boolean}> = ({k, top}) => { const [a, b, c] = C[k]; return <g><path d={egg(0, top ? 0 : 1)} fill={a} /><clipPath id={`e${k}${top ? 't' : 'b'}`}><path d={egg(0, top ? 0 : 1)} /></clipPath><g clipPath={`url(#e${k}${top ? 't' : 'b'})`}>{top ? <><rect x={-240} y={-44} width={480} height={44} fill={b} />{ra(11, (i) => <circle key={i} cx={-210 + i * 42} cy={-22} r={11} fill={a} />)}{ra(7, (i) => <path key={i} d="M0 0Q-20 -30 0 -62Q20 -30 0 0Z" fill={c} transform={`translate(0 -190) rotate(${i * 51.4}) translate(0 -14)`} />)}<circle cy={-190} r={20} fill={b} />{[-1, 1].map((s) => <path key={s} d={`M${s * 60} -80Q${s * 130} -110 ${s * 150} -190M${s * 104} -112q${s * 34} 6 ${s * 50} -18M${s * 122} -140q${-s * 30} -6 ${-s * 34} -30`} stroke={c} strokeWidth={11} fill="none" strokeLinecap="round" />)}</> : <><rect x={-240} y={0} width={480} height={34} fill={b} />{ra(9, (i) => <path key={i} d={`M${-240 + i * 60} 40L${-210 + i * 60} 100L${-180 + i * 60} 40Z`} fill={c} />)}{ra(9, (i) => <circle key={i} cx={-240 + i * 60} cy={126} r={13} fill={b} />)}<path d="M-240 170Q0 200 240 170V210Q0 240 -240 210Z" fill={c} /></>}<path d="M240 -400V300H110Q190 40 120 -400Z" fill="#1a0a14" opacity={0.2} /><path d="M-170 -170Q-120 -270 -50 -310" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.55} /></g><path d={egg(0, top ? 0 : 1)} fill="none" stroke="#3a1a1f" strokeWidth={9} strokeLinejoin="round" /></g>; };
  const gy = 900, bot = 0.86 * Rb; return <><Sv bg="#f8e6c4"><path d="M0 0H1920V560H0Z" fill="#f4d8a4" />{ra(24, (i) => <g key={i} transform={`translate(${40 + i * 82} ${80 + (i % 2) * 60})`}><path d="M0 -16L9 0L0 16L-9 0Z" fill="#e0882f" opacity={0.45} /></g>)}<rect y={gy} width={W} height={180} fill="#8f4a2a" /><rect y={gy} width={W} height={20} fill="#b5653a" />{ra(20, (i) => <path key={i} d={`M${i * 100} ${gy + 60}l50 50l50 -50`} stroke="#f6c445" strokeWidth={9} fill="none" opacity={0.7} />)}
    {[3, 2, 1, 0].map((k) => { const mv = (q: N) => q === 0 ? 1 : hold(t, 0.1 + (q - 1) * 0.17, 0.2 + (q - 1) * 0.17, 0.94 - (q - 1) * 0.13 - 0.1, 0.94 - (q - 1) * 0.13), pos = (q: N): N => q ? lp(pos(q - 1), X[q], mv(q)) : X[0]; const mvx = mv(k), px = pos(k), s = SZ[k], hop = Math.sin(Math.PI * mvx) * (k ? 1 : 0); const op = k < 3 ? hold(t, 0.03 + k * 0.17, 0.1 + k * 0.17, 0.95 - k * 0.13, 0.99 - k * 0.13) : 0; const inside = k && mvx < 0.02; const y = gy + 12 - bot * s - (k ? hop * (260 + 60) : 0) - (k && mvx < 1 ? (1 - mvx) * 14 : 0); return {k, el: <g key={k}>{(!k || mvx > 0.5) && <ellipse cx={px} cy={gy + 14} rx={190 * s} ry={15 * s} fill="#3a1a1f" opacity={0.35 * (k ? cl(mvx * 2 - 1) : 1)} />}<g transform={`translate(${px} ${y}) scale(${s})`}>{k < 3 && op > 0.01 && <ellipse rx={0.74 * Rb} ry={30 * op} fill="#3a1a1f" />}<Ht k={k} top={false} /><g transform={`translate(${-op * 60} ${-op * 330}) rotate(${-op * 26})`}><Ht k={k} top /></g></g></g>, inside, mvx}; }).sort((a, b) => (a.mvx < 0.35 && a.k ? 0 : 1) - (b.mvx < 0.35 && b.k ? 0 : 1) || b.k - a.k).map((q) => q.el)}
  </Sv><Gr a={0.12} s={2.2} n={36000} /></>; };
