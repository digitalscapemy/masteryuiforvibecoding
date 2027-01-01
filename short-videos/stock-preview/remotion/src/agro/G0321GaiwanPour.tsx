import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0321GaiwanPour: React.FC = () => {
  const t = useT(), n = 5, B = '#1f4a9c', s = t * n, i0 = Math.floor(s) % n, f = fr(s), mv = ss(0.68, 1, f), cp = R(n).map((i) => { const a = Math.PI * (0.94 - (i / (n - 1)) * 0.88); return [1290 + Math.cos(a) * 400, 820 + Math.sin(a) * 92]; });
  const a0 = cp[i0], a1 = cp[(i0 + 1) % n], X = lerp(a0[0], a1[0], mv), Y = lerp(a0[1], a1[1], mv) - Math.sin(mv * Math.PI) * 50, pr = ss(0.03, 0.14, f) * (1 - ss(0.56, 0.66, f));
  const lvl = (i: number) => { const d = fr((s - i) / n) * n; return d < 0.66 ? ss(0.06, 0.64, d) : 1 - ss(n - 1.1, n - 0.3, d); };
  const Cup = ({x, y, l, i}: {x: number; y: number; l: number; i: number}) => <g transform={`translate(${x} ${y})`}><ellipse cx={8} cy={44} rx={70} ry={15} fill="#14233f" opacity={0.4} /><path d="M-72 -30C-70 20 -44 40 0 42C44 40 70 20 72 -30Z" fill="#fbfdff" stroke={B} strokeWidth={4} /><path d="M-28 40V50H28V40" fill="#fbfdff" stroke={B} strokeWidth={4} /><ellipse cy={-30} rx={72} ry={21} fill="#eef5fb" stroke={B} strokeWidth={4} /><ellipse cy={-26 + (1 - l) * 7} rx={60 * (0.7 + 0.3 * l)} ry={15 * (0.6 + 0.4 * l)} fill="#d9963c" opacity={l > 0.02 ? 0.35 + 0.6 * Math.min(1, l * 3) : 0} /><path d="M-46 -2C-30 12 -16 -8 0 4S30 -6 46 -4M-20 20q20 9 40 0" stroke={B} strokeWidth={3.5} fill="none" strokeLinecap="round" />{i === i0 ? [0, 0.5].map((o) => { const q = fr(f * 5 + o); return <ellipse key={o} cy={-26} rx={10 + q * 46} ry={3 + q * 11} fill="none" stroke="#fff3cf" strokeWidth={3} opacity={(1 - q) * pr} />; }) : null}{R(2).map((j) => { const q = fr(t * 3 + j / 2 + i * 0.2); return <path key={j} d={sm(R(6).map((m) => [(j * 2 - 1) * 15 + Math.sin(m + q * 5) * 9, -52 - q * 40 - m * 14]))} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6 * Math.sin(q * Math.PI) * l} />; })}</g>;
  const gx = X + 196, gy = Y - 330, tl = -14 - pr * 40;
  return (
    <Svg bg="#dbe7ee">
      <defs><Lg id="b" c={['#eaf1f5', '#c9dbe6']} /><Lg id="tr" c={['#55697a', '#34475a']} /></defs><rect width={W} height={H} fill="url(#b)" />
      <g stroke={B} strokeWidth={4} fill="none" opacity={0.28}><path d="M-20 560C120 470 190 420 260 360C330 440 420 470 520 520C600 460 660 400 740 330C840 430 930 480 1060 540" /><path d="M-20 620C200 560 400 600 620 570S960 590 1100 570" />{R(5).map((i) => <path key={i} d={`M${60 + i * 190 + wave(t, 1, i * 0.2) * 26} ${180 + (i % 2) * 70}q30 -40 66 -12q34 -34 62 4q34 0 30 22h-176`} />)}{R(3).map((i) => <path key={i} d={`M${fr(i / 3 * 0.3 + t) * 1100 - 60} ${120 + i * 30}q16 -16 30 0q14 -16 30 0`} />)}<path d="M150 560V430M150 470l-34 -30M150 450l36 -34M260 360l10 60" /></g>
      <path d="M700 830C740 720 1840 720 1880 830V900C1840 1010 740 1010 700 900Z" fill="#26364a" /><path d="M700 830C740 720 1840 720 1880 830C1840 940 740 940 700 830Z" fill="url(#tr)" stroke="#8fa9bd" strokeWidth={4} />{R(13).map((i) => <path key={i} d={`M${790 + i * 84} ${822 + Math.abs(i - 6) * -4 + 20}h46`} stroke="#22313f" strokeWidth={9} strokeLinecap="round" />)}
      {cp.map(([x, y], i) => ({x, y, i})).sort((p, q) => p.y - q.y).map((c) => <Cup key={c.i} x={c.x} y={c.y} l={lvl(c.i)} i={c.i} />)}
      {pr > 0.02 ? <g opacity={Math.min(1, pr * 2)}><path d={`M${gx - 148} ${gy + 44 + pr * 40}C${gx - 190} ${gy + 110} ${X} ${Y - 210} ${X} ${Y - 30}`} stroke="#d9963c" strokeWidth={6 + 8 * pr} strokeLinecap="round" fill="none" /><path d={`M${gx - 148} ${gy + 44 + pr * 40}C${gx - 190} ${gy + 110} ${X - 2} ${Y - 210} ${X - 2} ${Y - 30}`} stroke="#ffe6a8" strokeWidth={3.5} strokeDasharray="30 12" strokeDashoffset={-t * 42 * 60} strokeLinecap="round" fill="none" /></g> : null}
      <g transform={`translate(${gx} ${gy}) rotate(${tl})`}><path d="M-146 -40C-140 60 -80 120 0 124C80 120 140 60 146 -40Z" fill="#fbfdff" stroke={B} strokeWidth={5} /><path d="M-46 120L-40 144H40L46 120" fill="#fbfdff" stroke={B} strokeWidth={5} /><ellipse cy={-40} rx={146} ry={27} fill="#e9f2fa" stroke={B} strokeWidth={5} /><path d="M-90 30C-60 0 -40 50 -10 24S40 50 60 20S96 20 104 6M-60 76C-30 56 10 90 50 66" stroke={B} strokeWidth={5} fill="none" strokeLinecap="round" />{[-50, 20, 78].map((x, i) => <g key={x} transform={`translate(${x} ${40 - i * 9})`}>{R(5).map((j) => <circle key={j} cx={Math.cos(j * 1.2566) * 12} cy={Math.sin(j * 1.2566) * 12} r={8} fill={B} opacity={0.85} />)}<circle r={5} fill="#fff" /></g>)}<g transform={`translate(${14 + pr * 12} ${-46}) rotate(${5 + pr * 7})`}><path d="M-118 0C-100 -56 100 -56 118 0C80 15 -80 15 -118 0Z" fill="#fbfdff" stroke={B} strokeWidth={5} /><path d="M-70 -18C-40 -34 -20 -12 6 -28S60 -18 78 -14" stroke={B} strokeWidth={4} fill="none" /><path d="M-22 -40V-60H22V-40" fill="#fbfdff" stroke={B} strokeWidth={5} /></g></g>
    </Svg>
  );
};
