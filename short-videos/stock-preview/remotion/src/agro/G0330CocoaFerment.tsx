import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0330CocoaFerment: React.FC = () => {
  const t = useT(), P = (x: number, y: number, z = 0): [number, number] => [640 + (x - y) * 0.745, 590 + (x + y) * 0.43 - z * 0.86], f = (p: [number, number][]) => 'M' + p.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z', wd = ['#dba56a', '#b67a42', '#8f5a2c'];
  const B = ({x, y, w, d, z = 0, h, c}: {x: number; y: number; w: number; d: number; z?: number; h: number; c: string[]}) => <g><path d={f([P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)])} fill={c[1]} /><path d={f([P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)])} fill={c[2]} /><path d={f([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={c[0]} /></g>;
  const ht = (k: number) => k < 0.5 ? mix('#8a5aa8', '#f08a2c', k * 2) : mix('#f08a2c', '#7a3a1c', k * 2 - 1);
  const Tier = ({i}: {i: number}) => { const y = -330 + i * 190, z = 330 - i * 130, hot = 0.5 + 0.5 * wave(t, 1, -i * 0.22), base = [0.05, 0.38, 0.7, 1][i], r = mulberry32(i * 5 + 3); return <g>
    <B x={-190} y={y} w={380} d={170} z={-120} h={z + 120 - 0} c={['#a8b58a', '#8a9a6c', '#6f8055']} /><B x={-190} y={y} w={380} d={170} z={z} h={10} c={wd} /><B x={-190} y={y} w={380} d={14} z={z + 10} h={110} c={wd} /><B x={-190} y={y + 14} w={14} d={142} z={z + 10} h={110} c={wd} />
    <path d={f([P(-176, y + 14, z + 92), P(176, y + 14, z + 92), P(176, y + 156, z + 92), P(-176, y + 156, z + 92)])} fill={mix('#4a2414', ht(base), 0.5)} />
    {R(118).map((j) => { const x = -166 + r() * 332, yy = y + 20 + r() * 128, k = r(), [a, b] = P(x, yy, z + 94 + (1 - Math.abs(x) / 190) * 15 + Math.abs(wave(t, 2, k + i * 0.2)) * 5), h2 = Math.min(1, Math.max(0, base + (hot - 0.5) * 0.3 + (k - 0.5) * 0.22)); return {b, el: <g key={j} transform={`translate(${a} ${b}) rotate(${k * 180 + wave(t, 1, k) * 10})`}><ellipse rx={15} ry={10} fill={ht(h2)} stroke="#3c1a0c" strokeWidth={1.8} /><ellipse cx={-4} cy={-4} rx={5} ry={2.4} fill="#fff" opacity={0.5} /></g>}; }).sort((p, q) => p.b - q.b).map((o) => o.el)}
    <B x={-190} y={y + 156} w={380} d={14} z={z + 10} h={110} c={wd} /><B x={176} y={y + 14} w={14} d={142} z={z + 10} h={110} c={wd} />{[0, 1, 2].map((j) => { const [a, b] = P(-190, y + 170, z + 36 + j * 34), [c, d] = P(190, y + 170, z + 36 + j * 34); return <path key={j} d={`M${a} ${b}L${c} ${d}`} stroke="#6b3f1c" strokeWidth={3} opacity={0.6} />; })}{R(5).map((j) => { const [a, b] = P(-150 + j * 75, y + 170, z + 60); return <g key={j}><circle cx={a} cy={b - 18} r={5} fill="#4a2810" /><circle cx={a} cy={b + 18} r={5} fill="#4a2810" /></g>; })}
    {R(5).map((j) => { const q = fr(t * 2 + j / 5 + i * 0.13), [a, b] = P(-130 + j * 66, y + 80, z + 130 + q * 130); return <path key={j} d={sm(R(5).map((m) => [a + Math.sin(m + q * 6 + j) * 12, b - m * 17]))} stroke={mix('#ffffff', '#ffc98a', hot)} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.55 * Math.sin(q * Math.PI)} />; })}</g>; };
  return (
    <Svg>
      <defs><Lg id="b" c={['#fbe9cf', '#f3cfa4']} /></defs><rect width={W} height={H} fill="url(#b)" />
      <path d={f([P(-420, -460, -120), P(420, -460, -120), P(420, 560, -120), P(-420, 560, -120)])} fill="#d9a678" opacity={0.5} transform="translate(0 40)" /><B x={-400} y={-440} w={800} d={980} z={-150} h={30} c={['#c5d3a0', '#9db07a', '#84985f']} />
      {[0, 1, 2, 3].map((i) => <g key={i}><Tier i={i} />{i < 3 ? R(13).map((j) => { const q = fr(t * 3 + j / 13), y0 = -330 + i * 190 + 166, z0 = 330 - i * 130 + 104, x = -120 + (j * 53) % 240, [a, b] = P(x, y0 + q * 60, z0 + Math.sin(q * Math.PI) * 30 - q * q * 150), vis = hold(t - i * 0.25, 0.02, 0.06, 0.2, 0.26); return <ellipse key={j} cx={a} cy={b} rx={14} ry={9} transform={`rotate(${q * 360 + j * 40} ${a} ${b})`} fill={ht([0.2, 0.54, 0.85][i])} stroke="#3c1a0c" strokeWidth={1.8} opacity={vis * Math.min(1, q * 8, (1 - q) * 8)} />; }) : null}</g>)}
      <g transform={`translate(${P(330, 420)[0]} ${P(330, 420)[1] + 60})`}>{[[0, 0, -14], [66, 16, 24]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 -62C38 -50 46 20 0 62C-46 20 -38 -50 0 -62Z" fill={i ? '#e8a02c' : '#c9503a'} stroke="#5f2414" strokeWidth={3} /><path d="M0 -58V58M-18 -48C-30 -10 -26 26 -6 54M18 -48C30 -10 26 26 6 54" stroke="#5f2414" strokeWidth={3} fill="none" opacity={0.6} /></g>)}</g>
      <g transform="translate(1300 860)">{R(40).map((i) => <rect key={i} x={i * 11} width={11.5} height={24} fill={ht(i / 39)} />)}<rect width={440} height={24} rx={0} fill="none" stroke="#fff" strokeWidth={5} /><path d="M-13 -24H13L0 -4Z" transform={`translate(${220 + wave(t, 1) * 200} 0)`} fill="#7a3a1c" /></g>
    </Svg>
  );
};
