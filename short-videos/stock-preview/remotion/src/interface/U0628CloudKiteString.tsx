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

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** layang-layang berbentuk awan ditambat pada komputer riba di bukit. */
export const U0628CloudKiteString: React.FC = () => { const t = useT(); const kx = 1230 + wave(t, 1) * 60, ky = 330 + wave(t, 2, 0.1) * 44, ka = wave(t, 1, 0.2) * 9 - 6; const lx = 520, ly = 786; const wob = (d: string, c: string, w: N, k = 3) => <>{ra(k, (i) => <path key={i} d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} transform={`translate(${[0, 2.5, -2][i]} ${[0, -2, 2.5][i]})`} strokeDasharray={i ? `${34 + i * 13} ${3 + i * 2}` : undefined} />)}</>; const sc = (x: N, y: N, w: N, h: N, n: N, c: string, sw: N) => <path d={`M${x} ${y}` + ra(n, (i) => `L${x + (i % 2 ? 0 : w) + ((i * 37) % 13) - 6} ${y + (i + 1) * h / n}`).join('')} stroke={c} strokeWidth={sw} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.75} />;
  const D = cd(440, 240, 6, 30);
  return <><Sv bg="#fbf7ec"><defs><clipPath id="c"><path d={D} /></clipPath><clipPath id="h"><path d="M0 860Q500 660 1040 840T1920 800V1080H0Z" /></clipPath></defs>{sc(-20, 0, 1960, 960, 92, '#8cc8f0', 15)}<circle cx={260} cy={220} r={86} fill="#ffd23f" opacity={0.85} />{ra(12, (i) => <path key={i} d="M0 -112V-156" stroke="#ffb21f" strokeWidth={14} strokeLinecap="round" transform={`translate(260 220) rotate(${i * 30 + t * 30})`} />)}
    <g clipPath="url(#h)"><rect y={620} width={W} height={460} fill="#a9db7a" />{sc(-20, 640, 1960, 460, 40, '#57a845', 15)}</g>{wob('M0 860Q500 660 1040 840T1920 800', '#2f7a35', 9)}
    {ra(5, (i) => { const x = md(i * 0.22 + t * 2) * 2300 - 200, y = 170 + i * 90; return <g key={i} opacity={0.7}>{wob(`M${x} ${y}q40 -26 90 0t90 0`, '#4a8fd0', 7, 2)}</g>; })}
    {wob(`M${lx} ${ly}Q${820 + wave(t, 2) * 40} ${790 + wave(t, 2, 0.2) * 30} ${kx - 20} ${ky + 30}`, '#3b3550', 5, 2)}
    <g transform={`translate(${kx} ${ky}) rotate(${ka})`}>{(() => { let p = [-190, 0]; return ra(6, (i) => { const q = (i + 1) / 6, n = [-190 - q * 260, 20 + q * 190 + Math.sin(TAU * (t * 3 - q)) * 34 * q], o = p; p = n; return <g key={i}>{wob(pg([o, n], false), '#3b3550', 5, 2)}<path d="M0 0L-24 -18V18ZM0 0L24 -18V18Z" fill={['#ff6b5e', '#ffd23f', '#57a845'][i % 3]} transform={`translate(${n[0]} ${n[1]}) rotate(${Math.sin(TAU * (t * 3 - q)) * 24})`} /></g>; }); })()}<path d={D} fill="#fff" transform="translate(0 110)" /><g transform="translate(0 110)"><g clipPath="url(#c)">{sc(-230, -250, 460, 260, 26, '#ffb3c7', 13)}</g>{wob(D, '#e2486b', 10)}{wob('M0 -226V0M-214 -50H214', '#e2486b', 6, 2)}</g></g>
    <g transform={`translate(${lx} 860) rotate(-7)`}><path d="M-130 -160H130V0H-130Z" fill="#fff" />{sc(-110, -144, 220, 128, 18, '#6bb6ff', 10)}{wob('M-130 -160H130V0H-130ZM-170 0H170L186 30H-186Z', '#3b3550', 9)}</g>
    {ra(20, (i) => { const x = 30 + i * 97, y = 880 + (i * 53 % 160), a = wave(t, 2, i * 0.08) * 8; return <g key={i}>{wob(`M${x} ${y + 50}Q${x} ${y + 20} ${x + a} ${y}`, '#2f7a35', 5, 2)}<circle cx={x + a} cy={y} r={14} fill={['#ff6b5e', '#ffd23f', '#b46be0'][i % 3]} opacity={0.9} /></g>; })}
  </Sv><Gr a={0.3} n={60000} c={['#fbf7ec', '#fbf7ec', '#00000000']} s={2.6} /></>; };
