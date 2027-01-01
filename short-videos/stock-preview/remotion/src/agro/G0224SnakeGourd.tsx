import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0224SnakeGourd: React.FC = () => {
  const t = useT();
  const G = ({x, l, w, ph, c, turns, head}: {x: number; l: number; w: number; ph: number; c: string[]; turns: number; head?: boolean}) => { const p = R(13).map((i) => { const u = i / 12; return [x + Math.sin(u * turns * TAU + TAU * (t + ph)) * 66 * u * (1.1 - u * 0.3), 168 + u * l]; }), wd = (u: number) => w * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, 0.1 + u * 0.86)));
    const n = (i: number) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(12, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; };
    const side = (s: number, k = 1) => p.map((q, i) => { const m = n(i); return [q[0] + m[0] * wd(i / 12) * s * k, q[1] + m[1] * wd(i / 12) * s * k]; });
    return <g><path d={`M${x} 60Q${x + 12} 120 ${x} 172`} stroke="#3c7a5c" strokeWidth={9} fill="none" /><path d={sm([...side(1), ...side(-1).reverse()], true)} fill={c[0]} /><path d={sm(side(0.55))} stroke={c[1]} strokeWidth={w * 0.28} strokeLinecap="round" fill="none" strokeDasharray="60 16 24 16" /><path d={sm(side(-0.1))} stroke={c[1]} strokeWidth={w * 0.2} strokeLinecap="round" fill="none" strokeDasharray="20 18 70 14" /><path d={sm(side(-0.6))} stroke="#fff" strokeOpacity={0.65} strokeWidth={w * 0.16} strokeLinecap="round" fill="none" />
      {head ? <g transform={`translate(${p[12][0]} ${p[12][1]})`}><ellipse rx={w * 0.95} ry={w * 1.15} fill={c[0]} /><circle cx={-13} cy={-4} r={9} fill="#fff" /><circle cx={13} cy={-4} r={9} fill="#fff" /><circle cx={-13} cy={-1} r={4.5} fill="#1f3340" /><circle cx={13} cy={-1} r={4.5} fill="#1f3340" /><path d={`M0 ${w}v${10 + 18 * Math.max(0, wave(t, 6))}m0 0l-9 12m9 -12l9 12`} stroke="#e8553f" strokeWidth={5} strokeLinecap="round" fill="none" /></g> : null}</g>; };
  const Fl = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, ph) * 16})`}>{R(5).map((i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M0 0C-26 -22 -22 -52 0 -62C22 -52 26 -22 0 0Z" fill="#fff" />{R(7).map((j) => <path key={j} d={`M${(j - 3) * 6} -54q${(j - 3) * 5} -22 ${(j - 3) * 12} -${44 - Math.abs(j - 3) * 4}`} stroke="#fff" strokeWidth={3} fill="none" />)}</g>)}<circle r={11} fill="#f2b84b" /></g>;
  return (
    <Svg bg="#bfe3d0">
      <path d="M0 0H760C700 300 880 520 640 760S200 1000 0 940Z" fill="#a5d6c2" /><path d="M1920 1080H900C980 860 1240 900 1340 660S1560 240 1920 300Z" fill="#f6d9c0" />
      <circle cx={1560} cy={420} r={190} fill="#ff8f70" /><path d="M1250 860a46 46 0 1 0 1 0M330 560a30 30 0 1 0 1 0" fill="#f2b84b" />
      {R(5).map((i) => <path key={i} d={`M${180 + i * 24} 900v-60M150 ${850 + i * 14}h170`} stroke="#3c7a5c" strokeOpacity={0} />)}
      <path d="M-20 46H1940M-20 128H1940" stroke="#7a4b3a" strokeWidth={20} />{R(13).map((i) => <path key={i} d={`M${40 + i * 155} -10V172`} stroke="#9a6248" strokeWidth={15} strokeLinecap="round" />)}
      <path d={sm(R(17).map((i) => [i * 125 - 30, 86 + (i % 2 ? 36 : -30)]))} stroke="#3c7a5c" strokeWidth={13} fill="none" />
      <G x={250} l={560} w={31} ph={0.1} turns={1} c={['#e9f5d6', '#4f9f6c']} /><G x={520} l={760} w={36} ph={0.4} turns={1.5} c={['#5fb27b', '#e9f5d6']} /><G x={800} l={470} w={29} ph={0.7} turns={1} c={['#fff6dc', '#ff8f70']} /><G x={1070} l={650} w={34} ph={0.2} turns={1.3} c={['#2f7d68', '#bfe8c2']} /><G x={1350} l={520} w={31} ph={0.9} turns={1} c={['#e9f5d6', '#3c8f6a']} /><G x={1640} l={610} w={30} ph={0.55} turns={1.7} c={['#8fd16a', '#2f7d4a']} head />
      {R(15).map((i) => <g key={i} transform={`translate(${60 + i * 130} ${90 + (i % 3) * 34}) rotate(${(i * 67) % 120 - 60 + wave(t, 1, i * 0.1) * 8})`}><path d="M0 10C-30 20 -64 4 -60 -30C-40 -30 -44 -56 -30 -66C-18 -54 -8 -66 0 -84C8 -66 18 -54 30 -66C44 -56 40 -30 60 -30C64 4 30 20 0 10Z" fill={['#3f9a6c', '#57b57c', '#2c7a5a'][i % 3]} /><path d="M0 6V-60M0 0L-36 -30M0 0L36 -30" stroke="#d6f2cf" strokeWidth={3.5} /></g>)}
      <Fl x={390} y={250} s={0.9} ph={0} /><Fl x={930} y={280} s={1.05} ph={0.3} /><Fl x={1500} y={240} s={0.95} ph={0.6} /><Fl x={1830} y={300} s={0.8} ph={0.8} />
    </Svg>
  );
};
