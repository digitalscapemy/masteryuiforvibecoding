import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const HO = [[-30, 210, 300, '#d9483b', '#a8332b', 0], [190, 170, 350, '#f2b43a', '#c98a24', 1], [370, 230, 280, '#3f8fc9', '#2b6a9c', 2], [610, 180, 340, '#f3efe6', '#cfc8ba', 0], [800, 220, 300, '#3fa07a', '#2c765a', 1], [1030, 170, 360, '#e5794a', '#b85a32', 2], [1210, 240, 290, '#7a5fb0', '#5a4488', 0], [1460, 180, 330, '#e9a0a8', '#c07a86', 1], [1650, 290, 300, '#34506f', '#24384f', 2]] as [number, number, number, string, string, number][];
export const X0162IcelandHouses: React.FC = () => {
  const t = useT();

  const au = (b: number) => seq(97).map((i) => { const x = i * 20, u = i / 96; return [x, 250 + b * 64 + 60 * Math.sin(TAU * (u * 1.5 + t + b * 0.3)) + 26 * Math.sin(TAU * (u * 4 - t + b * 0.17)), 190 + 70 * Math.sin(TAU * (u * 2.5 + t * 2 + b * 0.4)) + 34 * Math.sin(TAU * (u * 9 + t + b))]; });
  return (
    <Svg bg="#0c1638">
      <defs><LG id="s" c={['#070d28', '#102250 .6', '#1f4a72']} /><LG id="a0" c={['#3fe08a 0 0', '#3fe08a .7 .55', '#b4ffd0 1 .85']} /><LG id="a1" c={['#2fc9b0 0 0', '#2fc9b0 .7 .45', '#a0fff0 1 .7']} /><LG id="a2" c={['#8a6ae0 0 0', '#5fd0a0 .7 .4', '#c0ffd8 1 .7']} /></defs><rect width={W} height={H} fill="url(#s)" />
      {rg(4, 120, (r, i) => <circle key={i} cx={r() * W} cy={r() * 600} r={1.3 + r() * 2.3} fill="#fff" opacity={0.35 + 0.65 * (0.5 + 0.5 * wave(t, 1 + (i % 4), r()))} />)}{[2, 1, 0].map((b) => <g key={b}>{au(b).map(([x, y, h], i) => i % 1 === 0 && <rect key={i} x={x - 1} y={y - h} width={21} height={h} fill={`url(#a${b})`} opacity={0.55 + 0.3 * Math.sin(i * 1.7 + TAU * t * 2)} />)}</g>)}
      <path d="M0 700L220 590L430 560L640 640L900 600L1180 540L1420 530L1660 620L1920 580V800H0Z" fill="#1c3a66" /><path d="M430 560L520 600L460 596L400 620L330 590L300 575ZM1180 540L1420 530L1500 560L1420 566L1340 600L1260 566L1180 590L1100 560Z" fill="#dbe9f6" />
      {HO.map(([x, w, h, c, c2, k], i) => { const b = 930 - (i % 2) * 14, y = b - h, rh = [90, 120, 74][k], li = (j: number) => mix('#1f2c4f', '#ffd27a', cl(0.6 + 0.8 * wave(t, 1, i * 0.29 + j * 0.17))); return <g key={i}><rect x={x} y={y} width={w} height={h} fill={c} />{seq(Math.floor(w / 10)).map((j) => <rect key={j} x={x + j * 10} y={y} width={4} height={h} fill={c2} opacity={0.55} />)}{k === 2 ? <><path d={`M${x - 10} ${y}L${x + w * 0.2} ${y - rh}H${x + w * 0.8}L${x + w + 10} ${y}Z`} fill={c2} /><path d={`M${x + w * 0.16} ${y - rh + 14}L${x + w * 0.2} ${y - rh - 8}H${x + w * 0.8}L${x + w * 0.84} ${y - rh + 14}Q${x + w * 0.6} ${y - rh + 30} ${x + w * 0.5} ${y - rh + 16}Q${x + w * 0.3} ${y - rh + 34} ${x + w * 0.16} ${y - rh + 14}Z`} fill="#fff" /></> : <><path d={`M${x} ${y}L${x + w / 2} ${y - rh}L${x + w} ${y}Z`} fill={c} />{seq(Math.floor(w / 10)).map((j) => { const q = x + j * 10 + 2, hh = rh * (1 - Math.abs(q - x - w / 2) / (w / 2)); return <rect key={j} x={q - 2} y={y - hh} width={4} height={hh} fill={c2} opacity={0.55} />; })}<path d={`M${x - 16} ${y + 12}L${x + w / 2} ${y - rh - 18}L${x + w + 16} ${y + 12}`} stroke="#fff" strokeWidth={20} fill="none" strokeLinejoin="round" /><circle cx={x + w / 2} cy={y - rh * 0.38} r={18} fill={li(9)} stroke="#fff" strokeWidth={6} /></>}
        {[0, 1].map((r) => seq(w > 200 ? 3 : 2).map((q) => { const n = w > 200 ? 3 : 2, cx = x + (w * (q + 0.5)) / n, cy = y + 46 + r * 120; return !(r === 1 && q === 0) && cy < b - 70 && <g key={`${r}${q}`}><rect x={cx - 24} y={cy} width={48} height={64} fill={li(r * 3 + q)} stroke="#fff" strokeWidth={7} /><path d={`M${cx} ${cy}v64M${cx - 24} ${cy + 24}h48`} stroke="#fff" strokeWidth={4} /><path d={`M${cx - 34} ${cy + 74}q34 -14 68 0v8h-68Z`} fill="#fff" /></g>; }))}<rect x={x + w / (w > 200 ? 6 : 4) - 24} y={b - 100} width={48} height={100} fill={['#2f3a5f', '#8a2f2a', '#f3efe6'][i % 3]} stroke="#fff" strokeWidth={6} /><circle cx={x + w / (w > 200 ? 6 : 4)} cy={b - 66} r={12} fill="none" stroke="#3fa07a" strokeWidth={7} /><rect x={x + w * 0.72} y={y - rh - 6} width={22} height={56} fill="#4a4f66" />{[0, 0.5].map((o) => { const p = mod(t * 2 + o + i * 0.13); return <circle key={o} cx={x + w * 0.72 + 11 + 30 * p} cy={y - rh - 16 - p * 90} r={8 + p * 20} fill="#dbe9f6" opacity={Math.sin(p * Math.PI) * 0.4} />; })}</g>; })}
      <path d="M0 926C200 900 500 930 800 912C1200 892 1500 930 1920 906V1080H0Z" fill="#eaf3fb" /><path d="M0 1000C400 976 900 1010 1300 984C1600 970 1800 990 1920 984V1080H0Z" fill="#cfe0f0" /><path d="M0 926C200 900 500 930 800 912C1200 892 1500 930 1920 906V940C1500 960 1200 920 800 940C500 956 200 930 0 956Z" fill="#8fe0b8" opacity={0.25 + 0.12 * wave(t, 2)} />{seq(22).map((i) => <g key={i} transform={`translate(${30 + i * 90} 972)`}><path d="M-6 30V-34L0 -42L6 -34V30Z" fill="#fff" stroke="#b5cbe0" strokeWidth={2} /></g>)}<path d="M0 956H1920M0 978H1920" stroke="#fff" strokeWidth={7} /><Snow t={t} n={80} s={5} r={[2.5, 5]} />
    </Svg>
  );
};
