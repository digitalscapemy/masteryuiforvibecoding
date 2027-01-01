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
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0328AloeGelSlab: React.FC = () => {
  const t = useT(), k = hold(t + 0.3, 0.06, 0.4, 0.58, 0.92), r = mulberry32(17), n = 5;
  const gap = k * 74, X = (i: number) => 280 + i * (130 + gap);
  return (
    <Svg bg="#f4fbf6">
      <defs><Lg id="gl" c={['#eafff6', '#bfeedd', '#8fd9c4']} /><Lg id="sk" c={['#8fcf8a', '#3f9a68', '#1f6b4c']} /><Lg id="sk2" c={['#a9dc96', '#4fa870']} /><Rg id="w" c={['#8fdcc4', '#8fdcc4']} o={[0.4, 0]} /></defs>
      {R(22).map((i) => <path key={i} d={blob(140 + r() * 260, 90 + r() * 180, i + 9, 0.24, 11)} transform={`translate(${r() * W} ${r() * H})`} fill={['#c5eddd', '#dff3c9', '#bfe3ee'][i % 3]} opacity={0.17} />)}
      <ellipse cx={700} cy={820} rx={620} ry={60} fill="url(#w)" />
      {[[120, 300, -46], [170, 330, -28], [220, 330, -8], [1290, 1110, 24], [1380, 1120, 44], [1200, 1120, 4]].map(([x, y, a], i) => <g key={i} transform={`translate(${i < 3 ? x - 60 : x + 160} ${i < 3 ? 1120 : y}) rotate(${a + wave(t, 1, i * 0.15) * 2})`} opacity={0.5}>{[1, 0.9].map((s) => <path key={s} d="M-46 0C-40 -200 -20 -360 0 -470C20 -360 40 -200 46 0Z" transform={`scale(${s})`} fill={i % 2 ? '#8fcf9a' : '#6fb88a'} opacity={0.5} />)}{R(8).map((j) => [-1, 1].map((m) => <path key={`${j}${m}`} d={`M${m * (44 - j * 4.6)} ${-30 - j * 50}l${m * 11} -9l${-m * 9} -9Z`} fill="#f0f7d8" stroke="#6fb88a" strokeWidth={2} />))}</g>)}
      {R(n - 1).map((i) => k > 0.02 ? <g key={i}>{R(7).map((j) => { const x1 = X(i) + 60, x2 = X(i + 1) - 62, y = 440 + j * 44 + (i % 2) * 12, sg = 8 + 32 * k * Math.sin(j * 1.7 + i) ** 2, th = (1 - k * 0.72) * 17, m = (x1 + x2) / 2; return <g key={j}><path d={`M${x1} ${y - 19}C${m - 8} ${y - 19 + sg} ${m - 8} ${y - th * 0.5 + sg} ${m} ${y - th * 0.4 + sg}S${m + 20} ${y - 17 + sg * 0.6} ${x2} ${y - 17}V${y + 17}C${m + 20} ${y + 17 + sg * 0.4} ${m + 6} ${y + th * 0.5 + sg} ${m} ${y + th * 0.5 + sg}S${m - 20} ${y + 19 + sg * 0.5} ${x1} ${y + 19}Z`} fill="#c9f5e6" opacity={0.75} /><path d={`M${x1 + 4} ${y - 8}C${m - 10} ${y - 8 + sg} ${m + 10} ${y - 8 + sg} ${x2 - 4} ${y - 6}`} stroke="#fff" strokeWidth={3.5} fill="none" opacity={0.9} /></g>; })}</g> : null)}
      {R(n).map((i) => { const h = 210 - i * 22 + (i === 0 ? 10 : 0), y = 570 + wave(t, 1, i * 0.13) * 9 * k + (i - 2) * 4, a = (i - 2) * 3 * k; return <g key={i} transform={`translate(${X(i)} ${y}) rotate(${a})`}><path d={`M-62 ${-h}C-20 ${-h - 30} 20 ${-h - 30} 62 ${-h + 12}L62 ${h - 12}C20 ${h + 26} -20 ${h + 26} -62 ${h}Z`} fill="url(#sk)" /><path d={`M-62 ${-h}C-20 ${-h - 30} 20 ${-h - 30} 62 ${-h + 12}V${-h + 36}C20 ${-h - 4} -20 ${-h - 4} -62 ${-h + 24}Z`} fill="url(#sk2)" /><path d={`M-60 ${-h + 24}C-20 ${-h + 2} 20 ${-h + 2} 60 ${-h + 36}V${h - 34}C20 ${h} -20 ${h} -60 ${h - 24}Z`} fill="url(#gl)" /><path d={`M-60 ${-h + 24}C-20 ${-h + 2} 20 ${-h + 2} 60 ${-h + 36}V${h - 34}C20 ${h} -20 ${h} -60 ${h - 24}Z`} fill="none" stroke="#dff7a8" strokeWidth={6} opacity={0.8} /><path d={`M-38 ${-h + 60}C-44 ${-h * 0.3} -42 ${h * 0.3} -36 ${h - 70}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.85} fill="none" />{R(9).map((j) => <circle key={j} cx={-20 + (j * 31) % 66} cy={-h + 70 + (j * 67) % (2 * h - 140)} r={5 + (j % 3) * 4} fill="#fff" opacity={0.55} />)}{[-0.6, 0, 0.6].map((u) => [-1, 1].map((m) => <path key={`${u}${m}`} d={`M${u * 60 - 9} ${m * (h + (m < 0 ? 10 : 8))}l9 ${m * 21}l9 ${-m * 21}Z`} fill="#eaf5c4" stroke="#3f9a68" strokeWidth={2.4} />))}</g>; })}
      {R(7).map((i) => { const q = fr(t * 2 + i / 7), x = X(i % 4) + 65 + gap * 0.5, g2 = ss(0, 0.35, q), f = Math.max(0, q - 0.35) / 0.65; return <path key={i} d="M0 -22C9 -7 15 2 15 11A15 15 0 0 1 -15 11C-15 2 -9 -7 0 -22Z" transform={`translate(${x + (i % 3) * 8} ${752 + f * f * 230}) scale(${g2})`} fill="#a9ecd6" stroke="#fff" strokeWidth={3} opacity={k * (1 - ss(0.9, 1, q))} />; })}
      {R(20).map((i) => <circle key={i} cx={r() * 1500} cy={r() * H} r={3 + r() * 11} fill={i % 2 ? '#8fdcc4' : '#a9dc96'} opacity={0.3} />)}
    </Svg>
  );
};
