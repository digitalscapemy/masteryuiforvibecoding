import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: pelayan berbalut berehat atas katil, titisan data mengalir, lampu status pulih daripada merah ke hijau. */
const blob = (cx: number, cy: number, rx: number, ry: number, s: number, n = 14, j = 0.16) => { const r = mulberry32(s), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = 1 - j / 2 + r() * j; return [cx + rx * q * Math.cos(a), cy + ry * q * Math.sin(a)]; }); let d = ''; p.forEach((c, i) => { const m = p[(i + 1) % n], e = [(c[0] + m[0]) / 2, (c[1] + m[1]) / 2]; d += i ? `Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}` : `M${e[0].toFixed(1)} ${e[1].toFixed(1)}`; }); return d + `Q${p[0][0]} ${p[0][1]} ${(p[0][0] + p[1][0]) / 2} ${(p[0][1] + p[1][1]) / 2}Z`; };
const rr = (x: number, y: number, w: number, h: number, s: number) => { const r = mulberry32(s), j = () => (r() - 0.5) * 12; return `M${x + 16 + j()} ${y + j()}Q${x + w / 2} ${y + j()} ${x + w - 14} ${y + j()}Q${x + w + 4} ${y + 2} ${x + w + j() / 2} ${y + 20}Q${x + w + j()} ${y + h / 2} ${x + w + j() / 2} ${y + h - 16}Q${x + w} ${y + h + 3} ${x + w - 18} ${y + h + j() / 2}Q${x + w / 2} ${y + h + j()} ${x + 18} ${y + h + j() / 2}Q${x - 3} ${y + h} ${x + j() / 2} ${y + h - 18}Q${x + j()} ${y + h / 2} ${x + j() / 2} ${y + 18}Q${x} ${y - 3} ${x + 16} ${y}Z`; };
const SP = (() => { const r = mulberry32(71); return Array.from({length: 70}, () => ({x: r() * W, y: r() * H, s: 1.5 + r() * 6, c: ['#7fb4d8', '#f2a98c', '#a7c9a0'][Math.floor(r() * 3)], o: 0.1 + r() * 0.25})); })();
const Wash: React.FC<{d: string; f: string; e?: string; o?: number}> = ({d, f, e, o = 1}) => <g opacity={o}><path d={d} fill={f} /><path d={d} fill="none" stroke={e ?? '#4f7da6'} strokeOpacity={0.45} strokeWidth={4} /></g>;
export const Y442ServerPatient: React.FC = () => {
  const t = useT(), br = 1 + 0.012 * wave(t, 3), heal = (i: number) => 0.5 + 0.5 * Math.sin(TAU * (t - i * 0.09) - 0.6);
  const mix = (k: number) => `rgb(${Math.round(232 - 130 * k)},${Math.round(104 + 88 * k)},${Math.round(96 + 34 * k)})`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#fbf7ee'}}>
      <defs>
        <radialGradient id="pp" cx="0.45" cy="0.4" r="0.85"><stop offset="0" stopColor="#fffdf7" /><stop offset="1" stopColor="#f1e6d2" /></radialGradient>
        {[['w1', '#a9cfe6', '#d8ebf4'], ['w2', '#f7c9b0', '#fde7d8'], ['w3', '#b9d8b4', '#e2f0dc'], ['bd', '#8db9d8', '#c9e0ee'], ['sv', '#5d8fb8', '#9cc3dc'], ['wd', '#d9a878', '#f0d2b0'], ['bn', '#fffaf0', '#f3e4cd'], ['pl', '#fffdf8', '#dfe9ef']].map(([k, a, b]) => <linearGradient key={k} id={k} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={b} stopOpacity="0.95" /><stop offset="0.6" stopColor={a} stopOpacity="0.85" /><stop offset="1" stopColor={a} /></linearGradient>)}
        <radialGradient id="su"><stop offset="0" stopColor="#ffe6a8" stopOpacity="0.95" /><stop offset="0.7" stopColor="#ffd9a0" stopOpacity="0.4" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient>
        <clipPath id="wn"><rect x={150} y={130} width={330} height={360} rx={16} /></clipPath><clipPath id="dp"><path d="M-46 -90H46V20C46 60 20 74 0 78C-20 74 -46 60 -46 20Z" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#pp)" /><path d={blob(880, 500, 980, 470, 4, 18, 0.2)} fill="#d6e8f1" opacity={0.6} /><path d={blob(640, 380, 620, 330, 9, 16, 0.24)} fill="#fbe2d2" opacity={0.5} /><path d={blob(900, 985, 1050, 130, 5, 18, 0.2)} fill="#e6cdb0" opacity={0.65} />
      {SP.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c} opacity={s.o} />)}
      {/* tingkap */}
      <g clipPath="url(#wn)"><rect x={150} y={130} width={330} height={360} fill="#bfe0ee" /><circle cx={240} cy={230} r={150} fill="url(#su)" /><circle cx={240} cy={230} r={40} fill="#ffdf94" /><path d={blob(250 + 46 * wave(t, 1), 330, 110, 34, 6)} fill="#fff" opacity={0.8} /><path d={blob(420 - 40 * wave(t, 1), 220, 90, 28, 7)} fill="#fff" opacity={0.75} /><path d={blob(330, 500, 260, 90, 8)} fill="#a9cf9c" /></g>
      <path d={rr(150, 130, 330, 360, 3)} fill="none" stroke="#d9a878" strokeWidth={17} /><path d="M315 134V486M154 310H476" stroke="#d9a878" strokeWidth={10} />
      <path d={`M130 104C${190 + 12 * wave(t, 1)} 240 ${120 + 12 * wave(t, 1)} 380 ${150 + 18 * wave(t, 1)} 540H84C100 380 80 220 90 104Z`} fill="url(#w2)" /><path d={`M500 104C${440 - 12 * wave(t, 1, 0.2)} 240 ${510 - 12 * wave(t, 1, 0.2)} 380 ${484 - 18 * wave(t, 1, 0.2)} 540H550C530 380 552 220 540 104Z`} fill="url(#w2)" />
      {/* katil */}
      <Wash d={rr(470, 480, 60, 460, 11)} f="url(#wd)" e="#a8713f" /><Wash d={rr(1370, 640, 54, 300, 12)} f="url(#wd)" e="#a8713f" /><Wash d={rr(500, 800, 900, 70, 13)} f="url(#wd)" e="#a8713f" />
      <Wash d={rr(520, 700, 860, 116, 14)} f="url(#pl)" /><Wash d={blob(650, 672, 150, 66, 15)} f="url(#pl)" />
      {/* pelayan: baring condong */}
      <g transform={`translate(870 600) rotate(-8) scale(${br})`}>
        <Wash d={rr(-330, -150, 620, 210, 16)} f="url(#sv)" e="#2f5d86" />
        {[0, 1, 2].map((i) => <g key={i}><path d={rr(-300 + i * 196, -122, 176, 150, 20 + i)} fill="#eef6fa" opacity={0.85} /><path d={rr(-300 + i * 196, -122, 176, 150, 20 + i)} fill="none" stroke="#2f5d86" strokeOpacity={0.4} strokeWidth={3.5} />{[0, 1, 2].map((k) => <circle key={k} cx={-268 + i * 196 + k * 34} cy={-88} r={11} fill={mix(heal(i * 3 + k))} />)}{[0, 1, 2].map((k) => <path key={k} d={`M${-278 + i * 196} ${-50 + k * 26}q60 ${4 * wave(t, 1, k * 0.3)} ${[128, 96, 112][(i + k) % 3]} 0`} stroke="#6f9fc0" strokeWidth={9} strokeLinecap="round" opacity={0.7} />)}</g>)}
        {/* balutan */}
        {[[-210, -26], [40, 18], [70, -14]].map(([x, a], i) => <g key={i} transform={`rotate(${a} ${x} -40)`}><Wash d={rr(x - 32, -176, 64, 268, 30 + i)} f="url(#bn)" e="#c9a983" />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${x - 24} ${-146 + k * 40}q24 7 48 0`} stroke="#d9bd9a" strokeWidth={3} fill="none" opacity={0.7} />)}</g>)}
        <g transform="translate(-196 -36) rotate(-26)"><path d={rr(-58, -22, 116, 44, 40)} fill="#f2b491" /><rect x={-20} y={-18} width={40} height={36} rx={5} fill="#fde3d0" /></g>
      </g>
      {/* selimut */}
      <path d={`M1010 640C1090 ${600 + 5 * wave(t, 3)} 1290 ${610 + 5 * wave(t, 3)} 1400 660C1424 730 1410 800 1392 850C1260 880 1080 872 990 846C968 780 980 690 1010 640Z`} fill="url(#w3)" stroke="#6f9f72" strokeOpacity={0.4} strokeWidth={4} />{Array.from({length: 12}, (_, i) => <path key={i} d={blob(1060 + (i % 4) * 92, 700 + Math.floor(i / 4) * 54, 13, 13, 50 + i, 8)} fill="#fff" opacity={0.65} />)}<path d="M1010 640C1090 604 1290 612 1400 660L1396 694C1290 650 1090 642 1004 676Z" fill="#f3faee" />
      {/* tiang titisan */}
      <path d="M1290 210V930M1230 214H1352M1240 936L1290 900L1344 938" stroke="#7f98a8" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M1236 214v26M1346 214v26" stroke="#7f98a8" strokeWidth={8} />
      <g transform={`translate(1236 340) rotate(${1.6 * wave(t, 2)} 0 -100)`}><path d="M-46 -90H46V20C46 60 20 74 0 78C-20 74 -46 60 -46 20Z" fill="#fff" opacity={0.8} /><g clipPath="url(#dp)"><path d={`M-60 ${-34 + 4 * wave(t, 3)}Q-20 ${-42 - 5 * wave(t, 3)} 10 ${-34}T60 ${-34 - 4 * wave(t, 3)}V90H-60Z`} fill="#7fc4d8" opacity={0.8} />{[0, 1, 2, 3, 4].map((i) => { const e = (t * 2 + i / 5) % 1; return <rect key={i} x={-34 + i * 15} y={60 - e * 84} width={12} height={12} rx={2} fill="#fff" opacity={0.85 * Math.sin(Math.PI * e)} />; })}</g><path d="M-46 -90H46V20C46 60 20 74 0 78C-20 74 -46 60 -46 20Z" fill="none" stroke="#4f7da6" strokeOpacity={0.6} strokeWidth={5} /><rect x={-10} y={76} width={20} height={44} rx={8} fill="#cfe6ee" stroke="#4f7da6" strokeOpacity={0.6} strokeWidth={4} />{(() => { const e = (t * 8) % 1; return <ellipse cy={84 + 30 * e * e} rx={4.5} ry={6 + 3 * e} fill="#4fa6c4" />; })()}</g>
      <path d={`M1236 460C${1230 + 10 * wave(t, 1)} 560 1160 480 1150 560`} stroke="#6fb4cc" strokeWidth={9} fill="none" /><path d={`M1236 460C${1230 + 10 * wave(t, 1)} 560 1160 480 1150 560`} stroke="#fff" strokeWidth={5} strokeDasharray="8 22" strokeDashoffset={-30 * 10 * t} strokeLinecap="round" fill="none" />
      {/* meja sisi + bunga */}
      <Wash d={rr(300, 730, 150, 210, 60)} f="url(#wd)" e="#a8713f" /><path d="M318 800H432M318 862H432" stroke="#a8713f" strokeOpacity={0.5} strokeWidth={5} /><path d={rr(346, 640, 58, 92, 61)} fill="#9cc3dc" opacity={0.85} />{[-1, 0, 1].map((k) => { const sw = 6 * wave(t, 1, k * 0.2), x = 375 + k * 42 + sw, y = 556 - (k ? 0 : 34); return <g key={k}><path d={`M375 650Q${375 + k * 14} 610 ${x} ${y}`} stroke="#8ab583" strokeWidth={7} fill="none" />{[0, 1, 2, 3, 4].map((q) => <path key={q} d={blob(x + 20 * Math.cos((q * TAU) / 5), y + 20 * Math.sin((q * TAU) / 5), 17, 15, 70 + q, 8)} fill={k ? '#f2a98c' : '#f6cf86'} opacity={0.85} />)}<circle cx={x} cy={y} r={9} fill="#e88a5e" /></g>; })}
      {[0, 1, 2].map((i) => { const e = (t * 2 + i / 3) % 1; return <path key={i} transform={`translate(${640 + 70 * e + 20 * wave(t, 2, i * 0.3)} ${430 - 190 * e}) scale(${0.5 + 0.7 * e})`} d="M0 26C-40 0 -30 -30 -8 -26Q0 -24 0 -14Q0 -24 8 -26C30 -30 40 0 0 26Z" fill="#8fc7a0" opacity={Math.sin(Math.PI * e) * 0.9} />; })}
    </svg>
  );
};
