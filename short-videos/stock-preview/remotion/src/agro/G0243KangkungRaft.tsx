import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0243KangkungRaft: React.FC = () => {
  const t = useT();
  const Raft = ({x, y, a, s, ph}: {x: number; y: number; a: number; s: number; ph: number}) => { const q = mulberry32(Math.round(ph * 100) + 3); return <g transform={`translate(${x + wave(t, 1, ph) * 26} ${y + wave(t, 1, ph + 0.25) * 14}) rotate(${a + wave(t, 1, ph + 0.1) * 3}) scale(${s})`}>
    {R(3).map((i) => { const k = fr(t * 2 + i / 3); return <rect key={i} x={-250 - k * 70} y={-120 - k * 70} width={500 + k * 140} height={240 + k * 140} rx={60 + k * 40} fill="none" stroke="#f4efe0" strokeWidth={6 * (1 - k)} opacity={1 - k} />; })}
    <rect x={-236} y={-104} width={500} height={240} rx={16} fill="#1f4f8a" opacity={0.55} />{R(7).map((i) => <rect key={i} x={-250} y={-120 + i * 35} width={500} height={27} rx={13} fill={i % 2 ? '#f0a287' : '#f6bfa2'} />)}{[-200, 0, 200].map((X) => <path key={X} d={`M${X} -128V128`} stroke="#ef6a52" strokeWidth={13} />)}
    {R(24).map((i) => { const X = -205 + (i % 6) * 82 + (q() - 0.5) * 20, Y = -76 + Math.floor(i / 6) * 50, b = q() * 360; return <g key={i} transform={`translate(${X} ${Y}) rotate(${b + wave(t, 2, i * 0.09) * 10})`}>{R(5).map((j) => <g key={j} transform={`rotate(${j * 72 + q() * 20})`}><path d="M0 0L-16 -24L-7 -30L0 -84L7 -30L16 -24Z" transform="translate(5 6)" fill="#1f4f8a" opacity={0.5} /><path d="M0 0L-16 -24L-7 -30L0 -84L7 -30L16 -24Z" fill={(i + j) % 3 ? '#2f9d72' : '#7cc98f'} /></g>)}{i % 7 === 2 ? <g><path d={sm(R(10).map((j) => pol(j % 2 ? 24 : 19, (j / 10) * TAU)), true)} fill="#fff6ea" /><circle r={7} fill="#ef6a52" /></g> : null}</g>; })}</g>; };
  const grain = useMemo(() => { const r = mulberry32(2); return R(1400).map((i) => <circle key={i} cx={r() * W} cy={r() * H} r={0.8 + r() * 1.6} fill={i % 2 ? '#f4efe0' : '#1f4f8a'} opacity={0.3} />); }, []);
  const dk = fr(t);
  return (
    <Svg bg="#4fb0b8">
      {R(27).map((i) => <path key={i} d={`M-160 ${i * 44 - 20}` + R(16).map(() => `q40 ${-20 - (i % 3) * 5} 80 0t80 0`).join('')} transform={`translate(${(i % 2 ? 1 : -1) * t * 160} 0)`} stroke={i % 3 ? '#3b93a6' : '#8fd4cf'} strokeWidth={6} fill="none" />)}
      <path d="M0 0H1920V46C1500 90 900 20 0 70Z" fill="#f6bfa2" /><path d="M0 0H1920V26C1500 62 900 0 0 44Z" fill="#ef8a6c" /><path d="M0 1080H1920V1030C1400 1000 700 1060 0 1016Z" fill="#f6bfa2" /><path d="M0 1080H1920V1052C1400 1026 700 1080 0 1044Z" fill="#ef8a6c" />
      <Raft x={1180} y={330} a={-9} s={1.05} ph={0} /><Raft x={1660} y={600} s={0.95} a={12} ph={0.35} /><Raft x={1090} y={790} a={7} s={1} ph={0.7} />
      <g transform={`translate(${lerp(-180, 2240, dk)} ${560 + Math.sin(dk * TAU) * 26}) rotate(${Math.cos(dk * TAU) * 5})`}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-i * 96} ${i % 2 ? 20 : 0}) scale(${i ? 0.62 : 1})`}><path d="M-30 0L-170 -56M-30 0L-170 56" stroke="#f4efe0" strokeWidth={5} opacity={0.6} /><path d="M-52 0C-44 -30 20 -30 34 0C20 30 -44 30 -52 0Z" fill={i ? '#ffe08a' : '#fff6ea'} /><path d="M-40 -6C-24 -22 8 -20 14 -4" stroke="#1f4f8a" strokeWidth={4} fill="none" /><circle cx={38} r={16} fill={i ? '#ffe08a' : '#fff6ea'} /><path d="M50 -7L72 0L50 7Z" fill="#ef6a52" /></g>)}</g>
      {grain}
    </Svg>
  );
};
