import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(648);
const FO = Array.from({length: 54}, (_, i) => [420 + (i * 1080) / 53 + (r() - 0.5) * 30, 660 + r() * 34, 36 + r() * 46, r()]);
const BU = Array.from({length: 26}, () => [r(), 260 + r() * 1400, 12 + r() * 40, r()]);
/** Badak air menguap besar dalam tab mandi berkaki penuh buih. */
export const N0648HippoBath: React.FC = () => {
  const t = useT();
  const y = ss(0.15, 0.3, t) * (1 - ss(0.52, 0.66, t)), sq = y, duck = wave(t, 1), bl = pulse(t, 0.85, 0.014) + pulse(t, 0.05, 0.014);
  return (
    <AbsoluteFill style={{background: '#bfeadb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="ti" width="150" height="150" patternUnits="userSpaceOnUse"><rect width="150" height="150" fill="#a8dccb" /><rect x="4" y="4" width="142" height="142" rx="10" fill="#bfeadb" /></pattern></defs>
<rect width={W} height={H} fill="url(#ti)" /><rect y={820} width={W} height={260} fill="#6f5aa8" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 160 - 60} 820l80 130l-80 130h160l-80 -130l80 -130z`} fill="#8570c0" />)}
<g><circle cx={1630} cy={330} r={150} fill="#fff" /><circle cx={1630} cy={330} r={128} fill="#8fd4ee" /><path d="M1502 340Q1560 300 1630 340T1758 336A128 128 0 0 1 1502 340Z" fill="#6fc07a" /><circle cx={1680} cy={280} r={24} fill="#fff3b8" /></g><rect x={80} y={300} width={280} height={22} fill="#6f5aa8" />{[[120, '#ff8fb0', 120], [190, '#ffd166', 90], [260, '#7fc8f0', 140]].map(([x, c, h]: any) => <g key={x}><rect x={x} y={300 - h} width={50} height={h} rx={10} fill={c} /><rect x={x + 14} y={284 - h} width={22} height={20} fill="#fff" /></g>)}
<ellipse cx={960} cy={1010} rx={660} ry={34} fill="#4f3e86" />
<g transform={`translate(960 ${640 - sq * 20 + wave(t, 2) * 4})`}><path d="M-330 260C-360 40 -220 -60 0 -60C220 -60 360 40 330 260Z" fill="#9a8ad0" />
  {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 168} ${-330 - y * 40}) rotate(${s * (12 + 14 * pulse(t * 4, 0.3, 0.1))})`}><ellipse rx={38} ry={46} fill="#8474be" /><ellipse cy={6} rx={20} ry={26} fill="#ffb3c8" /></g>)}
  <path d={`M-170 ${-230 - y * 30}C-180 ${-390 - y * 40} 180 ${-390 - y * 40} 170 ${-230 - y * 30}L190 -60H-190Z`} fill="#a99ae0" />
  <path d={`M-170 ${-60 + y * 90}C-170 ${60 + y * 110} 170 ${60 + y * 110} 170 ${-60 + y * 90}L150 -90H-150Z`} fill="#8f7fca" />{y > 0.04 && <><path d={`M-160 ${-90}C-160 ${20 + y * 130} 160 ${20 + y * 130} 160 -90Q0 ${-110 - y * 70} -160 -90Z`} fill="#8c2f4e" /><path d={`M-100 ${-20 + y * 50}Q0 ${-70 + y * 60} 100 ${-20 + y * 50}Q70 ${30 + y * 66} 0 ${34 + y * 66}Q-70 ${30 + y * 66} -100 ${-20 + y * 50}Z`} fill="#ff8fa8" />{[-1, 1].map((s) => <path key={s} d={`M${s * 118} ${-10 + y * 74}v${-44 * y}q${s * -14} -12 ${s * -28} 0v${50 * y}z`} fill="#fff8e6" />)}</>}
  <path d={`M-206 ${-130 - y * 60}C-214 ${-230 - y * 76} -90 ${-240 - y * 80} 0 ${-216 - y * 76}C90 ${-240 - y * 80} 214 ${-230 - y * 76} 206 ${-130 - y * 60}C200 ${-70 - y * 40} 90 ${-62 - y * 70} 0 ${-62 - y * 74}C-90 ${-62 - y * 70} -200 ${-70 - y * 40} -206 ${-130 - y * 60}Z`} fill="#b8aaea" />{[-1, 1].map((s) => <g key={s}><ellipse cx={s * 74} cy={-176 - y * 70} rx={20 + y * 5} ry={14 + y * 4} fill="#6f5aa8" />{y > 0.3 && <rect x={s * 120 - 14} y={-84 - y * 52} width={28} height={34 * y} rx={8} fill="#fff8e6" />}<path d={`M${s * 84 - 26} ${-286 - y * 40}q26 ${-22 * (1 - y) + 10 * y} 52 0`} stroke="#3d2f6e" strokeWidth={9} fill="none" strokeLinecap="round" opacity={y > 0.5 ? 1 : 0} />{y <= 0.5 && <g><circle cx={s * 84} cy={-288 - y * 40} r={25} fill="#fff" /><ellipse cx={s * 84 + 4} cy={-286 - y * 40} rx={12} ry={13 * (1 - cl(bl))} fill="#2c2050" /><path d={`M${s * 84 - 28} ${-290 - y * 40}a28 28 0 0 1 56 0z`} fill="#a99ae0" opacity={0.95} /></g>}<circle cx={s * 160} cy={-216 - y * 60} r={20} fill="#ff9dc0" opacity={0.6} /></g>)}
  <g transform={`translate(0 ${-358 - y * 44})`}><path d="M-130 20C-140 -70 140 -70 130 20Z" fill="#ffd166" /><rect x={-140} y={6} width={280} height={26} rx={13} fill="#ff8fb0" />{[-70, 0, 70].map((x, i) => <circle key={x} cx={x} cy={-18 - (i === 1 ? 14 : 0)} r={13} fill="#fff" />)}</g></g>
<path d="M380 690H1540C1540 900 1440 960 1300 960H620C480 960 380 900 380 690Z" fill="#fff" /><path d="M380 690H1540C1540 730 1536 770 1526 800H394C384 770 380 730 380 690Z" fill="#eaf4f4" /><path d="M1400 720C1410 850 1360 920 1280 930" stroke="#cfe0e4" strokeWidth={18} fill="none" strokeLinecap="round" />{[560, 1360].map((x, i) => <path key={x} d={`M${x - 50} 950q${i ? 60 : 40} 20 ${i ? 90 : 10} 66h-50q-40 -10 -50 -66z`} fill="#ffc24a" />)}
{FO.map(([x, yy, q, p], i) => <g key={i}><circle cx={x} cy={yy + wave(t, 2, p) * 5} r={q} fill="#f4fbff" /><circle cx={x - q * 0.25} cy={yy - q * 0.3 + wave(t, 2, p) * 5} r={q * 0.5} fill="#fff" /></g>)}<rect x={350} y={690} width={1220} height={40} rx={20} fill="#fff" stroke="#d8e6ea" strokeWidth={5} />
<g transform={`translate(${590 + duck * 60} ${598 + wave(t, 2) * 8}) rotate(${wave(t, 2, 0.2) * 6}) scale(${1.15})`}><path d="M-60 0Q-50 60 20 58Q80 54 74 0Q50 14 10 4Q-20 -20 -60 0Z" fill="#ffd23c" /><circle cx={36} cy={-28} r={34} fill="#ffd23c" /><path d="M64 -32q34 4 30 14q-20 10 -36 0z" fill="#ff8a2c" /><circle cx={46} cy={-36} r={6} fill="#2c2050" /></g>
{BU.map(([p, x, q, k], i) => { const u = md(p + t * 1); return <g key={i} transform={`translate(${x + wave(u, 2, k) * 40} ${690 - u * 720})`} opacity={Math.min(1, u * 8, (1 - u) * 8)}><circle r={q} fill="#fff" fillOpacity={0.22} stroke="#fff" strokeWidth={4} /><path d={`M${-q * 0.5} ${-q * 0.2}q4 ${-q * 0.35} ${q * 0.34} ${-q * 0.4}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
