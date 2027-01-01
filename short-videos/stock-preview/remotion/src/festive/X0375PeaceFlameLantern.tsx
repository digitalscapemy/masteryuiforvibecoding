import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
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
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** lentera api damai | nyalaan dikongsi ke lilin-lilin | salji | depan | realistik malam | amber, biru | kanan */
export const X0375PeaceFlameLantern: React.FC = () => {
  const t = useT();
  const Fl = (x: number, y: number, s: number, o: number, p: number) => o <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${4 * wave(t, 3, p)}) scale(${s * (0.4 + 0.6 * o) * (1 + 0.05 * wave(t, 7, p))} ${s * o * (1 + 0.08 * wave(t, 9, p))})`}><path d="M0 0Q-26 -26 0 -96Q26 -26 0 0Z" fill="#ff9a2a" /><path d="M0 -2Q-15 -22 0 -64Q15 -22 0 -2Z" fill="#fff6c0" /></g>;
  const cs = N(6).map((i) => ({x: 760 + i * 92 + (i % 2) * 18, y: 860 + (i % 2) * 66, h: 90 + ((i * 37) % 50), o: win(t, 0.06 + i * 0.09, 0.11 + i * 0.09, 0.84 + i * 0.012, 0.91 + i * 0.012), i})), sp = cs.map((c) => { const a = 0.01 + c.i * 0.09, k = cl((t - a) / 0.055); return {k, c, pr: c.i ? cs[c.i - 1] : {x: 470, y: 690, h: 0}}; });
  return <Sv bg="#0c1634"><defs><G id="b" v s="0 #081028, .6 #16295c, 1 #2f4a86" /><R id="g" s="0 #fff0b8 .9, .12 #ffcf7a .6, .4 #ff9f3a .2, 1 #ff8a2a 0" /><G id="sn" v s="0 #a9bde6, .4 #6f88c0, 1 #2f4680" /><G id="c" s="0 #cdbb98, .35 #fffaf0, 1 #b9a078" /><G id="m" s="0 #1a1a22, .3 #6b6b78, .5 #2f2f3a, 1 #101018" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(3, 80, 3).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 560} r={1 + q[2] * 2} fill="#fff" opacity={0.45 + 0.4 * wave(t, 1 + (i % 3), q[2])} />)}{N(26).map((i) => { const x = i * 80 - 30, h = 130 + ((i * 71) % 130); return <path key={i} d={`M${x} 700L${x + 46} ${700 - h}L${x + 92} 700Z`} fill={i % 2 ? '#0f1d44' : '#13244f'} />; })}
    <path d="M0 690Q500 640 1000 690T1920 670V1080H0Z" fill="url(#sn)" /><ellipse cx={470} cy={900} rx={620} ry={150} fill="url(#g)" opacity={0.9} /><circle cx={470} cy={640} r={520} fill="url(#g)" opacity={0.75 + 0.05 * wave(t, 7)} />{cs.map((c) => <g key={c.i} opacity={c.o}><circle cx={c.x} cy={c.y - c.h - 30} r={210} fill="url(#g)" opacity={0.6} /><ellipse cx={c.x} cy={c.y + 6} rx={190} ry={40} fill="url(#g)" opacity={0.8} /></g>)}
    {rnd(7, 70, 4).map((q, i) => <path key={i} d={P(star(q[0] * 1920, 740 + q[1] * 320, 9 * cl(wave(t, 2, q[2])), 1.5, 4))} fill="#fff" opacity={0.8} />)}
    <ellipse cx={470} cy={930} rx={170} ry={24} fill="#1a2858" opacity={0.7} /><path d="M400 440Q400 340 470 336Q540 340 540 440" stroke="url(#m)" strokeWidth={13} fill="none" /><path d="M420 440H520L536 480H404Z" fill="url(#m)" /><path d="M352 560Q372 484 420 478H520Q568 484 588 560Z" fill="url(#m)" /><path d="M352 560H588V582H352Z" fill="#4a4a58" /><path d="M368 582H572V880H368Z" fill="#ffd98a" opacity={0.28} /><path d="M382 596H410V866H382Z" fill="#fff" opacity={0.22} /><rect x={424} y={740} width={92} height={140} rx={8} fill="url(#c)" /><ellipse cx={470} cy={742} rx={46} ry={11} fill="#ffe7b0" /><path d="M470 742V722" stroke="#2b1a10" strokeWidth={6} />{Fl(470, 728, 1.25, 1, 0)}<path d="M368 582V880M572 582V880M470 582V620" stroke="url(#m)" strokeWidth={13} /><path d="M340 880H600V924H340Z" fill="url(#m)" /><path d="M340 886H600" stroke="#8f8f9f" strokeWidth={4} /><path d="M300 936Q380 900 470 922T650 936Q470 972 300 936Z" fill="#c3d2f0" />
    {[...cs].sort((a, b) => a.y - b.y).map((c) => <g key={c.i}><rect x={c.x - 26} y={c.y - c.h} width={52} height={c.h} rx={6} fill="url(#c)" /><rect x={c.x - 26} y={c.y - c.h} width={52} height={c.h} rx={6} fill="#26386e" opacity={0.5 * (1 - c.o)} /><ellipse cx={c.x} cy={c.y - c.h} rx={26} ry={7} fill={mix('#b9b4b8', '#ffe7b0', c.o)} /><path d={`M${c.x} ${c.y - c.h}v-15`} stroke="#2b1a10" strokeWidth={5} />{Fl(c.x, c.y - c.h - 11, 0.9, c.o, c.i / 6)}<path d={`M${c.x - 62} ${c.y + 6}Q${c.x - 26} ${c.y - 20} ${c.x} ${c.y - 8}T${c.x + 62} ${c.y + 6}Q${c.x} ${c.y + 24} ${c.x - 62} ${c.y + 6}Z`} fill={mix('#8ea5d6', '#ffe9c4', c.o * 0.6)} /></g>)}
    {sp.map(({k, c, pr}) => k > 0 && k < 1 ? <g key={c.i}><circle cx={lp(pr.x, c.x, k)} cy={lp(pr.y - pr.h - 30, c.y - c.h - 24, k) - 130 * Math.sin(k * Math.PI)} r={60} fill="url(#g)" opacity={Math.sin(k * Math.PI)} /><circle cx={lp(pr.x, c.x, k)} cy={lp(pr.y - pr.h - 30, c.y - c.h - 24, k) - 130 * Math.sin(k * Math.PI)} r={8} fill="#fff6c0" /></g> : null)}<Snow p={fall(t, 9, 90)} k={1} o={0.8} />
  </Sv>;
};
