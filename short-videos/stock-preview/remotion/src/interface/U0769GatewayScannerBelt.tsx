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

/** mesin pengimbas bungkusan di pintu masuk perkhidmatan. */
export const U0769GatewayScannerBelt: React.FC = () => { const t = useT(); const I = mk(620, 290, 58), n = 9, v = md(t * 3), C = ['#ffc53a', '#5fb4f0', '#ff8f7a', '#7fd0a8']; const X = (i: N) => -4 + (i + v) * 2.4; const sc = Math.max(0, ...ra(n, (i) => Math.exp(-(((X(i) + 0.65 - 7.3) / 0.9) ** 2)))); const its: {d: N; g: React.ReactNode}[] = []; ra(n, (i) => { const x = X(i), id = md(i - Math.floor(t * 3), 3), ok = x > 8.2; its.push({d: x + 1.3, g: <g key={i} opacity={cl(Math.min((x + 4) * 1.4, (17.4 - x) * 1.2))}><Bx I={I} x={x} y={2.3} z={0.6} w={1.3} d={1.4} h={id === 1 ? 1.5 : 1.1} c={C[id]} /><g transform={fc(I, 'l', x, 3.7, 0.6 + (id === 1 ? 1.5 : 1.1))}><path d="M.5 0V.4" stroke="#fff" strokeWidth={0.2} opacity={0.8} />{ok && <g transform="translate(.85 .68)"><circle r={0.27} fill="#22b573" /><path d="M-.12 0L-.03 .1L.14 -.1" stroke="#fff" strokeWidth={0.08} fill="none" /></g>}</g></g>}); });
  its.push({d: 5.5, g: <g key="b"><Bx I={I} x={5} y={1} z={0} w={4.6} d={0.7} h={3.9} c="#3f7fe0" /></g>}); its.push({d: 9.6, g: <g key="t"><Bx I={I} x={5} y={4.3} z={0} w={4.6} d={0.7} h={2.0} c="#3f7fe0" /><Bx I={I} x={5} y={1} z={2.4} w={4.6} d={4} h={1.5} c="#eaf1fc" /><g transform={fc(I, 'l', 5, 5, 3.9)}><rect x={0.3} y={0.25} width={4} height={0.9} rx={0.16} fill="#14305f" />{ra(20, (i) => { const h = 0.12 + 0.5 * Math.abs(Math.sin(i * 1.7 + 0)) * (0.35 + sc * 0.65); return <rect key={i} x={0.46 + i * 0.19} y={0.7 - h / 2} width={0.1} height={h} fill={sc > 0.5 ? '#6fffc9' : '#5fb4f0'} />; })}</g><path d={pg([I(9.6, 1.75, 2.4), I(9.6, 4.25, 2.4), I(9.6, 4.25, 0.6), I(9.6, 1.75, 0.6)])} fill="#0f2447" opacity={0.25} />{ra(6, (i) => { const y = 1.8 + i * 0.41, sw = 0.12 * wave(t, 6, i * 0.15); return <path key={i} d={pg([I(9.62, y, 2.38), I(9.62, y + 0.36, 2.38), I(9.62 + sw, y + 0.36, 0.9), I(9.62 + sw, y, 0.9)])} fill={i % 2 ? '#2b5bb0' : '#1f4a94'} opacity={0.75} />; })}{[0, 1, 2].map((i) => { const p = I(5.6 + i * 0.7, 4.6, 3.9); return <g key={i} transform={`translate(${p[0]} ${p[1]})`}><ellipse rx={22} ry={13} fill="#c3d0e6" /><path d="M-15 -4A15 17 0 0 1 15 -4Z" fill={i === Math.floor(t * 12) % 3 ? '#ffc53a' : '#b58a3a'} /></g>; })}{(() => { const p = I(8.6, 3, 3.9); return <g transform={`translate(${p[0]} ${p[1]})`}><path d="M0 0V-50" stroke="#14305f" strokeWidth={11} /><circle cy={-96} r={58} fill={mx('#3f4f70', '#22b573', sc)} stroke="#fff" strokeWidth={9} /><path d="M-24 -96L-6 -78L26 -114" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + sc * 0.65} /></g>; })()}</g>});
  return <><Sv><defs><LG id="s" c={['#dcebff', '#b9d4f7']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(14, (i) => <path key={i} d={pg([I(-12 + i * 2.6, -12), I(-12 + i * 2.6, 18)], false) + pg([I(-12, -12 + i * 2.6), I(24, -12 + i * 2.6)], false)} stroke="#fff" strokeWidth={3} opacity={0.55} />)}{ra(5, (i) => <Bx key={i} I={I} x={-3 + i * 4.6} y={2.2} z={-1.1} w={0.5} d={1.6} h={1.2} c="#8fa9d9" />)}<Bx I={I} x={-4} y={2} z={0.05} w={22} d={2} h={0.5} c="#34466f" />{ra(44, (i) => { const x = -4 + md(i / 44 + t * 14 / 44) * 22; return <path key={i} d={pg([I(x, 2.1, 0.56), I(x, 3.9, 0.56)], false)} stroke="#4f6596" strokeWidth={5} />; })}<path d={pg([I(-4, 4, 0.34), I(18, 4, 0.34)], false)} stroke="#ffc53a" strokeWidth={6} />{its.sort((a, b) => a.d - b.d).map((q) => q.g)}</Sv><Gr a={0.04} /></>; };
