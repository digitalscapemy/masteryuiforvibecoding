import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiyo-e: menara siren amaran di pantai, ombak besar bergulung dengan jari buih, gelang bunyi merah. Ruang teks langit. */
const IN = '#1d3b6e', IL = '#3f6fa8', IP = '#8fb4cf', C = '#f3e6c8', R = '#c8402c', K = '#14233f';
/** lengkung ombak utama: parameter p mengalun ketinggian */
const Wave: React.FC<{t: number; x: number; y: number; s: number; p: number; k?: number}> = ({t, x, y, s, p, k = 1}) => {
  const b = wave(t, k, p), c = wave(t, k, p + 0.25), tip = [470 + c * 30, 90 + b * 26], O = `M-520 520C-420 380 -300 120 -60 ${-60 - b * 26}C120 ${-170 - b * 34} 330 ${-130 - b * 24} ${tip[0]} ${tip[1]}C${360 + c * 20} ${30 + b * 12} 250 ${20 + b * 10} 170 ${90 + b * 10}C60 ${190} 90 360 300 520Z`;
  const cl = Array.from({length: 15}, (_, i) => { const u = i / 14, v = 1 - u, px = v ** 3 * -60 + 3 * v * v * u * 120 + 3 * v * u * u * 330 + u ** 3 * tip[0], py = v ** 3 * (-60 - b * 26) + 3 * v * v * u * (-170 - b * 34) + 3 * v * u * u * (-130 - b * 24) + u ** 3 * tip[1]; return [px, py, 30 + 20 * Math.sin(u * Math.PI) + u * 14, u] as const; });
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><path d={O} fill={IN} stroke={K} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-470 + i * 74} 520C${-340 + i * 70} ${370 + i * 8} ${-210 + i * 60} ${150 + i * 22} ${10 + i * 40} ${34 + i * 22 - b * 18}C${110 + i * 26} ${-40 + i * 26 - b * 20} ${230 + i * 12} ${-30 + i * 24 - b * 14} ${330 - i * 8} ${20 + i * 20}`} stroke={i % 2 ? IP : IL} strokeWidth={19 - i * 1.6} fill="none" />)}
    {cl.map(([px, py, r, u], i) => <g key={i} transform={`translate(${px} ${py}) rotate(${-50 + u * 118 + wave(t, 3, i * 0.13) * 5})`}><path d={`M${-r} ${r * 0.5}C${-r * 1.2} ${-r * 0.5} ${-r * 0.2} ${-r} ${r * 0.4} ${-r * 0.66}C${r * 1.1} ${-r * 0.7} ${r * 1.5} ${r * 0.1} ${r * 1.24} ${r * 0.9}C${r * 1.06} ${r * 0.3} ${r * 0.8} ${r * 0.24} ${r * 0.62} ${r * 0.86}C${r * 0.42} ${r * 0.34} ${r * 0.1} ${r * 0.4} ${r * 0.04} ${r * 0.98}C${-r * 0.3} ${r * 0.6} ${-r * 0.7} ${r * 0.8} ${-r} ${r * 0.5}Z`} fill={C} stroke={K} strokeWidth={4.4} /><path d={`M${-r * 0.5} ${r * 0.1}C${-r * 0.3} ${-r * 0.4} ${r * 0.3} ${-r * 0.4} ${r * 0.6} 0`} stroke={IP} strokeWidth={5} fill="none" /></g>)}</g>; };
const DROP = (() => { const r = mulberry32(8); return Array.from({length: 46}, () => ({x: r(), p: r(), k: 1 + Math.floor(r() * 3), r: 4 + r() * 9, v: 0.5 + r()})); })();
export const D472TsunamiSiren: React.FC = () => {
  const t = useT(), TX = 1420;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f97b8" /><stop offset="0.16" stopColor="#d9d5b8" /><stop offset="0.6" stopColor="#f3e6c8" /><stop offset="1" stopColor="#edc9a0" /></linearGradient><pattern id="gn" width="7" height="160" patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><path d="M2 0V160" stroke="#8a6a35" strokeWidth="1" opacity="0.22" /></pattern></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <circle cx={TX} cy={330} r={210} fill={R} opacity={0.92} />
      {[[0.15, 170, 1], [0.7, 110, 0.8]].map(([p, y, s], i) => <g key={i} transform={`translate(${((p + t) % 1) * (W + 900) - 450} ${y}) scale(${s})`}>{[[-240, 0, 420], [-160, 34, 460], [-60, -34, 260]].map(([x, yy, w], j) => <rect key={j} x={x} y={yy} width={w} height={26} rx={13} fill={C} stroke={K} strokeWidth={3.4} />)}</g>)}
      <path d="M1080 700L1230 560L1290 600L1380 470L1480 590L1550 540L1700 680L1800 640L1920 700V800H1080Z" fill={IP} stroke={K} strokeWidth={4} /><path d="M1380 470L1424 526L1400 540L1378 524L1352 546L1336 532Z" fill={C} stroke={K} strokeWidth={3} />
      {/* gelang bunyi */}
      {[0, 1, 2, 3].map((i) => { const u = (t * 4 + i / 4) % 1, r = 56 + u * 280; return <g key={i} fill="none" stroke={R} strokeWidth={13 * (1 - u) + 2} opacity={Math.min(1, u * 6) * (1 - u)} strokeLinecap="round">{[-1, 1].map((s) => <path key={s} d={`M${TX + s * r * 0.82} ${316 - r * 0.57}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${TX + s * r * 0.82} ${316 + r * 0.57}`} stroke={K} />)}</g>; })}
      {/* pantai + rumah */}
      <path d="M1000 860C1140 790 1320 776 1500 776C1680 770 1820 790 1920 780V1080H960Z" fill="#dcb877" stroke={K} strokeWidth={5} /><path d="M1100 850C1240 806 1400 800 1560 802M1300 880C1500 850 1700 846 1900 850" stroke="#a8803f" strokeWidth={5} fill="none" strokeLinecap="round" />
      {[[1640, 790, 1], [1780, 800, 1.15]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} stroke={K} strokeWidth={4} strokeLinejoin="round"><path d="M-52 0V-54H52V0Z" fill={C} /><path d="M-78 -50C-50 -62 -20 -90 0 -100C20 -90 50 -62 78 -50Z" fill={i ? IL : '#7a4a2c'} /><path d="M-14 0V-36H14V0Z" fill={K} /></g>)}
      <g transform={`translate(1840 790) rotate(${wave(t, 2) * 3})`} stroke={K} strokeWidth={4}><path d="M-9 0C-14 -90 20 -120 -10 -210L8 -214C36 -120 4 -90 12 0Z" fill="#7a4a2c" />{[[-60, -210, 84], [30, -250, 92], [66, -190, 66]].map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={26} fill="#4f7a55" />)}</g>
      {/* menara */}
      <g stroke={K} strokeWidth={5} strokeLinejoin="round"><path d={`M${TX - 76} 800L${TX - 20} 390H${TX + 20}L${TX + 76} 800`} fill="none" stroke={K} strokeWidth={26} /><path d={`M${TX - 76} 800L${TX - 20} 390H${TX + 20}L${TX + 76} 800`} fill="none" stroke={C} strokeWidth={14} />{[[460, 29], [560, 43], [660, 57], [750, 69]].map(([y, w], i) => <g key={i}><path d={`M${TX - w} ${y}H${TX + w}`} stroke={K} strokeWidth={20} /><path d={`M${TX - w} ${y}H${TX + w}`} stroke={i % 2 ? R : C} strokeWidth={10} /></g>)}<path d={`M${TX - 29} 460L${TX + 43} 560M${TX + 29} 460L${TX - 43} 560M${TX - 43} 560L${TX + 57} 660M${TX + 43} 560L${TX - 57} 660`} strokeWidth={6} />
        <path d={`M${TX - 90} 390H${TX + 90}L${TX + 70} 366H${TX - 70}Z`} fill="#7a4a2c" />{[-1, 1].map((s) => <g key={s} transform={`translate(${TX} 316) scale(${s * (1 + 0.03 * wave(t, 12))} 1)`}><path d="M12 -17H34L96 -56V56L34 17H12Z" fill={s > 0 ? '#e8d7a8' : '#d9c48c'} /><ellipse cx={96} rx={15} ry={56} fill={K} /></g>)}<rect x={TX - 16} y={286} width={32} height={82} fill={IL} /><path d={`M${TX - 60} 262C${TX - 30} 250 ${TX - 10} 232 ${TX} 214C${TX + 10} 232 ${TX + 30} 250 ${TX + 60} 262Z`} fill={R} /></g>
      {/* ombak */}
      <Wave t={t} x={820} y={620} s={0.62} p={0.35} k={1} /><Wave t={t} x={430} y={500} s={1.25} p={0} k={1} />
      {DROP.map((d, i) => { const u = (d.p + t * d.k) % 1, x = 300 + d.x * 900 + u * 160 * d.v, y = 360 - 200 * d.v * 4 * u * (1 - u) * 0.6 + u * 260; return <circle key={i} cx={x} cy={y} r={d.r * Math.sin(Math.PI * u)} fill={C} stroke={K} strokeWidth={3} />; })}
      {/* laut depan */}
      {[[900, 26, 5, 1, IL], [960, 30, 4, -1, IN], [1024, 28, 3, 1, IL]].map(([y, a, k, d, c], j) => { let p = `M0 1090`; for (let x = 0; x <= W; x += 16) { const q = ((x / W) * (k as number) + (d as number) * t * 2 + j * 0.3), s = Math.abs(Math.sin(Math.PI * q)); p += `L${x} ${((y as number) - (a as number) * (1 - s) * 1.6).toFixed(1)}`; } return <g key={j}><path d={p + `L${W} 1090Z`} fill={c as string} stroke={K} strokeWidth={5} strokeLinejoin="round" /><path d={p.replace('M0 1090', 'M0 ' + y).replace(/L([\d.]+) ([\d.]+)/g, (_, a1, b1) => `L${a1} ${(+b1 + 20).toFixed(1)}`)} fill="none" stroke={C} strokeWidth={5} opacity={0.85} /></g>; })}
      <rect width={W} height={H} fill="url(#gn)" />
    </svg></AbsoluteFill>
  );
};
