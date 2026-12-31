import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lampu projektor bola di bilik kanak-kanak: bintang dan sabit cahaya menyapu dinding. */
const LX = 1330, LY = 742;
const SP = (() => { const r = mulberry32(27); const o: {a: number; e: number; s: number; k: number; p: number; c: string}[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 14; i++) o.push({a: (i + (j % 2) / 2 + (r() - 0.5) * 0.3) / 14, e: 0.05 + (j / 7) * 1.02 + r() * 0.06, s: 0.55 + r() * 0.75, k: (i * 3 + j) % 7 === 0 ? 1 : 0, p: r(), c: ['#ffe9a0', '#fff6d8', '#ffd36e', '#bfe4ff'][Math.floor(r() * 4)]}); return o; })();
const star = (R: number, q: number, n = 5) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const S5 = star(26, 0.46), CR = 'M6 -27A28 28 0 1 0 27 14A22 22 0 1 1 6 -27Z';

export const M477StarProjector: React.FC = () => {
  const t = useT();
  const spots = SP.map((s, i) => { const a = ((((s.a + t) % 1) + 1) % 1) * TAU - Math.PI, c = Math.cos(a); if (c < 0.2) return null; const x = LX + Math.tan(a) * 430, y = LY - 60 - (Math.tan(s.e) * 430) / c * 0.62, m = s.s * (0.75 + 0.45 / c) * 0.9; if (x < -80 || x > W + 80 || y < -80) return null; return {i, x, y, m, o: Math.min(1, (c - 0.2) * 4) * (0.87 + 0.13 * wave(t, 3, s.p)), k: s.k, c: s.c, r: (a * 180) / Math.PI * 0.35, sk: 1 + 0.5 * (1 / c - 1)}; }).filter(Boolean) as {i: number; x: number; y: number; m: number; o: number; k: number; c: string; r: number; sk: number}[];
  return (
    <AbsoluteFill style={{background: '#25245c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="wl" cx={LX / W} cy=".66" r=".85"><stop offset="0" stopColor="#7a6fc0" /><stop offset=".35" stopColor="#4a4596" /><stop offset="1" stopColor="#1b1a49" /></radialGradient>
          <linearGradient id="bm" gradientUnits="userSpaceOnUse" x1={LX} y1={LY - 60} x2={LX} y2="60"><stop offset="0" stopColor="#fff0b0" stopOpacity=".34" /><stop offset="1" stopColor="#fff0b0" stopOpacity="0" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff3bf" stopOpacity=".9" /><stop offset=".35" stopColor="#ffd97a" stopOpacity=".4" /><stop offset="1" stopColor="#ffd97a" stopOpacity="0" /></radialGradient>
          <radialGradient id="or" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#fffdf0" /><stop offset=".5" stopColor="#ffe59c" /><stop offset="1" stopColor="#d9973d" /></radialGradient>
          <linearGradient id="td" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d6fae" /><stop offset="1" stopColor="#4c3a77" /></linearGradient><linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8e8fe0" /><stop offset="1" stopColor="#4a499a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        <g stroke="#fff" strokeWidth={2} opacity={0.045}>{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80} 0V890`} />)}</g>
        {/* bingkai tingkap lengkung */}
        <g transform="translate(330 330)"><path d="M-130 250V-60C-130 -140 -40 -170 0 -230C40 -170 130 -140 130 -60V250Z" fill="#141640" /><path d="M-130 250V-60C-130 -140 -40 -170 0 -230C40 -170 130 -140 130 -60V250Z" fill="none" stroke="#8d82cc" strokeWidth={14} /><path d="M0 -220V250M-130 40H130" stroke="#8d82cc" strokeWidth={8} /><rect x={-158} y={246} width={316} height={18} rx={5} fill="#a297dc" />{[[-70, -40], [60, -70], [80, 120], [-60, 150], [40, 190]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#fff" opacity={0.6 + 0.4 * wave(t, 2, i * 0.3)} />)}</g>
        {/* pancaran */}
        <g>{spots.filter((s) => s.i % 3 === 0).map((s) => { const dx = s.x - LX, dy = s.y - LY + 60, l = Math.hypot(dx, dy) || 1, w = 26 * s.m; return <path key={s.i} d={`M${LX} ${LY - 60}L${s.x - (dy / l) * w} ${s.y + (dx / l) * w}L${s.x + (dy / l) * w} ${s.y - (dx / l) * w}Z`} fill="url(#bm)" opacity={s.o * 0.7} />; })}</g>
        {spots.map((s) => <g key={s.i} transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.r.toFixed(1)}) scale(${(s.m * s.sk).toFixed(3)} ${s.m.toFixed(3)})`} opacity={s.o}><circle r={46} fill="url(#gl)" opacity={0.3} /><path d={s.k ? CR : S5} fill={s.c} opacity={0.35} transform="scale(1.22)" /><path d={s.k ? CR : S5} fill={s.c} opacity={0.92} /></g>)}
        {/* lantai */}
        <path d={`M0 890H${W}V${H}H0Z`} fill="#2a2458" /><rect y={876} width={W} height={18} fill="#8076be" opacity={0.7} /><ellipse cx={LX} cy={1010} rx={620} ry={90} fill="#ffd97a" opacity={0.1} />
        {/* katil bayi kiri */}
        <g transform="translate(60 0)"><rect x={0} y={610} width={26} height={400} rx={10} fill="#d9c4ee" /><rect x={640} y={690} width={26} height={320} rx={10} fill="#d9c4ee" /><circle cx={13} cy={600} r={22} fill="#ffd36e" /><circle cx={653} cy={682} r={20} fill="#ffd36e" /><path d="M20 850H650V950H20Z" fill="#b59fd6" />
          <path d="M26 790Q60 740 170 752Q220 756 214 800V850H26Z" fill="#f7efff" /><path d="M60 780Q110 760 170 776" stroke="#c9b6e6" strokeWidth={5} fill="none" /><path d={`M150 850C150 ${780 - 5 * wave(t, 2)} 260 ${764 - 8 * wave(t, 2)} 400 ${780 - 6 * wave(t, 2)}C520 790 620 790 650 810V930Q560 960 460 934T260 938T150 930Z`} fill="url(#bl)" />{[[240, 850], [330, 890], [420, 842], [510, 886], [590, 850], [290, 916], [470, 916]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y - 3 * wave(t, 2)}) scale(.7)`} d={i % 3 ? S5 : CR} fill="#ffe08a" opacity={0.85} />)}</g>
        {/* boneka arnab */}
        <g transform="translate(840 900)"><ellipse cy={92} rx={110} ry={14} fill="#120f34" opacity={0.5} /><path d="M-60 90C-90 30 -60 -20 0 -20C60 -20 90 30 60 90Z" fill="#cdb8e6" /><ellipse cy={44} rx={34} ry={40} fill="#efe4fb" /><g transform={`rotate(${4 * wave(t, 1)} 0 -20)`}><path d="M-30 -84C-62 -160 -46 -206 -30 -204C-10 -200 -10 -140 -8 -92ZM30 -84C46 -150 74 -186 86 -174C98 -160 50 -120 14 -86Z" fill="#cdb8e6" /><path d="M-30 -100C-46 -156 -36 -186 -29 -184C-18 -180 -20 -140 -18 -100Z" fill="#f3b7c9" /><circle cy={-54} r={50} fill="#dccaf1" /><circle cx={-17} cy={-58} r={5.5} fill="#2a2150" /><circle cx={17} cy={-58} r={5.5} fill="#2a2150" /><path d="M-6 -44Q0 -38 6 -44" stroke="#2a2150" strokeWidth={3.5} fill="none" strokeLinecap="round" /><circle cx={-30} cy={-42} r={8} fill="#f3b7c9" opacity={0.7} /><circle cx={30} cy={-42} r={8} fill="#f3b7c9" opacity={0.7} /></g><ellipse cx={-52} cy={84} rx={34} ry={20} fill="#dccaf1" /><ellipse cx={52} cy={84} rx={34} ry={20} fill="#dccaf1" /></g>
        {/* meja sisi + lampu */}
        <path d="M1120 836H1540V866H1120Z" fill="#a989c9" /><path d="M1120 836H1540V843H1120Z" fill="#ffe3a6" opacity={0.75} /><path d="M1150 866H1510V1040H1150Z" fill="url(#td)" /><rect x={1184} y={890} width={292} height={62} rx={8} fill="#5f4a90" /><circle cx={1330} cy={921} r={11} fill="#ffd36e" /><path d="M1160 1040V1072M1500 1040V1072" stroke="#6c5596" strokeWidth={18} />
        <g transform="translate(1455 836)"><rect x={-54} y={-18} width={110} height={18} rx={3} fill="#e97f7a" /><rect x={-46} y={-34} width={96} height={16} rx={3} fill="#66b9ae" /><rect x={-50} y={-50} width={100} height={16} rx={3} fill="#f3c25a" /></g>
        <circle cx={LX} cy={LY - 40} r={330} fill="url(#gl)" opacity={0.55 + 0.06 * wave(t, 3)} />
        <g transform={`translate(${LX} ${LY})`}><ellipse cy={94} rx={96} ry={10} fill="#1c1746" opacity={0.6} /><path d="M-66 92L-44 44H44L66 92Z" fill="#f7efff" /><path d="M10 92L8 44H44L66 92Z" fill="#b59fd6" opacity={0.7} /><circle cy={-22} r={80} fill="url(#or)" />
          {Array.from({length: 30}, (_, i) => { const row = i % 3, a = ((Math.floor(i / 3) + row * 0.5) / 10 + t) * TAU, c = Math.cos(a), e = [-0.62, -0.02, 0.58][row], ce = Math.sqrt(1 - e * e); return c > 0.08 ? <path key={i} transform={`translate(${(Math.sin(a) * ce * 78).toFixed(1)} ${(-22 + e * 78).toFixed(1)}) scale(${(0.5 * c).toFixed(3)} .5)`} d={i % 5 ? S5 : CR} fill="#fff" stroke="#c07a24" strokeWidth={3} /> : null; })}
          <path d="M-50 42Q0 60 50 42" stroke="#c9b3e6" strokeWidth={8} fill="none" /><ellipse cx={-30} cy={-56} rx={18} ry={10} transform="rotate(-35 -30 -56)" fill="#fff" opacity={0.8} /></g>
      </svg>
    </AbsoluteFill>
  );
};
