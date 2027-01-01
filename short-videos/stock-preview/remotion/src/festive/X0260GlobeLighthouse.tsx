import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });

/** globe berisi rumah api dan laut | ombak beralun, suluhan berputar | ambang tingkap | depan | woodblock Jepun | indigo, krim | kanan */
export const X0260GlobeLighthouse: React.FC = () => {
  const t = useT();
  const cx = 640, cy = 480, r = 370, wl = (y: number, a: number, k: number, p: number, d: number) => N(61).map((i) => { const x = cx - 400 + (i / 60) * 800, u = (i / 60) * k + d * t + p, s = fr(u); return [x, y - a * (Math.sin(s * Math.PI) ** 1.6) * (0.85 + 0.15 * Math.sin((i / 60) * 11))]; });
  const lay = [[560, 46, 6, 0.1, 1, '#9fb9c9'], [610, 60, 5, 0.5, -1, '#5f8aa8'], [670, 74, 4, 0.2, 1, '#2f5d86'], [740, 70, 4, 0.7, -1, '#1b3a63']] as [number, number, number, number, number, string][];
  const ba = TAU * t, bm = (o: number) => { const a = ba + o, c = Math.cos(a), w = 14 + 90 * Math.abs(c); return <path key={o} d={`M${cx - 30} 300L${cx - 30 + 560 * c} ${300 - w - 20}V${300 + w - 20}Z`} fill="#fff2c0" opacity={0.25 + 0.35 * Math.abs(c)} />; };
  return <Sv bg="#f2e5cb"><defs><clipPath id="c"><circle cx={cx} cy={cy} r={r} /></clipPath><G id="sk" v s="0 #1b3a63, .45 #6d93ad, .75 #f0cfa6, 1 #e8a37c" /><G id="b" v s="0 #f6ecd6, 1 #e6d3ae" /></defs><rect width={W} height={H} fill="url(#b)" />{N(60).map((i) => <path key={i} d={`M0 ${i * 18 + 4 * Math.sin(i)}H1920`} stroke="#c9b084" strokeWidth={1.5} opacity={0.35} />)}
    <circle cx={1560} cy={260} r={120} fill="#c9402f" opacity={0.9} /><path d="M1240 300H1700M1380 330H1880" stroke="#f2e5cb" strokeWidth={14} strokeLinecap="round" />
    <path d="M0 950H1920V1080H0Z" fill="#8a5a38" /><path d="M0 950H1920" stroke="#1b2a40" strokeWidth={6} />{N(5).map((i) => <path key={i} d={S(N(8).map((k) => [k * 280, 976 + i * 24 + 7 * Math.sin(k * 1.8 + i * 2)]), false)} stroke="#5c3820" strokeWidth={4} fill="none" />)}
    <circle cx={cx} cy={cy} r={r} fill="url(#sk)" /><g clipPath="url(#c)">{[[0.1, 200, 1], [0.6, 270, 0.7]].map(([p, y, s], i) => <g key={i} transform={tr(cx - 560 + fr(p + t) * 1120, y, s)}><path d="M-130 20H130Q150 4 126 -8Q118 -34 84 -28Q60 -62 20 -42Q-20 -62 -50 -30Q-100 -40 -110 -8Q-150 2 -130 20Z" fill="#f6ecd6" stroke="#1b2a40" strokeWidth={4} /></g>)}{bm(0)}{bm(Math.PI)}
      <path d={S([[cx - 260, 760], [cx - 210, 620], [cx - 130, 560], [cx - 60, 540], [cx + 20, 546], [cx + 90, 590], [cx + 160, 690], [cx + 190, 780]])} fill="#4a4a50" stroke="#1b2a40" strokeWidth={6} /><path d={`M${cx - 170} 620L${cx - 120} 700M${cx - 90} 580L${cx - 60} 680M${cx + 20} 580L${cx + 60} 690`} stroke="#8a8a88" strokeWidth={8} strokeLinecap="round" />
      <path d={`M${cx - 66} 330H${cx + 6}L${cx + 26} 556H${cx - 86}Z`} fill="#f6ecd6" stroke="#1b2a40" strokeWidth={6} /><path d={`M${cx - 70} 380H${cx + 10}L${cx + 15} 432H${cx - 75}ZM${cx - 80} 486H${cx + 20}L${cx + 25} 540H${cx - 85}Z`} fill="#c9402f" stroke="#1b2a40" strokeWidth={4} /><rect x={cx - 84} y={318} width={108} height={16} fill="#1b2a40" /><rect x={cx - 56} y={276} width={52} height={44} fill="#ffe9a0" stroke="#1b2a40" strokeWidth={6} /><path d={`M${cx - 68} 278Q${cx - 30} 226 ${cx + 8} 278Z`} fill="#c9402f" stroke="#1b2a40" strokeWidth={6} /><path d={`M${cx - 30} 250v-26`} stroke="#1b2a40" strokeWidth={6} />
      {lay.map(([y, a, k, p, d, c], i) => { const L = wl(y, a, k, p, d); return <g key={i}><path d={P(L, false) + `L${cx + 400} 900H${cx - 400}Z`} fill={c} stroke="#1b2a40" strokeWidth={5} /><path d={P(L.map((q) => [q[0], q[1] + 13]), false)} stroke="#f6ecd6" strokeWidth={9} fill="none" /><path d={P(L.map((q) => [q[0], q[1] + 34]), false)} stroke="#f6ecd6" strokeWidth={3} fill="none" opacity={0.6} />{N(k + 1).map((m) => { const s = ((m - fr(d * t + p) + 0.5) / k), x = cx - 400 + s * 800; return <g key={m} fill="#f6ecd6" stroke="#1b2a40" strokeWidth={2.5}>{N(5).map((q) => <circle key={q} cx={x - 30 + q * 15} cy={y - a * 0.97 + (q === 2 ? -6 : q % 2 ? -3 : 5)} r={9} />)}</g>; })}</g>; })}
      {fall(t, 9, 70, cx - 370, cx + 370, 100, 860, 24).map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={q[2] * 1.2} fill="#fffaf0" opacity={q[3]} />)}</g>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1b2a40" strokeWidth={9} /><circle cx={cx} cy={cy} r={r - 13} fill="none" stroke="#fffaf0" strokeWidth={6} opacity={0.6} /><path d={`M${cx - 300} ${cy - 90}A315 315 0 0 1 ${cx - 110} ${cy - 294}`} stroke="#fffaf0" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.85} />
    <path d={`M${cx - 250} 804Q${cx} 880 ${cx + 250} 804L${cx + 310} 970H${cx - 310}Z`} fill="#7a3326" stroke="#1b2a40" strokeWidth={8} /><path d={`M${cx - 268} 850Q${cx} 926 ${cx + 268} 850`} stroke="#e8b86a" strokeWidth={10} fill="none" />{N(9).map((i) => <path key={i} d={`M${cx - 240 + i * 60} 952q15 -26 30 0t30 0`} stroke="#e8b86a" strokeWidth={6} fill="none" />)}
  </Sv>;
};
