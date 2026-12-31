import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dasar laut dalam: kabel gentian membawa denyut emas merentas batu karang dan rumpai. */
const r0 = mulberry32(157);
const CAB = 'M-80 830C160 790 260 700 460 720C680 742 720 880 960 880C1200 880 1260 740 1480 736C1690 732 1780 800 2010 770';
const DOT = Array.from({length: 80}, () => ({x: r0() * W, y: r0() * 900, s: 1 + r0() * 2.6, p: r0(), k: 1 + Math.floor(r0() * 2)}));
const FISH = Array.from({length: 26}, () => ({a: r0(), dy: (r0() - 0.5) * 150, dx: (r0() - 0.5) * 420, s: 0.5 + r0() * 0.5, p: r0()}));
const coral = (x: number, y: number, s: number, c: string, t: number, p: number, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, p) * 2})`} stroke={c} fill="none" strokeLinecap="round"><path d="M0 0V-120M0 -40C-40 -60 -56 -90 -56 -140M0 -60C40 -80 60 -110 58 -170M0 -110C-14 -140 -18 -170 -16 -210M0 -116C14 -140 26 -160 24 -190M-56 -110C-76 -120 -88 -140 -88 -164M58 -130C80 -140 90 -160 92 -180" strokeWidth={21} />{[[-56, -148], [58, -178], [-16, -218], [24, -198], [-88, -172], [92, -188]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} strokeWidth={14} />)}</g>;

export const Y157SeabedCable: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#04232e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12727c" /><stop offset=".45" stopColor="#0a4a59" /><stop offset="1" stopColor="#031c28" /></linearGradient><linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8fff0" stopOpacity=".26" /><stop offset="1" stopColor="#a8fff0" stopOpacity="0" /></linearGradient>
          <linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c6c70" /><stop offset="1" stopColor="#0a3440" /></linearGradient><linearGradient id="s2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2d7e74" /><stop offset=".5" stopColor="#124a50" /><stop offset="1" stopColor="#06242f" /></linearGradient><radialGradient id="gw"><stop offset="0" stopColor="#ffd66b" stopOpacity=".8" /><stop offset="1" stopColor="#ffb82e" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sea)" />{Array.from({length: 7}, (_, i) => { const x = 120 + i * 290 + wave(t, 1, i * 0.19) * 40; return <path key={i} d={`M${x} -20H${x + 90}L${x - 120 + (i % 2) * 90} 900H${x - 420}Z`} fill="url(#ry)" opacity={0.5 + 0.4 * wave(t, 1 + (i % 2), i * 0.31)} />; })}
        <path d="M0 640C180 560 300 600 420 640C560 540 700 500 860 620C1020 660 1160 560 1300 520C1440 500 1560 620 1700 600C1800 580 1870 540 1920 560V1080H0Z" fill="#0b4552" opacity={0.8} />
        {/* kawanan ikan */}
        {FISH.map((f, i) => { const a = TAU * t, x = 1050 + Math.cos(a) * 560 + f.dx, y = 330 + Math.sin(a * 2) * 70 + f.dy + wave(t, 2, f.p) * 12, d = -Math.sin(a), sx = Math.abs(d) < 0.15 ? (d < 0 ? -0.15 : 0.15) : Math.sign(d) * Math.min(1, Math.abs(d) * 2.4); return <g key={i} transform={`translate(${x} ${y}) scale(${sx * f.s} ${f.s})`}><path d={`M36 0C18 -20 -14 -18 -32 0C-14 18 18 20 36 0ZM-28 0L-54 ${-16 + wave(t, 10, f.p) * 7}V${16 + wave(t, 10, f.p) * 7}Z`} fill="#8fe6d6" opacity={0.5} /></g>; })}
        <path d="M0 780C240 700 420 640 640 690C880 740 1040 800 1300 740C1560 680 1760 700 1920 730V1080H0Z" fill="url(#s1)" />
        {coral(250, 760, 0.95, '#c9566a', t, 0.1, 1)}{coral(1660, 740, 1.15, '#e08a4e', t, 0.4, 2)}{coral(1780, 760, 0.7, '#c9566a', t, 0.7, 3)}
        {[[140, 790, 90, 50], [1130, 800, 130, 70], [1590, 760, 80, 44]].map(([x, y, a, b], i) => <g key={i}><path d={`M${x - a} ${y + 20}C${x - a} ${y - b} ${x - a * 0.3} ${y - b * 1.3} ${x + a * 0.1} ${y - b * 1.1}C${x + a * 0.8} ${y - b} ${x + a * 1.1} ${y - b * 0.2} ${x + a} ${y + 20}Z`} fill="#0d3c48" /><path d={`M${x - a * 0.8} ${y - b * 0.3}C${x - a * 0.6} ${y - b} ${x - a * 0.2} ${y - b * 1.2} ${x + a * 0.1} ${y - b * 1.05}`} stroke="#4fa39a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} /></g>)}
        {/* kabel */}
        <path d={CAB} fill="none" stroke="#020f17" strokeWidth={62} opacity={0.55} transform="translate(6 34)" /><path d={CAB} fill="none" stroke="#0b1a22" strokeWidth={54} /><path d={CAB} fill="none" stroke="#2c4650" strokeWidth={44} /><path d={CAB} fill="none" stroke="#6f949c" strokeWidth={9} transform="translate(0 -13)" opacity={0.8} />
        <path d={CAB} fill="none" stroke="#0f252e" strokeWidth={46} pathLength={100} strokeDasharray=".5 3.5" />
        <path d={CAB} fill="none" stroke="#ffc84a" strokeWidth={8} opacity={0.35} />
        {[0, 1, 2, 3, 4].map((i) => <g key={i}>{[[26, 0.16, 7], [15, 0.4, 5], [8, 1, 3]].map(([w, o, l]) => <path key={w} d={CAB} fill="none" stroke={w === 8 ? '#fff6cf' : '#ffc84a'} strokeWidth={w} opacity={o} pathLength={100} strokeDasharray={`${l} ${100 - l}`} strokeDashoffset={-((t * 200 + i * 20) % 100) + (7 - l) / -2} strokeLinecap="round" />)}</g>)}
        {[460, 960, 1480].map((x, i) => <g key={i}><circle cx={x} cy={[720, 880, 736][i]} r={110} fill="url(#gw)" opacity={0.35 + 0.35 * wave(t, 10, -i * 0.3)} /><rect x={x - 46} y={[720, 880, 736][i] - 36} width={92} height={72} rx={17} fill="#d9a13a" /><rect x={x - 46} y={[720, 880, 736][i] - 36} width={92} height={20} rx={10} fill="#ffdf8a" />{[-26, 26].map((d) => <circle key={d} cx={x + d} cy={[720, 880, 736][i] + 14} r={6} fill="#6b480e" />)}</g>)}
        {/* hadapan */}
        <path d="M0 930C260 860 460 930 700 980C960 1030 1240 1010 1480 930C1680 870 1800 880 1920 910V1080H0Z" fill="url(#s2)" />
        {Array.from({length: 24}, (_, i) => { const x = i < 13 ? i * 34 - 10 : 1420 + (i - 13) * 48, h = 130 + ((i * 53) % 7) * 34, a = wave(t, 1, i * 0.05) * 30, b = wave(t, 1, i * 0.05 - 0.14) * 54, y = 1090; return <path key={i} d={`M${x - 11} ${y}C${x - 20 + a * 0.4} ${y - h * 0.4} ${x + a} ${y - h * 0.7} ${x + b} ${y - h}C${x + a + 18} ${y - h * 0.64} ${x + 18 + a * 0.4} ${y - h * 0.35} ${x + 12} ${y}Z`} fill={['#0e5a55', '#177a66', '#0a4349'][i % 3]} />; })}
        {coral(620, 1040, 0.8, '#e8a24e', t, 0.3, 9)}
        <g transform={`translate(${1240 + wave(t, 1) * 50} 968)`}>{[-1, 1].map((s) => <g key={s}>{[0, 1, 2].map((k) => <path key={k} d={`M${s * 40} ${-8 + k * 9}L${s * (76 + k * 5)} ${-20 + k * 14 + wave(t, 8, k * 0.3 + (s > 0 ? 0.5 : 0)) * 6}L${s * (88 + k * 7)} ${14 + k * 10}`} stroke="#d9563e" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}<path d={`M${s * 40} -20L${s * 74} -52`} stroke="#d9563e" strokeWidth={13} strokeLinecap="round" /><path transform={`translate(${s * 82} -62) rotate(${s * (20 + wave(t, 3) * 12)})`} d="M0 14C-26 4 -22 -30 0 -34L-3 -12L12 -30C28 -14 20 10 0 14Z" fill="#f0775a" /></g>)}<path d="M-52 0C-52 -44 52 -44 52 0C40 26 -40 26 -52 0Z" fill="#e8694c" /><circle cx={-16} cy={-34} r={8} fill="#fff" /><circle cx={16} cy={-34} r={8} fill="#fff" /><circle cx={-15} cy={-34} r={4} fill="#1a1a22" /><circle cx={17} cy={-34} r={4} fill="#1a1a22" /></g>
        {DOT.map((d, i) => { const u = (d.p + t * d.k) % 1; return <circle key={i} cx={d.x + Math.sin(TAU * (t + d.p)) * 16} cy={1000 - u * 1040} r={d.s} fill="#d6fff4" opacity={0.5 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
