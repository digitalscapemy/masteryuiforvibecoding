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

/** kad jadual skema bersambung garis hubungan. */
export const U0796SchemaLinkCards: React.FC = () => { const t = useT(); const TB = [[1020, 130, 300, 5], [1480, 90, 290, 4], [620, 330, 290, 4], [1100, 560, 300, 5], [1560, 500, 280, 6], [690, 760, 280, 3]]; const p = (i: N) => [TB[i][0] + wave(t, 1, i * 0.19) * 15, TB[i][1] + wave(t, 1, i * 0.27 + 0.25) * 13]; const LK = [[0, 1, 1, 0], [2, 0, 1, 2], [0, 3, 3, 1], [3, 4, 2, 2], [1, 4, 3, 1], [5, 3, 0, 4], [2, 5, 3, 0]]; const ry = (i: N, r: N) => p(i)[1] + 92 + r * 50; return <><Sv><defs><radialGradient id="b" cx=".6" cy=".45" r=".8"><stop offset="0" stopColor="#1c5299" /><stop offset="1" stopColor="#0a2a5c" /></radialGradient></defs><rect width={W} height={H} fill="url(#b)" />{ra(49, (i) => <path key={i} d={`M${i * 40} 0V1080`} stroke="#fff" strokeWidth={i % 5 ? 1.2 : 2.6} opacity={0.13} />)}{ra(28, (i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke="#fff" strokeWidth={i % 5 ? 1.2 : 2.6} opacity={0.13} />)}
    {LK.map(([a, b, r, q], k) => { const A = p(a), B = p(b), same = Math.abs(A[0] - B[0]) < 200, l2r = A[0] < B[0]; const ax = same ? A[0] + TB[a][2] : l2r ? A[0] + TB[a][2] : A[0], bx = same ? B[0] + TB[b][2] : l2r ? B[0] : B[0] + TB[b][2], ay = ry(a, r), by = ry(b, q), mx2 = same ? Math.max(ax, bx) + 64 : (ax + bx) / 2; const d = `M${ax} ${ay}H${mx2}V${by}H${bx}`, di = same ? 1 : l2r ? -1 : 1; return <g key={k} fill="none" stroke="#fff" strokeLinejoin="round"><path d={d} strokeWidth={4} opacity={0.85} /><path d={d} pathLength={100} strokeWidth={11} stroke="#8fe3ff" strokeDasharray="5 45" strokeDashoffset={-50 * 2 * t - k * 7} strokeLinecap="round" /><path d={`M${bx + di * 22} ${by}L${bx} ${by - 13}M${bx + di * 22} ${by}L${bx} ${by + 13}`} strokeWidth={4} /><path d={`M${ax + (same || l2r ? 1 : -1) * 15} ${ay - 12}V${ay + 12}`} strokeWidth={4} /></g>; })}
    {TB.map(([, , w, n], i) => { const [x, y] = p(i), h = 78 + n * 50, hl = Math.floor(md(t * 2 + i * 0.21) * n); return <g key={i} transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={10} fill="#0f3a78" stroke="#fff" strokeWidth={5} /><path d={`M0 62V10Q0 0 10 0H${w - 10}Q${w} 0 ${w} 10V62Z`} fill="#fff" opacity={0.16} /><path d={`M0 62H${w}`} stroke="#fff" strokeWidth={4} /><ellipse cx={34} cy={22} rx={16} ry={6} fill="none" stroke="#fff" strokeWidth={4} /><path d="M18 22V42A16 6 0 0 0 50 42V22" fill="none" stroke="#fff" strokeWidth={4} /><path d={`M68 32H${w * 0.62}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />{ra(n, (r) => { const o = pulse(md(t * 2 + i * 0.21), (r + 0.5) / n, 0.5 / n); return <g key={r} transform={`translate(0 ${92 + r * 50})`}><rect x={8} y={-21} width={w - 16} height={42} rx={6} fill="#8fe3ff" opacity={o * 0.35} />{r === 0 ? <g stroke="#8fe3ff" strokeWidth={4} fill="none"><circle cx={28} r={8} /><path d="M36 0H54M48 0V8" /></g> : <rect x={24} y={-7} width={14} height={14} fill="none" stroke="#fff" strokeWidth={3} transform={r % 2 ? 'rotate(45 31 0)' : ''} />}<path d={`M68 0H${68 + 50 + (r * 37 + i * 23) % 70}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9} /><path d={`M${w - 62} 0H${w - 26}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} />{r < n - 1 && <path d={`M8 25H${w - 8}`} stroke="#fff" strokeWidth={1.6} opacity={0.35} />}</g>; })}</g>; })}
    <g stroke="#fff" strokeWidth={4} fill="none" opacity={0.7}><path d="M60 60H130M60 60V130M1860 1020H1790M1860 1020V950" /><circle cx={230} cy={260} r={92} strokeDasharray="6 10.06" transform={`rotate(${t * 20 * 4} 230 260)`} strokeWidth={3} pathLength={360} /><path d="M118 260H342M230 148V372" strokeWidth={2} /></g>
  </Sv><Gr a={0.09} /></>; };
