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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** jalur siang malam melintasi peta nod, nod bangun tidur. */
const LM: [N, N, N, N][] = [[-100, 50, 30, 18], [-110, 65, 34, 9], [-82, 36, 14, 10], [-96, 20, 9, 9], [-60, -8, 18, 15], [-65, -32, 9, 20], [-42, 72, 13, 9], [12, 50, 20, 9], [18, 64, 12, 8], [8, 16, 23, 15], [26, -8, 13, 22], [46, 26, 11, 9], [70, 60, 46, 12], [80, 48, 30, 10], [78, 22, 9, 13], [106, 34, 20, 13], [102, 14, 7, 11], [114, 0, 15, 6], [134, -25, 18, 11], [138, 37, 5, 7], [172, -42, 4, 6], [47, -19, 3, 6]];
const MD = (() => { const o: N[][] = []; for (let la = 78; la > -56; la -= 3.1) for (let lo = -170; lo < 180; lo += 3.1) if (LM.some((m) => ((lo - m[0]) / m[2]) ** 2 + ((la - m[1]) / m[3]) ** 2 < 1)) o.push([lo, la]); return o; })();
export const U0746DayNightNodes: React.FC = () => { const t = useT(); const X = (lo: N) => 960 + lo * 5.3, Yy = (la: N) => 560 - la * 5.6; const day = (lo: N, la: N) => { const d = md(lo / 360 + t + 0.5) * 360 - 180; return es(0.5 + (Math.cos(d * Math.PI / 180) * 1.0 + la * 0.0022) * 1.3); }; const CT: [N, N][] = [[-122, 38], [-99, 20], [-74, 41], [-47, -23], [0, 51], [18, -33], [31, 30], [55, 25], [77, 19], [101, 3], [121, 31], [139, 36], [151, -33], [-95, 50], [37, 56]];
  return <AbsoluteFill style={{background: '#12143a'}}><Cv t={t} d={(c, t) => { for (let i = 0; i < 365; i++) { const lo = -182.5 + i, d = day(lo, 0); c.fillStyle = mx('#141642', '#f6d98a', d); c.fillRect(X(lo) - 1, 0, 7.3, H); } for (const [lo, la] of MD) { const d = day(lo, la); c.fillStyle = mx('#4a55b0', '#c9772f', d); c.beginPath(); c.arc(X(lo), Yy(la), 6.6, 0, TAU); c.fill(); } }} /><Sv>
    {CT.map((a, i) => { const b = CT[(i * 4 + 5) % CT.length], x0 = X(a[0]), y0 = Yy(a[1]), x1 = X(b[0]), y1 = Yy(b[1]), d = (day(a[0], a[1]) + day(b[0], b[1])) / 2, l = Math.hypot(x1 - x0, y1 - y0); return <path key={i} d={`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 - l * 0.28} ${x1} ${y1}`} stroke={mx('#8fa0ff', '#8a3f14', d)} strokeWidth={3.5} fill="none" strokeDasharray="5 15" strokeLinecap="round" strokeDashoffset={-20 * 7 * t} opacity={0.55} />; })}
    {CT.map(([lo, la], i) => { const d = day(lo, la), x = X(lo), y = Yy(la), q = md(t * 4 + i * 0.27); return <g key={i} transform={`translate(${x} ${y})`}><circle r={16 + q * 34 * d} fill="none" stroke="#e0442f" strokeWidth={5} opacity={(1 - q) * d} /><circle r={lp(8, 17, d)} fill={mx('#8fa0ff', '#e0442f', d)} stroke="#fff" strokeWidth={lp(2, 5, d)} />{d < 0.5 && <path d="M7 -20a10 10 0 1 0 11 12a12 12 0 0 1 -11 -12Z" fill="#dfe4ff" opacity={1 - d * 2} />}</g>; })}
    {(() => { const sx = md(-t) * 360 - 0, x = X(md(-t * 360 + 180 - 180 + 180, 360) - 180); return <g>{[0, -1908, 1908].map((o) => <g key={o} transform={`translate(${x + o} 84)`}><g transform={`rotate(${t * 45})`}>{ra(8, (i) => <path key={i} d="M-7 -44L0 -66L7 -44Z" fill="#e0442f" transform={`rotate(${i * 45})`} />)}</g><circle r={34} fill="#ff8f3a" stroke="#fff" strokeWidth={5} /></g>)}{[-954, 954].map((o) => <path key={o} d="M12 -36a38 38 0 1 0 26 48a32 32 0 0 1 -26 -48Z" fill="#dfe4ff" transform={`translate(${x + o} 84)`} />)}</g>; })()}
    <path d="M60 1010H1860" stroke="#fff" strokeOpacity={0.4} strokeWidth={4} />{ra(25, (i) => <path key={i} d={`M${60 + i * 75} 1010v${i % 6 ? -14 : -28}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={4} />)}</Sv><Gr a={0.04} /></AbsoluteFill>; };
