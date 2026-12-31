import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cat air: tupai menyimpan biji oak emas ke lubang pokok; timbunan simpanan bersinar, daun luruh. */
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const blob = (seed: number, r: number, j = 0.22, n = 14) => { const q = mulberry32(seed), p = Array.from({length: n}, (_, i) => { const a = (i / n) * 6.2832, k = r * (1 - j + q() * j * 2); return [Math.cos(a) * k, Math.sin(a) * k]; }); let d = ''; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += i ? `Q${a[0].toFixed(0)} ${a[1].toFixed(0)} ${m[0].toFixed(0)} ${m[1].toFixed(0)}` : `M${m[0].toFixed(0)} ${m[1].toFixed(0)}`; if (i === n - 1) { const c = p[0], e = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2]; d += `Q${c[0].toFixed(0)} ${c[1].toFixed(0)} ${e[0].toFixed(0)} ${e[1].toFixed(0)}`; } } return d + 'Z'; };
const WASH = (() => { const r = mulberry32(4), C = ['#e9b26a', '#d98a4a', '#b9b36a', '#f0cf8e', '#c96f3f', '#8f9a56', '#e3c078']; return Array.from({length: 46}, (_, i) => ({x: r() * W, y: r() * 760, d: blob(i + 20, 70 + r() * 190), c: C[Math.floor(r() * 7)], o: 0.08 + r() * 0.13})); })();
const LF = (() => { const r = mulberry32(8), C = ['#c4572b', '#e08a35', '#b8862f', '#9c4326', '#d9a441']; return Array.from({length: 24}, () => ({x: r() * W, p: r(), s: 0.5 + r() * 0.8, k: r() > 0.6 ? 2 : 1, c: C[Math.floor(r() * 5)], a: r() * 360})); })();
const GR = (() => { const r = mulberry32(9); return Array.from({length: 90}, () => [r() * W, 960 + r() * 100, 24 + r() * 50, (r() - 0.5) * 30, r()]); })();
const Acorn: React.FC<{r?: number; s?: number}> = ({r = 0, s = 1}) => <g transform={`rotate(${r}) scale(${s})`}><path d="M-24 -6C-26 26 -10 42 0 50C10 42 26 26 24 -6Z" fill="#e9ae33" /><path d="M6 -6C10 20 6 36 0 50C10 42 26 26 24 -6Z" fill="#b97a1c" opacity={0.7} /><path d="M-12 2C-13 16 -8 26 -4 32" stroke="#fff3c0" strokeWidth={5} strokeLinecap="round" fill="none" /><path d="M-30 -4C-32 -30 32 -30 30 -4C12 4 -12 4 -30 -4Z" fill="#8a5227" /><path d="M-20 -12l8 8M-6 -18l12 14M10 -18l10 12M20 -12l-10 9M6 -18l-14 14" stroke="#5c3216" strokeWidth={3} /><path d="M0 -24V-36" stroke="#5c3216" strokeWidth={6} strokeLinecap="round" /></g>;
export const W431SquirrelReserve: React.FC = () => {
  const t = useT(), N = 2, u = (t * N) % 1, down = ez(u / 0.22) - ez((u - 0.34) / 0.22), carry = u > 0.2 && u < 0.72, reach = ez((u - 0.58) / 0.1) * (1 - ez((u - 0.8) / 0.12)), drop = u >= 0.72 && u < 0.86 ? (u - 0.72) / 0.14 : -1;
  const lean = 34 * down - 8 * reach, tail = wave(t, 4) * 5 + wave(t, 8, 0.2) * 2, bl = (u > 0.47 && u < 0.495) ? 0.1 : 1;
  const SQX = 1000, SQY = 912;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf1dc" /><stop offset="1" stopColor="#f2dcb2" /></linearGradient><linearGradient id="tr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a47a54" /><stop offset="0.5" stopColor="#7d5638" /><stop offset="1" stopColor="#523422" /></linearGradient><radialGradient id="hl"><stop offset="0" stopColor="#ffd77a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd77a" stopOpacity="0" /></radialGradient><radialGradient id="tl" cx="0.4" cy="0.4" r="0.75"><stop offset="0" stopColor="#e79a58" /><stop offset="1" stopColor="#a4502a" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#p)" />{WASH.map((w, i) => <path key={i} transform={`translate(${w.x + wave(t, 1, i * 0.07) * 8} ${w.y})`} d={w.d} fill={w.c} opacity={w.o} stroke={w.c} strokeWidth={5} strokeOpacity={0.5} />)}
      {[[150, 60], [420, 40], [640, 52], [860, 34]].map(([x, w], i) => <path key={i} d={`M${x} 960C${x + 12} 700 ${x - 10} 300 ${x + 6} -20H${x + w}C${x + w - 8} 320 ${x + w + 16} 700 ${x + w + 12} 960Z`} fill={i % 2 ? '#b08a62' : '#93714f'} opacity={0.32} />)}
      <path d="M0 900C300 860 700 900 1100 884S1700 860 1920 880V1080H0Z" fill="#c79b52" opacity={0.75} /><path d="M0 960C400 920 900 960 1300 940S1800 930 1920 950V1080H0Z" fill="#9a6b36" opacity={0.7} />
      {/* pokok besar */}
      <path d="M1240 1000C1330 940 1350 700 1330 460C1320 300 1300 120 1270 -20H1760C1740 200 1740 520 1770 720C1790 860 1850 950 1920 990V1080H1180C1190 1040 1200 1020 1240 1000Z" fill="url(#tr)" />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${1310 + i * 31} ${-10}C${1330 + i * 29} 300 ${1350 + i * 27} 620 ${1290 + i * 38} 1040`} stroke={i % 3 ? '#4a2d1c' : '#c79a6e'} strokeWidth={3 + (i % 4) * 2} fill="none" opacity={0.35} strokeDasharray={`${120 + i * 17} ${22 + (i % 3) * 16}`} />)}
      <path d="M1330 300C1200 270 1080 210 960 90L990 70C1100 170 1220 220 1330 220Z" fill="#7d5638" />
      {[[960, 80], [1040, 130], [900, 40], [1120, 190], [1230, 110], [1400, 60]].map(([x, y], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.2) * 8} ${y})`} d={blob(i + 90, 90)} fill={['#d9702f', '#e39a3c', '#c4572b'][i % 3]} opacity={0.62} />)}
      {/* lubang */}
      <ellipse cx={1500} cy={640} rx={214} ry={196} fill="#a47a54" /><ellipse cx={1500} cy={640} rx={184} ry={168} fill="#2b170e" /><ellipse cx={1500} cy={700} rx={230} ry={170} fill="url(#hl)" opacity={0.65 + 0.12 * wave(t, 2)} />
      <clipPath id="ho"><ellipse cx={1500} cy={640} rx={184} ry={168} /></clipPath><g clipPath="url(#ho)">{Array.from({length: 26}, (_, i) => { const row = i < 9 ? 0 : i < 17 ? 1 : i < 23 ? 2 : 3, c = [9, 8, 6, 3][row], j = i - [0, 9, 17, 23][row]; return <g key={i} transform={`translate(${1500 + (j - (c - 1) / 2) * 44} ${790 - row * 40})`}><Acorn r={((i * 67) % 90) - 45} s={1.02} /></g>; })}{drop >= 0 && <g transform={`translate(${1370 + drop * 110} ${600 + drop * drop * 60})`} opacity={1 - Math.max(0, drop - 0.8) * 5}><Acorn r={drop * 200} /></g>}</g>
      {/* longgokan biji di tanah */}
      {[[760, 960], [812, 970], [786, 930], [850, 958]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><Acorn r={(i * 77) % 140 - 60} s={0.95} /></g>)}
      <ellipse cx={SQX + 20} cy={SQY + 66} rx={190} ry={20} fill="#5c3216" opacity={0.35} />
      {/* tupai menghadap kanan */}
      <g transform={`translate(${SQX} ${SQY})`}>
        <g transform={`rotate(${tail - down * 12} -60 40)`}><path d="M-50 50C-190 60 -250 -60 -210 -170C-180 -250 -80 -270 -50 -210C-30 -160 -90 -140 -100 -170C-130 -120 -120 -40 -40 0Z" fill="url(#tl)" /><path d="M-70 36C-170 30 -210 -60 -184 -150C-168 -204 -120 -226 -84 -212" stroke="#f6c48a" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.6} strokeDasharray="70 16 40 12" /></g>
        <path d="M-70 64C-100 40 -90 -20 -40 -30H40C70 0 60 50 40 64Z" fill="#b3602f" /><path d="M-30 66H70C76 50 40 44 10 48Z" fill="#8a4523" />
        <g transform={`rotate(${-lean * -1} -20 40)`}><path d="M-64 50C-86 -20 -50 -120 20 -130C60 -120 76 -60 60 0C54 40 30 60 -10 62Z" fill="#c8743a" /><path d="M30 40C60 0 66 -60 44 -104C20 -70 6 -10 10 46Z" fill="#f7e2bd" />
          <g transform={`rotate(${-lean * 0.35} 30 -120)`}><path d="M14 -196C10 -236 26 -248 40 -200Z" fill="#a4502a" /><path d="M-20 -186C-30 -230 -10 -244 10 -200Z" fill="#c8743a" /><path d="M-40 -130C-44 -190 10 -214 60 -196C100 -180 124 -152 116 -136C100 -112 40 -96 0 -100C-24 -102 -38 -112 -40 -130Z" fill="#c8743a" /><path d="M116 -138C100 -112 60 -100 30 -100C50 -124 90 -140 116 -138Z" fill="#f7e2bd" /><circle cx={118} cy={-146} r={8} fill="#3b1d10" /><g transform={`translate(58 -160) scale(1 ${bl})`}><circle r={12} fill="#2b150b" /><circle cx={4} cy={-4} r={4} fill="#fff" /></g></g>
          {carry && <g transform={`translate(${104 + 60 * reach} ${-62 - 20 * reach}) rotate(${-20 + 60 * reach})`}><Acorn s={1.08} /></g>}<path d={`M20 -84C50 -50 70 -46 ${96 + 62 * reach} ${-54 - 20 * reach}`} stroke="#a4502a" strokeWidth={22} fill="none" strokeLinecap="round" /></g>
      </g>
      {GR.map(([x, y, h, l, p], i) => <path key={i} d={`M${x} ${y}q${l * 0.3} ${-h * 0.6} ${l + wave(t, 2, p) * 7} ${-h}`} stroke={i % 2 ? '#8f8a45' : '#b9973f'} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />)}
      {LF.map((l, i) => { const v = (t * l.k + l.p) % 1, x = l.x + 70 * wave(t, 2 * l.k, l.p), y = v * 1200 - 60; return <g key={i} transform={`translate(${x} ${y}) rotate(${l.a + v * 360}) scale(${l.s})`} opacity={0.88}><path d="M0 -40C14 -36 14 -24 10 -20C26 -22 30 -8 20 -2C32 6 22 20 10 16C10 26 2 30 0 40C-2 30 -10 26 -10 16C-22 20 -32 6 -20 -2C-30 -8 -26 -22 -10 -20C-14 -24 -14 -36 0 -40Z" fill={l.c} /><path d="M0 -30V44" stroke="#6b3218" strokeWidth={3} /></g>; })}
    </svg></AbsoluteFill>
  );
};
