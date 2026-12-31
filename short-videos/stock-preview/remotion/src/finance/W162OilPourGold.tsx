import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro cecair: botol minyak masak menuang emas cair likat ke kuali hitam; lipatan aliran, riak dan kilau. */
const r = mulberry32(73), X = 1150, SY = 806;
const BB = Array.from({length: 26}, () => ({a: r() * TAU, q: 0.25 + r() * 0.7, s: 4 + r() * 11, p: r()})), BK = Array.from({length: 18}, () => ({x: r() * W, y: r() * 700, s: 30 + r() * 90, o: 0.05 + r() * 0.1, p: r()}));

export const W162OilPourGold: React.FC = () => {
  const t = useT(), y0 = 372;
  // tepi aliran: sinus bergerak ke bawah
  const side = (d: number) => Array.from({length: 45}, (_, i) => { const v = i / 44, y = y0 + 24 + v * (SY - 50 - y0), w = 34 - 14 * v ** 0.6 + 34 * Math.max(0, (v - 0.86) / 0.14) ** 2 + 3.4 * Math.sin(TAU * (3 * t - v * 2.4) + d), sway = Math.sin(TAU * (t * 2 - v * 0.8)) * 8 * v; return [X + sway + d * w, y]; });
  const L = side(-1), R = side(1).reverse(), str = `M${L.map((p) => p.join(' ')).join('L')}L${R.map((p) => p.join(' ')).join('L')}Z`, mid = (o: number) => 'M' + L.map((p, i) => { const q = R[44 - i]; return `${p[0] + (q[0] - p[0]) * o} ${p[1]}`; }).join('L');
  return (
    <AbsoluteFill style={{background: '#1a1a0e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={X + 60} cy={430} r={1150}><stop offset="0" stopColor="#7d742f" /><stop offset=".35" stopColor="#45431d" /><stop offset="1" stopColor="#12130a" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5205" /><stop offset=".18" stopColor="#ffd65a" /><stop offset=".34" stopColor="#fff6c4" /><stop offset=".5" stopColor="#f5b722" /><stop offset=".78" stopColor="#c47c08" /><stop offset="1" stopColor="#ffdf7a" /></linearGradient>
          <radialGradient id="pl" cx=".5" cy=".42" r=".6"><stop offset="0" stopColor="#ffe88a" /><stop offset=".45" stopColor="#f0ae1c" /><stop offset="1" stopColor="#8a5205" /></radialGradient>
          <linearGradient id="pn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4c50" /><stop offset=".5" stopColor="#1f2023" /><stop offset="1" stopColor="#08090a" /></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fffbe0" stopOpacity=".7" /><stop offset=".2" stopColor="#fff" stopOpacity=".12" /><stop offset=".8" stopColor="#fff" stopOpacity=".08" /><stop offset="1" stopColor="#fffbe0" stopOpacity=".5" /></linearGradient>
          <linearGradient id="ol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe27a" /><stop offset=".5" stopColor="#eda718" /><stop offset="1" stopColor="#8f5606" /></linearGradient><radialGradient id="bk"><stop offset="0" stopColor="#ffdf7a" /><stop offset=".86" stopColor="#ffdf7a" stopOpacity=".7" /><stop offset="1" stopColor="#ffdf7a" stopOpacity="0" /></radialGradient><clipPath id="po"><ellipse cx={X} cy={SY} rx={420} ry={92} /></clipPath><clipPath id="bt"><path d="M-70 -470H70Q104 -470 104 -430V-150C104 -90 34 -86 30 -30V0H-30V-30C-34 -86 -104 -90 -104 -150V-430Q-104 -470 -70 -470Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{BK.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 22} cy={b.y} r={b.s} fill="url(#bk)" opacity={b.o} />)}
        {/* kuali */}
        <ellipse cx={X + 20} cy={1010} rx={560} ry={50} fill="#000" opacity={0.55} /><path d={`M${X - 486} ${SY - 14}C${X - 470} 930 ${X - 330} 1010 ${X} 1012S${X + 470} 930 ${X + 486} ${SY - 14}Z`} fill="url(#pn)" /><path d={`M${X + 470} ${SY - 30}H1940V${SY + 26}H${X + 460}Z`} fill="#121315" /><path d={`M${X + 480} ${SY - 24}H1940`} stroke="#6b6d72" strokeWidth={6} opacity={0.7} /><ellipse cx={X} cy={SY - 14} rx={486} ry={118} fill="#5b5d62" /><ellipse cx={X} cy={SY - 12} rx={468} ry={108} fill="#17181a" /><path d={`M${X - 420} 880C${X - 360} 950 ${X - 250} 984 ${X - 140} 996`} stroke="#8a8c91" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
        <ellipse cx={X} cy={SY} rx={420} ry={92} fill="url(#pl)" />
        <g clipPath="url(#po)">
          {[0, 1, 2, 3].map((i) => { const u = (t * 3 + i / 4) % 1; return <g key={i} fill="none"><ellipse cx={X} cy={SY - 6} rx={40 + u * 400} ry={9 + u * 88} stroke="#fff3b0" strokeWidth={9 * (1 - u)} opacity={0.85 * (1 - u)} /><ellipse cx={X} cy={SY + 2} rx={40 + u * 400} ry={9 + u * 88} stroke="#8a5205" strokeWidth={9 * (1 - u)} opacity={0.55 * (1 - u)} /></g>; })}
          {BB.map((b, i) => { const u = (t * 2 + b.p) % 1, k = Math.sin(Math.PI * u); return <g key={i} transform={`translate(${X + Math.cos(b.a) * b.q * 390} ${SY + Math.sin(b.a) * b.q * 80}) scale(${k})`}><ellipse rx={b.s} ry={b.s * 0.7} fill="#ffe28a" stroke="#a5660a" strokeWidth={2.5} /><ellipse cx={-b.s * 0.3} cy={-b.s * 0.25} rx={b.s * 0.3} ry={b.s * 0.18} fill="#fff" /></g>; })}
          <path d={`M${X - 380} ${SY - 14}C${X - 330} ${SY - 58} ${X - 220} ${SY - 76} ${X - 110} ${SY - 80}`} stroke="#fff9d8" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
        {/* lipatan gegelung di dasar aliran */}
        {[0, 1, 2].map((i) => { const u = (t * 6 + i / 3) % 1, w = 62 + u * 40; return <ellipse key={i} cx={X + Math.sin(TAU * t * 2 - 5) * 8 + Math.cos(TAU * (t * 6)) * 5} cy={SY - 30 + u * 26} rx={w} ry={15} fill="none" stroke="url(#st)" strokeWidth={17 * (1 - u * 0.6)} opacity={Math.min(1, (1 - u) * 2)} />; })}
        <path d={str} fill="url(#st)" stroke="url(#st)" strokeWidth={10} strokeLinejoin="round" /><path d={mid(0.3)} stroke="#fffce6" strokeWidth={7} fill="none" opacity={0.9} strokeLinecap="round" strokeDasharray="120 40 60 80" strokeDashoffset={-t * 300 * 3} /><path d={mid(0.72)} stroke="#7a4604" strokeWidth={6} fill="none" opacity={0.4} />
        {/* botol */}
        <g transform={`translate(${X - 16} ${y0 - 14}) rotate(${-118 + wave(t, 1) * 1.6}) translate(-24 0) rotate(180) scale(1 -1)`}>
          <g transform="scale(1 1)"><path d="M-70 -470H70Q104 -470 104 -430V-150C104 -90 34 -86 30 -30V0H-30V-30C-34 -86 -104 -90 -104 -150V-430Q-104 -470 -70 -470Z" fill="#fff" opacity={0.13} /><g clipPath="url(#bt)"><g transform={`rotate(${-62 - wave(t, 1) * 1.6} 0 0)`}><path d={`M-700 ${-40 + wave(t, 3) * 5}Q-300 ${-64 - wave(t, 3) * 10} 100 ${-30 + wave(t, 3) * 5}T700 -40V700H-700Z`} fill="url(#ol)" /><path d={`M-700 ${-40 + wave(t, 3) * 5}Q-300 ${-64 - wave(t, 3) * 10} 100 ${-30 + wave(t, 3) * 5}T700 -40`} stroke="#fff6c4" strokeWidth={8} fill="none" /></g></g>
            <path d="M-70 -470H70Q104 -470 104 -430V-150C104 -90 34 -86 30 -30V0H-30V-30C-34 -86 -104 -90 -104 -150V-430Q-104 -470 -70 -470Z" fill="url(#gl)" stroke="#fff3c4" strokeWidth={5} strokeOpacity={0.75} /><rect x={-104} y={-390} width={208} height={190} fill="#eef0d6" /><rect x={-104} y={-390} width={208} height={16} fill="#6f7d2c" /><rect x={-104} y={-216} width={208} height={16} fill="#6f7d2c" /><path d="M0 -350C24 -316 34 -300 34 -282A34 34 0 0 1 -34 -282C-34 -300 -24 -316 0 -350Z" fill="#e2a31c" /><path d="M-84 -440V-180" stroke="#fff" strokeWidth={10} opacity={0.55} strokeLinecap="round" /><rect x={-38} y={-34} width={76} height={36} rx={8} fill="#6f7d2c" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
