import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bilik kawalan selepas insiden: bidai besar terbuka ke fajar, lampu bertukar daripada merah ke hijau, kemudian tutup semula. */
const HB = (() => { const r = mulberry32(17); return Array.from({length: 26}, (_, i) => ({x: 300 + i * 52, h: 40 + r() * 150, w: 36 + r() * 30})); })();
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
export const Y450ShutterDawn: React.FC = () => {
  const t = (useT() + 0.38) % 1, o = sm((t - 0.04) / 0.36) * (1 - sm((t - 0.74) / 0.24)), day = o, X0 = 260, X1 = 1660, Y0 = 130, Y1 = 640, SL = 15, sh = (Y1 - Y0) / SL;
  const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k))})`;
  const st = (i: number) => sm((o - 0.25 - (i % 7) * 0.08) / 0.14);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#121a2a'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a7fc0" /><stop offset="0.45" stopColor="#f5a98c" /><stop offset="0.8" stopColor="#ffd38a" /><stop offset="1" stopColor="#fff0c4" /></linearGradient>
        <radialGradient id="su"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.12" stopColor="#ffeeb0" stopOpacity="0.95" /><stop offset="0.5" stopColor="#ffc46a" stopOpacity="0.4" /><stop offset="1" stopColor="#ffb04a" stopOpacity="0" /></radialGradient>
        <linearGradient id="lr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a0" stopOpacity="0.75" /><stop offset="1" stopColor="#ffb87a" stopOpacity="0.05" /></linearGradient>
        <linearGradient id="sl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f7f9a" /><stop offset="0.5" stopColor="#3c4a63" /><stop offset="1" stopColor="#1f293c" /></linearGradient>
        <linearGradient id="ds" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5a78" /><stop offset="0.12" stopColor="#2a3650" /><stop offset="1" stopColor="#141c2c" /></linearGradient>
        <clipPath id="wn"><rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} /></clipPath>
      </defs>
      <rect width={W} height={H} fill={mix([20, 27, 44], [74, 68, 92], day)} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 100} ${i * 44}H${W + 40 - i * 100}L${W - 60 - i * 80} ${30 + i * 44}H${60 + i * 80}Z`} fill={mix([32, 42, 66], [120, 96, 110], day)} opacity={0.75} />)}
      {/* luar tingkap */}
      <g clipPath="url(#wn)"><rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="url(#sk)" /><circle cx={960} cy={560 - 90 * o} r={420} fill="url(#su)" /><circle cx={960} cy={560 - 90 * o} r={56} fill="#fffbe6" />
        {[[430, 230, 1], [1290, 200, 1.3], [900, 290, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 60 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} d="M-140 10C-90 -16 -30 -14 0 -8S110 -18 150 8C90 20 -90 22 -140 10Z" fill="#fff1dc" opacity={0.75} />)}
        <path d="M260 560C420 510 560 540 700 520S1000 500 1180 530S1500 490 1660 520V640H260Z" fill="#c07a86" />{HB.map((b, i) => <g key={i}><rect x={b.x} y={610 - b.h} width={b.w} height={b.h + 40} fill={i % 2 ? '#6f4f78' : '#5d4470'} />{b.h > 90 && [0, 1, 2].map((k) => <rect key={k} x={b.x + 8 + (k % 2) * 14} y={626 - b.h + k * 26} width={8} height={12} fill="#ffd98a" />)}</g>)}
        {[0, 1, 2, 3, 4].map((i) => { const x = 420 + ((t * 700 + i * 60) % 1100), y = 260 - i * 16 + 10 * wave(t, 3, i * 0.2), f = 11 * wave(t, 14, i * 0.2); return <path key={i} d={`M${x - 20} ${y - f}Q${x - 8} ${y - 6} ${x} ${y}Q${x + 8} ${y - 6} ${x + 20} ${y - f}`} stroke="#4a3560" strokeWidth={4.5} fill="none" strokeLinecap="round" />; })}
      </g>
      {/* bidai: bilah bertindan naik */}
      <g clipPath="url(#wn)">{Array.from({length: SL}, (_, i) => { const y = Y0 + i * (sh * (1 - o) + 5 * o), h = sh * (1 - 0.62 * o) + 1; return <g key={i}><rect x={X0} y={y} width={X1 - X0} height={h} fill="url(#sl)" /><rect x={X0} y={y} width={X1 - X0} height={3} fill={mix([140, 160, 190], [255, 220, 170], day)} opacity={0.75} />{o < 0.8 && Array.from({length: 7}, (_, k) => <circle key={k} cx={X0 + 60 + k * 212} cy={y + h / 2} r={4} fill="#141c2c" opacity={0.7} />)}</g>; })}</g>
      <rect x={X0 - 22} y={Y0 - 22} width={X1 - X0 + 44} height={Y1 - Y0 + 44} fill="none" stroke={mix([48, 60, 86], [96, 78, 98], day)} strokeWidth={44} /><rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="none" stroke="#0e1422" strokeWidth={6} />{[727, 1193].map((x) => <rect key={x} x={x - 10} y={Y0} width={20} height={Y1 - Y0} fill={mix([36, 46, 68], [84, 66, 90], day)} />)}
      {/* lampu amaran atas */}
      {[180, 1740].map((x, i) => { const r = (1 - day) * Math.max(0, wave(t, 8, i * 0.5)); return <g key={x}><rect x={x - 40} y={196} width={80} height={24} rx={6} fill="#0e1422" /><path d={`M${x - 30} 196C${x - 30} 146 ${x + 30} 146 ${x + 30} 196Z`} fill={mix([190, 40, 36], [80, 200, 120], sm(day * 2 - 0.6))} />{r > 0.02 && <circle cx={x} cy={180} r={210} fill="#ff4a3e" opacity={0.17 * r} />}{[330, 420, 510].map((y, k) => <rect key={y} x={x - 46} y={y} width={92} height={62} rx={8} fill="#0e1422" stroke={st(k + i * 3) > 0.5 ? '#6fe09a' : '#ff6a5a'} strokeWidth={4} />)}{[330, 420, 510].map((y, k) => <path key={y} d={'M' + Array.from({length: 9}, (_, m) => `${x - 34 + m * 8.5} ${y + 31 + (20 - 12 * st(k + i * 3)) * wave(t, 6 - 2 * (k % 2), m / 5 + k * 0.2)}`).join('L')} stroke={st(k + i * 3) > 0.5 ? '#6fe09a' : '#ff6a5a'} strokeWidth={5} fill="none" strokeLinejoin="round" />)}</g>; })}
      {/* cahaya atas lantai */}
      <path d="M0 706H1920V1080H0Z" fill={mix([15, 21, 34], [58, 48, 66], day)} />{[0, 1, 2].map((k) => { const a = X0 + k * 466, b = a + 446; return <path key={k} d={`M${a} 706H${b}L${960 + (b - 960) * 1.75} 1080H${960 + (a - 960) * 1.75}Z`} fill="url(#lr)" opacity={day * 0.85} />; })}
      {/* konsol depan */}
      <path d="M150 800Q960 730 1770 800L1880 1080H40Z" fill="url(#ds)" /><path d="M150 800Q960 730 1770 800" stroke={mix([110, 136, 176], [255, 214, 160], day)} strokeWidth={6} fill="none" />
      {[-2, -1, 0, 1, 2].map((k) => { const x = 960 + k * 300, y = 770 + k * k * 9, g = st(k + 2), c = g > 0.5 ? '#6fe09a' : '#ff6a5a'; return <g key={k} transform={`translate(${x} ${y})`}><rect x={-118} y={-128} width={236} height={142} rx={10} fill="#0b101b" stroke={mix([70, 86, 116], [180, 140, 120], day)} strokeWidth={5} /><rect x={-106} y={-116} width={212} height={118} rx={4} fill={g > 0.5 ? '#12382c' : '#3a1420'} />
        {k % 2 ? [0, 1, 2, 3, 4, 5].map((m) => { const h = 22 + 34 * (1 + wave(t, 1 + (m % 3), m * 0.2 + k)); return <rect key={m} x={-94 + m * 32} y={-8 - h} width={21} height={h} fill={c} opacity={0.85} />; }) : <g transform="translate(-40 -57)"><circle r={38} fill="none" stroke={c} strokeOpacity={0.35} strokeWidth={9} /><circle r={38} fill="none" stroke={c} strokeWidth={9} strokeDasharray={`${239 * (0.3 + 0.7 * g)} 300`} transform="rotate(-90)" />{g > 0.5 ? <path d="M-15 1L-4 12L17 -11" stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M0 -17V5M0 16V17" stroke={c} strokeWidth={8} strokeLinecap="round" />}{[0, 1, 2].map((m) => <rect key={m} x={58} y={-30 + m * 26} width={[74, 52, 66][m]} height={11} rx={5} fill={c} opacity={0.7} />)}</g>}
        <path d="M-14 14H14L22 40H-22Z" fill="#0b101b" /></g>; })}
      {Array.from({length: 44}, (_, i) => { const k = i % 22, r = Math.floor(i / 22), x = 960 + (k - 10.5) * (70 + r * 5), y = 880 + r * 60 + ((k - 10.5) / 10.5) ** 2 * 22; return <rect key={i} x={x - 20} y={y} width={40} height={24} rx={6} fill={(i * 7) % 5 === 0 ? (st(i) > 0.5 ? '#6fe09a' : '#ff6a5a') : '#4a5a78'} opacity={(i * 7) % 5 === 0 ? 0.65 + 0.35 * wave(t, 2 + (i % 3), i * 0.13) : 0.7} />; })}
      {/* cawan kopi */}
      <g transform="translate(1500 868)"><ellipse cx={8} cy={50} rx={64} ry={13} fill="#000" opacity={0.4} /><path d="M-42 -40H42L34 48C30 54 -30 54 -34 48Z" fill="#f2ead9" /><path d="M42 -24C78 -26 76 24 38 22" stroke="#f2ead9" strokeWidth={13} fill="none" /><ellipse cy={-40} rx={42} ry={10} fill="#6a4028" />{[-12, 12].map((x, i) => <path key={x} d={`M${x} -60c${18 * wave(t, 2, i * 0.3)} -30 ${-18 * wave(t, 2, i * 0.3)} -50 0 -84`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.3} />)}</g>
    </svg>
  );
};
