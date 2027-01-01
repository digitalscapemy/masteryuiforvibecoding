import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0272HempSeedCube: React.FC = () => {
  const t = useT(), P = (x: number, y: number, z = 0): [number, number] => [960 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z], f = (p: [number, number][]) => 'M' + p.map((v) => v.join(' ')).join('L') + 'Z';
  const B = ({x, y, w, d, z = 0, h, c}: {x: number; y: number; w: number; d: number; z?: number; h: number; c: string[]}) => <g strokeLinejoin="round" strokeWidth={3}><path d={f([P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)])} fill={c[1]} stroke={c[1]} /><path d={f([P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)])} fill={c[2]} stroke={c[2]} /><path d={f([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} /></g>;
  const G = ['#56616b', '#3b444d', '#2b323a'], S = ['#eef2f2', '#c3ccd0', '#a3adb3'], Gn = ['#a8d46a', '#7fb148', '#5f9138'], fill = hold(t, 0.02, 0.86, 0.9, 0.98), sd = (k: number) => <g key={k}><ellipse rx={11} ry={8.5} fill="#8d8a62" /><path d="M-7 -3q5 -4 11 0M-5 3q6 3 11 -1" stroke="#4f4e36" strokeWidth={2} fill="none" /></g>;
  const [bx, by] = P(210, 250, 0), [hx, hy] = P(-180, 0, 330);
  return (
    <Svg>
      <defs><Lg id="b" c={['#f6f2e2', '#dfe9cf']} /><Lg id="ol" c={['#a7cf3c', '#4f8a1c']} h /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(9).map((i) => <path key={i} d={f([P(-900 + i * 200, -900), P(-880 + i * 200, -900), P(-880 + i * 200, 900), P(-900 + i * 200, 900)])} fill="#cfdcb9" opacity={0.5} />)}
      <path d={f([P(-340, -260, -90), P(480, -260, -90), P(480, 420, -90), P(-340, 420, -90)])} fill="#93a77c" opacity={0.35} transform="translate(0 44)" />
      <B x={-340} y={-260} w={780} d={640} z={-90} h={84} c={['#fffdf3', '#e6e0c8', '#d2cbb0']} /><B x={-310} y={-230} w={720} d={580} z={-6} h={6} c={Gn} />
      <B x={-250} y={-90} w={150} d={180} h={150} c={G} /><B x={200} y={-70} w={90} d={140} h={110} c={G} />
      <B x={-270} y={-80} w={180} d={160} z={150} h={120} c={S} />
      <g>{R(14).map((i) => { const x = -90 + i * 23, [a, b] = P(x, 0, 190), r = 62; return <g key={i}><ellipse cx={a} cy={b} rx={r * 0.5} ry={r} fill={i % 2 ? '#aab5bb' : '#dfe6e8'} stroke="#7b868d" strokeWidth={2} transform={`rotate(-30 ${a} ${b})`} />{i % 2 ? <path d={`M${a + 6} ${b - 50 + fr(t * 6) * 0}l16 ${30}`} stroke="#fff" strokeWidth={3} opacity={0.7} /> : null}</g>; })}{R(14).map((i) => { const q = fr(i / 14 + t * 6 / 1), [a, b] = P(-90 + q * 310, 46, 214); return <path key={i} d={`M${a - 14} ${b - 34}Q${a + 20} ${b - 10} ${a + 12} ${b + 46}`} stroke="#4d585f" strokeWidth={5} fill="none" opacity={Math.sin(q * Math.PI)} />; })}</g>
      <B x={220} y={-60} w={60} d={120} z={110} h={130} c={G} />
      {R(8).map((i) => { const q = fr(t * 2 + i / 8), [a, b] = P(290 + Math.min(q, 0.35) * 200, 0, 190 - Math.max(0, q - 0.2) ** 2 * 260); return <path key={i} d={blob(17, 11, i + 2, 0.16, 7)} transform={`translate(${a} ${b}) rotate(${q * 200})`} fill={i % 2 ? '#8fa05c' : '#a5b46e'} stroke="#66763c" strokeWidth={2} opacity={Math.min(1, q * 10)} />; })}
      {(() => { const [a, b] = P(385, 0, 0); return <g transform={`translate(${a} ${b})`}><path d="M-74 0Q-30 -66 0 -66T74 0Q0 40 -74 0Z" fill="#93a65c" />{R(18).map((i) => <path key={i} d={blob(14, 9, i + 9, 0.18, 7)} transform={`translate(${((i * 37) % 120) - 60} ${-4 - ((i * 13) % 42) * (1 - Math.abs(((i * 37) % 120) - 60) / 80)})`} fill={['#a9b974', '#7d8f48', '#bcc98a'][i % 3]} />)}</g>; })()}
      <path d={`M${hx - 110} ${hy - 110}L${hx - 34} ${hy + 46}H${hx + 34}L${hx + 110} ${hy - 110}Z`} fill="#c3ccd0" /><path d={`M${hx} ${hy - 90}L${hx} ${hy + 46}H${hx + 34}L${hx + 110} ${hy - 110}Z`} fill="#a3adb3" /><ellipse cx={hx} cy={hy - 110} rx={110} ry={46} fill="#eef2f2" /><ellipse cx={hx} cy={hy - 106} rx={96} ry={38} fill="#6e6b48" />{R(28).map((i) => <g key={i} transform={`translate(${hx + Math.cos(i * 2.4) * 84 * Math.sqrt(i / 28)} ${hy - 106 + Math.sin(i * 2.4) * 31 * Math.sqrt(i / 28) + wave(t, 6, i * 0.3) * 2}) rotate(${i * 50})`}>{sd(i)}</g>)}
      {R(11).map((i) => { const q = fr(t * 3 + i / 11); return <g key={i} transform={`translate(${hx + ((i * 31) % 90) - 45} ${hy - 400 + q * q * 290}) rotate(${q * 300 + i * 50})`} opacity={Math.min(1, q * 6)}>{sd(i)}</g>; })}
      <path d={f([P(66, 20, 150), P(100, 20, 150), P(222, 236, 124), P(200, 250, 118)])} fill="#dfe6e8" stroke="#7b868d" strokeWidth={3} />
      <g transform={`translate(${bx} ${by})`}><path d={`M-4 -128Q0 ${-90} 0 ${-60}`} stroke="url(#ol)" strokeWidth={9} strokeLinecap="round" fill="none" />{R(3).map((i) => { const q = fr(t * 6 + i / 3); return <path key={i} d="M0 -12C5 -4 7 0 7 5A7 7 0 0 1 -7 5C-7 0 -5 -4 0 -12Z" transform={`translate(0 ${-100 + q * q * 150})`} fill="#7fb32c" />; })}<ellipse cx={6} cy={72} rx={74} ry={28} fill="#5f7a3c" opacity={0.4} /><path d="M-18 -86H18V-44C40 -30 56 -14 56 10V62C56 82 -56 82 -56 62V10C-56 -14 -40 -30 -18 -44Z" fill="#fff" opacity={0.45} /><path d={`M-52 ${66 - fill * 74}C-30 ${76 - fill * 74} 30 ${76 - fill * 74} 52 ${66 - fill * 74}V62C52 78 -52 78 -52 62Z`} fill="url(#ol)" opacity={0.92} /><ellipse cy={66 - fill * 74} rx={50} ry={12} fill="#c5e26a" opacity={fill > 0.02 ? 1 : 0} /><path d="M-18 -86H18V-44C40 -30 56 -14 56 10V62C56 82 -56 82 -56 62V10C-56 -14 -40 -30 -18 -44Z" fill="none" stroke="#7b9a5c" strokeWidth={5} /><path d="M-42 4V56" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} /></g>
      {[[-250, 220], [-180, 300]].map(([x, y], i) => { const [a, b] = P(x, y, 0); return <g key={i} transform={`translate(${a} ${b}) scale(${1 - i * 0.2})`}><path d="M-60 -70C-78 -20 -70 16 0 24C70 16 78 -20 60 -70Z" fill="#e9dcb8" /><path d="M0 -60C40 -50 60 0 0 24C70 16 78 -20 60 -70Z" fill="#cdbd92" /><ellipse cy={-70} rx={60} ry={24} fill="#b9a777" /><ellipse cy={-68} rx={50} ry={18} fill="#8d8a62" />{R(9).map((j) => <g key={j} transform={`translate(${(j - 4) * 10} ${-70 + (j % 3) * 7 - 4})`}>{sd(j)}</g>)}</g>; })}
    </Svg>
  );
};
