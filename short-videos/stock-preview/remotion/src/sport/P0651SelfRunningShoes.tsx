import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {cloth, fr, lit, mix, seq, Sv} from './P0601StartCorral';

const Shoe: React.FC<{c: string; d: string}> = ({c, d}) => (
  <g>
    <path d="M-150 22C-176 26 -182 56 -160 66C-90 84 70 84 158 70C190 64 192 40 168 30Z" fill="#fff8ec" /><path d="M-160 66C-90 84 70 84 158 70C172 67 180 60 182 52C90 72 -90 70 -172 50C-170 58 -168 63 -160 66Z" fill={d} />
    <path d="M-150 26C-162 -20 -158 -74 -140 -112C-128 -124 -112 -118 -104 -104C-84 -84 -52 -88 -36 -112C-28 -122 -12 -120 -4 -108C26 -58 72 -30 130 -16C164 -8 178 12 170 34C80 46 -70 44 -150 26Z" fill={c} />
    <path d="M-150 26C-158 -4 -158 -40 -152 -72C-120 -70 -100 -30 -98 36C-116 34 -134 30 -150 26Z" fill={d} /><path d="M92 -26C76 -10 72 14 78 42C116 41 150 38 170 34C178 12 164 -8 130 -16C116 -19 104 -22 92 -26Z" fill={mix(c, '#ffffff', 0.25)} />
    <circle cx={-62} cy={4} r={15} fill="#fff8ec" /><circle cx={-22} cy={8} r={12} fill="#fff8ec" /><circle cx={12} cy={12} r={9} fill="#fff8ec" />
    {seq(4, (i) => <path key={i} d={`M${-8 + i * 21} ${-92 + i * 20}l-22 24`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />)}
    <path d="M-140 -112C-128 -124 -112 -118 -104 -104C-84 -84 -52 -88 -36 -112" stroke={d} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M-142 -96q-22 -4 -20 -22" stroke={d} strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);
/** Sepasang kasut berlari sendiri di jalan event berpanji. */
export const P0651SelfRunningShoes: React.FC = () => {
  const t = useT();
  const pose = (o: number) => { const p = TAU * (6 * t + o), sw = Math.max(0, Math.sin(p)), x = 180 * Math.cos(p), y = -170 * sw ** 1.1, a = Math.sin(p) > 0 ? 62 * Math.sin(p) * (0.5 - 0.5 * Math.cos(p + 2.6)) * 1.1 - 16 * Math.max(0, Math.cos(p)) : 14 * Math.min(0, -Math.cos(p)) * -1 * (Math.cos(p) < -0.6 ? 1 : 0) * ((-Math.cos(p) - 0.6) / 0.4) - 16 * Math.max(0, Math.cos(p)) * 1; return {x, y, a}; };
  const A = pose(0), B = pose(0.5), tree = (x: number, y: number, s: number, c: string) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-9 0V-90H9V0Z" fill="#8a5a44" /><path d="M0 -270C70 -270 92 -190 74 -140C66 -96 -66 -96 -74 -140C-92 -190 -70 -270 0 -270Z" fill={c} /><path d="M6 -262C60 -250 78 -190 64 -144C58 -116 30 -106 6 -106Z" fill="#0e5a58" opacity={0.2} /></g>;
  const LP = 960, sc = (k: number, o = 0) => -fr(k * t + o) * LP;
  return (
    <Sv bg="#ffe3b3">
      <circle cx={420} cy={330} r={150} fill="#fff4d6" /><circle cx={420} cy={330} r={110} fill="#ffb14a" />
      <g transform={`translate(${sc(1)} 0)`}>{seq(3, (q) => <g key={q} transform={`translate(${q * LP} 0)`}><path d="M0 720V520H90V440H190V560H260V380H350V500H440V600H520V460H640V540H700V400H800V580H870V500H960V720Z" fill="#f7c48c" />{seq(20, (i) => <rect key={i} x={30 + (i % 10) * 92} y={610 + Math.floor(i / 10) * 44} width={22} height={24} fill="#ffe3b3" />)}</g>)}</g>
      <g transform={`translate(${sc(2)} 0)`}>{seq(3, (q) => <g key={q} transform={`translate(${q * LP} 0)`}>{tree(120, 760, 1, '#2fa39a')}{tree(430, 760, 1.2, '#1f8a86')}{tree(760, 760, 0.9, '#48b8a6')}<path d="M0 740H960" stroke="#1f8a86" strokeWidth={40} strokeLinecap="round" strokeDasharray="1 66" /></g>)}</g>
      <rect y={755} width={W} height={330} fill="#3e5569" /><rect y={755} width={W} height={26} fill="#e9eef2" />
      <g transform={`translate(${sc(3)} 0)`}>{seq(3, (q) => <g key={q} transform={`translate(${q * LP} 0)`}>{[0, 480].map((x, i) => <g key={i}><rect x={x + 96} y={400} width={12} height={370} fill="#33475a" />{cloth(x + 108, 408, 130, 210, t, {n: 8, amp: 11, k: 6, ph: i * 0.3, tip: 0.94}).map(([p, l], j) => <g key={j}><path d={p} fill={i ? '#ff6f3c' : '#1f9fa0'} /><path d={p} {...lit(l, 0.2)} /></g>)}</g>)}{seq(8, (i) => <g key={i}><rect x={i * 120 + 6} y={690} width={108} height={80} rx={8} fill="none" stroke="#fff" strokeWidth={7} />{seq(5, (k) => <path key={k} d={`M${i * 120 + 26 + k * 17} 694v72`} stroke="#fff" strokeWidth={4} />)}</g>)}</g>)}</g>
      <g transform={`translate(${-fr(6 * t) * LP} 0)`}>{seq(4, (q) => <g key={q}>{[0, 480].map((x) => <path key={x} d={`M${q * LP + x} 1000h250l-22 24h-250Z`} fill="#ffe08a" />)}</g>)}</g>
      {[{...B, k: 0}, {...A, k: 1}].map((s) => { const gy = s.k ? 952 : 900, h = -s.y / 170; return <g key={s.k}><ellipse cx={1060 + s.x * 1.15} cy={gy + 14} rx={225 * (1 - h * 0.35)} ry={16 * (1 - h * 0.4)} fill="#16242f" opacity={0.4 * (1 - h * 0.45)} />
        {seq(3, (i) => <path key={i} d={`M${860 + s.x - i * 34} ${gy - 30 + s.y - i * 34 + 40}h${-90 - i * 36}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5 * h} />)}
        {h < 0.02 && Math.sin(TAU * (6 * t + (s.k ? 0 : 0.5))) < 0 && seq(4, (i) => { const u = fr(6 * t + (s.k ? 0 : 0.5)) * 2 - 1; return <circle key={i} cx={1060 + s.x - 130 - u * (40 + i * 26)} cy={gy - 4 - i * 9 * u} r={Math.max(0, (16 - i * 2) * (1 - u) * Math.min(1, u * 6))} fill="#dfe7ee" opacity={0.7} />; })}
        <g transform={`translate(${1060 + s.x * 1.15} ${gy - 90 + s.y}) rotate(${s.a} 60 40) scale(1.4)`}><Shoe c={s.k ? '#ff6f3c' : '#e25a2b'} d={s.k ? '#14808a' : '#0f6670'} /></g></g>; })}
      {seq(6, (i) => { const u = fr(t * 4 + i * 0.37); return <path key={i} d={`M${2100 - u * 2500} ${190 + i * 88}h${150 + (i % 3) * 60}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.55} />; })}
      <rect y={H - 6} width={W} height={6} fill="#2c3f50" opacity={0.5 + 0.1 * wave(t, 1)} />
    </Sv>
  );
};
