import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** kereta luncur kecil dengan timbunan tinggi | timbunan hadiah meliuk ketika meluncur | cerun | sisi | komik lucu | coklat, biru | atas */
export const X0317OverloadedSled: React.FC = () => {
  const t = useT();
  const n = 8, wb = wave(t, 2), sz = [[250, 110, '#3f7fd0', '#fff'], [200, 120, '#e5484f', '#ffd76b'], [230, 90, '#f0b43c', '#8a2f6b'], [170, 130, '#3fa88a', '#fff'], [200, 90, '#a86fe0', '#ffd76b'], [150, 110, '#ff8fb0', '#fff'], [170, 80, '#4fc0d8', '#e5484f'], [120, 100, '#ffd76b', '#3f7fd0']] as [number, number, string, string][], ang = 10, pan = (k: number, x: number, p: number) => fr(x / p - t * k) * p - 300;
  let yy = 0; const st = sz.map(([w0, h0, c, r], i) => { const w = w0 * 0.9, h = h0 * 0.74; const o = {w, h, c, r, y: yy, x: wb * i * i * 3.6 + 10 * wave(t, 6, i * 0.2), a: wb * i * 1.9 + 2 * wave(t, 6, i * 0.3)}; yy += h; return o; });
  return <Sv bg="#9fd8f5"><defs><G id="b" v s="0 #6fbdec, .7 #d5f0fb, 1 #fff" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1560} cy={220} r={110} fill="#fff6cf" /><circle cx={1560} cy={220} r={160} fill="#fff6cf" opacity={0.35} />{N(4).map((i) => <g key={i} transform={tr(pan(1, i * 640 + 100, 2560), 190 + (i % 2) * 130, 0.9)}><path d="M-140 30Q-180 -6 -120 -30Q-106 -86 -40 -66Q16 -114 70 -60Q140 -60 140 -8Q170 24 130 30Z" fill="#fff" opacity={0.9} /></g>)}
    <g transform={rot(ang, 960, 800)}>{N(9).map((i) => { const x = pan(2, i * 300, 2700); return <g key={i} transform={`translate(${x} 800) rotate(${-ang}) scale(${0.8 + (i % 3) * 0.2})`}><path d="M0 -230L60 -120H30L84 -20H-84L-30 -120H-60Z" fill="#4fa89a" /><path d="M0 -230L36 -164L0 -180L-36 -164Z" fill="#fff" /></g>; })}<path d="M-400 800H2400V1700H-400Z" fill="#fff" /><path d="M-400 800H2400V820H-400Z" fill="#d9ecf7" />{N(10).map((i) => <path key={i} d={`M${pan(4, i * 280, 2800)} ${850 + (i % 4) * 54}h${110 + (i % 3) * 50}`} stroke="#d0e6f3" strokeWidth={11} strokeLinecap="round" />)}
      <ellipse cx={940} cy={812} rx={260} ry={17} fill="#9cc6de" /><g transform={`translate(0 ${5 * wave(t, 12)})`}><path d="M720 800H1130Q1200 796 1196 730Q1190 700 1160 712" stroke="#8a4a24" strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M780 796V738M1060 796V738" stroke="#8a4a24" strokeWidth={16} /><rect x={710} y={716} width={420} height={28} rx={12} fill="#c9783a" /><rect x={710} y={716} width={420} height={9} rx={4} fill="#f0b070" />
        {st.map((b, i) => <g key={i} transform={`translate(${920 + b.x} ${716 - b.y}) rotate(${b.a - (i > 2 ? 2 : 0)})`}><rect x={-b.w / 2} y={-b.h} width={b.w} height={b.h} fill={b.c} stroke="#2b1c40" strokeWidth={7} strokeLinejoin="round" /><rect x={-b.w / 2} y={-b.h} width={b.w * 0.16} height={b.h} fill="#fff" opacity={0.25} /><rect x={-15} y={-b.h} width={30} height={b.h} fill={b.r} />{i % 2 ? <rect x={-b.w / 2 + 3} y={-b.h / 2 - 13} width={b.w - 6} height={26} fill={b.r} /> : null}{i === 7 && <path d={`M0 ${-b.h}q-60 -60 -56 -12q8 20 56 12q60 -60 56 -12q-8 20 -56 12`} fill={b.r} stroke="#2b1c40" strokeWidth={6} />}</g>)}<path d={`M760 716Q${840 + st[3].x} ${716 - 440} ${920 + st[7].x - 70} ${716 - st[7].y - 30}`} stroke="#2b1c40" strokeWidth={6} fill="none" strokeDasharray="16 9" /></g>
      {N(20).map((i) => { const k = fr(i / 20 + t * 5), s = i % 4; return <circle key={i} cx={760 - 460 * k} cy={800 - Math.sin(k * Math.PI) * (50 + s * 40)} r={(12 + s * 8) * (1 - 0.5 * k)} fill="#fff" stroke="#cfe5f2" strokeWidth={4} opacity={1 - k} />; })}{N(6).map((i) => <path key={i} d={`M${640 - i * 60} ${420 + i * 54}h${-130 - 50 * wave(t, 4, i / 6)}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.8} />)}</g><Snow p={fall(t, 5, 50)} k={1.4} />
  </Sv>;
};
