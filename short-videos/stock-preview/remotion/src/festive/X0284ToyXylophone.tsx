import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** xilofon mainan dengan pemukul | pemukul memantul, bar berdenyut | lantai gelap | atas serong | gelombang bunyi | pelangi | atas */
export const X0284ToyXylophone: React.FC = () => {
  const t = useT();
  const cols = ['#ff4f5e', '#ff8a3c', '#ffc93c', '#7fd858', '#2fc4a8', '#3f9bff', '#6f6bff', '#c45cf0'], n = 8, seq = [0, 2, 4, 7, 5, 3, 6, 1], sq2 = [4, 6, 1, 3, 0, 7, 2, 5], bx = (i: number) => 500 + i * 132, by = (i: number) => 690, hl = (i: number) => 400 - i * 30;
  const hit = (s: number[], i: number, off: number) => Math.max(...s.map((b, k) => (b === i ? (() => { const d = fr(t - (k + off) / 8); return Math.exp(-d * 26); })() : 0)));
  const Mal = (s: number[], off: number, c: string, sd: number) => { const u = fr(t - off / 8) * 8, k = Math.floor(u) % 8, f = u - Math.floor(u), a = s[k], b = s[(k + 1) % 8], e = f * f * (3 - 2 * f), x = lp(bx(a), bx(b), e), y = 640 + sd * 60 - 150 * Math.sin(f * Math.PI) ** 0.8; return <g><ellipse cx={x + 10} cy={690 + sd * 60} rx={30} ry={12} fill="#000" opacity={0.3} /><path d={`M${x} ${y}L${x + 230 + sd * 20} ${y + 300 - 420 * 1}`} stroke="#8a5a30" strokeWidth={15} strokeLinecap="round" /><path d={`M${x + 20} ${y - 14}L${x + 226 + sd * 20} ${y - 124}`} stroke="#e0ab6a" strokeWidth={5} strokeLinecap="round" /><circle cx={x} cy={y} r={34} fill={c} /><circle cx={x - 10} cy={y - 12} r={10} fill="#fff" opacity={0.7} /></g>; };
  return <Sv bg="#1a1636"><defs><R id="b" y={0.65} r={0.75} s="0 #4a3f8a, .5 #2a2358, 1 #130f2a" /><G id="g" v s="0 #fff .45, .25 #fff .08, .8 #000 0, 1 #000 .25" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(n).map((i) => { const h = Math.max(hit(seq, i, 0), hit(sq2, i, 0.5)); return <g key={i}>{[0, 1].map((m) => { const src = m ? sq2 : seq, k = src.indexOf(i), d = fr(t - (k + m * 0.5) / 8) * 3.2; return d < 1 ? <g key={m} fill="none" stroke={cols[i]}>{[0, 0.18, 0.36].map((q) => d > q ? <ellipse key={q} cx={bx(i)} cy={680 - 300 * (d - q)} rx={50 + 190 * (d - q)} ry={18 + 70 * (d - q)} strokeWidth={9 * (1 - d)} opacity={0.9 * (1 - d)} /> : null)}</g> : null; })}</g>; })}
    <ellipse cx={960} cy={930} rx={720} ry={56} fill="#080618" opacity={0.6} /><path d={`M410 ${by(0) - 130}L1510 ${by(0) - 50}V${by(0) - 10}L410 ${by(0) - 84}ZM410 ${by(0) + 130}L1510 ${by(0) + 50}V${by(0) + 96}L410 ${by(0) + 180}Z`} fill="#b87a42" /><path d={`M410 ${by(0) - 130}L1510 ${by(0) - 50}V${by(0) - 38}L410 ${by(0) - 116}ZM410 ${by(0) + 130}L1510 ${by(0) + 50}V${by(0) + 62}L410 ${by(0) + 144}Z`} fill="#e9b47a" />
    {N(n).map((i) => { const h = Math.max(hit(seq, i, 0), hit(sq2, i, 0.5)), y = by(i) + 7 * h * Math.sin(TAU * 60 * t), l = hl(i); return <g key={i} transform={`translate(${bx(i)} ${y})`}><rect x={-54} y={-l / 2 + 16} width={108} height={l} rx={22} fill="#0b081c" opacity={0.5} /><rect x={-54} y={-l / 2} width={108} height={l} rx={22} fill={mix(cols[i], '#ffffff', h * 0.55)} /><rect x={-54} y={-l / 2} width={108} height={l} rx={22} fill="url(#g)" />{[-1, 1].map((s) => <g key={s}><circle cy={s * (l / 2 - 42)} r={13} fill="#e8ecf4" /><path d={`M-7 ${s * (l / 2 - 42)}h14`} stroke="#8a90a5" strokeWidth={4} /></g>)}</g>; })}
    {Mal(seq, 0, '#ff6b7a', -1)}{Mal(sq2, 0.5, '#4fd0e8', 1)}
    {rnd(5, 40, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 1000 + 16 * wave(t, 1, q[2])} r={2 + q[3] * 4} fill={cols[i % 8]} opacity={0.45 + 0.35 * wave(t, 2, q[2])} />)}
  </Sv>;
};
