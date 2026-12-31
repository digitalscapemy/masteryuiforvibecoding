import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Satelit di orbit: rasuk biru ke Bumi pecah menjadi hingar merah apabila diganggu. */
const r0 = mulberry32(161);
const ST = Array.from({length: 170}, () => ({x: r0() * W, y: r0() * H, s: 0.7 + r0() * 1.8, p: r0(), k: 1 + Math.floor(r0() * 3)}));
const CITY = Array.from({length: 130}, () => ({a: -1.95 + r0() * 1.2, d: 0.6 + r0() * 0.38, p: r0(), s: 1 + r0() * 2.4}));
const EX = 1180, EY = 1960, ER = 1220;

export const Y161JammedSatellite: React.FC = () => {
  const t = useT();
  const jam = Math.min(1, Math.max(0, 0.5 + 1.1 * wave(t, 1, -0.25))), J = jam * jam * (3 - 2 * jam);
  const SX = 1230, SY = 330 + wave(t, 1) * 14;
  const n = 11, arcs = Array.from({length: n}, (_, i) => { const u = (i / n + t * 2) % 1; return {u, i}; });
  const cell = (x: number, y: number, w: number, h: number, k: number) => <g key={k} transform={`translate(${x} ${y})`}><rect width={w} height={h} fill="url(#sp)" stroke="#a9c8ff" strokeWidth={3} />{[1, 2, 3].map((i) => <path key={i} d={`M${(w * i) / 4} 0V${h}`} stroke="#7fa6f0" strokeWidth={1.8} />)}<path d={`M0 ${h / 2}H${w}`} stroke="#7fa6f0" strokeWidth={1.8} /></g>;
  return (
    <AbsoluteFill style={{background: '#03050f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".62" cy=".9" r="1"><stop offset="0" stopColor="#12255c" /><stop offset=".5" stopColor="#070d25" /><stop offset="1" stopColor="#020309" /></radialGradient><radialGradient id="at" gradientUnits="userSpaceOnUse" cx={EX} cy={EY} r={ER + 130}><stop offset=".88" stopColor="#4fa8ff" stopOpacity="0" /><stop offset=".905" stopColor="#6fc4ff" stopOpacity=".75" /><stop offset="1" stopColor="#3b7bff" stopOpacity="0" /></radialGradient>
          <radialGradient id="ea" gradientUnits="userSpaceOnUse" cx={EX - 200} cy={EY - 900} r={1000}><stop offset="0" stopColor="#2f86d6" /><stop offset=".5" stopColor="#134a94" /><stop offset="1" stopColor="#06163c" /></radialGradient><linearGradient id="sp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a7be0" /><stop offset=".5" stopColor="#1c3c94" /><stop offset="1" stopColor="#0c1d55" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffeeb0" /><stop offset=".45" stopColor="#d99f3a" /><stop offset="1" stopColor="#6e430d" /></linearGradient><linearGradient id="wh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#8390ab" /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={J > 0.5 ? '#ff4a5a' : '#6fd0ff'} stopOpacity=".42" /><stop offset="1" stopColor={J > 0.5 ? '#ff4a5a' : '#6fd0ff'} stopOpacity=".04" /></linearGradient><clipPath id="ec"><circle cx={EX} cy={EY} r={ER} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 9 ? '#dfe9ff' : '#ffd9a0'} opacity={0.5 + 0.45 * wave(t, s.k, s.p)} />)}
        <circle cx={EX} cy={EY} r={ER + 130} fill="url(#at)" /><circle cx={EX} cy={EY} r={ER} fill="url(#ea)" />
        <g clipPath="url(#ec)"><g transform={`rotate(${wave(t, 1, 0.1) * 0.8} ${EX} ${EY})`}><path d="M640 960C760 880 900 900 960 850C1040 800 1120 850 1090 900C1060 960 940 950 900 1020C860 1100 700 1080 640 960ZM1240 800C1360 780 1480 830 1600 880C1700 930 1680 1000 1580 980C1500 960 1440 1010 1360 960C1290 920 1200 860 1240 800Z" fill="#2f9a72" opacity={0.75} />{CITY.map((c, i) => <circle key={i} cx={EX + Math.cos(c.a) * ER * (0.62 + c.d * 0.38)} cy={EY + Math.sin(c.a) * ER * (0.62 + c.d * 0.38)} r={c.s} fill="#ffd98a" opacity={0.5 + 0.4 * wave(t, 2, c.p)} />)}
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${420 + i * 330 + wave(t, 1, i * 0.2) * 30} ${900 + (i % 2) * 70}q120 -44 260 -8q90 20 170 -6q-90 60 -210 44q-130 -18 -220 -30Z`} fill="#fff" opacity={0.3} />)}</g></g>
        {/* rasuk */}
        <path d={`M${SX - 26} ${SY + 150}L${SX - 300} 830H${SX + 210}L${SX + 26} ${SY + 150}Z`} fill="url(#bm)" />
        {arcs.map(({u, i}) => { const y = SY + 170 + u * 470, w = 34 + u * 215, cx = SX - u * 46, N = 26, amp = J * 26 * Math.min(1, u * 3); const d = 'M' + Array.from({length: N + 1}, (_, k) => { const q = k / N - 0.5, nz = Math.sin(k * 12.9 + i * 78.2 + Math.round(t * 60) * 0) * Math.cos(k * 4.1 + i * 9 + TAU * t * 9); return `${(cx + q * 2 * w).toFixed(1)} ${(y + (0.25 - q * q) * w * 0.7 + nz * amp).toFixed(1)}`; }).join('L'); const cr = [111 + 144 * J, 208 - 138 * J, 255 - 165 * J].map(Math.round); return <path key={i} d={d} fill="none" stroke={`rgb(${cr.join(',')})`} strokeWidth={9 - u * 4} strokeLinejoin="round" strokeLinecap="round" opacity={Math.sin(Math.PI * u)} strokeDasharray={J > 0.3 ? `${40 - J * 26} ${J * 22}` : undefined} />; })}
        {/* petak hingar */}
        {Array.from({length: 40}, (_, i) => { const b = (i * 0.618) % 1, u = (t * 2 + b) % 1, x = SX - u * 46 + (((i * 0.37) % 1) - 0.5) * (120 + u * 420), y = SY + 170 + u * 470, s = 8 + (i % 4) * 8; return <rect key={i} x={x} y={y} width={s * 1.8} height={s} fill={i % 3 ? '#ff4a5a' : '#ffd0d4'} opacity={J * 0.85 * Math.max(0, wave(t, 8 + (i % 4), b))} />; })}
        {/* satelit */}
        <g transform={`translate(${SX} ${SY}) rotate(${-10 + wave(t, 1, 0.2) * 3 + J * wave(t, 20) * 0.7})`}>
          <path d="M-430 0H430" stroke="#c9d3e6" strokeWidth={13} />{[[-430, 0], [-280, 1], [140, 2], [290, 3]].map(([x, k]) => cell(x, -78, 140, 156, k))}
          <path d="M-430 -78L-300 -78L-430 60ZM140 -78L270 -78L140 60Z" fill="#fff" opacity={0.2 + 0.18 * wave(t, 1, 0.3)} />
          <path d="M-84 -96H70L96 -70V96H-60L-84 74Z" fill="url(#gd)" /><path d="M70 -96L96 -70V96L70 74Z" fill="#7d4f12" /><path d="M-84 74H70L96 96H-60Z" fill="#5a350a" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-84 ${-60 + i * 36}L70 ${-68 + i * 40}`} stroke="#8c5d1c" strokeWidth={3} opacity={0.6} />)}<rect x={-60} y={-70} width={54} height={44} rx={6} fill="#22304e" /><circle cx={34} cy={-46} r={16} fill="#22304e" /><circle cx={34} cy={-46} r={8} fill={J > 0.5 ? '#ff4a5a' : '#7dffb0'} opacity={0.6 + 0.4 * wave(t, 8)} />
          <path d="M-10 -96V-170M-40 -130L-10 -170L20 -130" stroke="#dfe6f2" strokeWidth={8} fill="none" /><circle cx={-10} cy={-178} r={11} fill="#ff6b6b" opacity={0.6 + 0.4 * wave(t, 5)} />
          <g transform="translate(2 150)"><path d="M0 -56V-20" stroke="#c9d3e6" strokeWidth={15} /><path d="M-104 -14C-90 56 90 56 104 -14C60 14 -60 14 -104 -14Z" fill="url(#wh)" transform="rotate(180 0 0) translate(0 -10)" /><ellipse cy={26} rx={104} ry={22} fill="#eaf0fa" /><ellipse cy={28} rx={84} ry={15} fill="#8c9ab6" /><path d="M-46 30L0 74L46 30" stroke="#dfe6f2" strokeWidth={6} fill="none" /><circle cy={76} r={10} fill="#fff" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
