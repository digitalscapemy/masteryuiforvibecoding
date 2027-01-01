import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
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

export const G0375MagnoliaBranch: React.FC = () => {
  const t = useT();
  const Mg = ({x, y, s, a, ph}: {x: number; y: number; s: number; a: number; ph: number}) => { const k = 0.08 + 0.92 * (0.5 - 0.5 * Math.cos(TAU * (t + ph))), L = 230; const pt = (w: number, l: number, cv: number) => `M0 0C${-w * 1.05 + cv} ${-l * 0.18} ${-w * 1.1 + cv} ${-l * 0.74} ${cv * 0.9} ${-l}C${w * 1.1 + cv} ${-l * 0.74} ${w * 1.05 + cv} ${-l * 0.18} 0 0Z`; return <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, ph) * 2}) scale(${s})`}>
    {[[-1, 0.9], [1, 0.9], [0, 1.04]].map(([m, q], i) => <g key={i} transform={`rotate(${m * (6 + k * 26)})`}><path d={pt(44 + k * 14, L * q, 0)} fill="url(#mi)" stroke="#8a6a7a" strokeWidth={2.2} />{[-0.5, 0, 0.5].map((z) => <path key={z} d={`M0 -10Q${z * 60} ${-L * 0.5} ${z * 26} ${-L * q * 0.9}`} stroke="#a8808f" strokeWidth={1.3} fill="none" opacity={0.5} />)}</g>)}
    {k > 0.35 ? <g opacity={ss(0.35, 0.6, k)}><path d="M-15 -4C-18 -50 -8 -80 0 -96C8 -80 18 -50 15 -4Z" fill="#c9d08a" stroke="#7a7a4a" strokeWidth={2} />{R(9).map((i) => <path key={i} d={`M${(i - 4) * 4} -12q${(i - 4) * 6} -22 ${(i - 4) * 9} -40`} stroke="#c95a7c" strokeWidth={4} strokeLinecap="round" fill="none" />)}</g> : null}
    {[[-1, 0.88], [1, 0.88]].map(([m, q], i) => <g key={i} transform={`rotate(${m * (4 + k * 46)})`}><path d={pt(46 + k * 16, L * q, m * k * 18)} fill="url(#mo)" stroke="#8a6a7a" strokeWidth={2.4} />{[-0.55, -0.2, 0.2, 0.55].map((z) => <path key={z} d={`M0 -8Q${z * 76 + m * k * 12} ${-L * 0.46} ${z * 34 + m * k * 16} ${-L * q * 0.86}`} stroke="#b0708c" strokeWidth={1.3} fill="none" opacity={0.55} />)}</g>)}
    <g transform={`scale(1 ${1 - k * 0.24})`}><path d={pt(48 + k * 20, L * 0.84, 0)} fill="url(#mo)" stroke="#8a6a7a" strokeWidth={2.6} />{[-0.6, -0.3, 0, 0.3, 0.6].map((z) => <path key={z} d={`M0 -8Q${z * 84} ${-L * 0.42} ${z * 30} ${-L * 0.74}`} stroke="#b0607f" strokeWidth={1.4} fill="none" opacity={0.6} />)}</g>
    {[-1, 1].map((m) => <g key={m} transform={`rotate(${m * (20 + k * 34)})`}><path d="M0 10C-20 0 -22 -36 0 -60C22 -36 20 0 0 10Z" fill="#a89a88" stroke="#6b5f54" strokeWidth={2} />{R(9).map((i) => <path key={i} d={`M${(i - 4) * 4} ${-4 - (i % 3) * 14}l${(i - 4) * 1.4} -12`} stroke="#eee6da" strokeWidth={1.8} />)}</g>)}</g>; };
  const br = (d: string, w: number) => <g><path d={d} stroke="#8a7a70" strokeWidth={w} strokeLinecap="round" fill="none" opacity={0.75} /><path d={d} stroke="#5f524c" strokeWidth={2.4} strokeLinecap="round" fill="none" transform={`translate(0 ${w * 0.44})`} /><path d={d} stroke="#5f524c" strokeWidth={1.6} strokeLinecap="round" fill="none" transform={`translate(0 ${-w * 0.44})`} /><path d={d} stroke="#4a403c" strokeWidth={w * 0.5} strokeDasharray="3 9 1 14" fill="none" opacity={0.3} transform={`translate(0 ${w * 0.16})`} /></g>;
  return (
    <Svg bg="#e6e6e8">
      <defs><Lg id="b" c={['#dcdfe4', '#eeecec', '#e6e0e0']} /><Lg id="mo" c={['#fffafa', '#fbdce6', '#d96a96']} /><Lg id="mi" c={['#fff6f6', '#f9e3e8', '#eeb0c6']} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(16).map((i) => <path key={i} d={blob(210 + (i * 67) % 210, 110 + (i * 41) % 130, i + 5, 0.22, 11)} transform={`translate(${(i * 411) % 1920 + wave(t, 1, i * 0.13) * 20} ${(i * 263) % 1080})`} fill={['#c9d0dc', '#f3d9e0', '#fff'][i % 3]} opacity={0.24} />)}{R(240).map((i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 241) % 1080} r={0.9 + (i % 3) * 0.5} fill="#8a8a92" opacity={0.24} />)}
      <g transform={`rotate(${wave(t, 1) * 0.6} 1920 900)`}>{br('M1940 930C1760 860 1600 760 1440 660C1320 590 1180 560 1040 590', 25)}{br('M1500 700C1480 560 1420 440 1340 330', 15)}{br('M1690 812C1720 660 1700 520 1660 400', 15)}{br('M1250 590C1220 660 1170 720 1110 770', 11)}{br('M1670 640C1760 560 1800 480 1840 400', 11)}
        <Mg x={1340} y={334} s={1.26} a={-12} ph={0.5} /><Mg x={1662} y={404} s={1.1} a={-4} ph={0.68} /><Mg x={1042} y={590} s={0.98} a={-62} ph={0.34} /><Mg x={1112} y={770} s={0.66} a={-120} ph={0.1} /><Mg x={1842} y={402} s={0.72} a={22} ph={0.92} /><Mg x={1440} y={664} s={0.56} a={34} ph={0.2} /></g>
      {R(7).map((i) => { const q = fr(t + i / 7), x = 1500 - q * 800 + (i * 97) % 340; return <path key={i} d="M0 0C-24 -14 -26 -56 0 -80C26 -56 24 -14 0 0Z" transform={`translate(${x + Math.sin(q * 8 + i) * 50} ${480 + q * 660}) rotate(${q * 340 + i * 50})`} fill="url(#mo)" stroke="#8a6a7a" strokeWidth={2} opacity={Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
