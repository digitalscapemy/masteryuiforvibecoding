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
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** barisan cerobong menerima hadiah | hadiah jatuh ke cerobong, asap letus | bumbung bandar | sisi | flat malam | navy, bata | atas */
export const X0308RooftopGiftDrop: React.FC = () => {
  const t = useT();
  const X = [210, 590, 960, 1330, 1710], Hh = [640, 560, 680, 540, 620], C = ['#b5503f', '#6f5aa8', '#2f7f8f', '#c98a3a', '#a8456a'];
  return <Sv bg="#14204f"><defs><G id="b" v s="0 #0f1740, .7 #2f4a94, 1 #5a7ac4" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(3, 80, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 560} r={1.4 + q[2] * 2.6} fill="#fff" opacity={0.5 + 0.4 * wave(t, 1 + (i % 2), q[3])} />)}<path d="M330 120A90 90 0 1 0 420 230A74 74 0 0 1 330 120Z" fill="#ffe9ae" />
    {N(14).map((i) => <g key={i}><rect x={i * 145 - 20} y={600 - ((i * 61) % 130)} width={120} height={500} fill="#24387a" />{N(8).map((k) => (i * 3 + k * 5) % 4 ? <rect key={k} x={i * 145 + (k % 2) * 46} y={630 - ((i * 61) % 130) + Math.floor(k / 2) * 46} width={20} height={26} fill="#ffd76b" opacity={0.35} /> : null)}</g>)}
    {X.map((x, i) => { const y = Hh[i], ph = i * 0.2, u = fr(t - ph), fk = cl(u / 0.16), gy = lp(-120, y - 176, fk * fk), cx = x + (i % 2 ? 90 : -90), pf = cl((u - 0.16) / 0.3), sq = Math.sin(cl((u - 0.15) / 0.08) * Math.PI); return <g key={i}>
        {u < 0.17 && <g transform={tr(cx, gy, 0.9, 50 * (1 - fk))}><rect x={-36} y={-40} width={72} height={76} fill={['#ffd76b', '#e5484f', '#fff', '#5fd0b0', '#8fb0ff'][i]} /><path d="M-8 -40H8V36H-8ZM-36 -8H36V6H-36Z" fill={['#c9303a', '#fff', '#c9303a', '#fff', '#ffd76b'][i]} /><path d="M0 -40q-36 -36 -32 -6q6 12 32 6q36 -36 32 -6q-6 12 -32 6" fill={['#c9303a', '#fff', '#c9303a', '#fff', '#ffd76b'][i]} /></g>}{u < 0.16 && N(3).map((k) => <path key={k} d={`M${cx - 30 + k * 30} ${gy - 80}v-90`} stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />)}
        {N(4).map((k) => { const q = fr(k / 4 + t * 2); return <circle key={k} cx={cx + 30 * Math.sin(q * 5 + i) + 20 * q} cy={y - 176 - 190 * q} r={14 + 34 * q} fill="#c9d6f5" opacity={0.4 * Math.sin(q * Math.PI)} />; })}{pf > 0 && pf < 1 && N(9).map((k) => { const a = -Math.PI * (0.1 + 0.8 * (k / 8)), d = 190 * (1 - (1 - pf) ** 2); return <path key={k} d={P(star(0, 0, 22, 9))} fill={k % 2 ? '#ffe08a' : '#fff'} transform={tr(cx + d * Math.cos(a), y - 190 + d * Math.sin(a) + 90 * pf * pf, 1, pf * 200)} opacity={1 - pf} />; })}
        <g transform={`translate(${cx} ${y}) scale(${1 + 0.1 * sq} ${1 - 0.08 * sq})`}><rect x={-44} y={-150} width={88} height={170} fill={mix(C[i], '#000000', 0.3)} />{N(6).map((k) => <path key={k} d={`M-44 ${-130 + k * 24}H44M${k % 2 ? -14 : 14} ${-130 + k * 24}v24`} stroke="#00000044" strokeWidth={4} />)}<rect x={-54} y={-168} width={108} height={26} fill={mix(C[i], '#000000', 0.45)} /><path d="M-60 -166Q-40 -196 0 -190Q44 -198 60 -166Q30 -156 0 -164Q-34 -154 -60 -166Z" fill="#fff" /></g>
        <rect x={x - 170} y={y} width={340} height={560} fill={C[i]} />{N(7).map((k) => <path key={k} d={`M${x - 170} ${y + 90 + k * 64}H${x + 170}`} stroke="#00000022" strokeWidth={5} />)}<path d={`M${x - 200} ${y + 50}L${x} ${y - 110}L${x + 200} ${y + 50}Z`} fill={mix(C[i], '#1a1a40', 0.5)} /><path d={`M${x - 214} ${y + 56}L${x} ${y - 122}L${x + 214} ${y + 56}Q${x + 180} ${y + 74} ${x + 150} ${y + 40}Q${x + 110} ${y + 46} ${x + 90} ${y - 4}Q${x + 40} ${y + 4} ${x} ${y - 54}Q${x - 40} ${y + 6} ${x - 84} ${y}Q${x - 110} ${y + 50} ${x - 150} ${y + 40}Q${x - 180} ${y + 76} ${x - 214} ${y + 56}Z`} fill="#fff" />
        {[[-100, 120], [30, 120], [-100, 280], [30, 280]].map(([a, b], k) => { const lit = k === i % 4 ? 0.3 + 0.7 * win(u, 0.18, 0.24, 0.8, 0.95) : (k + i) % 3 ? 1 : 0.35; return <g key={k}><rect x={x + a} y={y + b} width={72} height={94} fill={mix('#1c2450', '#ffdf8a', lit)} stroke="#fff" strokeWidth={8} /><path d={`M${x + a + 36} ${y + b}v94M${x + a} ${y + b + 44}h72`} stroke="#fff" strokeWidth={6} /></g>; })}</g>; })}
    <path d="M0 1030Q480 990 960 1034T1920 1020V1080H0Z" fill="#eef3ff" /><Snow p={fall(t, 9, 90)} k={1.2} />
  </Sv>;
};
