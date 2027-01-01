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

const mk = (cx: N, cy: N, s: N) => (x: N, y: N, z = 0): N[] => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
type Is = ReturnType<typeof mk>;
const Bx: React.FC<{I: Is; x: N; y: N; z?: N; w: N; d: N; h: N; c: string; l?: string; r?: string; st?: string; sw?: N}> = ({I, x, y, z = 0, w, d, h, c, l, r, st, sw = 1.5}) => (
  <g stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round">
    <path d={pg([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={l ?? mx(c, '#1a1440', 0.22)} />
    <path d={pg([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={r ?? mx(c, '#1a1440', 0.42)} />
    <path d={pg([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c} />
  </g>
);
/** Matriks untuk melukis atas muka iso: a=atas, l=kiri (muka y+d), r=kanan (muka x+w). */
const fc = (I: Is, k: 'a' | 'l' | 'r', x: N, y: N, z: N) => { const o = I(x, y, z), u = k === 'r' ? I(x, y + 1, z) : I(x + 1, y, z), v = k === 'a' ? I(x, y + 1, z) : I(x, y, z - 1); return `matrix(${u[0] - o[0]} ${u[1] - o[1]} ${v[0] - o[0]} ${v[1] - o[1]} ${o[0]} ${o[1]})`; };

/** riak perubahan merebak antara kepulauan. */
export const U0738IslandRipples: React.FC = () => { const t = md(useT() + 0.45); const I = mk(960, 150, 50); const IS: [N, N, N, N][] = [[6, 6, 1.5, 0], [1.4, 4.4, 1, 1], [9.6, 2, 1.1, 2], [12.4, 7.6, 1.3, 3], [5, 12, 1.1, 1], [0, 9.6, 0.9, 2], [11, 12.6, 1, 0], [4.4, 0.6, 0.9, 3], [15, 3.4, 0.9, 1], [-2.4, 5.4, 0.8, 0], [8.6, 16, 0.9, 2], [15.4, 11.4, 0.9, 3]]; const O = [7, 7]; const RR = 17; const lit = (x: N, y: N) => { const d = Math.hypot(x - O[0], y - O[1]) / RR * 0.55 + 0.04; return hold(t, d, d + 0.05, 0.84 + d * 0.15, 0.9 + d * 0.15); };
  return <><Sv><defs><LG id="s" c={['#5fd3cf', '#2fa5b8', '#1f7f9c']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(46, (i) => { const p = I(md(i * 0.7548) * 30 - 8, md(i * 0.5698) * 30 - 8); return <path key={i} d={`M${p[0] + wave(t, 1, i * 0.2) * 14} ${p[1]}q16 -9 32 0t32 0`} stroke="#bff3ea" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.35} />; })}
    {ra(4, (k) => { const q = (t - 0.02 - k * 0.035) / 0.6; if (q <= 0 || q >= 1) return null; const r = q * RR; return <path key={k} d={pg(ra(49, (i) => I(O[0] + Math.cos(i / 48 * TAU) * r, O[1] + Math.sin(i / 48 * TAU) * r)))} fill="none" stroke="#fff" strokeWidth={lp(17, 3, q) / (1 + k * 0.6)} opacity={(1 - q) * 0.9} />; })}
    {IS.map(([x, y, s, v], i) => { const c = [x + s, y + s], l = i === 0 ? hold(t, 0, 0.05, 0.84, 0.9) : lit(c[0], c[1]), b = wave(t, 2, i * 0.13) * 0.04 + Math.max(0, i === 0 ? pulse(t, 0.03, 0.025) : pulse(t, Math.hypot(c[0] - O[0], c[1] - O[1]) / RR * 0.55 + 0.07, 0.025)) * 0.5; const g = mx('#8fa9a0', '#f5d98a', l), gr2 = mx('#7f9a94', '#6fc46a', l); return {d: x + y, el: <g key={i}><path d={pg(ra(17, (k) => I(c[0] + Math.cos(k / 16 * TAU) * s * 1.55, c[1] + Math.sin(k / 16 * TAU) * s * 1.55)))} fill="#bff3ea" opacity={0.45} /><Bx I={I} x={x} y={y} z={-0.2 + b} w={s * 2} d={s * 2} h={0.4} c={g} /><Bx I={I} x={x + 0.25} y={y + 0.25} z={0.2 + b} w={s * 2 - 0.5} d={s * 2 - 0.5} h={0.22} c={gr2} />
      {v === 0 ? <><Bx I={I} x={c[0] - 0.55} y={c[1] - 0.55} z={0.42 + b} w={1.1} d={1.1} h={1.5} c={mx('#a9b8b5', '#ff8a6b', l)} /><g transform={fc(I, 'l', c[0] - 0.55, c[1] + 0.55, 1.92 + b)}>{ra(6, (k) => <rect key={k} x={0.16 + (k % 2) * 0.46} y={0.2 + Math.floor(k / 2) * 0.42} width={0.3} height={0.24} fill={mx('#6f807d', '#fff6c9', l)} />)}</g></> : v === 1 ? <><Bx I={I} x={c[0] - 0.5} y={c[1] - 0.4} z={0.42 + b} w={1} d={0.8} h={0.6} c={mx('#b5c2bf', '#fff6e6', l)} /><path d={pg([I(c[0] - 0.6, c[1] + 0.5, 1.02 + b), I(c[0] + 0.6, c[1] + 0.5, 1.02 + b), I(c[0] + 0.6, c[1], 1.6 + b), I(c[0] - 0.6, c[1], 1.6 + b)])} fill={mx('#93a5a1', '#e0604f', l)} /><path d={pg([I(c[0] + 0.6, c[1] + 0.5, 1.02 + b), I(c[0] + 0.6, c[1] - 0.5, 1.02 + b), I(c[0] + 0.6, c[1], 1.6 + b)])} fill={mx('#7f918d', '#b8432f', l)} /></> : v === 2 ? ra(3, (k) => { const p = I(c[0] - 0.4 + k * 0.4, c[1] + 0.3 - (k % 2) * 0.5, 0.42 + b); return <g key={k} transform={`translate(${p[0]} ${p[1]})`}><path d="M0 0V-14" stroke="#7a5236" strokeWidth={6} /><path d="M-19 -10L0 -62L19 -10Z" fill={mx('#8fa39e', '#3f9a5a', l)} /><path d="M0 -62L19 -10H0Z" fill={mx('#7a8f8a', '#2b7a48', l)} /></g>; }) : <><Bx I={I} x={c[0] - 0.24} y={c[1] - 0.24} z={0.42 + b} w={0.48} d={0.48} h={1.9} c={mx('#b5c2bf', '#fff', l)} /><Bx I={I} x={c[0] - 0.3} y={c[1] - 0.3} z={2.32 + b} w={0.6} d={0.6} h={0.4} c={mx('#93a5a1', '#ffcf4a', l)} /></>}
      {l > 0.1 && (() => { const p = I(c[0], c[1], [2.3, 1.9, 1.9, 3][v] + b); return <g transform={`translate(${p[0]} ${p[1] - 14}) scale(${l})`}><circle r={23} fill="#fff" /><path d="M-10 0L-3 8L11 -8" stroke="#22a884" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; })()}</g>}; }).sort((a, b) => a.d - b.d).map((q) => q.el)}
  </Sv><Gr a={0.05} /></>; };
