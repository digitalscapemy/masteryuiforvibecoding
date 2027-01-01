import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
const ell = (x: number, y: number, a: number, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

const I = (x: number, y: number, z: number) => [960 + (x - y) * 0.74, 690 + (x + y) * 0.427 - z * 0.854];
const Bx: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => <g><path d={P([I(x, y + b, z), I(x + a, y + b, z), I(x + a, y + b, z + h), I(x, y + b, z + h)])} fill={c[1]} /><path d={P([I(x + a, y, z), I(x + a, y + b, z), I(x + a, y + b, z + h), I(x + a, y, z + h)])} fill={c[2]} /><path d={P([I(x, y, z + h), I(x + a, y, z + h), I(x + a, y + b, z + h), I(x, y + b, z + h)])} fill={c[0]} /></g>;
const wl = (x: number, y: number, z: number, w: number, h: number, f: 'l' | 'r', c: string, o = 1) => <path key={`${x}${y}${z}`} d={P(f === 'l' ? [I(x, y, z), I(x + w, y, z), I(x + w, y, z + h), I(x, y, z + h)] : [I(x, y, z), I(x, y + w, z), I(x, y + w, z + h), I(x, y, z + h)])} fill={c} opacity={o} />;
/** kilang mainan berasap bintang | cerobong mengepul, lori keluar masuk | kawasan salji | isometrik | isometrik malam | navy, magenta | atas */
export const X0279ToyFactoryNight: React.FC = () => {
  const t = useT();
  const Tk: React.FC<{k: number; rv?: boolean; c: string[]; y: number}> = ({k, rv, c, y}) => { const q = rv ? 1 - k : k, x = -760 + q * 1520; return <g opacity={cl(Math.min(k, 1 - k) * 12)}>{<path d={P([I(x - 8, y + 74, 0), I(x + 148, y + 74, 0), I(x + 148, y - 4, 0), I(x - 8, y - 4, 0)])} fill="#0d0d33" opacity={0.3} />}<Bx x={x} y={y} z={8} a={92} b={62} h={56} c={c} />{wl(x + 38, y + 62, 8, 14, 56, 'l', '#ffd76b')}<Bx x={rv ? x - 44 : x + 96} y={y + 4} z={8} a={40} b={54} h={40} c={['#fff', '#d9dcf5', '#b9bde6']} />{[14, 70].map((w) => <path key={w} d={ell(I(x + w, y + 62, 9)[0], I(x + w, y + 62, 9)[1], 10, 11)} fill="#16163f" />)}</g>; };
  const win0 = (i: number) => 0.6 + 0.4 * wave(t, 1 + (i % 3), i * 0.17);
  return <Sv bg="#1c1a52"><defs><R id="b" y={0.6} r={0.85} s="0 #5a3a9a, .5 #2f2670, 1 #14123c" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(3, 60, 3).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 500} r={1.5 + q[2] * 2.5} fill="#fff" opacity={0.4 + 0.4 * wave(t, 2, q[2])} />)}
    <path d={P([I(-560, -560, 0), I(620, -560, 0), I(620, 560, 0), I(-560, 560, 0)])} fill="#dfe3fb" /><path d={P([I(-560, 560, 0), I(620, 560, 0), I(620, 560, -44), I(-560, 560, -44)])} fill="#a9aee6" /><path d={P([I(620, -560, 0), I(620, 560, 0), I(620, 560, -44), I(620, -560, -44)])} fill="#8287cf" />
    {[[-480, -460], [-300, -500], [480, -470], [-500, -200], [540, -250]].map(([x, y], i) => { const p = I(x, y, 0); return <g key={i} transform={tr(p[0], p[1])}><path d="M0 -150L34 -90H18L48 -40H20L58 10H-58L-20 -40H-48L-18 -90H-34Z" fill="#2f8f8f" /><path d="M0 -150L34 -90H18L48 -40H20L58 10H0Z" fill="#23706f" /></g>; })}
    <Bx x={-300} y={-380} a={300} b={260} h={210} c={['#fff', '#d8408a', '#a82c70']} />{N(4).map((i) => <Bx key={i} x={-300 + i * 75} y={-380} z={210} a={75} b={260} h={34} c={['#fff', '#f0609f', '#c03a80']} />)}{N(3).map((i) => wl(-270 + i * 92, -120, 110, 56, 66, 'l', '#ffe08a', win0(i)))}{N(3).map((i) => wl(-270 + i * 92, -120, 22, 56, 60, 'l', '#ffe08a', win0(i + 4)))}
    {[[40, -330], [130, -330]].map(([x, y], j) => <g key={j}><Bx x={x} y={y} a={56} b={56} h={380} c={['#fff', '#ef7a5a', '#c9533f']} />{[70, 190, 310].map((z) => <g key={z}>{wl(x, y + 56, z, 56, 28, 'l', '#fff')}{wl(x + 56, y, z, 56, 28, 'r', '#e9d9f0')}</g>)}</g>)}
    <Bx x={60} y={-260} a={360} b={330} h={170} c={['#eef0ff', '#4f6fd8', '#3a52b0']} />{N(4).map((i) => wl(84 + i * 84, 70, 90, 50, 54, 'l', '#ffe08a', win0(i + 8)))}{N(3).map((i) => wl(420, -230 + i * 104, 90, 62, 54, 'r', '#ffcf6b', win0(i + 12)))}{wl(150, 70, 0, 110, 74, 'l', '#16163f')}{wl(280, 70, 0, 110, 74, 'l', '#16163f')}<Bx x={60} y={-260} z={170} a={360} b={330} h={16} c={['#fff', '#fff', '#d9dcf5']} />
    {(() => { const p = I(240, -90, 186); return <g transform={`translate(${p[0]} ${p[1] - 40})`}><path d="M0 40V0" stroke="#16163f" strokeWidth={10} /><g transform={`scale(1 .8) ${rot(360 * t)}`}>{N(8).map((i) => <rect key={i} x={-12} y={-86} width={24} height={28} fill="#ffd76b" transform={rot(i * 45)} />)}<circle r={64} fill="#ffd76b" /><circle r={42} fill="#d8408a" /><path d={P(star(0, 0, 34, 15))} fill="#fff" /></g></g>; })()}
    {[68, 158].map((x, j) => N(7).map((i) => { const k = fr(i / 7 + t * 2 + j * 0.07), p = I(x, -302, 390); return <path key={`${j}${i}`} d={P(star(0, 0, 26 + 46 * k, 12 + 21 * k, 5))} fill={['#ffd76b', '#ff9dc8', '#fff'][i % 3]} opacity={0.85 * Math.sin(k * Math.PI)} transform={`translate(${p[0] + 40 * Math.sin(k * 6 + i) + 70 * k} ${p[1] - k * 330}) rotate(${k * 200})`} />; }))}
    <path d={P([I(-560, 180, 0), I(620, 180, 0), I(620, 400, 0), I(-560, 400, 0)])} fill="#8f92d6" /><path d={`M${I(-560, 290, 0).join(' ')}L${I(620, 290, 0).join(' ')}`} stroke="#fff" strokeWidth={7} strokeDasharray="34 26" />
    {[0, 0.34, 0.67].map((p, i) => <Tk key={i} k={fr(t + p)} y={200} rv c={[['#ff8fb8', '#e5487f', '#b93367'], ['#7fe0c8', '#35a98e', '#267f6b'], ['#ffb37a', '#ef7a3a', '#c25a24']][i]} />)}{[0.15, 0.5, 0.84].map((p, i) => <Tk key={`b${i}`} k={fr(t + p)} y={306} c={[['#8fb0ff', '#4f78e0', '#395bb5'], ['#ff8fb8', '#e5487f', '#b93367'], ['#7fe0c8', '#35a98e', '#267f6b']][i]} />)}
    <Snow p={fall(t, 6, 90)} />
  </Sv>;
};
