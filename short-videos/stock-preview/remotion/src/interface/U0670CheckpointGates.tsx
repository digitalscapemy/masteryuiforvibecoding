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

/** kotak melalui tiga palang dengan lampu bertukar hijau. */
export const U0670CheckpointGates: React.FC = () => { const t = useT(); const I = mk(520, 260, 50), K = '#2a2f2c', gs = [3, 8.4, 13.8], n = 5, v = md(t * 2); const S = {stroke: K, strokeWidth: 5, strokeLinejoin: 'round' as const};
  const X = (i: N) => -5 + (i + v) * 5.4; const op = (g: N) => { let m = 0; for (let i = 0; i < n; i++) { const d = X(i) + 0.9 - g; m = Math.max(m, seg(d, -2.6, -1.3) - seg(d, 1.3, 2.3)); } return m; };
  const items: {d: N; g: React.ReactNode}[] = []; gs.forEach((g, k) => { const o = op(g), c = mx('#ff7a5c', '#35c27a', o); const a = o * 76 * Math.PI / 180, L = 3.5; const end = (q: N) => I(g + 0.3, 1.1 + Math.cos(a) * L * q, 1.55 + Math.sin(a) * L * q); items.push({d: g + 0.9, g: <g key={'g' + k}><Bx I={I} x={g} y={0.5} z={0} w={0.7} d={0.7} h={2.2} c="#f6f1e2" st={K} sw={5} /><Bx I={I} x={g + 0.1} y={0.6} z={2.2} w={0.5} d={0.5} h={0.9} c={c} st={K} sw={5} />{ra(6, (q) => <path key={q} d={pg([end(q / 6), end((q + 1) / 6)], false)} stroke={K} strokeWidth={20} strokeLinecap="round" />)}{ra(6, (q) => <path key={q} d={pg([end(q / 6), end((q + 1) / 6)], false)} stroke={q % 2 ? '#fff' : c} strokeWidth={11} />)}</g>}); });
  ra(n, (i) => { const x = X(i), dn = gs.filter((g) => x + 0.9 > g).length; items.push({d: x + 1.3, g: <g key={i} opacity={cl(Math.min((x + 5) * 0.8, (21 - x) * 0.7))}><Bx I={I} x={x} y={1.9} z={0.35} w={1.8} d={1.6} h={1.4} c={['#fffdf4', '#ffe7a3', '#bfe9d0', '#35c27a'][dn]} st={K} sw={5} /><path d={pg([I(x, 2.7, 1.75), I(x + 1.8, 2.7, 1.75)], false)} {...S} /><g transform={fc(I, 'l', x, 3.5, 1.75)}>{ra(3, (q) => <circle key={q} cx={0.42 + q * 0.48} cy={0.7} r={0.16} fill={q < dn ? K : 'none'} stroke={K} strokeWidth={0.07} />)}</g>{[0.35, 1.45].map((w) => { const p = I(x + w, 3.55, 0.25); return <ellipse key={w} cx={p[0]} cy={p[1]} rx={11} ry={15} fill={K} />; })}</g>}); });
  return <><Sv bg="#f2ecd9">{ra(9, (i) => <path key={i} d={pg([I(-8 + i * 3.6, -8), I(-8 + i * 3.6, 16)], false)} stroke="#e2d9bd" strokeWidth={4} />)}<path d={pg([I(-10, 1.1), I(26, 1.1), I(26, 4.3), I(-10, 4.3)])} fill="#d9e6d2" {...S} /><path d={pg([I(-10, 2.7), I(26, 2.7)], false)} stroke="#fff" strokeWidth={9} strokeDasharray="44 34" strokeDashoffset={0} />
    {ra(9, (i) => { const x = -4 + i * 2.6, y = i % 2 ? 6 : -2.4, p = I(x, y, 0), h = 60 + i % 3 * 26; return <g key={i} transform={`translate(${p[0]} ${p[1]})`}><path d={`M0 0V${-h}`} {...S} /><path d={`M0 ${-h - 70}C40 ${-h - 50} 36 ${-h + 20} 0 ${-h + 24}C-36 ${-h + 20} -40 ${-h - 50} 0 ${-h - 70}Z`} fill={i % 3 ? '#9bd1a8' : '#cfe3b4'} {...S} transform={`rotate(${wave(t, 1, i * 0.2) * 2})`} /></g>; })}
    {items.sort((a, b) => a.d - b.d).map((q) => q.g)}
  </Sv><Gr a={0.06} /></>; };
