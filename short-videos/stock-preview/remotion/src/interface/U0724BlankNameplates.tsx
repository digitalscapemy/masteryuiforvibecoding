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

/** deretan rumah dengan papan nama kosong bertukar warna. */
export const U0724BlankNameplates: React.FC = () => { const t = useT(); const n = 6, C = ['#e0704f', '#3f7fa8', '#f0b93f', '#5fa37f', '#c9607a', '#7a6fb5']; const ro = ['tri', 'flat', 'step', 'arc', 'tri', 'flat']; return <><Sv><defs><LG id="s" c={['#f7d3b0', '#fbe9cf', '#fdf4e3']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={300} cy={230} r={100} fill="#f29a5a" />{ra(4, (i) => <g key={i} transform={`translate(${md(i * 0.27 + t) * 2400 - 260} ${130 + i * 46})`}><rect x={-100} width={200} height={32} rx={16} fill="#fff" /><rect x={-50} y={-26} width={120} height={40} rx={20} fill="#fff" /></g>)}{ra(12, (i) => <rect key={i} x={i * 170 - 20} y={520 - (i * 53 % 130)} width={150} height={500} fill="#eccdaa" opacity={0.6} />)}
    {ra(n, (i) => { const x = 30 + i * 314, w = 290, h = [420, 500, 460, 440, 480, 430][i], y = 890 - h, c = C[i], ph = md(t * 2 - i / n * 1), fk = cl((ph - 0.1) / 0.16), cyc = Math.floor(t * 2 - i / n + 2), pc = fk < 0.5 ? C[md(i + cyc * 3 + 2, 6)] : C[md(i + (cyc + 1) * 3 + 2, 6)]; const dk = mx(c, '#2b1f3a', 0.28); return <g key={i}><rect x={x} y={y} width={w} height={h} fill={c} /><rect x={x + w * 0.5} y={y} width={w * 0.5} height={h} fill={dk} opacity={0.25} />{ro[i] === 'tri' ? <path d={`M${x - 16} ${y}L${x + w / 2} ${y - 130}L${x + w + 16} ${y}Z`} fill={dk} /> : ro[i] === 'flat' ? <rect x={x - 14} y={y - 30} width={w + 28} height={34} fill={dk} /> : ro[i] === 'arc' ? <path d={`M${x} ${y}A${w / 2} 110 0 0 1 ${x + w} ${y}Z`} fill={dk} /> : <path d={`M${x} ${y}V${y - 40}H${x + 60}V${y - 84}H${x + 120}V${y - 124}H${x + 170}V${y - 84}H${x + 230}V${y - 40}H${x + w}V${y}Z`} fill={dk} />}{ro[i] === 'tri' && <circle cx={x + w / 2} cy={y - 46} r={24} fill="#fdf4e3" />}
      {ra(4, (k) => { const on = wave(t, 1, i * 0.31 + k * 0.23) > -0.2; return <g key={k}><rect x={x + 34 + (k % 2) * 138} y={y + 40 + Math.floor(k / 2) * 116} width={84} height={84} rx={k % 2 ? 42 : 4} fill={on ? '#fff1b8' : '#3b3357'} /><path d={`M${x + 76 + (k % 2) * 138} ${y + 40 + Math.floor(k / 2) * 116}v84M${x + 34 + (k % 2) * 138} ${y + 82 + Math.floor(k / 2) * 116}h84`} stroke={dk} strokeWidth={6} /></g>; })}
      <rect x={x + 166} y={760} width={84} height={130} rx={i % 2 ? 42 : 4} fill="#3b3357" /><rect x={x + 166} y={802} width={84} height={88} fill="#3b3357" /><circle cx={x + 234} cy={834} r={6} fill="#f0b93f" />
      <g transform={`translate(${x + 82} 808)`}><rect x={-64} y={-38} width={128} height={76} rx={9} fill="#2b1f3a" opacity={0.3} transform="translate(5 8)" /><g transform={`scale(1 ${Math.max(0.05, Math.abs(Math.cos(Math.PI * fk)))})`}><rect x={-64} y={-38} width={128} height={76} rx={9} fill="#fdf4e3" stroke="#2b1f3a" strokeWidth={6} /><circle cx={-36} r={15} fill={pc} /><rect x={-10} y={-16} width={60} height={12} rx={6} fill={pc} /><rect x={-10} y={6} width={38} height={10} rx={5} fill={pc} opacity={0.5} /></g></g></g>; })}
    <rect y={890} width={W} height={40} fill="#d9c5b0" /><rect y={930} width={W} height={150} fill="#4a4360" />{ra(13, (i) => <rect key={i} x={i * 160 + 20} y={1000} width={90} height={12} fill="#f0b93f" />)}{[330, 960, 1590].map((x, i) => <g key={x}><path d={`M${x} 900V640`} stroke="#2b1f3a" strokeWidth={11} /><path d={`M${x - 26} 640H${x + 26}L${x + 16} 596H${x - 16}Z`} fill="#fff1b8" stroke="#2b1f3a" strokeWidth={6} /></g>)}
  </Sv><Gr a={0.05} /></>; };
