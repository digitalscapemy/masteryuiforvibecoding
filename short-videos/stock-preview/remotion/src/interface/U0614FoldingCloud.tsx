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

/** helaian kertas terlipat jadi awan kemudian terbuka semula. */
const CK: {h: N[]; r: N; c: string; d: N}[] = [{h: [-230, 110, -230, -70], r: 1.25, c: '#8ec9f5', d: 0}, {h: [-230, -70, -70, -190], r: 1.15, c: '#b5defa', d: 1}, {h: [-70, -190, 110, -190], r: 1.35, c: '#d6edfc', d: 2}, {h: [110, -190, 240, -60], r: 1.1, c: '#a5d5f7', d: 3}, {h: [240, -60, 240, 110], r: 1.2, c: '#7dbcec', d: 4}];
export const U0614FoldingCloud: React.FC = () => { const t = useT(); const all = hold(t, 0.04, 0.42, 0.58, 0.96);
  return <><Sv><defs><radialGradient id="b" cx=".4" cy=".3"><stop offset="0" stopColor="#fbf3e6" /><stop offset="1" stopColor="#e3cfb0" /></radialGradient><RG id="s" c="#5a4226" a={0.6} /></defs><rect width={W} height={H} fill="url(#b)" />
    <g transform="rotate(-8 300 820)"><rect x={130} y={720} width={300} height={300} fill="#f5b7a0" /><path d="M130 720L430 1020M430 720L130 1020M280 720V1020M130 870H430" stroke="#d98b70" strokeWidth={4} /><path d="M130 720h150l-150 150Z" fill="#fbd3c3" /></g>
    <g transform={`translate(1160 600) rotate(${-3 + wave(t, 1) * 1.5}) scale(1.35)`}><ellipse cx={10} cy={150} rx={lp(330, 430, all)} ry={60} fill="url(#s)" />
      {CK.map((f, i) => { const k = hold(t, 0.05 + f.d * 0.06, 0.16 + f.d * 0.06, 0.58 + (4 - f.d) * 0.06, 0.69 + (4 - f.d) * 0.06), [ax, ay, bx, by] = f.h, L = Math.hypot(bx - ax, by - ay), an = Math.atan2(by - ay, bx - ax) * 180 / Math.PI, y = -Math.cos(Math.PI * k), R = L / 2 * f.r, n = 5; const P = ra(n + 1, (j) => { const a = Math.PI * (1 - j / n); return [L / 2 + Math.cos(a) * L / 2 * (j === 0 || j === n ? 1 : 1.08), -Math.sin(a) * R * y]; });
        return [{k, el: <g key={i} transform={`translate(${ax} ${ay}) rotate(${an})`}>{ra(n, (j) => <path key={j} d={pg([[L / 2, 0], P[j], P[j + 1]])} fill={y < 0 ? mx('#ffffff', '#dfe8f2', (j % 2) * 0.8) : mx(f.c, j % 2 ? '#ffffff' : '#4b91cf', j % 2 ? 0.45 : 0.18 + 0.3 * (1 - y))} stroke="#fff" strokeOpacity={0.5} strokeWidth={1.5} />)}</g>}]; }).flat().sort((a, b) => (a.k > 0.5 ? 0 : 1) - (b.k > 0.5 ? 0 : 1)).filter((q) => q.k > 0.5).map((q) => q.el)}
      {ra(5, (i) => { const p = [[-230, 110], [-230, -70], [-70, -190], [110, -190], [240, -60], [240, 110]]; return <path key={i} d={pg([[0, 20], p[i], p[i + 1]])} fill={['#6bb0e6', '#8cc7f2', '#b9e0fb', '#9bd0f5', '#5f9fd6'][i]} stroke="#fff" strokeOpacity={0.5} strokeWidth={1.5} />; })}<path d={pg([[0, 20], [240, 110], [-230, 110]])} fill="#4b8fca" />
      {CK.map((f, i) => { const k = hold(t, 0.05 + f.d * 0.06, 0.16 + f.d * 0.06, 0.58 + (4 - f.d) * 0.06, 0.69 + (4 - f.d) * 0.06); if (k > 0.5) return null; const [ax, ay, bx, by] = f.h, L = Math.hypot(bx - ax, by - ay), an = Math.atan2(by - ay, bx - ax) * 180 / Math.PI, y = Math.cos(Math.PI * k), R = L / 2 * f.r, n = 5; const P = ra(n + 1, (j) => { const a = Math.PI * (1 - j / n); return [L / 2 + Math.cos(a) * L / 2, Math.sin(a) * R * y]; }); return <g key={i} transform={`translate(${ax} ${ay}) rotate(${an})`}>{ra(n, (j) => <path key={j} d={pg([[L / 2, 0], P[j], P[j + 1]])} fill={mx('#ffffff', '#cfdcea', (j % 2) * 0.6 + (1 - y) * 0.4)} stroke="#b9cbe0" strokeWidth={1.5} />)}</g>; })}</g>
    <g transform="translate(1660 200) rotate(12)"><path d="M0 0L150 40L60 150Z" fill="#fff" /><path d="M0 0L60 150L50 60Z" fill="#dfe8ee" /><path d="M0 0L150 40L50 60Z" fill="#f6fafc" /></g>
  </Sv><Gr a={0.07} /></>; };
