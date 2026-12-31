import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kertas koyak: rumah gelap terputus bekalan, lampu suluh di meja menyapu dinding mendedahkan lilin, radio, air dan kotak kecemasan. Ruang teks atas. */
const torn = (sd: number, x: number, y: number, w: number, h: number, j = 7) => { const r = mulberry32(sd), p: string[] = []; const ed = (x0: number, y0: number, x1: number, y1: number) => { const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 26)); for (let i = 0; i < n; i++) { const u = i / n; p.push(`${(x0 + (x1 - x0) * u + (r() - 0.5) * j).toFixed(1)} ${(y0 + (y1 - y0) * u + (r() - 0.5) * j).toFixed(1)}`); } }; ed(x, y, x + w, y); ed(x + w, y, x + w, y + h); ed(x + w, y + h, x, y + h); ed(x, y + h, x, y); return 'M' + p.join('L') + 'Z'; };
const Pc: React.FC<{d: string; c: string; e?: string; s?: number}> = ({d, c, e = '#fff', s = 1}) => <g><path d={d} fill="#050a1c" opacity={0.4} transform="translate(7 11)" /><path d={d} fill={e} transform={`translate(${-2.4 * s} ${-2.4 * s})`} /><path d={d} fill={c} /></g>;
const FL = Array.from({length: 9}, (_, i) => i);
const Room: React.FC<{t: number; lit: boolean}> = ({t, lit}) => {
  const c = (a: string, b: string) => (lit ? a : b), e = lit ? '#fff8e6' : '#2c3a66';
  return <g>
    <rect width={W} height={H} fill={c('#f2c85b', '#16214a')} />{Array.from({length: 13}, (_, i) => <g key={i}><path d={torn(i + 40, i * 160 - 40, -20, 82, 830, 5)} fill={c('#eab63f', '#131d43')} />{[0, 1, 2, 3, 4].map((j) => <path key={j} transform={`translate(${i * 160 + 80} ${80 + j * 170})`} d="M0 -17L17 0L0 17L-17 0Z" fill={c('#fff0c0', '#1c2957')} />)}</g>)}
    <Pc d={torn(3, -20, 820, 1960, 280)} c={c('#a5542f', '#0d1530')} e={e} />{[0, 1, 2].map((i) => <path key={i} d={torn(i + 70, -20, 884 + i * 62, 1960, 7, 4)} fill={c('#8a4222', '#0a1028')} />)}
    {/* tingkap */}
    <Pc d={torn(5, 180, 200, 330, 380)} c={c('#fff3d6', '#26335f')} e={e} /><path d={torn(6, 206, 226, 278, 328, 4)} fill={c('#2b4a86', '#0b1232')} /><path d="M345 226V554M206 390H484" stroke={c('#fff3d6', '#26335f')} strokeWidth={17} />{[[250, 280], [420, 320], [300, 470], [440, 480]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" opacity={0.6 + 0.4 * wave(t, 2, i * 0.25)} />)}
    {/* rak */}
    <Pc d={torn(8, 820, 560, 860, 34, 5)} c={c('#7a3a1e', '#1a2247')} e={e} />
    <g transform="translate(910 560)"><Pc d={torn(9, -44, -150, 88, 150)} c={c('#fff8ea', '#33406e')} e={e} /><path d={torn(10, -44, -60, 88, 26, 3)} fill={c('#e05a3a', '#27325c')} /></g>
    <g transform="translate(1080 560)"><Pc d={torn(11, -84, -120, 168, 120)} c={c('#2f8f86', '#202c58')} e={e} /><circle cx={-34} cy={-60} r={36} fill={c('#123f44', '#141d40')} /><circle cx={-34} cy={-60} r={20} fill={c('#7fd0c4', '#1c2750')} /><path d={torn(12, 16, -94, 54, 28, 3)} fill={c('#ffe08a', '#2b3767')} /><circle cx={30} cy={-34} r={11} fill={c('#e05a3a', '#2b3767')} /><circle cx={60} cy={-34} r={11} fill={c('#fff8ea', '#2b3767')} /><path d="M64 -122L104 -220" stroke={c('#123f44', '#2b3767')} strokeWidth={7} /></g>
    <g transform="translate(1290 560)"><Pc d={torn(13, -92, -124, 184, 124)} c={c('#2f9f73', '#1f2d54')} e={e} /><path d={torn(14, -30, -148, 60, 24, 3)} fill={c('#1f7a57', '#1a2448')} /><path d="M-15 -104H15V-77H42V-47H15V-20H-15V-47H-42V-77H-15Z" fill={c('#fff', '#3a4876')} /></g>
    <g transform="translate(1510 560)">{[-46, 30].map((x, i) => <g key={x}><Pc d={torn(15 + i, x - 28, -136, 56, 136)} c={c('#8fd0ec', '#25336a')} e={e} /><path d={torn(17 + i, x - 14, -160, 28, 26, 3)} fill={c('#2f6fc0', '#1a2550')} /><path d={torn(19 + i, x - 28, -92, 56, 40, 3)} fill={c('#fff8ea', '#33406e')} /></g>)}</g>
    <g transform="translate(700 440)"><Pc d={torn(21, -56, -76, 112, 150)} c={c('#fff8ea', '#2c3968')} e={e} /><path transform="scale(1.25)" d="M0 26C-34 -2 -20 -32 0 -14C20 -32 34 -2 0 26Z" fill={c('#e05a3a', '#1d2850')} /></g>
  </g>;
};
export const D466BlackoutTorch: React.FC = () => {
  const t = useT(), TX = 470, TY = 800, a = -0.36 + 0.28 * wave(t, 1), L = 860 + 60 * wave(t, 1, 0.25), cx = TX + 120 * Math.cos(a) + Math.cos(a) * L, cy = TY + Math.sin(a) * L * 1.0, R = 250, dx = cx - TX, dy = cy - TY, D = Math.hypot(dx, dy), n = [-dy / D, dx / D], bx = TX + (dx / D) * 100, by = TY + (dy / D) * 100, cone = `M${bx + n[0] * 34} ${by + n[1] * 34}L${cx + n[0] * R} ${cy + n[1] * R}L${cx - n[0] * R} ${cy - n[1] * R}L${bx - n[0] * 34} ${by - n[1] * 34}Z`;
  const spot = 'M' + Array.from({length: 44}, (_, i) => { const q = (i / 44) * TAU, r = R + 7 * Math.sin(i * 2.3) + 5 * Math.sin(i * 5.1); return `${(cx + Math.cos(q) * r).toFixed(1)} ${(cy + Math.sin(q) * r).toFixed(1)}`; }).join('L') + 'Z';
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="sp"><path d={spot} /></clipPath><linearGradient id="cn" gradientUnits="userSpaceOnUse" x1={bx} y1={by} x2={cx} y2={cy}><stop offset="0" stopColor="#fff3b8" stopOpacity="0.75" /><stop offset="1" stopColor="#ffe07a" stopOpacity="0.16" /></linearGradient></defs>
      <Room t={t} lit={false} /><path d={cone} fill="url(#cn)" /><path d={spot} fill="#fff8dc" transform={`translate(${cx} ${cy}) scale(1.035) translate(${-cx} ${-cy})`} /><g clipPath="url(#sp)"><Room t={t} lit /></g>
      {/* meja depan + suluh */}
      <Pc d={torn(30, -30, 900, 1000, 220)} c="#2a3562" e="#46548c" /><path d={torn(31, -30, 936, 1000, 9, 4)} fill="#202a50" />
      <g transform={`translate(${TX} ${TY + 44}) rotate(${(a * 180) / Math.PI})`}><g transform="translate(0 -44)"><Pc d={torn(32, -210, -34, 220, 68)} c="#e05a3a" /><path d={torn(33, -170, -34, 22, 68, 3)} fill="#a83a22" /><path d={torn(34, -128, -34, 22, 68, 3)} fill="#a83a22" /><Pc d="M6 -36L64 -62L104 -60L102 62L66 60L4 34Z" c="#3f4c7a" /><path d="M98 -58Q120 0 98 60Z" fill="#fff8d0" /><path d={torn(35, -70, -26, 44, 20, 3)} fill="#fff3d6" /></g></g>
      <g transform="translate(250 900)"><path d={torn(36, -70, -34, 140, 50)} fill="#46548c" /></g>
      {/* lilin */}
      <g transform="translate(800 906)"><circle cy={-134} r={110 + 8 * wave(t, 7)} fill="#ffb84a" opacity={0.13} /><circle cy={-134} r={62 + 6 * wave(t, 7, 0.2)} fill="#ffd27a" opacity={0.2} /><Pc d={torn(37, -28, -104, 56, 104, 5)} c="#f6e8cf" /><path transform={`translate(0 -106) scale(${1 + 0.07 * wave(t, 9)} ${1 + 0.12 * wave(t, 7)})`} d="M0 0C-19 -10 -15 -34 0 -62C15 -34 19 -10 0 0Z" fill="#ff9a3a" /><path transform={`translate(0 -106) scale(${1 + 0.07 * wave(t, 9)} ${1 + 0.12 * wave(t, 7)}) scale(0.5)`} d="M0 0C-19 -10 -15 -34 0 -62C15 -34 19 -10 0 0Z" fill="#fff3b8" /></g>
      {FL.map((i) => { const r = mulberry32(i + 3), u = (r() + t) % 1, k = 0.2 + r() * 0.75, o = (r() - 0.5) * 1.5, x = bx + dx * k * 0.9 + n[0] * R * k * o * 0.6, y = by + dy * k * 0.9 + n[1] * R * k * o * 0.6 - u * 60 + 30; return <circle key={i} cx={x} cy={y} r={3 + r() * 3} fill="#fff8dc" opacity={Math.sin(Math.PI * u)} />; })}
    </svg></AbsoluteFill>
  );
};
