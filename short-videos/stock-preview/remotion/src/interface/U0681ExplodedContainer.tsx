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

/** kontena terbuka menjadi lapisan app terurai. */
export const U0681ExplodedContainer: React.FC = () => { const t = md(useT() + 0.4); const k = hold(t, 0.08, 0.36, 0.62, 0.9), I = mk(1120, 510, 92), b = wave(t, 2) * 0.05; const L = [['#1f5fd0', 0.55], ['#eef3fb', 0.3], ['#ff8a3c', 0.34], ['#eef3fb', 0.3], ['#2f8cf0', 0.34]] as [string, N][];
  const lay = (i: N) => -0.5 + 0.7 + i * (0.36 + k * 0.72) + b * i * k; const fz = (i: N) => lay(i);
  return <><Sv><defs><LG id="s" c={['#f5f8ff', '#d9e6fb']} /><RG id="g" c="#7fa3e0" a={0.5} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(12, (i) => <path key={i} d={pg([I(-9 + i * 2, -9), I(-9 + i * 2, 9)], false) + pg([I(-9, -9 + i * 2), I(13, -9 + i * 2)], false)} stroke="#c9d9f5" strokeWidth={2.5} fill="none" />)}<ellipse cx={1160} cy={730} rx={640} ry={260} fill="url(#g)" />
    <Bx I={I} x={0} y={0} z={-0.9} w={5} d={3} h={0.4} c="#2c56a8" /><Bx I={I} x={0} y={0} z={-0.5} w={5} d={0.12} h={0.8 * (1 - k * 0.0)} c="#1f5fd0" /><Bx I={I} x={0} y={0} z={-0.5} w={0.12} d={3} h={0.8} c="#1f5fd0" />
    {L.map(([c, h], i) => { const z = fz(i) - 0.55; const g = (x: N, y: N, w: N, d: N, hh: N, cc: string) => <Bx I={I} x={x} y={y} z={z + h} w={w} d={d} h={hh * (0.15 + 0.85 * k)} c={cc} />; return <g key={i}>{k > 0.03 && i > 0 && [[0.3, 2.7], [4.7, 2.7], [4.7, 0.3]].map(([x, y], q) => <path key={q} d={pg([I(x, y, fz(i - 1) - 0.55 + L[i - 1][1]), I(x, y, z)], false)} stroke="#5f86c9" strokeWidth={3} strokeDasharray="7 8" strokeDashoffset={-15 * 8 * t} opacity={k} />)}<Bx I={I} x={0.2} y={0.2} z={z} w={4.6} d={2.6} h={h} c={c} st="#b9cdf0" sw={2} />
      {i === 0 && <>{ra(4, (q) => <React.Fragment key={q}>{g(0.6 + q * 1.05, 0.8, 0.7, 1.4, 0.3, '#6fa2f5')}</React.Fragment>)}</>}{i === 1 && <g transform={fc(I, 'a', 0.2, 0.2, z + h)}>{ra(5, (q) => <path key={q} d={`M.5 ${0.5 + q * 0.4}H${[3.9, 2.8, 3.4, 2.2, 3.6][q]}`} stroke={q % 2 ? '#ff8a3c' : '#2f8cf0'} strokeWidth={0.14} strokeLinecap="round" />)}</g>}{i === 2 && ra(6, (q) => <React.Fragment key={q}>{g(0.6 + (q % 3) * 1.4, 0.55 + Math.floor(q / 3) * 1.05, 1, 0.75, 0.24, '#ffc08f')}</React.Fragment>)}{i === 3 && <g transform={fc(I, 'a', 0.2, 0.2, z + h)}>{[0.9, 2.3, 3.7].map((x, q) => <g key={q}><circle cx={x} cy={1.3} r={0.5} fill="none" stroke="#2f8cf0" strokeWidth={0.14} /><path d={`M${x} 1.3l${0.36 * Math.cos(TAU * (t * 2 + q * 0.3))} ${0.36 * Math.sin(TAU * (t * 2 + q * 0.3))}`} stroke="#ff8a3c" strokeWidth={0.12} strokeLinecap="round" /></g>)}</g>}{i === 4 && <g transform={fc(I, 'a', 0.2, 0.2, z + h)}><rect x={0.35} y={0.3} width={3.9} height={2} rx={0.16} fill="#fff" /><rect x={0.35} y={0.3} width={3.9} height={0.36} rx={0.14} fill="#ff8a3c" /><rect x={0.6} y={0.9} width={1.5} height={1.1} rx={0.08} fill="#bcd5fb" />{ra(3, (q) => <rect key={q} x={2.35} y={0.95 + q * 0.36} width={[1.5, 1.1, 1.3][q]} height={0.16} rx={0.08} fill="#2f8cf0" />)}</g>}</g>; })}
  </Sv><Gr a={0.03} /></>; };
