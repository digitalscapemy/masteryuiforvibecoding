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

/** batu melantun di atas tasik meninggalkan riak setiap lompatan. */
export const U0721SkippingStone: React.FC = () => { const t = md(useT() + 0.3); const Hp = [[-60, 0], [330, 0.16], [720, 0.3], [1060, 0.42], [1350, 0.52], [1580, 0.6], [1760, 0.67]]; const yw = (x: N) => 760 - x * 0.06; let i = 0; while (i < Hp.length - 2 && t > Hp[i + 1][1]) i++; const a = Hp[i], b = Hp[i + 1], f = cl((t - a[1]) / (b[1] - a[1])), x = lp(a[0], b[0], f), y = yw(x) - Math.sin(Math.PI * f) * (b[0] - a[0]) * 0.46; const on = t < 0.67; const bl = (k: N, c: string) => <radialGradient id={'i' + k}><stop stopColor={c} stopOpacity=".55" /><stop offset=".6" stopColor={c} stopOpacity=".22" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;
  return <><Sv><defs><LG id="s" c={['#dfe3e2', '#f2f1ec', '#cfd6d6', '#aab5b8']} o={[0, 0.45, 0.6, 1]} />{bl(0, '#5f6a6e')}{bl(1, '#8a9598')}{bl(2, '#ffffff')}<LG id="m1" c={['#7f8b8f', '#c9cfce00']} /><LG id="m2" c={['#566166', '#aeb6b600']} /></defs><rect width={W} height={H} fill="url(#s)" />
    <path d="M-20 600Q120 380 260 470T520 330Q640 240 760 400T1080 480L1200 600Z" fill="url(#m1)" opacity={0.75} /><path d="M900 610Q1100 400 1260 450T1560 300Q1700 220 1800 380T1960 420V610Z" fill="url(#m2)" opacity={0.75} /><circle cx={1290} cy={200} r={66} fill="#c8402f" opacity={0.88} />
    {ra(6, (k) => <ellipse key={k} cx={md(k * 0.18 + t) * 2800 - 450} cy={520 + k * 26} rx={430} ry={50} fill="url(#i2)" opacity={0.85} />)}{ra(18, (k) => <path key={k} d={`M${(k * 271) % 1920 + wave(t, 1, k * 0.1) * 24} ${650 + k * 23}h${90 + k * 43 % 190}`} stroke="#8a9598" strokeWidth={3} strokeLinecap="round" opacity={0.35} />)}
    {Hp.slice(1, 6).map(([hx, ht], k) => { const age = md(t - ht), yy = yw(hx); return <g key={k}>{ra(4, (q) => { const u = cl((age - q * 0.035) / 0.5); return u > 0 && u < 1 && <ellipse key={q} cx={hx} cy={yy} rx={20 + u * (330 - k * 34)} ry={5 + u * (58 - k * 7)} fill="none" stroke="#3b4549" strokeWidth={lp(9, 2, u)} opacity={(1 - u) * 0.75} />; })}{age < 0.09 && ra(9, (q) => { const u = age / 0.09, an = -0.3 - q * 0.3; return <circle key={q} cx={hx + Math.cos(an) * u * 90} cy={yy + Math.sin(an) * u * 120 + u * u * 70} r={7 * (1 - u) + 1} fill="#3b4549" />; })}</g>; })}
    {on && <g><ellipse cx={x} cy={yw(x) + 16} rx={34} ry={6} fill="#3b4549" opacity={0.22} />{ra(7, (k) => { const tt = Math.max(0, t - (k + 1) * 0.008); let j = 0; while (j < Hp.length - 2 && tt > Hp[j + 1][1]) j++; const A = Hp[j], B = Hp[j + 1], g = cl((tt - A[1]) / (B[1] - A[1])), xx = lp(A[0], B[0], g); return <ellipse key={k} cx={xx} cy={yw(xx) - Math.sin(Math.PI * g) * (B[0] - A[0]) * 0.46} rx={30 - k * 3} ry={10 - k} fill="#3b4549" opacity={0.16 * (1 - k / 7)} />; })}<g transform={`translate(${x} ${y}) rotate(${-12 + f * 20})`}><path d="M-44 2C-40 -18 20 -22 42 -6C50 6 20 20 -8 18C-30 18 -46 12 -44 2Z" fill="#2b3438" /><path d="M-30 -4C-14 -14 14 -14 28 -6" stroke="#8a9598" strokeWidth={5} fill="none" strokeLinecap="round" /></g></g>}
    {ra(9, (k) => { const s = wave(t, 2, k * 0.12) * 12; return <path key={k} d={`M${40 + k * 26} 1090Q${44 + k * 26} ${960 - k % 3 * 40} ${60 + k * 34 + s} ${800 + k * 43 % 110}`} stroke="#2b3438" strokeWidth={6 - k % 3} fill="none" strokeLinecap="round" opacity={0.85} />; })}{[[90, 810], [190, 850]].map(([q, w], k) => <ellipse key={k} cx={q + wave(t, 2, 0.1 + k * 0.1) * 11} cy={w} rx={8} ry={30} fill="#2b3438" opacity={0.85} transform={`rotate(14 ${q} ${w})`} />)}
  </Sv><Gr a={0.12} n={42000} s={2.3} c={['#fff', '#6b7679']} /></>; };
