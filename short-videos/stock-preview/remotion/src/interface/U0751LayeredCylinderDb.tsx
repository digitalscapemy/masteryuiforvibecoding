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

/** silinder pangkalan data terurai dengan lapisan bercahaya. */
export const U0751LayeredCylinderDb: React.FC = () => { const t = md(useT() + 0.4); const k = hold(t, 0.06, 0.34, 0.62, 0.9), cx = 1180, rx = 330, ry = 104, n = 4, h = 112; const P = ['#35c8ff', '#4f8bff', '#7f6bff', '#35e6c8']; return <><Sv><defs><radialGradient id="b" cx=".62" cy=".5"><stop offset="0" stopColor="#123a78" /><stop offset=".7" stopColor="#071633" /><stop offset="1" stopColor="#040a1c" /></radialGradient>{P.map((c, i) => <React.Fragment key={i}><linearGradient id={'s' + i} x1="0" x2="1"><stop stopColor={c} stopOpacity=".75" /><stop offset=".3" stopColor={c} stopOpacity=".28" /><stop offset=".7" stopColor={c} stopOpacity=".22" /><stop offset="1" stopColor={c} stopOpacity=".85" /></linearGradient><RG id={'g' + i} c={c} a={0.8} m="#fff" /></React.Fragment>)}<RG id="fl" c="#35c8ff" a={0.5} /></defs><rect width={W} height={H} fill="url(#b)" />{ra(9, (i) => <ellipse key={i} cx={cx} cy={940} rx={130 + i * 95} ry={28 + i * 20} fill="none" stroke="#2f6bd0" strokeWidth={2.5} opacity={0.5 - i * 0.05} />)}<ellipse cx={cx} cy={940} rx={520} ry={110} fill="url(#fl)" />
    <path d={`M${cx} 120V930`} stroke="#8fe0ff" strokeWidth={5} opacity={0.35 * k} strokeDasharray="6 14" strokeDashoffset={-20 * 8 * t} />
    {ra(n, (q) => { const i = n - 1 - q, c = P[i], y = 560 + (i - (n - 1) / 2) * (h + 8 + k * 62) + wave(t, 2, i * 0.15) * 7 * k, top = y - h / 2, bot = y + h / 2, dir = i % 2 ? -1 : 1; return <g key={i}><ellipse cx={cx} cy={bot + 22} rx={rx * 0.96} ry={ry * 0.9} fill={`url(#g${i})`} opacity={0.35 * k} /><path d={`M${cx - rx} ${top}V${bot}A${rx} ${ry} 0 0 0 ${cx + rx} ${bot}V${top}A${rx} ${ry} 0 0 1 ${cx - rx} ${top}Z`} fill={`url(#s${i})`} stroke="#dff6ff" strokeOpacity={0.6} strokeWidth={2.5} />
      {ra(26, (z) => { const a = TAU * (z / 26 + dir * t), s = Math.sin(a), x = cx + Math.cos(a) * rx * 0.995; return s > 0.02 && ra(2, (r) => <rect key={z + '-' + r} x={x - 20 * s} y={top + s * ry + 32 + r * 32} width={40 * s * ((z * 3 + r) % 4 ? 0.7 : 0.4)} height={13} rx={5} fill={(z + r * 2) % 5 ? c : '#fff'} opacity={0.3 + 0.7 * s} />); })}
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={mx('#0a2250', c, 0.28)} stroke="#eafaff" strokeWidth={4} opacity={0.92} /><ellipse cx={cx} cy={top} rx={rx * 0.9} ry={ry * 0.88} fill={`url(#g${i})`} opacity={0.3 + 0.35 * k} />{ra(3, (r) => <ellipse key={r} cx={cx} cy={top} rx={rx * (0.35 + r * 0.22)} ry={ry * (0.35 + r * 0.22)} fill="none" stroke="#fff" strokeWidth={3.5} opacity={0.6} strokeDasharray={`${50 + r * 40} ${34 + r * 20}`} strokeDashoffset={dir * (84 + r * 60) * 3 * t} />)}<path d={`M${cx - rx * 0.9} ${top + 20}V${bot + 10}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /></g>; })}
    {ra(26, (i) => { const q = md(i * 0.618 + t * (1 + i % 2)), a = i * 2.4; return <rect key={i} x={cx + Math.cos(a) * (rx + 40 + i % 5 * 30) * (1 - q * 0.2)} y={930 - q * 780} width={7} height={7 + i % 3 * 8} rx={3} fill="#8fe8ff" opacity={Math.sin(Math.PI * q) * 0.8} />; })}
  </Sv><Gr a={0.05} /></>; };
