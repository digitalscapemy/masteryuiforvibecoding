import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** pai mini berpenutup bintang | pai berputar bergilir dalam grid | kertas pembakar | knolling dari atas | knolling | emas, hijau sage | corak penuh */
export const X0210MincePieGrid: React.FC = () => {
  const t = useT();
  const cols = 6, rows = 3, pie = (i: number) => { const ty = (i * 5) % 4; return <g>
      <circle r={132} fill="#a8672b" /><path d={S(N(40).map((k) => { const a = (k / 40) * TAU, r = k % 2 ? 134 : 122; return [r * Math.cos(a), r * Math.sin(a)]; }))} fill="#dca252" /><circle r={106} fill="#b87a36" /><circle r={100} fill="#4a1a14" />{N(14).map((k) => <ellipse key={k} cx={76 * Math.cos(k * 2.4) * Math.sqrt((k + 1) / 14)} cy={76 * Math.sin(k * 2.4) * Math.sqrt((k + 1) / 14)} rx={15} ry={11} fill={['#7a2a1a', '#2c0d0a', '#a8472a'][k % 3]} />)}
      {ty === 0 && <><path d={P(star(4, 6, 108, 54))} fill="#8d5220" opacity={0.6} strokeLinejoin="round" stroke="#8d5220" strokeWidth={14} /><path d={P(star(0, 0, 104, 52))} fill="#eebb6c" stroke="#eebb6c" strokeWidth={16} strokeLinejoin="round" /><path d={N(5).map((k) => `M0 0L${80 * Math.cos(-Math.PI / 2 + (k * TAU) / 5)} ${80 * Math.sin(-Math.PI / 2 + (k * TAU) / 5)}`).join('')} stroke="#c98a3d" strokeWidth={5} strokeLinecap="round" /></>}
      {ty === 1 && <g>{[-60, -20, 20, 60].map((x) => { const l = Math.sqrt(104 * 104 - x * x); return <g key={x}><path d={`M${x} ${-l}V${l}`} stroke="#eebb6c" strokeWidth={22} /><path d={`M${x + 11} ${-l}V${l}`} stroke="#b87a36" strokeWidth={3} /></g>; })}{[-60, -20, 20, 60].map((y, r) => [-80, -40, 0, 40, 80].map((x, c) => (r + c) % 2 ? <rect key={`${y}${x}`} x={x - 21} y={y - 11} width={42} height={22} fill="#f5ca80" stroke="#b87a36" strokeWidth={2} /> : null))}</g>}
      {ty === 2 && <><circle r={102} fill="#eebb6c" /><path d="M0 62C-70 14 -62 -46 -26 -46C-8 -46 0 -30 0 -22C0 -30 8 -46 26 -46C62 -46 70 14 0 62Z" fill="#5a1d14" /><path d="M0 48C-54 10 -50 -36 -26 -36C-8 -36 0 -18 0 -12" stroke="#a8472a" strokeWidth={6} fill="none" /></>}
      {ty === 3 && <g>{N(8).map((k) => <path key={k} d="M0 0Q34 -40 0 -100Q-34 -40 0 0Z" fill={k % 2 ? '#f3c677' : '#e3aa58'} stroke="#b87a36" strokeWidth={3} transform={rot(k * 45)} />)}<circle r={16} fill="#c51d2a" /></g>}
      {rnd(i + 40, 26, 3).map((q, k) => <circle key={k} cx={(q[0] - 0.5) * 190} cy={(q[1] - 0.5) * 190} r={2 + q[2] * 4} fill="#fff" opacity={0.75} />)}</g>; };
  return <Sv bg="#a9bfa2"><defs><R id="b" r={0.75} s="0 #bccfb3, 1 #8fa98a" /></defs><rect width={W} height={H} fill="url(#b)" />{N(13).map((i) => <path key={i} d={`M${i * 160} 0V1080M0 ${i * 90}H1920`} stroke="#fff" strokeWidth={2} opacity={0.13} />)}
    {N(cols * rows).map((i) => { const c = i % cols, r = Math.floor(i / cols), x = 160 + c * 320, y = 180 + r * 360, ph = (c + r * 1.5) / 11, k = win(t, ph * 0.8 + 0.02, ph * 0.8 + 0.2, 9, 10), up = Math.sin(cl((t - ph * 0.8 - 0.02) / 0.18) * Math.PI), a = k * 360; return <g key={i}><ellipse cx={x + 12 + up * 22} cy={y + 18 + up * 34} rx={132} ry={130} fill="#3f5a42" opacity={0.38 - up * 0.14} /><g transform={tr(x, y - up * 14, 1 + 0.1 * up, a)}>{pie(i)}</g></g>; })}
    {N(5).map((c) => N(2).map((r) => <g key={`${c}${r}`} transform={tr(320 + c * 320, 360 + r * 360, 1, 30 * wave(t, 1, (c + r) / 5) + c * 40)}>{(c + r) % 2 ? <>{N(8).map((k) => <ellipse key={k} cy={-19} rx={6} ry={17} fill="#6b3515" transform={rot(k * 45)} />)}<circle r={8} fill="#a86a35" /></> : <><path d="M0 0C10 -14 24 -12 34 -26C40 -12 52 -10 62 0C50 8 40 12 34 24C24 12 10 12 0 0Z" fill="#2f7a4a" /><path d="M0 0C-10 -14 -24 -12 -34 -26C-40 -12 -52 -10 -62 0C-50 8 -40 12 -34 24C-24 12 -10 12 0 0Z" fill="#3c8f59" /><circle r={11} fill="#c51d2a" /><circle cx={12} cy={-10} r={10} fill="#d93440" /></>}</g>))}
  </Sv>;
};
