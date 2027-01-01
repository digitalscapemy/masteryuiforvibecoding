import React from 'react';
import {H, useT, W, wave} from '../lib';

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
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0271CastorPods: React.FC = () => {
  const t = useT();
  const Seed = ({s, a}: {s: number; a: number}) => <g transform={`rotate(${a}) scale(${s})`}><ellipse cx={5} cy={8} rx={33} ry={48} fill="#02140f" opacity={0.45} /><ellipse rx={33} ry={48} fill="url(#sd)" stroke="#f0dcb0" strokeWidth={3} /><path d="M-10 -46C-16 -62 16 -62 10 -46C6 -40 -6 -40 -10 -46Z" fill="#f4e6c4" stroke="#8a6a3c" strokeWidth={2} />{R(13).map((i) => <path key={i} d="M0 0c6 -7 15 -3 12 6s-16 10 -19 3s1 -6 7 -9Z" transform={`translate(${((i * 17) % 40) - 20} ${((i * 29) % 70) - 32}) rotate(${i * 50}) scale(${0.6 + (i % 3) * 0.3})`} fill={i % 3 ? '#6b2a1c' : '#2f1310'} />)}<path d="M0 -40V44" stroke="#8a6a4c" strokeWidth={2} opacity={0.6} /><ellipse cx={-13} cy={-16} rx={6} ry={17} fill="#fff" opacity={0.75} transform="rotate(12 -13 -16)" /></g>;
  const Pod = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => { const k = hold(t + ph, 0.08, 0.3, 0.62, 0.9); const seg = (i: number) => { const a = [0, 120, 240][i]; return <g key={i} transform={`rotate(${a}) translate(0 ${-k * 74}) rotate(${k * 7})`}><path d="M0 12C-46 -6 -92 -40 -92 -84C-84 -134 -40 -156 0 -158C40 -156 84 -134 92 -84C92 -40 46 -6 0 12Z" fill="url(#pd)" stroke="#4d0a12" strokeWidth={4} /><path d="M0 4V-150" stroke="#4d0a12" strokeWidth={4} opacity={0.5} />{R(23).map((j) => { const X = ((j * 41) % 150) - 75, Y = -20 - ((j * 23) % 128) - 0, d = Math.hypot(X, Y + 80); return d < 78 ? <path key={j} d="M-7 0Q0 -16 2 -36Q5 -16 7 0Z" transform={`translate(${X} ${Y}) rotate(${X * 0.8 + wave(t, 2, j * 0.1) * 5})`} fill={j % 2 ? '#ff7a6a' : '#e0323c'} stroke="#4d0a12" strokeWidth={1.6} /> : null; })}<path d="M-66 -96C-60 -124 -36 -140 -10 -144" stroke="#ffc2b8" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} /></g>; };
    return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, ph) * 6})`}><circle cx={12} cy={20} r={150 + k * 50} fill="#01110c" opacity={0.3} />{R(18).map((i) => <path key={i} d="M-8 -140L0 -196L8 -140Z" transform={`rotate(${i * 20}) translate(0 ${-k * 62})`} fill="#c41f34" />)}{k > 0.02 ? <circle r={k * 86} fill="#d9e8a6" /> : null}{[0, 1, 2].map(seg)}{k > 0.1 ? [0, 1, 2].map((i) => <g key={i} transform={`rotate(${i * 120 + 60}) translate(0 ${-34 - k * 14}) scale(${ss(0.1, 0.5, k)})`}><Seed s={0.78} a={0} /></g>) : null}</g>; };
  const Lf = ({x, y, s, a}: {x: number; y: number; s: number; a: number}) => <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, x / 1000) * 3}) scale(${s})`}>{R(8).map((i) => <g key={i} transform={`rotate(${(i - 3.5) * 42})`}><path d={leaf(300 - Math.abs(i - 3.5) * 26, 58)} fill={i % 2 ? '#14543c' : '#0f4633'} stroke="#0a3326" strokeWidth={4} /><path d={`M0 0V-${270 - Math.abs(i - 3.5) * 26}`} stroke="#c8394a" strokeWidth={4} opacity={0.7} /></g>)}</g>;
  return (
    <Svg bg="#06261c">
      <defs><Rg id="b" c={['#14503a', '#082d21', '#03130e']} x={0.36} y={0.5} r={0.8} /><Rg id="pd" c={['#ff8074', '#d3222f', '#7d0c1a']} x={0.4} y={0.3} r={0.8} /><Rg id="sd" c={['#fdf0d2', '#d9b98a', '#9a7248']} x={0.35} y={0.3} r={0.8} /></defs><rect width={W} height={H} fill="url(#b)" />
      <Lf x={180} y={260} s={1.05} a={-20} /><Lf x={1130} y={930} s={1.1} a={100} /><Lf x={260} y={980} s={0.95} a={-130} /><Lf x={1060} y={130} s={0.8} a={50} />
      <path d={sm([[160, 1100], [330, 860], [520, 700], [700, 540], [900, 300], [1010, 130]])} stroke="#a62a3c" strokeWidth={17} fill="none" />
      <Pod x={640} y={520} s={1.3} ph={0} /><Pod x={330} y={760} s={0.92} ph={0.34} /><Pod x={960} y={300} s={0.86} ph={0.66} />
      {R(9).map((i) => { const u = fr(t + i / 9), x = 300 + (i * 223) % 900; return <g key={i} transform={`translate(${x + Math.sin(u * 6 + i) * 30} ${-80 + u * 1260})`} opacity={0.95}><Seed s={0.62 + (i % 3) * 0.12} a={u * 360 * (i % 2 ? 1 : -1) + i * 40} /></g>; })}
    </Svg>
  );
};
