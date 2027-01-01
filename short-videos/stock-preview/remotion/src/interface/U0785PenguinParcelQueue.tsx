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

/** penguin beratur membawa bungkusan satu demi satu. */
export const U0785PenguinParcelQueue: React.FC = () => { const t = useT(); const n = 7, sp = 330, v = md(t * 3); const Fe: React.FC<{d: string; c: string; s?: string; w?: N}> = ({d, c, s, w = 5}) => <g><path d={d} fill="#1d3a5a" opacity={0.22} transform="translate(6 9)" /><path d={d} fill={c} /><path d={d} fill="none" stroke={s ?? mx(c, '#ffffff', 0.45)} strokeWidth={w} strokeDasharray="14 10" strokeLinecap="round" opacity={0.75} transform="scale(.93)" /></g>; const C = ['#ff8f4a', '#7fc4e8', '#ffd166', '#e8788a'];
  return <><Sv><defs><LG id="s" c={['#8fcbea', '#c3e5f5', '#eef8fc']} /></defs><rect width={W} height={H} fill="url(#s)" /><g transform="translate(1560 250)"><Fe d="M0 -96A96 96 0 1 1 -1 -96Z" c="#ffe7a8" /></g>{ra(3, (i) => <g key={i} transform={`translate(${md(i * 0.36 + t) * 2500 - 300} ${150 + i * 84})`}><Fe d={cd(280, 84, 6, i + 4)} c="#ffffff" s="#a9d3e8" w={4} /></g>)}
    <g transform="translate(330 660)"><Fe d="M-420 200L-230 -140L-150 -40L0 -250L180 60L260 -30L420 200Z" c="#a9d6ec" /><path d="M-60 -165L0 -250L60 -146L20 -170L-10 -140Z" fill="#fff" /></g><g transform="translate(1440 690)"><Fe d="M-380 200L-200 -60L-90 30L90 -170L250 40L400 200Z" c="#bfe2f2" /><path d="M50 -125L90 -170L140 -106L96 -120Z" fill="#fff" /></g>
    <Fe d="M-60 1140V820Q300 770 800 806T1500 790T2000 810V1140Z" c="#ffffff" s="#cfe5f0" />{ra(30, (i) => <circle key={i} cx={md(i * 0.7548) * 1920} cy={880 + md(i * 0.5698) * 180} r={6 + i % 3 * 3} fill="#d9ecf5" />)}
    {ra(n, (i) => { const x = -240 + (i + v) * sp, id = md(i - Math.floor(t * 3), 3), w = Math.sin(TAU * (t * 12 + i * 0.5)), y = 850 + Math.sin(x / 300) * 8 - Math.abs(w) * 10; return <g key={i} transform={`translate(${x} ${y}) rotate(${w * 6})`}><ellipse cx={4} cy={4} rx={88} ry={15} fill="#1d3a5a" opacity={0.16} transform={`rotate(${-w * 6})`} />{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 34 + 8} ${-8 - Math.max(0, w * s) * 16})`}><Fe d="M-34 10Q-30 -18 4 -16T46 10Q10 20 -34 10Z" c="#ff9a3c" w={3} /></g>)}<path d="M-70 -60C-110 -40 -116 -10 -108 6C-90 2 -76 -16 -66 -30Z" fill="#26344a" /><Fe d="M0 -292C66 -292 84 -236 82 -190C104 -150 108 -60 80 -16C50 10 -50 10 -80 -16C-108 -60 -104 -150 -82 -190C-84 -236 -66 -292 0 -292Z" c="#2c3d57" /><path d="M14 -196C70 -190 84 -130 72 -50C50 -14 -30 -16 -48 -50C-62 -130 -40 -190 14 -196Z" fill="#fff" /><path d="M20 -262C60 -262 72 -228 62 -204C40 -186 0 -190 -8 -212C-12 -246 0 -262 20 -262Z" fill="#fff" /><circle cx={18} cy={-232} r={10} fill="#1a2436" /><circle cx={54} cy={-232} r={10} fill="#1a2436" /><circle cx={15} cy={-236} r={4} fill="#fff" /><circle cx={51} cy={-236} r={4} fill="#fff" /><path d="M26 -216Q50 -224 78 -206Q50 -192 26 -202Z" fill="#ff9a3c" />{ra(1, () => <path key="s" d="M-84 -192Q0 -160 84 -192L82 -164Q0 -132 -84 -164Z" fill={C[md(id + 1, 4)]} />)}<path d="M-60 -170L-96 -110L-66 -104L-40 -158Z" fill={C[md(id + 1, 4)]} /><g transform={`translate(86 -92) rotate(${-w * 4})`}><Fe d="M-52 -52H52V46H-52Z" c={C[id]} /><path d="M0 -52V46M-52 -6H52" stroke="#fff" strokeWidth={11} opacity={0.85} /><path d="M0 -52C-34 -84 -40 -40 0 -52C40 -40 34 -84 0 -52Z" fill="none" stroke="#fff" strokeWidth={9} /></g><path d="M-50 -150C-20 -110 20 -84 62 -74" stroke="#26344a" strokeWidth={34} strokeLinecap="round" fill="none" /><path d="M-46 -148C-18 -110 20 -86 58 -77" stroke="#6f86a8" strokeWidth={4} strokeDasharray="12 10" strokeLinecap="round" fill="none" /></g>; })}
    {ra(60, (i) => { const q = md(i * 0.618 + t * (1 + i % 2)); return <circle key={i} cx={md(i * 0.7548) * 1960 + wave(t, 1, i * 0.3) * 30} cy={-20 + q * 1120} r={5 + i % 4 * 2.5} fill="#fff" opacity={0.9} />; })}
  </Sv><Gr a={0.24} n={4} s={2} /></>; };
