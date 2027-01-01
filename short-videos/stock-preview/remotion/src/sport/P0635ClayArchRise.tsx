import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';
import {ease, fr, G, lerp, mix, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(171), PR = seq(60, () => [r(), r(), r() * 360, r()]);
/** Gerbang plastisin naik dari leper, mengembung, kempis; 12 langkah sesaat. */
export const P0635ClayArchRise: React.FC = () => {
  const f = Math.floor(useT() * 120), t = fr(f / 120 + 0.5), up = ease(t / 0.3) * (1 - ease((t - 0.72) / 0.24)), ov = t > 0.28 && t < 0.72 ? 0.05 * Math.sin((t - 0.28) * 40) * Math.exp(-(t - 0.28) * 10) : 0, k = Math.max(0.03, up + ov);
  const jit = (i: number) => (fr(Math.sin(i * 12.9 + (f % 6) * 78.2) * 43758.5) - 0.5) * 4;
  const N = 21, C = seq(N, (i) => { const u = i / (N - 1), a = Math.PI * (1 - u), fx = lerp(690, 1230, u), fy = 838 + 18 * Math.sin(i * 1.4), x = 960 + Math.cos(a) * 330 * (1 + 0.1 * (1 - k)), y = 850 - Math.sin(a) ** 0.72 * 560; return [lerp(fx, x, k) + jit(i), lerp(fy, y, k) + jit(i + 40)]; });
  const fat = lerp(44, 104, k), path = sm(C);
  const ball = (x: number, y: number, s: number, c: string, i: number) => <g key={`${x}${i}`} transform={`translate(${x + jit(i)} ${y + jit(i + 9)})`}><ellipse cy={s * 0.9} rx={s} ry={s * 0.24} fill="#1d5b3b" opacity={0.3} /><circle r={s} fill={mix(c, '#1b1030', 0.25)} /><circle cx={-s * 0.08} cy={-s * 0.1} r={s * 0.9} fill={c} /><ellipse cx={-s * 0.35} cy={-s * 0.42} rx={s * 0.3} ry={s * 0.19} fill="#fff" opacity={0.4} transform="rotate(-35)" /></g>;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#7fd0ea'], [1, '#d3f2f0']]} /><G id="g" s={[[0, '#6cc069'], [1, '#3c9450']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {PR.slice(0, 24).map(([x, y, a], i) => <path key={i} d={`M${x * W} ${y * 620}q30 -12 62 0`} transform={`rotate(${a * 0.1 - 18} ${x * W} ${y * 620})`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.18} fill="none" />)}
      {[[300, 220, 1], [1560, 180, 1.15]].map(([x, y, s], q) => <g key={q}>{[[-90, 10, 46], [-34, -22, 58], [34, -18, 62], [92, 10, 44], [0, 18, 54]].map(([a, b, c], i) => <g key={i}><circle cx={x + a * s + jit(i + q * 8) * 0.6} cy={y + b * s + 6} r={c * s} fill="#cfe3ea" /><circle cx={x + a * s + jit(i + q * 8) * 0.6} cy={y + b * s} r={c * s * 0.96} fill="#fff" /></g>)}</g>)}
      <path d={sm([[-60, 760], [260, 690], [620, 740], [960, 700], [1340, 742], [1680, 690], [1980, 740]]) + 'V1100H-60Z'} fill="#8ed47a" /><path d={sm([[-60, 820], [300, 790], [700, 812], [1100, 796], [1500, 815], [1980, 790]]) + 'V1100H-60Z'} fill="url(#g)" />
      <path d="M800 846Q960 826 1120 846C1150 920 1240 1010 1330 1100H590C680 1010 770 920 800 846Z" fill="#8a5f4d" /><path d="M816 848Q960 832 1104 848C1136 920 1216 1010 1300 1100H620C704 1010 784 920 816 848Z" fill="#e9b98d" />
      {PR.map(([x, y, a, b], i) => <g key={i} transform={`translate(${x * W} ${850 + y * 220}) rotate(${a})`}><path d="M-16 0Q0 -9 16 0" stroke="#fff" strokeWidth={5} opacity={0.18} fill="none" strokeLinecap="round" /><path d="M-16 5Q0 -4 16 5" stroke="#12402a" strokeWidth={4} opacity={0.15 + b * 0.08} fill="none" strokeLinecap="round" /></g>)}
      <ellipse cx={960} cy={884} rx={440} ry={30} fill="#1d5b3b" opacity={0.28} />
      {/* gerbang: silinder tanah liat berjalur */}
      <g fill="none" strokeLinecap="round"><path d={path} stroke="#8e2d1c" strokeWidth={fat + 8} transform="translate(5 9)" /><path d={path} stroke="#ef6a35" strokeWidth={fat} /><path d={path} stroke="#c94a22" strokeWidth={fat * 0.5} transform={`translate(${fat * 0.1} ${fat * 0.2})`} opacity={0.4} /><path d={path} stroke="#ffb083" strokeWidth={fat * 0.2} transform={`translate(${-fat * 0.12} ${-fat * 0.24})`} opacity={0.8} /></g>
      {seq(9, (i) => { const q = C[2 + i * 2], e = C[3 + i * 2], a = C[1 + i * 2], n = Math.atan2(e[1] - a[1], e[0] - a[0]) + Math.PI / 2, h = fat * 0.53; return <path key={i} d={`M${q[0] - Math.cos(n) * h} ${q[1] - Math.sin(n) * h}Q${q[0] + Math.cos(n - Math.PI / 2) * -12} ${q[1] + Math.sin(n - Math.PI / 2) * -12} ${q[0] + Math.cos(n) * h} ${q[1] + Math.sin(n) * h}`} stroke="#fff4e0" strokeWidth={lerp(9, 21, k)} strokeLinecap="round" fill="none" />; })}
      {ball(620, 888, 44, '#3d8fd6', 1)}{ball(1306, 888, 44, '#f4c430', 2)}
      {[[250, 900, 1], [420, 850, 0.6], [1660, 910, 1.1], [1490, 850, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-15 40V-40H15V40Z" fill="#8a5a3c" />{ball(-34, -80, 50, '#3f9f58', i + 20)}{ball(36, -84, 52, '#4cb167', i + 30)}{ball(0, -134, 56, '#63c478', i + 50)}</g>)}
      {seq(7, (i) => <g key={i}>{[0, 1, 2, 3, 4].map((q) => <circle key={q} cx={130 + i * 282 + Math.cos((q / 5) * TAU) * 13 + jit(i) * 0.4} cy={1010 + (i % 2) * 34 + Math.sin((q / 5) * TAU) * 11} r={9} fill={['#ff8fb3', '#fff', '#ffd84d'][i % 3]} />)}<circle cx={130 + i * 282 + jit(i) * 0.4} cy={1010 + (i % 2) * 34} r={7} fill="#f0902a" /></g>).filter((_, i) => i !== 2 && i !== 3 && i !== 4)}
    </Sv>
  );
};
