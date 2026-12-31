import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas jalan bandar: di bawah asfalt, saluran gentian menghantar denyut cahaya ke bangunan. */
const r0 = mulberry32(183);
const ST = Array.from({length: 90}, () => ({x: r0() * W, y: 640 + r0() * 430, r: 5 + r0() * 22, a: r0() * 180, k: Math.floor(r0() * 3)}));
const BD = Array.from({length: 12}, (_, i) => ({x: i * 170 - 40, w: 140 + r0() * 40, h: 170 + r0() * 250, c: ['#e8a87c', '#c38d9e', '#7fb7b0', '#e6c27a', '#8fa3c9'][i % 5], s: i + 3}));
const PIPE = [[730, '#ff8a5c', '#ffd2a8'], [790, '#2ec4b6', '#c9fff5'], [850, '#ffd23f', '#fff6cf'], [910, '#8f7bff', '#ddd6ff']] as const;

export const Y183StreetConduit: React.FC = () => {
  const t = useT();
  const car = (i: number, n: number, dir: number, y: number, k: number) => { const L = W + 500, x0 = (((i / n) * L + t * k * L) % L) - 250, x = dir > 0 ? x0 : W - x0, c = ['#e4573d', '#f4f1e6', '#2f6f9f', '#f2b134', '#4f8f6c'][(i * 3 + (dir > 0 ? 0 : 1)) % 5], bus = i % 4 === 2; return <g key={`${dir}${i}`} transform={`translate(${x} ${y + wave(t, 8, i * 0.3) * 1.3}) scale(${dir} 1)`}>{bus ? <g><rect x={-120} y={-108} width={240} height={96} rx={16} fill={c} />{[0, 1, 2, 3, 4].map((q) => <rect key={q} x={-104 + q * 42} y={-92} width={33} height={36} rx={5} fill="#cfe8ee" />)}<rect x={-120} y={-42} width={240} height={9} fill="#fff" opacity={0.6} /></g> : <g><path d="M-82 -14V-44C-76 -52 -60 -54 -46 -56L-22 -88H36L62 -54C80 -52 88 -42 88 -14Z" fill={c} /><path d="M-32 -56L-14 -80H6V-56ZM14 -80H32L50 -56H14Z" fill="#cfe8ee" /></g>}{(bus ? [-76, 76] : [-48, 52]).map((q) => <g key={q} transform={`translate(${q} -12)`}><circle r={19} fill="#22272e" /><g transform={`rotate(${t * 360 * 12})`}><circle r={9} fill="#aeb8c2" /><path d="M-9 0H9M0 -9V9" stroke="#22272e" strokeWidth={2.6} /></g></g>)}<circle cx={bus ? 118 : 86} cy={-32} r={5} fill="#fff3b0" /></g>; };
  return (
    <AbsoluteFill style={{background: '#bfe3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a7d8e6" /><stop offset="1" stopColor="#f3efdc" /></linearGradient><linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a3c" /><stop offset="1" stopColor="#3f2519" /></linearGradient></defs>
        <rect width={W} height={620} fill="url(#sk)" />{[[300, 90, 1], [1050, 70, 0.8], [1600, 120, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 30} ${y}) scale(${s})`} fill="#fff" opacity={0.85}><rect x={-90} width={200} height={36} rx={18} /><circle cx={-20} cy={2} r={36} /><circle cx={34} cy={8} r={27} /></g>)}
        {BD.map((b, i) => { const q = mulberry32(b.s), cols = Math.floor((b.w - 20) / 34), rows = Math.floor((b.h - 30) / 42); return <g key={i}><rect x={b.x} y={500 - b.h} width={b.w} height={b.h} fill={b.c} /><rect x={b.x + b.w - 20} y={500 - b.h} width={20} height={b.h} fill="#000" opacity={0.1} /><rect x={b.x - 5} y={492 - b.h} width={b.w + 10} height={13} fill="#fff" opacity={0.5} />{Array.from({length: cols * rows}, (_, k) => { const p = q(); return <rect key={k} x={b.x + 14 + (k % cols) * 34} y={520 - b.h + Math.floor(k / cols) * 42} width={21} height={26} rx={2} fill={p > 0.45 ? '#fff3c4' : '#4a5a74'} opacity={p > 0.45 ? 0.65 + 0.35 * wave(t, 1 + Math.floor(p * 9) % 3, p) : 0.5} />; })}</g>; })}
        <rect y={496} width={W} height={30} fill="#d8d3c6" />{[90, 420, 760, 1120, 1460, 1800].map((x, i) => <g key={x} transform={`translate(${x} 500) rotate(${wave(t, 1, i * 0.17) * 1.6})`}><rect x={-6} y={-70} width={12} height={72} fill="#7a5638" /><circle cy={-100} r={46} fill="#5f9e6a" /><circle cx={-14} cy={-114} r={26} fill="#86bd84" /></g>)}
        {/* jalan */}
        <path d="M0 526H1920V640H0Z" fill="#4b525b" /><path d="M0 583H1920" stroke="#f6d358" strokeWidth={7} strokeDasharray="60 40" /><path d="M0 528H1920" stroke="#e9e5da" strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => car(i, 4, 1, 578, 1))}{[0, 1, 2, 3].map((i) => car(i, 4, -1, 634, 1))}
        <rect y={636} width={W} height={24} fill="#2f343b" /><rect y={660} width={W} height={26} fill="#b9a98c" />{Array.from({length: 64}, (_, i) => <circle key={i} cx={i * 30 + 10} cy={673 + (i % 3) * 5 - 5} r={5} fill="#8f8068" />)}
        <rect y={686} width={W} height={394} fill="url(#so)" /><path d="M0 960C400 920 900 990 1300 950C1600 926 1760 950 1920 940V1080H0Z" fill="#2c1912" opacity={0.7} />
        {ST.filter((s) => s.y > 700).map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.r} ry={s.r * 0.65} fill={['#b98a63', '#6d4530', '#cfa57c'][s.k]} opacity={0.55} transform={`rotate(${s.a} ${s.x} ${s.y})`} />)}
        {/* paip saluran */}
        {PIPE.map(([y, c, l], i) => <g key={y}><rect x={-10} y={y - 21} width={W + 20} height={42} fill="#1a1512" opacity={0.5} transform="translate(0 7)" /><rect x={-10} y={y - 21} width={W + 20} height={42} rx={4} fill={c} /><rect x={-10} y={y - 12} width={W + 20} height={24} fill="#1f1a22" /><path d={`M0 ${y}H${W}`} stroke={c} strokeWidth={5} opacity={0.7} />{Array.from({length: 5}, (_, k) => { const L = W + 260, x = ((((k / 5) * L + (i % 2 ? -1 : 1) * t * L * 2 + i * 90) % L) + L) % L - 130, d = i % 2 ? -1 : 1; return <g key={k}><path d={`M${x} ${y}h${-d * 120}`} stroke={l} strokeWidth={15} strokeLinecap="round" opacity={0.28} /><path d={`M${x} ${y}h${-d * 70}`} stroke={l} strokeWidth={9} strokeLinecap="round" opacity={0.7} /><circle cx={x} cy={y} r={8} fill="#fff" /></g>; })}<rect x={-10} y={y - 20} width={W + 20} height={6} fill="#fff" opacity={0.35} />{[260, 1010, 1690].map((x) => <rect key={x} x={x - 15 + i * 22} y={y - 27} width={30} height={54} rx={5} fill={c} stroke="#fff" strokeOpacity={0.45} strokeWidth={3} />)}</g>)}
        {/* lurang */}
        <path d="M560 526H700V960H560Z" fill="#8f969e" /><path d="M578 560H682V944H578Z" fill="#20252b" /><rect x={548} y={518} width={164} height={18} rx={5} fill="#2b3036" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M596 ${590 + i * 42}H626`} stroke="#c2cad2" strokeWidth={8} strokeLinecap="round" />)}
        <rect x={640} y={700} width={36} height={234} rx={5} fill="#dfe5ea" />{PIPE.map(([y, c], i) => <g key={y}><path d={`M560 ${y}H646`} stroke={c} strokeWidth={11} /><path d={`M668 ${y}H700`} stroke={c} strokeWidth={11} /><circle cx={658} cy={y} r={9} fill={c} opacity={0.4 + 0.6 * Math.max(0, wave(t, 5, i * 0.24))} /></g>)}
        {/* sambungan naik ke bangunan */}
        {[[1210, 730, '#ff8a5c', 0], [1540, 790, '#2ec4b6', 0.4]].map(([x, y, c, p]) => <g key={+x}><path d={`M${x} ${y}V500`} stroke="#1f1a22" strokeWidth={22} /><path d={`M${x} ${y}V500`} stroke={String(c)} strokeWidth={13} /><path d={`M${x} ${y}V500`} stroke="#fff" strokeWidth={6} strokeDasharray="22 90" strokeDashoffset={t * 1120} strokeLinecap="round" /><rect x={+x - 30} y={446} width={60} height={56} rx={7} fill="#59636e" /><circle cx={+x} cy={474} r={9} fill="#7dffb0" opacity={0.5 + 0.5 * wave(t, 4, +p)} /></g>)}
        {[[300, 1010], [1420, 1016]].map(([x, y], i) => <path key={i} d={'M' + Array.from({length: 13}, (_, k) => `${x + k * 12 + wave(t, 1, i * 0.4) * 16} ${(y + Math.sin(TAU * (k / 6 - t * 2 + i * 0.3)) * 10).toFixed(1)}`).join('L')} stroke="#e8a0a0" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
