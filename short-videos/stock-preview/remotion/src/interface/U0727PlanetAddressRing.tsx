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

/** bar alamat kapsul dengan planet kecil mengorbit. */
export const U0727PlanetAddressRing: React.FC = () => { const t = useT(); const PL: [N, N, N, string, N][] = [[620, 1, 46, '#ff9f8a', 0], [760, -1, 64, '#8fd0c8', 0.3], [690, 1, 34, '#ffd27a', 0.55], [840, 1, 78, '#a99bf0', 0.78]]; const tl = -0.24; const it = PL.map(([r, d, s, c, o], i) => { const a = TAU * (t * d + o), x = Math.cos(a) * r, z = Math.sin(a) * r, y = z * (0.24 + i * 0.05); return {i, z, s: s * (1 + z / 2400), c, x: 960 + x, y: 560 + y + x * tl * (i % 2 ? -0.4 : 0.55)}; }); const Pn = ({q}: {q: (typeof it)[0]}) => <g transform={`translate(${q.x} ${q.y}) scale(${q.s / 50})`}><circle r={50} fill={mx(q.c, '#5a3f8a', 0.35)} /><circle r={48} cx={-2} cy={-3} fill={q.c} /><circle r={40} cx={-7} cy={-10} fill={mx(q.c, '#ffffff', 0.18)} />{q.i === 0 && <><circle cx={14} cy={8} r={10} fill={mx(q.c, '#5a3f8a', 0.2)} /><circle cx={-20} cy={20} r={7} fill={mx(q.c, '#5a3f8a', 0.2)} /></>}{q.i === 1 && <path d="M-46 8Q0 26 46 2M-44 -12Q0 6 42 -18" stroke="#fff" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />}{q.i === 3 && <ellipse rx={84} ry={19} fill="none" stroke="#ffd9ec" strokeWidth={12} transform="rotate(-16)" strokeDasharray="190 120" strokeDashoffset={-170} />}<ellipse cx={-18} cy={-24} rx={12} ry={8} fill="#fff" opacity={0.7} transform="rotate(-30 -18 -24)" /></g>;
  return <><Sv><defs><radialGradient id="b" cx=".5" cy=".5" r=".75"><stop offset="0" stopColor="#f6e6ff" /><stop offset=".6" stopColor="#d4c2f5" /><stop offset="1" stopColor="#a78fe0" /></radialGradient><LG id="c" c={['#ffffff', '#f3ecff', '#cbb9ec']} /><LG id="in" c={['#e6dafa', '#fbf7ff']} /><RG id="s" c="#6a4fb0" a={0.45} /></defs><rect width={W} height={H} fill="url(#b)" />{ra(40, (i) => <circle key={i} cx={i * 211 % 1920} cy={i * 137 % 1080} r={3 + i % 4 * 2} fill="#fff" opacity={0.45 + 0.4 * wave(t, 1 + i % 2, i * 0.17)} />)}
    {PL.map(([r], i) => <ellipse key={i} cx={960} cy={560} rx={r} ry={r * (0.24 + i * 0.05)} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={4} strokeDasharray="3 15" strokeLinecap="round" transform={`matrix(1 ${tl * (i % 2 ? -0.4 : 0.55)} 0 1 0 ${-960 * tl * (i % 2 ? -0.4 : 0.55)})`} />)}<ellipse cx={960} cy={960} rx={520} ry={46} fill="url(#s)" />{it.filter((q) => q.z < 0).sort((a, b) => a.z - b.z).map((q) => <Pn key={q.i} q={q} />)}
    <g transform={`translate(960 ${560 + wave(t, 1) * 14}) rotate(${wave(t, 1, 0.2) * 1.6})`}><rect x={-470} y={-96} width={940} height={212} rx={106} fill="#8f78cc" /><rect x={-470} y={-110} width={940} height={212} rx={106} fill="url(#c)" /><rect x={-420} y={-64} width={840} height={120} rx={60} fill="url(#in)" /><rect x={-414} y={-54} width={828} height={110} rx={55} fill="#fdfbff" /><path d="M-356 -6v-16q0 -18 18 -18t18 18v16" stroke="#8f78cc" strokeWidth={11} fill="none" /><rect x={-366} y={-8} width={56} height={42} rx={11} fill="#8f78cc" /><rect x={-266} y={-14} width={300} height={28} rx={14} fill="#ff9f8a" /><rect x={50} y={-14} width={120} height={28} rx={14} fill="#8fd0c8" />{<rect x={186} y={-30} width={8} height={60} rx={4} fill="#5a3f8a" opacity={wave(t, 6) > 0 ? 1 : 0} />}<circle cx={352} r={38} fill="#a99bf0" /><circle cx={348} cy={-5} r={14} stroke="#fff" strokeWidth={8} fill="none" /><path d="M358 6L370 18" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><path d="M-380 -88H300" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.9} /></g>
    {it.filter((q) => q.z >= 0).sort((a, b) => a.z - b.z).map((q) => <Pn key={q.i} q={q} />)}
  </Sv><Gr a={0.05} /></>; };
