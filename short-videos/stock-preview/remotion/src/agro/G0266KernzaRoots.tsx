import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0266KernzaRoots: React.FC = () => {
  const t = useT(), k = hold(t + 0.42, 0.02, 0.5, 0.68, 0.97);
  const rt = useMemo(() => { const r = mulberry32(15), o: {d: string; w: number; a: number; c: number; g: number}[] = []; const mk = (x0: number, n: number, L: number, sp: number, gi: number) => { for (let i = 0; i < n; i++) { let x = x0 + (i - n / 2) * 7, y = 330; const p = [[x, y]], dx = (i - (n - 1) / 2) / n * sp; for (let q = 0; q < 12; q++) { x += dx / 12 * (q < 4 ? 2 : 0.5) + (r() - 0.5) * 20; y += L / 12 * (0.86 + r() * 0.2); p.push([x, y]); } o.push({d: sm(p), w: 9 - (i % 3) * 2, a: 0, c: i % 3, g: gi}); for (let q = 2; q < 12; q++) for (const s of [-1, 1]) { const [X, Y] = p[q]; if (r() < 0.75) o.push({d: `M${X} ${Y}q${s * 16} 6 ${s * (24 + r() * 26)} ${26 + r() * 24}`, w: 3.4, a: (q / 12) * 0.9, c: i % 3, g: gi}); } } }; mk(560, 13, 700, 420, 0); mk(1130, 7, 190, 150, 1); return o; }, []);
  const Gr = ({x, s, c}: {x: number; s: number; c: string}) => <g transform={`translate(${x} 334) scale(${s})`}>{R(13).map((i) => { const a = (i - 6) * 7 + wave(t, 2, i * 0.07) * 4; return <g key={i} transform={`rotate(${a})`}>{i % 2 ? <path d={leaf(250 + (i % 3) * 20, 15)} fill={i % 4 === 1 ? '#17a05a' : '#0b6e44'} stroke="#111" strokeWidth={4} /> : <g><path d="M0 0V-210" stroke="#111" strokeWidth={9} /><path d="M0 0V-210" stroke={c} strokeWidth={4} />{R(6).map((j) => [-1, 1].map((m) => <ellipse key={`${j}${m}`} cx={m * 8} cy={-200 - j * 15} rx={7} ry={12} transform={`rotate(${m * 22} ${m * 8} ${-200 - j * 15})`} fill={c} stroke="#111" strokeWidth={3} />))}</g>}</g>; })}</g>;
  const Ly: [number, string, string][] = [[330, '#ffcf24', '#f29d12'], [470, '#ff8a1e', '#e0610f'], [640, '#f4472f', '#bd2418'], [830, '#b11f4b', '#7d1034'], [990, '#4b1a5e', '#300c42']];
  return (
    <Svg bg="#8fe0ee">
      <defs>{Ly.map((l, i) => <pattern key={i} id={`p${i}`} width={30} height={30} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={15} cy={15} r={4 + i * 1.1} fill={l[2]} /></pattern>)}<pattern id="sk" width={34} height={34} patternUnits="userSpaceOnUse"><circle cx={17} cy={17} r={7} fill="#fff" /></pattern></defs>
      <rect width={W} height={334} fill="url(#sk)" opacity={0.55} /><circle cx={1640} cy={130} r={84} fill="#ffe14a" stroke="#111" strokeWidth={8} /><g transform={`translate(1640 130) rotate(${t * 60})`}>{R(12).map((i) => <path key={i} d="M-10 -100L0 -142L10 -100Z" transform={`rotate(${i * 30})`} fill="#ff5a3c" stroke="#111" strokeWidth={5} />)}</g>
      {Ly.map(([y, c], i) => { const d = `M-10 ${y}` + R(9).map((j) => `Q${j * 240 + 110} ${y + (j % 2 ? 26 : -24) * (i ? 1 : 0.3)} ${j * 240 + 230} ${y}`).join('') + 'V1100H-10Z'; return <g key={i}><path d={d} fill={c} /><path d={d} fill={`url(#p${i})`} opacity={0.75} /><path d={d} stroke="#111" strokeWidth={8} fill="none" /></g>; })}
      {R(15).map((i) => <path key={i} d={blob(22 + (i % 4) * 9, 16 + (i % 3) * 6, i + 2, 0.18, 8)} transform={`translate(${(i * 397) % 1900} ${520 + (i * 113) % 520})`} fill="#fff3c9" stroke="#111" strokeWidth={6} opacity={(i * 397) % 1900 > 280 && (i * 397) % 1900 < 840 ? 0 : 1} />)}
      {['#111', 'c'].map((m) => rt.map((q, i) => { const u = ss(q.a, q.a + (q.w > 4 ? 1 : 0.12), k * 1.02 * (q.g ? 1 : 1)); return u > 0.002 ? <path key={m + i} d={q.d} pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - u} stroke={m === 'c' ? (q.g ? '#ffe9b8' : ['#fff', '#fff3a6', '#ffe14a'][q.c]) : '#111'} strokeWidth={q.w + (m === 'c' ? 0 : 7)} strokeLinecap="round" fill="none" /> : null; }))}
      <Gr x={560} s={1.1} c="#ffe14a" /><Gr x={1130} s={0.72} c="#ffb52e" />
      {R(7).map((i) => { const q = fr(t * 2 + i / 7); return <g key={i} transform={`translate(${470 + (i % 4) * 60} ${360 + q * 620})`} opacity={Math.sin(q * Math.PI) * k}><circle r={17} fill="#111" /><circle r={12} fill="#39d0e6" /></g>; })}
      <path d="M-10 332H1930" stroke="#111" strokeWidth={9} />
    </Svg>
  );
};
