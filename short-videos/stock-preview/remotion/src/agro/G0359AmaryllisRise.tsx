import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0359AmaryllisRise: React.FC = () => {
  const t = useT(), k = hold(t + 0.44, 0.02, 0.42, 0.62, 0.97), op = ss(0.5, 1, k), hY = lerp(640, 330, ss(0, 0.75, k));
  const Fl = ({x, y, s, a, c}: {x: number; y: number; s: number; a: number; c: number}) => <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, x / 700) * 1.5}) scale(${s * (0.34 + op * 0.66)})`}><path d="M-20 70C-26 20 -20 0 0 -10C20 0 26 20 20 70Z" fill="#5f8a3c" />{[[0, 1], [60, 0], [120, 1], [180, 0], [240, 1], [300, 0]].sort((p, q) => p[1] - q[1]).map(([r0, f]) => <g key={r0} transform={`rotate(${r0 * (0.12 + 0.88 * op) + (1 - op) * 12 * (r0 / 60 - 2.5)})`}><path d="M0 8C-52 -30 -72 -120 -30 -196C-16 -220 -4 -228 4 -236C12 -226 26 -216 36 -192C72 -116 50 -28 0 8Z" fill={`url(#${f ? 'pa' : 'pb'}${c})`} /><path d="M0 0C-5 -80 -2 -160 4 -228" stroke="#ffd9c8" strokeWidth={7} opacity={0.5} strokeLinecap="round" fill="none" /><path d="M-14 -16C-34 -80 -36 -140 -18 -190M14 -16C36 -80 38 -140 22 -190" stroke="#4f0410" strokeWidth={3} opacity={0.45} fill="none" /></g>)}<path d={sm(R(12).map((i) => pol(i % 2 ? 22 : 54, (i / 12) * TAU)), true)} fill="#c9dc6a" opacity={0.55 * op} /><circle r={19} fill="#3a0610" opacity={op} />{R(6).map((i) => { const q = -0.5 + i * 0.22; return <g key={i} opacity={op}><path d={`M0 6Q${30 + i * 6} ${40 + i * 5} ${Math.cos(q) * 118} ${Math.sin(q) * 118 + 26}`} stroke="#ffb0a0" strokeWidth={5} fill="none" /><ellipse cx={Math.cos(q) * 118} cy={Math.sin(q) * 118 + 26} rx={13} ry={6} fill="#f6d25c" transform={`rotate(${q * 57 + 80} ${Math.cos(q) * 118} ${Math.sin(q) * 118 + 26})`} /></g>; })}</g>;
  return (
    <Svg>
      <defs><Rg id="b" c={['#8a1c28', '#4a0c16', '#180308']} x={0.68} y={0.36} r={0.85} />{['', '1'].map((n, i) => <g key={i}><linearGradient id={`pa${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={i ? '#ff6a5c' : '#ff4a44'} /><stop offset="0.5" stopColor="#d3182a" /><stop offset="1" stopColor="#6b0614" /></linearGradient><linearGradient id={`pb${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8202e" /><stop offset="0.6" stopColor="#980e20" /><stop offset="1" stopColor="#3f030c" /></linearGradient></g>)}<Lg id="st" c={['#3f6b2c', '#a9cf6a', '#4f7f34']} h /><Lg id="lf" c={['#8fc45c', '#3f7a3c', '#1f4a2c']} /><Lg id="pt" c={['#6b2f1c', '#d9824c', '#7a3a20']} h /><Rg id="bu" c={['#d9a56a', '#8a5a34', '#45281a']} x={0.36} y={0.3} r={0.8} /></defs><rect width={W} height={H} fill="url(#b)" />
      <path d="M1080 0L1500 0L1920 700V1080H1500Z" fill="#ff8a5c" opacity={0.06 + 0.02 * wave(t, 1)} /><path d="M0 930H1920V1080H0Z" fill="#1c0508" /><path d="M0 930H1920V936H0Z" fill="#c9503a" opacity={0.4} /><ellipse cx={1310} cy={1004} rx={300} ry={26} fill="#000" opacity={0.6} />
      {[[-58, 400], [-34, 480], [38, 470], [64, 390]].map(([a, l], i) => <g key={i} transform={`translate(${1290 + a * 0.5} 740) rotate(${a * (0.8 + k * 0.14) + wave(t, 1, i * 0.2) * 1.6})`}><path d={`M-30 0C-38 ${-l * 0.5} -18 ${-l * 0.86} 0 ${-l}C18 ${-l * 0.86} 38 ${-l * 0.5} 30 0Z`} fill="url(#lf)" /><path d={`M0 -10V${-l * 0.94}`} stroke="#d3efa0" strokeWidth={5} opacity={0.5} /></g>)}
      <path d={`M1266 740C1262 ${(hY + 740) / 2} ${1270 + wave(t, 1) * 5} ${hY + 60} ${1276 + wave(t, 1) * 6} ${hY + 14}H${1304 + wave(t, 1) * 6}C1312 ${hY + 60} 1322 ${(hY + 740) / 2} 1318 740Z`} fill="url(#st)" />
      <g transform={`translate(${wave(t, 1) * 6} 0)`}><path d={`M1262 ${hY + 40}C${1240 - op * 50} ${hY - 20} ${1230 - op * 80} ${hY - 30} ${1290 - op * 100} ${hY - 130 + op * 130}C1290 ${hY - 60} 1290 ${hY} 1290 ${hY + 40}Z`} fill="#8a9a4c" /><Fl x={1290} y={hY - 40 + op * 20} s={0.88} a={2} c={1} /><Fl x={1290 - op * 150} y={hY - 10 + op * 26} s={1.04} a={-50 * op} c={0} /><Fl x={1290 + op * 160} y={hY - 10 + op * 20} s={1.06} a={52 * op} c={0} /><Fl x={1290 + op * 12} y={hY + 10 + op * 76} s={0.96} a={op * 176} c={1} /></g>
      <path d="M1190 790C1180 720 1230 690 1290 670C1350 690 1400 720 1390 790Z" fill="url(#bu)" /><path d="M1222 780C1216 730 1250 700 1290 674M1262 784C1258 734 1272 704 1290 674M1318 784C1322 734 1308 704 1290 674M1358 780C1364 730 1330 700 1290 674" stroke="#45281a" strokeWidth={3} fill="none" opacity={0.7} /><path d="M1120 770H1460L1446 824H1134Z" fill="url(#pt)" /><path d="M1140 824H1440L1410 1000H1170Z" fill="url(#pt)" /><path d="M1134 824H1446" stroke="#45180c" strokeWidth={6} opacity={0.5} /><path d="M1176 850L1194 970" stroke="#ffc49a" strokeWidth={12} strokeLinecap="round" opacity={0.5} />
      {R(26).map((i) => { const q = fr(t + i / 26), x = 900 + (i * 173) % 960; return <circle key={i} cx={x + Math.sin(q * 7 + i) * 36} cy={960 - q * 960} r={1.6 + (i % 3) * 1.3} fill="#ffb08a" opacity={0.7 * Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
