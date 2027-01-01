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

/** tempat letak kereta berisi tetingkap pelayar beroda. */
export const U0729ParkedWindowsLot: React.FC = () => { const t = useT(); const I = mk(940, 210, 54), K = '#23262f'; const Cr: React.FC<{x: N; y: N; c: string; v: N; o?: N; r?: N}> = ({x, y, c, v, o = 1, r = 0}) => <g opacity={o}>{[0.35, 1.45].map((w) => { const p = I(x + 1.25, y + w * 1 + 0.1, 0.24); return <ellipse key={w} cx={p[0]} cy={p[1]} rx={10} ry={14} fill={K} />; })}<Bx I={I} x={x} y={y} z={0.3} w={1.2} d={2} h={0.34} c={c} st={K} sw={4} /><Bx I={I} x={x + 0.5} y={y + 0.1} z={0.64} w={0.14} d={1.8} h={1.5} c="#fff" st={K} sw={4} /><g transform={fc(I, 'r', x + 0.64, y + 0.1, 2.14)}><rect width={1.8} height={0.3} fill={c} /><circle cx={0.2} cy={0.15} r={0.06} fill={K} /><circle cx={0.38} cy={0.15} r={0.06} fill={K} />{v === 0 ? <><rect x={0.16} y={0.44} width={1.46} height={0.5} fill={mx(c, '#ffffff', 0.5)} /><path d="M.16 1.14H1.6M.16 1.32H1" stroke={K} strokeWidth={0.07} /></> : v === 1 ? ra(4, (k) => <rect key={k} x={0.16 + (k % 2) * 0.78} y={0.44 + Math.floor(k / 2) * 0.5} width={0.66} height={0.4} fill={k % 3 ? '#d9dde6' : mx(c, '#ffffff', 0.4)} />) : <path d="M.16 .56H1.6M.16 .8H1.2M.16 1.04H1.5M.16 1.28H.9" stroke={K} strokeWidth={0.08} />}<path d="M0 .3H1.8" stroke={K} strokeWidth={0.05} /></g>{[0.25, 1.6].map((w) => <path key={w} d={pg([I(x + 1.2, y + w, 0.58), I(x + 1.2, y + w + 0.26, 0.58), I(x + 1.2, y + w + 0.26, 0.4), I(x + 1.2, y + w, 0.4)])} fill="#ffe27a" stroke={K} strokeWidth={2} />)}</g>; const C = ['#ff7f6a', '#5fb4f0', '#ffc94a', '#7fd09a', '#b79cf0'];
  const out = seg(t, 0.06, 0.42), inn = seg(t, 0.5, 0.9), ox = out < 0.5 ? lp(0.6, 4.6, out * 2) : 4.6, oy = out < 0.5 ? 4.1 : lp(4.1, -12, es((out - 0.5) * 2)), ix = inn < 0.55 ? 4.6 : lp(4.6, 0.6, es((inn - 0.55) / 0.45)), iy = inn < 0.55 ? lp(18, 4.1, es(inn / 0.55)) : 4.1; const its: {d: N; g: React.ReactNode}[] = []; ra(6, (i) => { const y = -2.4 + i * 2.6 - 1.1 + 0.0; if (i !== 2) its.push({d: 0.6 + (-1.1 + i * 2.6), g: <Cr key={'a' + i} x={0.6} y={-1.1 + i * 2.6} c={C[i % 5]} v={i % 3} />}); if (i !== 4 && i !== 1) its.push({d: 8 + (-1.1 + i * 2.6), g: <Cr key={'b' + i} x={8.2} y={-1.1 + i * 2.6} c={C[(i + 2) % 5]} v={(i + 1) % 3} />}); }); if (t < 0.44) its.push({d: ox + oy + 0.5, g: <Cr key="o" x={ox} y={oy} c="#ffc94a" v={2} />}); if (t > 0.48) its.push({d: ix + iy + 0.5, g: <Cr key="n" x={ix} y={iy} c={t > 0.48 ? '#ffc94a' : '#ffc94a'} v={2} />});
  return <><Sv bg="#e9ebf0"><path d={pg([I(-2, -14), I(12, -14), I(12, 22), I(-2, 22)])} fill="#cfd3dd" stroke={K} strokeWidth={5} /><path d={pg([I(-0.4, -14), I(10.6, -14), I(10.6, 22), I(-0.4, 22)])} fill="#b9bfcc" />{ra(8, (i) => <g key={i}>{[0, 7.6].map((x) => <path key={x} d={pg([I(x, -1.4 + i * 2.6 - 0.0), I(x + 2.8, -1.4 + i * 2.6)], false)} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />)}</g>)}<path d={pg([I(5.3, -14), I(5.3, 22)], false)} stroke="#fff" strokeWidth={8} strokeDasharray="36 28" />{[-6, 8, 16].map((y, i) => <g key={i} transform={fc(I, 'a', 4.3, y, 0)}><path d="M0 .9V0M-.3 .3L0 0L.3 .3" stroke="#fff" strokeWidth={0.13} fill="none" /></g>)}
    {its.sort((a, b) => a.d - b.d).map((q) => q.g)}
    {(() => { const p = I(11.4, 11.6, 0); return <g transform={`translate(${p[0]} ${p[1]})`}><path d="M0 0V-190" stroke={K} strokeWidth={11} /><rect x={-54} y={-300} width={108} height={116} rx={16} fill="#3f7ff0" stroke={K} strokeWidth={6} /><path d="M-26 -270h52v34h-52ZM-26 -222h52" stroke="#fff" strokeWidth={9} fill="none" strokeLinejoin="round" /></g>; })()}{[[-1.2, 6], [-1.2, 12], [11.4, 1], [11.4, 7.4]].map(([x, y], i) => { const p = I(x, y); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${wave(t, 1, i * 0.2) * 2})`}><path d="M0 0V-44" stroke={K} strokeWidth={9} /><circle cy={-80} r={44} fill="#8fd0a0" stroke={K} strokeWidth={5} /></g>; })}
  </Sv><Gr a={0.05} /></>; };
