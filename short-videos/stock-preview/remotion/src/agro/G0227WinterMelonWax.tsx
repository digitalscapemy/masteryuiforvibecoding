import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0227WinterMelonWax: React.FC = () => {
  const t = useT(), r = mulberry32(44), fx = 1250 + 560 * Math.sin(t * TAU);
  const Lf = ({x, y, a, s}: {x: number; y: number; a: number; s: number}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0C-40 10 -84 -14 -80 -56C-64 -60 -66 -90 -44 -104C-28 -92 -16 -112 0 -134C16 -112 28 -92 44 -104C66 -90 64 -60 80 -56C84 -14 40 10 0 0Z" fill="#2d57b0" /><path d="M0 0C-40 10 -84 -14 -80 -56C-64 -60 -66 -90 -44 -104C-28 -92 -16 -112 0 -134Z" fill="#17368a" /><path d="M0 0V-112M0 -14L-52 -54M0 -14L52 -54M0 -40L-32 -84M0 -40L32 -84" stroke="#e9f0fb" strokeWidth={4} fill="none" /></g>;
  return (
    <Svg bg="#dfe8f2">
      <defs><Rg id="pl" c={['#ffffff', '#f5f8fc', '#dbe5f1']} r={0.56} /><Lg id="ml" c={['#8fb0e4', '#2a55b0', '#122c74']} /><Lg id="fr" c={['#fff', '#fff', '#fff', '#fff']} h o={[0, 1, 1, 0]} /><mask id="mk"><rect x={fx - 460} y={0} width={920} height={1080} fill="url(#fr)" /></mask></defs>
      {R(40).map((i) => <path key={i} d={`M${i * 54 - 60} 0q-24 540 0 1080`} stroke="#c9d7e8" strokeWidth={2} fill="none" />)}
      <ellipse cx={1254} cy={572} rx={560} ry={500} fill="#8ba4c4" opacity={0.35} /><circle cx={1240} cy={540} r={500} fill="url(#pl)" stroke="#17368a" strokeWidth={6} /><circle cx={1240} cy={540} r={482} fill="none" stroke="#17368a" strokeWidth={2.5} /><circle cx={1240} cy={540} r={408} fill="none" stroke="#17368a" strokeWidth={4} />
      <g transform={`translate(1240 540) rotate(${t * 30})`}>{R(24).map((i) => <g key={i} transform={`rotate(${i * 15}) translate(0 -445)`}>{i % 2 ? <g><path d="M0 22C-22 12 -26 -8 -12 -20C-6 -26 0 -20 0 -14C0 -20 6 -26 12 -20C26 -8 22 12 0 22Z" fill="#2d57b0" /><circle cy={-2} r={5} fill="#fff" /></g> : <path d="M-34 8C-20 -22 6 -22 8 -2C8 12 -10 12 -10 0M34 8C20 22 6 20 8 -2" stroke="#17368a" strokeWidth={5} strokeLinecap="round" fill="none" />}</g>)}</g>
      <path d={sm([[930, 330], [1010, 250], [1130, 262], [1240, 230], [1380, 250], [1500, 330], [1540, 430]])} stroke="#17368a" strokeWidth={11} fill="none" /><path d="M1240 232C1236 270 1262 290 1256 330" stroke="#17368a" strokeWidth={16} fill="none" />
      <Lf x={1010} y={262} a={-40 + wave(t, 1) * 6} s={1} /><Lf x={1130} y={268} a={160 + wave(t, 1, 0.3) * 6} s={0.75} /><Lf x={1390} y={256} a={26 + wave(t, 1, 0.5) * 6} s={1.05} /><Lf x={1500} y={330} a={110 + wave(t, 1, 0.7) * 6} s={0.9} /><Lf x={930} y={336} a={200 + wave(t, 1, 0.2) * 6} s={0.8} />
      {[[1000, 300, 1], [1530, 440, -1]].map(([x, y, s], i) => <path key={i} d={sm(R(40).map((j) => { const u = j / 39, a = u * 15 + wave(t, 1, i * 0.4) * 1; return [x + s * (Math.sin(a) * 26 * (1 - u * 0.5) - u * 30), y + 40 + u * 190 + Math.cos(a) * 14]; }))} stroke="#2d57b0" strokeWidth={4} fill="none" />)}
      <ellipse cx={1250} cy={880} rx={230} ry={24} fill="#17368a" opacity={0.25} />
      <clipPath id="c"><path d="M1250 322C1370 322 1430 440 1432 600C1434 770 1370 880 1250 882C1130 880 1066 770 1068 600C1070 440 1130 322 1250 322Z" /></clipPath>
      <path d="M1250 322C1370 322 1430 440 1432 600C1434 770 1370 880 1250 882C1130 880 1066 770 1068 600C1070 440 1130 322 1250 322Z" fill="url(#ml)" stroke="#122c74" strokeWidth={6} />
      <g clipPath="url(#c)">{R(9).map((i) => <path key={i} d={`M1250 322C${1250 + (i - 4) * 44} 420 ${1250 + (i - 4) * 50} 760 1250 882`} stroke="#122c74" strokeOpacity={0.5} strokeWidth={6} fill="none" />)}{R(90).map((i) => <circle key={i} cx={1070 + r() * 360} cy={330 + r() * 550} r={2 + r() * 4} fill="#c9dbf7" opacity={0.6} />)}
        <g mask="url(#mk)"><rect x={1060} y={320} width={380} height={570} fill="#f3f8ff" opacity={0.78} />{R(160).map((i) => <circle key={i} cx={1060 + r() * 380} cy={320 + r() * 570} r={3 + r() * 12} fill="#fff" opacity={0.7} />)}</g>
        <path d="M1130 430C1100 500 1098 620 1110 720" stroke="#fff" strokeOpacity={0.75} strokeWidth={16} strokeLinecap="round" fill="none" /></g>
      <path d="M1040 886C1120 870 1380 870 1460 886M1080 904h340" stroke="#17368a" strokeWidth={9} strokeLinecap="round" fill="none" />
      <g transform={`translate(${1120 + wave(t, 1) * 60} ${400 + wave(t, 2) * 26})`} />
    </Svg>
  );
};
