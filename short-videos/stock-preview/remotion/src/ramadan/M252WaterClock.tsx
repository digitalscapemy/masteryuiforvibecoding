import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam air keratan rentas: silinder kaca naik perlahan lalu disifon, baldi tembaga penuh dan terbalik 4 kali. */
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };
const BUB = (() => { const r = mulberry32(9); return Array.from({length: 26}, () => ({x: r(), p: r(), s: 2 + r() * 5, k: 1 + Math.floor(r() * 3)})); })();
const surf = (x0: number, x1: number, y: number, t: number, amp: number, yb: number) => {
  let d = `M${x0} ${yb}`;
  for (let i = 0; i <= 24; i++) { const x = x0 + ((x1 - x0) * i) / 24; d += `L${x} ${y + (wave(t, 6, i / 9) + wave(t, 9, -i / 7)) * amp}`; }
  return d + `L${x1} ${yb}Z`;
};

export const M252WaterClock: React.FC = () => {
  const t = useT();
  const p = (t * 4) % 1; // kitaran baldi
  const fill = ss(p / 0.7) * (1 - ss((p - 0.76) / 0.1)), tip = ss((p - 0.7) / 0.1) * (1 - ss((p - 0.88) / 0.11)) * 68;
  const pour = ss((p - 0.74) / 0.04) * (1 - ss((p - 0.88) / 0.05));
  const lvl = t < 0.84 ? t / 0.84 : 1 - ss((t - 0.84) / 0.16), siph = ss((t - 0.84) / 0.03) * (1 - ss((t - 0.96) / 0.04));
  const cy = 830 - 430 * lvl, turn = lvl * 180;
  const bx = 1130, by = 560;
  const brass = 'url(#br)';
  return (
    <AbsoluteFill style={{background: '#06262d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.68" cy="0.4" r="0.8"><stop offset="0" stopColor="#1f6b70" /><stop offset="0.45" stopColor="#0d3f47" /><stop offset="1" stopColor="#041a20" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6e3413" /><stop offset="0.25" stopColor="#f3b27a" /><stop offset="0.45" stopColor="#c46f35" /><stop offset="0.8" stopColor="#7a3a17" /><stop offset="1" stopColor="#b96a38" /></linearGradient>
          <linearGradient id="bh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc894" /><stop offset="0.4" stopColor="#bd6a33" /><stop offset="1" stopColor="#5b2a10" /></linearGradient>
          <linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ff3ea" stopOpacity="0.85" /><stop offset="1" stopColor="#149aa3" stopOpacity="0.75" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9ffff" stopOpacity="0.5" /><stop offset="0.14" stopColor="#d9ffff" stopOpacity="0.06" /><stop offset="0.8" stopColor="#d9ffff" stopOpacity="0.03" /><stop offset="1" stopColor="#d9ffff" stopOpacity="0.34" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b8fffa" stopOpacity="0.5" /><stop offset="0.4" stopColor="#f2ffff" stopOpacity="0.95" /><stop offset="1" stopColor="#4fc9cc" stopOpacity="0.6" /></linearGradient>
          <clipPath id="ct"><rect x={990} y={120} width={280} height={170} rx={14} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* dinding berjubin samar */}
        <g stroke="#7fd6cf" strokeOpacity={0.07} strokeWidth={3} fill="none">{Array.from({length: 60}, (_, i) => { const x = (i % 12) * 180 + 60, y = Math.floor(i / 12) * 180 + 60; return <path key={i} d={`M${x} ${y - 70}L${x + 20} ${y - 20}L${x + 70} ${y}L${x + 20} ${y + 20}L${x} ${y + 70}L${x - 20} ${y + 20}L${x - 70} ${y}L${x - 20} ${y - 20}Z`} />; })}</g>
        <rect y={950} width={W} height={130} fill="#03161b" /><rect y={950} width={W} height={5} fill="#c98a55" opacity={0.6} />
        {/* rangka loyang */}
        <g fill={brass}><rect x={940} y={90} width={20} height={862} /><rect x={1690} y={90} width={20} height={862} /></g>
        <rect x={916} y={72} width={818} height={26} rx={8} fill="url(#bh)" /><rect x={940} y={296} width={350} height={18} fill="url(#bh)" /><rect x={900} y={930} width={850} height={24} rx={8} fill="url(#bh)" />
        {[950, 1700].map((x) => <g key={x}><path d={`M${x} 18C${x + 34} 42 ${x + 24} 72 ${x} 74C${x - 24} 72 ${x - 34} 42 ${x} 18Z`} fill={brass} /></g>)}
        {/* tangki atas */}
        <g clipPath="url(#ct)"><path d={surf(990, 1270, 172 + wave(t, 2) * 3, t, 2.6, 300)} fill="url(#wa)" />
          {BUB.slice(0, 12).map((b, i) => { const q = (t * b.k + b.p) % 1; return <circle key={i} cx={1000 + b.x * 260} cy={286 - q * 110} r={b.s * Math.sin(q * Math.PI)} fill="#e6ffff" opacity={0.5} />; })}</g>
        <rect x={990} y={120} width={280} height={176} rx={14} fill="url(#gl)" stroke="#c9fbf6" strokeOpacity={0.5} strokeWidth={3} />
        {/* paip + aliran ke baldi dan ke silinder */}
        <path d={`M${bx - 8} 314V372H${bx + 8}V314Z`} fill={brass} /><rect x={bx - 24} y={332} width={48} height={12} rx={6} fill="url(#bh)" />
        <path d={`M${bx - 5} 372C${bx - 5} 430 ${bx - 3} 470 ${bx - 3} ${by - 6 - fill * 60 + 60}H${bx + 3}C${bx + 3} 470 ${bx + 5} 430 ${bx + 5} 372Z`} fill="url(#st)" />
        <path d="M1262 250H1500V318" stroke="#7a3a17" strokeWidth={18} fill="none" strokeLinejoin="round" /><path d="M1262 247H1503V318" stroke="#f3b27a" strokeWidth={5} fill="none" strokeLinejoin="round" />
        <path d={`M1497 318V${cy}H1503V318Z`} fill="url(#st)" opacity={1 - siph} />
        {/* baldi jongket */}
        <g transform={`translate(${bx} ${by})`}>
          {pour > 0.01 && <path d={`M74 26C150 ${40} 176 120 180 ${190 + 150 * cl(pour * 1.4)}L${180 + 34 * pour} ${190 + 150 * cl(pour * 1.4)}C${206} 110 176 10 84 0Z`} fill="url(#st)" opacity={0.9 * pour} />}
          <path d="M-118 0H118" stroke={'#8a4a22'} strokeWidth={14} /><path d="M-118 -3H118" stroke="#ffc894" strokeWidth={4} />
          <g transform={`rotate(${tip})`}>
            <path d={`M-74 -56L-52 74H52L74 -56Z`} fill="#0a3239" opacity={0.7} />
            <path d={`M${-52 - 22 * fill} ${74 - 124 * fill}L-52 74H52L${52 + 22 * fill} ${74 - 124 * fill}Q0 ${74 - 124 * fill + wave(t, 12) * 4} ${-52 - 22 * fill} ${74 - 124 * fill}Z`} fill="url(#wa)" />
            <path d="M-80 -62L-56 80H56L80 -62" fill="none" stroke={'#b96a38'} strokeWidth={12} strokeLinejoin="round" /><path d="M-83 -62L-60 78" stroke="#ffd9b0" strokeWidth={3} />
            <circle r={18} fill="url(#bh)" /><circle r={7} fill="#3c1b0a" />
          </g>
          <rect x={-190} y={-14} width={76} height={28} fill="url(#bh)" /><rect x={114} y={-14} width={26} height={28} fill="url(#bh)" /><path d="M-118 0" />
        </g>
        {/* besen */}
        <path d={surf(1010, 1400, 868 + wave(t, 4, 0.25) * 5, t, 3 + pour * 4, 926)} fill="url(#wa)" />
        <path d="M1000 830V930H1410V830" fill="url(#gl)" stroke="#c9fbf6" strokeOpacity={0.55} strokeWidth={4} />
        {[0, 0.33, 0.66].map((o) => { const q = ((p - 0.8 + o * 0.18 + 1) % 1); return q < 0.3 ? <ellipse key={o} cx={1326} cy={870} rx={20 + q * 220} ry={4 + q * 16} fill="none" stroke="#e6ffff" strokeWidth={3} opacity={(0.3 - q) * 2.6} clipPath="url(#none)" /> : null; })}
        {/* silinder ukur */}
        <path d={surf(1440, 1600, cy, t, 2.4, 846)} fill="url(#wa)" />
        {BUB.map((b, i) => { const q = (t * b.k + b.p) % 1; return <circle key={i} cx={1450 + b.x * 140} cy={840 - q * (840 - cy)} r={b.s * Math.sin(q * Math.PI)} fill="#e6ffff" opacity={0.55} />; })}
        <g transform={`translate(1520 ${cy})`}><path d="M-46 8C-46 -26 46 -26 46 8C46 34 -46 34 -46 8Z" fill="url(#bh)" /><ellipse cx={-10} cy={-6} rx={22} ry={5} fill="#ffe3c4" opacity={0.8} /></g>
        <rect x={1514} y={150} width={12} height={cy - 160} fill={brass} />
        <rect x={1436} y={340} width={168} height={508} rx={16} fill="url(#gl)" stroke="#c9fbf6" strokeOpacity={0.6} strokeWidth={4} /><rect x={1424} y={842} width={192} height={90} rx={8} fill="url(#bh)" />
        {Array.from({length: 13}, (_, i) => { const y = 812 - i * 35.8, on = cl((y - cy + 14) / 20); return <g key={i}><path d={`M1604 ${y}h${i % 3 ? 16 : 30}`} stroke="#ffc894" strokeWidth={4} /><circle cx={1652} cy={y} r={i % 3 ? 6 : 10} fill="#5b2a10" stroke="#c46f35" strokeWidth={3} /><circle cx={1652} cy={y} r={i % 3 ? 5 : 9} fill="#ffe08a" opacity={on} /></g>; })}
        {/* sifon keluar */}
        <path d="M1424 880H1380V862" stroke="#b96a38" strokeWidth={14} fill="none" /><path d={`M1374 850V890H1386V850Z`} fill="url(#st)" opacity={siph} />
        {/* roda sabit di atas batang */}
        <g transform={`translate(1520 196) rotate(${turn * 2})`}><circle r={62} fill="#0a3239" stroke="#c46f35" strokeWidth={10} />{Array.from({length: 24}, (_, i) => <rect key={i} x={-4} y={-74} width={8} height={12} fill="#c46f35" transform={`rotate(${i * 15})`} />)}<path d="M18 -34A38 38 0 1 0 18 34A30 30 0 1 1 18 -34Z" fill="#ffd38c" /><circle cx={20} r={7} fill="#ffd38c" /></g>
        <circle cx={1520} cy={196} r={66} fill="none" stroke="#ffe3c4" strokeOpacity={0.5} strokeWidth={2} />
      </svg>
    </AbsoluteFill>
  );
};
