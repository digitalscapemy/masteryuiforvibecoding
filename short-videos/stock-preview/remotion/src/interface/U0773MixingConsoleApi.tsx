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

/** meja pengadun bunyi dengan pelaras setiap perkhidmatan. */
export const U0773MixingConsoleApi: React.FC = () => { const t = useT(); const n = 10, w = 176, lv = (i: N) => cl(0.52 + 0.24 * wave(t, 2, i * 0.29) + 0.16 * wave(t, 5, i * 0.61) + 0.1 * wave(t, 9, i * 0.17), 0.05, 1), fd = (i: N) => 0.5 + 0.4 * wave(t, 1, i * 0.31); return <><Sv><defs><LG id="b" c={['#0d0f13', '#191d24', '#262b34']} /><LG id="p" c={['#3a414d', '#2b313b', '#20252d']} /><LG id="f" c={['#f2f4f7', '#9aa3b0', '#5f6876', '#c9d0da']} o={[0, 0.47, 0.53, 1]} /><LG id="k" c={['#5a6472', '#1b1f26']} /><RG id="g" c="#3fe08a" a={0.28} /></defs><rect width={W} height={H} fill="url(#b)" /><ellipse cx={960} cy={380} rx={1000} ry={260} fill="url(#g)" /><path d="M96 330H1824L1960 1100H-40Z" fill="#101318" /><path d="M110 322H1810L1940 1080H-20Z" fill="url(#p)" /><path d="M110 322H1810" stroke="#7f8b9c" strokeWidth={5} />
    {ra(n, (i) => { const X = (u: N, y: N) => 960 + (i - n / 2 + u) * (w * (0.955 + (y - 322) / 758 * 0.16)); const y0 = 356, L = lv(i), F = fd(i), S = [330, 1]; const fy = lp(980, 700, F), fx = X(0.36, fy); return <g key={i}><path d={`M${X(0, 322)} 322L${X(0, 1080)} 1080`} stroke="#14181e" strokeWidth={6} /><path d={`M${X(0, 322) + 5} 322L${X(0, 1080) + 5} 1080`} stroke="#566070" strokeWidth={2} />
      <path d={pg([[X(0.14, 340), 340], [X(0.86, 340), 340], [X(0.86, 480), 480], [X(0.14, 480), 480]])} fill="#07090c" stroke="#4a5362" strokeWidth={3} />{ra(12, (k) => { const on = k / 12 < L, y = 470 - k * 10.6; return [0, 1].map((s) => <rect key={k + '-' + s} x={X(0.22 + s * 0.31, y)} y={y - 7} width={w * 0.26} height={7} fill={k > 9 ? '#ff5a4a' : k > 7 ? '#ffb52e' : '#3fe08a'} opacity={on ? 1 : 0.13} />); })}
      {[0, 1].map((k) => { const y = 535 + k * 78, x = X(0.5, y), a = -130 + 260 * (0.5 + 0.38 * wave(t, 1, i * 0.23 + k * 0.4)); return <g key={k} transform={`translate(${x} ${y})`}>{ra(9, (q) => <path key={q} d="M0 -38V-32" stroke="#7f8b9c" strokeWidth={3} transform={`rotate(${-130 + q * 32.5})`} />)}<ellipse cy={6} rx={30} ry={28} fill="#0a0c10" /><circle r={28} fill="url(#k)" stroke="#0a0c10" strokeWidth={3} /><path d="M0 -25V-9" stroke={k ? '#ffb52e' : '#3fe08a'} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} /></g>; })}
      <path d={`M${X(0.36, 690)} 690L${X(0.36, 1000)} 1000`} stroke="#080a0d" strokeWidth={13} strokeLinecap="round" />{ra(9, (k) => { const y = 695 + k * 38; return <path key={k} d={`M${X(0.5, y)} ${y}h${k % 4 === 0 ? 24 : 14}`} stroke="#8a95a6" strokeWidth={3} />; })}<g transform={`translate(${fx} ${fy})`}><rect x={-26} y={-34} width={60} height={80} rx={8} fill="#06080b" opacity={0.5} /><rect x={-30} y={-42} width={60} height={80} rx={8} fill="url(#f)" stroke="#0a0c10" strokeWidth={3} /><path d="M-30 -2H30" stroke={['#3fe08a', '#ffb52e', '#3fe08a', '#5fc9ff'][i % 4]} strokeWidth={7} /></g>
      {[0, 1, 2].map((k) => { const y = 730 + k * 92, on = Math.sin(TAU * (t * 2 + i * 0.37 + k * 0.29)) > 0; return <g key={k} transform={`translate(${X(0.8, y)} ${y})`}><rect x={-19} y={-19} width={38} height={38} rx={8} fill="#0d1015" stroke="#566070" strokeWidth={3} /><rect x={-12} y={-12} width={24} height={24} rx={5} fill={['#3fe08a', '#ffb52e', '#ff5a4a'][k]} opacity={on ? 1 : 0.22} /></g>; })}</g>; })}
    {ra(8, (i) => <path key={i} d={`M${260 + i * 200} 322C${260 + i * 200} 260 ${200 + i * 214} 250 ${210 + i * 214} -20`} stroke="#07090c" strokeWidth={17} fill="none" />)}{ra(8, (i) => <rect key={i} x={244 + i * 200} y={290} width={32} height={34} rx={5} fill="#8a95a6" />)}
  </Sv><Gr a={0.06} /></>; };
