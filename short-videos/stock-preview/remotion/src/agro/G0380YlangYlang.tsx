import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0380YlangYlang: React.FC = () => {
  const t = useT();
  const Rib = ({a, l, w, k, c, ph}: {a: number; l: number; w: number; k: number; c: string[]; ph: number}) => { let x = 0, y = 0, q = a; const L: number[][] = [], Q: number[][] = [], M: number[][] = []; for (let j = 0; j <= 14; j++) { const u = j / 14, s = w * Math.pow(Math.sin(Math.PI * Math.min(0.98, u * 0.86 + 0.13)), 0.8); L.push([x + Math.cos(q + 1.57) * s, y + Math.sin(q + 1.57) * s]); Q.push([x - Math.cos(q + 1.57) * s, y - Math.sin(q + 1.57) * s]); M.push([x, y]); x += Math.cos(q) * l / 14; y += Math.sin(q) * l / 14; q += k * (0.06 + u * 0.27) * (1 + 0.35 * wave(t, 1, ph + u * 0.25)) + 0.03 * wave(t, 2, ph + u * 0.5); } return <g><path d={sm([...L, ...Q.reverse()], true)} fill={c[0]} /><path d={sm(M)} stroke={c[1]} strokeWidth={w * 0.34} strokeLinecap="round" fill="none" opacity={0.7} /><path d={sm(L.slice(1, 12))} stroke={c[2]} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.85} /></g>; };
  const Fl = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => <g transform={`translate(${x} ${y}) rotate(${wave(t, 1, ph) * 3}) scale(${s})`}><path d="M0 0C-8 -60 10 -110 0 -170" stroke="#6f8f3a" strokeWidth={10} fill="none" strokeLinecap="round" />{[[0.55, 330, -0.5], [2.6, 330, 0.5], [1.15, 400, -0.42], [2.0, 400, 0.42]].map(([a, l, k], i) => <Rib key={i} a={a} l={l} w={27} k={k} ph={ph + i * 0.17} c={['#d9a81c', '#b9860f', '#f6d65a']} />)}{[[0.9, 360, 0.5], [2.25, 365, -0.5], [1.55, 420, 0.3]].map(([a, l, k], i) => <Rib key={i} a={a} l={l} w={30} k={k} ph={ph + 0.4 + i * 0.21} c={['#f7cf3a', '#dca51c', '#fff0a0']} />)}{[-50, 0, 50].map((a) => <path key={a} d={leaf(44, 15)} transform={`rotate(${a + 180})`} fill="#8fae4a" />)}<circle r={19} fill="#a7c45a" /></g>;
  const u = fr(t * 2), dy = u < 0.5 ? 0 : ((u - 0.5) / 0.36) ** 2;
  return (
    <Svg>
      <defs><Lg id="b" c={['#3a1a4c', '#7a3560', '#d9725a', '#f6b25c']} /><Lg id="se" c={['#c96a5c', '#5a2c5c', '#2c1640']} /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={520} cy={640} r={120} fill="#ffe09a" />{R(4).map((i) => <circle key={i} cx={520} cy={640} r={180 + i * 90 + 14 * wave(t, 1, i * 0.15)} fill="#ffd08a" opacity={0.09} />)}
      <path d="M-20 780C160 760 300 640 420 520C450 496 470 504 486 512L530 508C560 500 570 510 600 540C720 650 860 760 1080 790H-20Z" fill="#4a2450" /><path d="M420 520C450 496 470 504 486 512L530 508C560 500 570 510 600 540C560 580 540 560 510 600C490 560 460 580 420 520Z" fill="#f07a4a" opacity={0.7} />{R(7).map((i) => { const q = fr(t + i / 7); return <ellipse key={i} cx={510 + q * 260 + Math.sin(q * 7) * 14} cy={496 - q * 250} rx={26 + q * 80} ry={17 + q * 40} fill="#f0b8a0" opacity={0.3 * Math.sin(q * Math.PI)} />; })}
      <path d="M0 780H1920V1080H0Z" fill="url(#se)" />{R(34).map((i) => { const y = 800 + i * 8, w = 60 + (i * 47) % 160; return <path key={i} d={`M${520 - w + Math.sin(i * 2.3) * 90 + wave(t, 2, i * 0.13) * 16} ${y}h${w * 1.6}`} stroke="#ffd08a" strokeWidth={5} strokeLinecap="round" opacity={0.55 - i * 0.013} />; })}
      <path d="M1960 90C1700 30 1400 60 1060 170" stroke="#4a2c30" strokeWidth={30} strokeLinecap="round" fill="none" /><path d="M1640 66C1600 120 1610 160 1570 210M1310 96C1280 150 1290 180 1260 230M1830 76C1830 130 1800 160 1810 210" stroke="#4a2c30" strokeWidth={14} strokeLinecap="round" fill="none" />
      {[[1080, 168, -110], [1160, 140, 200], [1210, 120, -20], [1380, 84, 160], [1440, 74, 10], [1540, 64, 200], [1690, 62, -14], [1740, 66, 170], [1870, 80, 30]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.13) * 5})`}><path d={leaf(210, 52)} fill={i % 2 ? '#3f6b3a' : '#2c5238'} /><path d="M0 0V-190M0 -50l-30 -26M0 -50l30 -26M0 -90l-30 -26M0 -90l30 -26M0 -130l-22 -20M0 -130l22 -20" stroke="#8fae4a" strokeWidth={4} fill="none" opacity={0.7} /></g>)}
      <Fl x={1810} y={330} s={0.84} ph={0.3} /><Fl x={1230} y={350} s={0.92} ph={0.62} /><Fl x={1530} y={350} s={1.3} ph={0} />
      <g transform="translate(1530 1010)"><path d="M-64 60V-34C-64 -60 -30 -62 -28 -88H28C30 -62 64 -60 64 -34V60Z" fill="#a85a1c" opacity={0.85} /><path d="M-54 56V${-10 - 0}H54V56Z" fill="#f0a82c" opacity={0.9} /><path d="M-36 -104H36V-84H-36Z" fill="#c97a2c" /><path d="M-46 -30V40" stroke="#ffd99a" strokeWidth={8} strokeLinecap="round" opacity={0.8} /></g>
      {u < 0.86 ? <g transform={`translate(${1530} ${lerp(826, 1000, Math.min(1, dy))}) scale(${ss(0, 0.45, u)})`}><path d="M0 -30C8 -12 17 -2 17 10A17 17 0 0 1 -17 10C-17 -2 -8 -12 0 -30Z" fill="#ffc83c" /><circle cx={-6} cy={8} r={5} fill="#fff6c9" /></g> : null}
      {R(20).map((i) => { const q = fr(t + i / 20); return <circle key={i} cx={1000 + (i * 173) % 900 + Math.sin(q * 8 + i) * 40} cy={1060 - q * 900} r={3 + (i % 3) * 2} fill="#ffe59a" opacity={0.5 * Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
