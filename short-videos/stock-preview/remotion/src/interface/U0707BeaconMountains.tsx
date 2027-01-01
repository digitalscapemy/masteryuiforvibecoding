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

/** menara unggun api menghantar isyarat merentas gunung. */
export const U0707BeaconMountains: React.FC = () => { const t = md(useT() + 0.45); const r = mulberry32(17); const PK = [[200, 560, 0.5], [520, 470, 0.58], [820, 520, 0.66], [1110, 400, 0.78], [1420, 470, 0.95], [1700, 330, 1.15]]; const lit = (i: N) => hold(t, 0.05 + i * 0.1, 0.09 + i * 0.1, 0.8 + i * 0.012, 0.9 + i * 0.012); const Mt: React.FC<{x: N; y: N; w: N; c: string; l: N; sd: N}> = ({x, y, w, c, l, sd}) => { const q = mulberry32(sd), b = 1100, L = ra(4, (i) => [x - w * (i + 1) / 4 * (0.8 + q() * 0.3), lp(y, b, (i + 1) / 4)]), R = ra(4, (i) => [x + w * (i + 1) / 4 * (0.8 + q() * 0.3), lp(y, b, (i + 1) / 4)]), M = ra(4, (i) => [x + (q() - 0.4) * w * 0.24, lp(y, b, (i + 1) / 4)]); const o: React.ReactNode[] = []; const T = [x, y]; const f = (p: N[][], m: N, warm: N, k: string) => <path key={k} d={pg(p)} fill={mx(m < 0 ? mx(c, '#0c0826', -m) : mx(c, '#b9a3ff', m), '#ff9a4a', warm * l)} />; o.push(f([T, L[0], M[0]], 0.28, 0.5, 'a'), f([T, M[0], R[0]], -0.25, 0.25, 'b')); for (let i = 0; i < 3; i++) o.push(f([L[i], L[i + 1], M[i]], 0.16 - i * 0.05, 0.2 / (i + 1), 'c' + i), f([L[i + 1], M[i + 1], M[i]], 0.06 - i * 0.04, 0.12 / (i + 1), 'd' + i), f([M[i], M[i + 1], R[i]], -0.2, 0.06, 'e' + i), f([M[i + 1], R[i + 1], R[i]], -0.36, 0.03, 'f' + i)); return <g>{o}</g>; };
  return <><Sv><defs><LG id="s" c={['#0c0a2b', '#2b1a5c', '#6b3a86', '#c9687f']} /><RG id="g" c="#ff8a3a" a={0.95} m="#fff0b0" /></defs><rect width={W} height={H} fill="url(#s)" />{ra(110, (i) => <circle key={i} cx={r() * W} cy={r() * 620} r={0.9 + r() * 2} fill="#fff" opacity={0.3 + 0.5 * Math.abs(wave(t, 1 + i % 3, r()))} />)}<circle cx={330} cy={190} r={54} fill="#ffe9cf" /><circle cx={352} cy={180} r={48} fill="#1a1242" />
    {ra(7, (i) => <path key={i} d={pg([[i * 330 - 260, 1080], [i * 330 - 20, 560 + i * 67 % 120], [i * 330 + 260, 1080]])} fill="#5f3a80" opacity={0.7} />)}
    {PK.map(([x, y, s], i) => { const l = lit(i); return <g key={i}><circle cx={x} cy={y - 20 * s} r={330 * s} fill="url(#g)" opacity={l * (0.5 + 0.05 * wave(t, 7, i * 0.3))} /><Mt x={x} y={y} w={460 * s} c={mx('#5a3f96', '#33235f', i / 6)} l={l} sd={i + 3} /><g transform={`translate(${x} ${y + 6}) scale(${s})`}><path d="M-40 0L-22 -44H22L40 0Z" fill="#1c1236" /><path d="M-34 -44H34L24 -62H-24Z" fill="#2f2050" />{l > 0.02 && <g transform={`translate(0 -58) scale(${l})`}>{ra(5, (k) => { const h = 70 + 40 * (k % 2) + 20 * wave(t, 6 + k, i * 0.2 + k * 0.3), q = -24 + k * 12; return <path key={k} d={`M${q - 15} 0L${q + wave(t, 5, k * 0.2) * 9} ${-h}L${q + 15} 0Z`} fill={['#ff6a2a', '#ffb03a', '#ffe28a', '#ff8a2f', '#ffd05a'][k]} />; })}</g>}{l > 0.1 && ra(7, (k) => { const p = md(k / 7 + t * 4); return <path key={'p' + k} d="M0 -5L5 0L0 5L-5 0Z" fill="#ffc46a" transform={`translate(${Math.sin(k * 3 + p * 4) * 34} ${-90 - p * 170})`} opacity={(1 - p) * l} />; })}</g></g>; })}
    {ra(5, (i) => <rect key={i} x={md(i * 0.23 + t) * 2500 - 500} y={760 + i * 50} width={480} height={26} rx={13} fill="#c99ac9" opacity={0.13} />)}
  </Sv><Gr a={0.06} /></>; };
