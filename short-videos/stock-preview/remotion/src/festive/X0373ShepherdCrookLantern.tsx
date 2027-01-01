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
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** tongkat gembala dengan lentera di salji | lentera berayun, cahaya menyapu, salji | bukit sunyi | depan | kraf emas | emas, biru | kanan */
export const X0373ShepherdCrookLantern: React.FC = () => {
  const t = useT();
  const a = 11 * wave(t, 2), ar = (a * Math.PI) / 180, lx = 738 - 230 * Math.sin(ar), ly = 300 + 230 * Math.cos(ar);
  return <Sv bg="#0e1d4a"><defs><G id="b" v s="0 #0a1438, .6 #1f3f86, 1 #4f74b8" /><G id="go" d="0 0 1 1" s="0 #fff3c0, .3 #e9b84a, .55 #a8741a, .75 #f6d47a, 1 #8a5a10" /><R id="g" s="0 #fff3c0 .95, .15 #ffdc8a .55, .5 #ffc45a .15, 1 #ffc45a 0" /><G id="sn" v s="0 #dfe9fb, 1 #7f9bd0" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(3, 90, 3).map((q, i) => <path key={i} d={P(star(q[0] * 1920, q[1] * 640, 4 + q[2] * 8, 1.6, 4))} fill="#f6d47a" opacity={0.5 + 0.45 * wave(t, 1 + (i % 3), q[2])} />)}
    <path d="M0 800Q500 640 1000 770T1920 720V1080H0Z" fill="#6f8fcb" />{N(20).map((i) => <path key={i} d={`M${i * 104 - 20} ${792 - 40 * Math.sin(i * 0.55)}l22 -60l22 60z`} fill="#3f5fa8" />)}<path d="M0 900Q560 760 1120 880T1920 850V1080H0Z" fill="url(#sn)" />
    <ellipse cx={lx * 1 + (lx - 738) * 1.4} cy={930} rx={470} ry={86} fill="url(#g)" opacity={0.85} /><path d={`M620 940L${620 - (lx - 620) * 2.6} 1050L${650 - (lx - 620) * 2.6} 1056L640 944Z`} fill="#4f6fb0" opacity={0.5} />{rnd(8, 60, 4).map((q, i) => { const x = 100 + q[0] * 1300, d = Math.abs(x - lx - (lx - 738) * 1.4) / 460; return <path key={i} d={P(star(x, 900 + q[1] * 150, 12 * cl(1 - d) * (0.5 + 0.5 * wave(t, 3, q[2])), 2, 4))} fill="#fffbe6" />; })}
    <path d="M630 950V330Q626 180 724 166Q830 168 820 264Q808 330 748 318" stroke="#5c3a08" strokeWidth={36} fill="none" strokeLinecap="round" /><path d="M630 950V330Q626 180 724 166Q830 168 820 264Q808 330 748 318" stroke="url(#go)" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M624 930V330Q622 190 722 176" stroke="#fffbe0" strokeWidth={5} fill="none" opacity={0.8} />{N(7).map((i) => <path key={i} d={`M616 ${440 + i * 14}l28 -9`} stroke="#7a1f2a" strokeWidth={9} />)}<path d={`M634 500Q${690 + 12 * wave(t, 2, 0.2)} 560 ${664 + 20 * wave(t, 2, 0.3)} 640L${690 + 20 * wave(t, 2, 0.3)} 630Q${716 + 12 * wave(t, 2, 0.2)} 550 640 490Z`} fill="#b3283a" />
    <circle cx={lx} cy={ly} r={430} fill="url(#g)" opacity={0.85 + 0.08 * wave(t, 5)} /><g transform={rot(a, 738, 300)}><path d="M738 306V392" stroke="#e9b84a" strokeWidth={8} /><circle cx={738} cy={398} r={17} fill="none" stroke="url(#go)" strokeWidth={8} /><path d="M676 470L738 412L800 470Z" fill="url(#go)" stroke="#5c3a08" strokeWidth={4} /><path d="M670 470H806V488H670Z" fill="url(#go)" /><path d="M684 488H792L800 640H676Z" fill="#fff0b8" /><path d={`M738 622Q706 580 738 ${516 + 8 * wave(t, 6)}Q770 580 738 622Z`} fill="#ff9a2e" /><path d="M738 618Q724 594 738 562Q752 594 738 618Z" fill="#fffbe0" /><path d="M684 488L676 640M792 488L800 640M738 488V520M680 560H796" stroke="url(#go)" strokeWidth={9} /><path d="M662 640H814V664H662Z" fill="url(#go)" stroke="#5c3a08" strokeWidth={4} />{N(6).map((i) => <circle key={i} cx={684 + i * 22} cy={652} r={5} fill="#7a4e0c" />)}</g><path d="M520 962Q580 916 640 928T790 964Q660 990 520 962Z" fill="#f4f8ff" /><Snow p={fall(t, 9, 130)} k={1.2} o={0.9} />
  </Sv>;
};
