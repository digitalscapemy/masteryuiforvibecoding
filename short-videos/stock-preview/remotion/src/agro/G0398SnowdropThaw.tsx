import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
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

export const G0398SnowdropThaw: React.FC = () => {
  const t = useT(), k = 0.5 - 0.5 * Math.cos(TAU * t);
  const Sd = ({x, y, h, s, p, d}: {x: number; y: number; h: number; s: number; p: number; d: number}) => { const g = 0.74 + 0.26 * k, L = h * g, n = wave(t, 2, p) * 9, op = 9 + 17 * k; return <g transform={`translate(${x} ${y}) rotate(${d * 4 + wave(t, 1, p) * 2})`}>{[-1, 1].map((m) => <path key={m} d={`M${m * 6} 20C${m * 10} ${-L * 0.3} ${m * 30} ${-L * 0.6} ${m * 56} ${-L * 0.78}C${m * 52} ${-L * 0.46} ${m * 40} ${-L * 0.16} ${m * 26} 20Z`} fill={m > 0 ? '#5f9f7f' : '#4a8a70'} />)}<path d={`M0 20V${-L * 0.84}C0 ${-L - 30} ${d * 50 * s} ${-L - 34} ${d * 62 * s} ${-L + 16}`} stroke="#6fb088" strokeWidth={9 * s} fill="none" strokeLinecap="round" /><path d={`M0 ${-L * 0.86}C${-d * 8} ${-L - 20} ${d * 10} ${-L - 66 * s} ${d * 44 * s} ${-L - 58 * s}C${d * 20} ${-L - 40 * s} ${d * 14} ${-L - 10} 0 ${-L * 0.86}Z`} fill="#8fc9a0" /><g transform={`translate(${d * 62 * s} ${-L + 14}) rotate(${-d * 4 + n}) scale(${s})`}><ellipse cy={6} rx={13} ry={17} fill="#5f9f6f" /><path d="M-26 20C-30 60 -26 84 -18 96L0 84L18 96C26 84 30 60 26 20Z" fill="#f3fbf3" /><path d="M-15 74L0 92L15 74" stroke="#4f9f6a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />{[-1, 1, 0].map((m) => <path key={m} d="M0 12C-32 34 -38 92 0 132C38 92 32 34 0 12Z" transform={`rotate(${-m * op} 0 12) scale(${m ? 1 : 0.8} ${m ? 1 : 0.97})`} fill={m ? 'url(#pe)' : 'url(#pf)'} stroke="#c3d9e6" strokeWidth={2} opacity={m ? 1 : 0.95} />)}</g></g>; };
  const sn = (y: number, a: number, w: number, s: number, lo: number) => { const P = R(25).map((i) => { const x = -40 + i * 84; return [x, y + Math.sin(x / w + s) * a + Math.sin(x / (w * 0.37) + s * 2) * a * 0.35 + k * lo * (0.7 + 0.5 * Math.sin(i * 1.7 + s))]; }); return `${sm(P)}L2000 1120L-60 1120Z`; };
  return (
    <Svg>
      <defs><Lg id="b" c={['#cfe3f0', '#e6f1f5', '#fbf6ea']} /><Lg id="pe" c={['#ffffff', '#f5fafd', '#dbe8f2']} /><Lg id="pf" c={['#ffffff', '#ffffff', '#edf4f9']} /><Lg id="s1" c={['#f6fbff', '#c9deed']} /><Lg id="s2" c={['#ffffff', '#b9d3e6']} /><Lg id="s3" c={['#ffffff', '#d6e7f3']} /><Rg id="su" c={['#fffbe6', '#fffbe6']} o={[1, 0]} /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1480} cy={260} r={330} fill="url(#su)" opacity={0.6 + 0.3 * k} />
      {R(15).map((i) => { const x = i * 138 + (i % 3) * 20, w = 15 + (i * 7) % 20; return <g key={i} opacity={0.34}><path d={`M${x} 760V${150 + (i * 53) % 130}`} stroke="#8fabc0" strokeWidth={w} /><path d={`M${x} 480l-60 -90M${x} 400l56 -80M${x} 320l-40 -60`} stroke="#8fabc0" strokeWidth={7} strokeLinecap="round" /></g>; })}
      <path d="M0 700C300 640 640 720 960 670C1300 620 1600 710 1920 660V1080H0Z" fill="#a8c0a8" /><path d={sn(662, 22, 230, 1, 60)} fill="url(#s1)" opacity={0.95} />
      <path d="M0 830C400 790 900 850 1920 800V1080H0Z" fill="#6f8a6a" />{R(60).map((i) => <path key={i} d="M-9 0L0 -46L9 0Z" transform={`translate(${i * 33} ${834 + (i * 17) % 22}) rotate(${(i % 5) * 7 - 14})`} fill={i % 2 ? '#7fa578' : '#5f8a64'} />)}
      {[[150, 850, 260, 0.62, 0.2, 1], [470, 850, 300, 0.66, 0.6, -1], [800, 850, 250, 0.6, 0.4, 1], [1120, 850, 290, 0.66, 0.9, 1], [1450, 850, 260, 0.62, 0.1, -1], [1760, 850, 300, 0.66, 0.5, 1]].map(([x, y, h, s, p, d]) => <Sd key={x} x={x} y={y} h={h} s={s} p={p} d={d} />)}<path d={sn(800, 26, 190, 3, 110)} fill="url(#s2)" opacity={0.94} />
      <path d="M0 980C500 950 1200 990 1920 950V1080H0Z" fill="#4f6b4a" />
      {[[280, 1000, 430, 1.05, 0, 1], [420, 1010, 350, 0.9, 0.3, -1], [930, 1000, 400, 1.04, 0.7, -1], [1060, 1010, 460, 1.1, 0.45, 1], [1590, 1000, 440, 1.08, 0.15, -1], [1720, 1010, 350, 0.92, 0.8, 1]].map(([x, y, h, s, p, d]) => <Sd key={x} x={x} y={y} h={h} s={s} p={p} d={d} />)}<path d={sn(930, 30, 210, 5, 110)} fill="url(#s3)" />{R(40).map((i) => <path key={i} d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z" transform={`translate(${(i * 211) % 1900} ${1040 - (i * 17) % 40 + k * 30}) scale(${0.5 + 0.7 * Math.max(0, wave(t, 2, i * 0.17))})`} fill="#fff" />)}
      {R(14).map((i) => { const u = fr(t * 2 + i * 0.27), x = 120 + i * 130, y = 760 + u * u * 200; return <path key={i} d="M0 -13C6 -4 8 1 8 5A8 8 0 0 1 -8 5C-8 1 -6 -4 0 -13Z" transform={`translate(${x} ${y})`} fill="#8fc4e0" opacity={Math.sin(u * Math.PI) * (0.2 + 0.8 * k)} />; })}
    </Svg>
  );
};
