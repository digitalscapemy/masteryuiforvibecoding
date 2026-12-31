import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Ukiran dakwat: pianola dikawal gulungan berlubang; kekunci tertekan sendiri mengikut lubang, lubang merah menyelit. */
const INK = '#2b1a12', PAPER = '#efe0c2', RED = '#b8231f';
const N = 42, KX = 420, KW = 1080 / N, RL = 420, STEPS = 24;
const NOTES = (() => { const r = mulberry32(64), o: {k: number; s: number; l: number; bad: boolean}[] = []; for (let s = 0; s < STEPS; s++) { const b = Math.round(20 + 13 * Math.sin((s / STEPS) * 6.283) + 4 * Math.sin((s / STEPS) * 18.85)); o.push({k: b, s, l: 0.8, bad: s % 6 === 5}); if (s % 2 === 0) o.push({k: Math.min(N - 1, b + 5), s, l: 1.4, bad: false}); if (s % 4 === 0) o.push({k: Math.max(0, b - 11), s, l: 2.6, bad: false}); if (r() > 0.55) o.push({k: Math.floor(r() * N), s: s + 0.5, l: 0.6, bad: r() > 0.7}); } return o; })();
const hatch = (x: number, y: number, w: number, h: number, g: number, a: number) => { const d: string[] = []; for (let i = 0; i * g < w; i++) d.push(`M${x + i * g} ${y}q${a} ${h / 2} 0 ${h}`); return d.join(''); };
const hz = (x: number, y: number, w: number, h: number, g: number) => { const d: string[] = []; for (let j = 0; j * g < h; j++) d.push(`M${x} ${y + j * g}q${w / 2} ${j % 2 ? 3 : -3} ${w} 0`); return d.join(''); };
const WALLP = (() => { const d: string[] = []; for (let j = 0; j < 8; j++) for (let i = 0; i < 15; i++) { const x = i * 136 + (j % 2) * 68, y = j * 112 + 30; d.push(`M${x} ${y + 34}C${x - 34} ${y + 12} ${x - 26} ${y - 22} ${x} ${y - 34}C${x + 26} ${y - 22} ${x + 34} ${y + 12} ${x} ${y + 34}M${x} ${y + 24}V${y - 16}M${x} ${y + 6}l-14 -12M${x} ${y + 6}l14 -12`); } return d.join(''); })();

export const Y329PlayerPiano: React.FC = () => {
  const t = useT(), pos = t * STEPS, press = Array.from({length: N}, () => 0), bad = Array.from({length: N}, () => false);
  NOTES.forEach((n) => { const d = (((pos - n.s) % STEPS) + STEPS) % STEPS; const v = d < n.l ? Math.min(1, d * 6) : d < n.l + 0.25 ? 1 - (d - n.l) * 4 : 0; if (v > press[n.k]) { press[n.k] = v; bad[n.k] = n.bad; } });
  const RY = 200, RH = 290, unit = RH / 9;
  const L = {fill: 'none', stroke: INK, strokeWidth: 3, strokeLinecap: 'round' as const};
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="p" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#f8edd4" /><stop offset="1" stopColor="#dcc296" /></radialGradient><clipPath id="rl"><rect x={RL + 130} y={RY} width={820} height={RH} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#p)" /><path d={WALLP} {...L} strokeWidth={2} opacity={0.22} />
        <path d="M0 960H1920" {...L} strokeWidth={6} /><path d={hz(0, 972, 1920, 110, 13)} {...L} strokeWidth={2.4} opacity={0.6} /><path d="M220 1000H1700L1760 1060H160Z" fill={INK} opacity={0.35} />
        {/* badan */}
        <path d="M300 110H1620V960H300Z" fill={PAPER} stroke={INK} strokeWidth={7} /><path d={hatch(306, 116, 1310, 840, 9, 5)} {...L} strokeWidth={2} opacity={0.5} />
        <path d="M262 84H1658V126H262Z" fill={PAPER} stroke={INK} strokeWidth={6} /><path d={hz(270, 94, 1380, 30, 7)} {...L} strokeWidth={2} />
        {[[330, 150], [1500, 150]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={90} height={400} fill={PAPER} stroke={INK} strokeWidth={5} /><path d={`M${x + 45} ${y + 40}C${x + 90} ${y + 100} ${x} ${y + 160} ${x + 45} ${y + 210}C${x + 90} ${y + 260} ${x} ${y + 310} ${x + 45} ${y + 370}M${x + 45} ${y + 40}C${x} ${y + 100} ${x + 90} ${y + 160} ${x + 45} ${y + 210}C${x} ${y + 260} ${x + 90} ${y + 310} ${x + 45} ${y + 370}`} {...L} strokeWidth={4.5} />{[120, 210, 300].map((q) => <circle key={q} cx={x + 45} cy={y + q} r={10} fill={INK} />)}</g>)}
        {/* tempat lilin */}
        {[375, 1545].map((x, i) => <g key={x}><path d={`M${x} 430q0 44 ${i ? 50 : -50} 44q-14 0 -14 -18`} {...L} strokeWidth={6} /><path d={`M${x + (i ? 24 : -44)} 400h20v56h-20z`} fill="#fff7e2" stroke={INK} strokeWidth={4} /><path d={`M${x + (i ? 34 : -34)} ${396}q${-15 + 5 * wave(t, 4, i * 0.3)} -26 ${3 * wave(t, 5, i * 0.2)} -50q${15 + 5 * wave(t, 4, i * 0.3)} 26 ${-3 * wave(t, 5, i * 0.2)} 50Z`} fill="#f0b43c" stroke={INK} strokeWidth={3.5} /></g>)}
        {/* tetingkap gulungan */}
        <rect x={RL + 40} y={160} width={1000} height={370} rx={16} fill={INK} /><rect x={RL + 52} y={172} width={976} height={346} rx={10} fill="#4b2f20" /><path d={hatch(RL + 56, 174, 968, 342, 11, 0)} stroke={INK} strokeWidth={3} opacity={0.6} />
        <g clipPath="url(#rl)"><rect x={RL + 130} y={RY} width={820} height={RH} fill="#fbf2da" />
          {NOTES.map((n, i) => { let d = (((n.s - pos) % STEPS) + STEPS) % STEPS; if (d > STEPS - 6) d -= STEPS; const y = RY + RH * 0.55 - (d + n.l) * unit; return y > RY - 100 && y < RY + RH + 10 ? <rect key={i} x={RL + 146 + n.k * (788 / N)} y={y} width={12} height={n.l * unit - 4} rx={5} fill={n.bad ? RED : INK} /> : null; })}
          {Array.from({length: 11}, (_, i) => <g key={i}>{[RL + 138, RL + 942].map((x) => <circle key={x} cx={x} cy={RY - 30 + (((i + t * STEPS) % 11) * unit)} r={3.5} fill={INK} />)}</g>)}
          <path d={hz(RL + 130, RY, 820, 30, 6)} {...L} strokeWidth={2} opacity={0.6} /><path d={hz(RL + 130, RY + RH - 30, 820, 30, 6)} {...L} strokeWidth={2} opacity={0.6} /></g>
        {[RY - 18, RY + RH - 14].map((y, j) => <g key={y}><rect x={RL + 104} y={y} width={872} height={32} rx={14} fill="#c99a4c" stroke={INK} strokeWidth={5} /><path d={hz(RL + 112, y + 7, 856, 22, 6)} {...L} strokeWidth={2} />{[RL + 92, RL + 988].map((x) => <g key={x} transform={`translate(${x} ${y + 16}) rotate(${(j ? 1 : 1) * t * 360 * 4})`}><circle r={27} fill="#e2bd76" stroke={INK} strokeWidth={5} />{[0, 60, 120].map((a) => <path key={a} d="M-25 0H25" stroke={INK} strokeWidth={4} transform={`rotate(${a})`} />)}</g>)}</g>)}
        <rect x={RL + 122} y={RY + RH * 0.55 - 7} width={836} height={14} fill="#c99a4c" stroke={INK} strokeWidth={4} />
        {/* rak kekunci */}
        <path d="M350 590H1570L1640 780H280Z" fill={PAPER} stroke={INK} strokeWidth={6} /><path d={hz(356, 598, 1210, 24, 7)} {...L} strokeWidth={2} />
        {press.map((v, i) => { const x = KX + i * KW, y = 626 + v * 14; return <g key={i}><path d={`M${x} 622H${x + KW}L${960 + (x + KW - 960) * 1.07} ${y + 124}H${960 + (x - 960) * 1.07}Z`} fill={v > 0.15 ? (bad[i] ? '#e2655c' : '#ecd29a') : '#fffaf0'} stroke={INK} strokeWidth={3} /><path d={`M${960 + (x - 960) * 1.07} ${y + 124}h${KW * 1.07}v${18 - v * 10}h${-KW * 1.07}Z`} fill="#d8c09a" stroke={INK} strokeWidth={3} /></g>; })}
        {press.map((_, i) => { if (![0, 1, 3, 4, 5].includes(i % 7) || i === N - 1) return null; const x = KX + (i + 1) * KW, v = Math.max(press[i], press[i + 1]) * 0.35; return <path key={i} d={`M${x - 8} ${618 + v * 10}h16l${(x - 960) * 0.038 + 1} ${72}h-18Z`} fill={INK} stroke="#8b6a4e" strokeWidth={1.5} />; })}
        <path d="M280 780H1640V826H280Z" fill={PAPER} stroke={INK} strokeWidth={6} /><path d={hz(288, 790, 1344, 34, 7)} {...L} strokeWidth={2} />
        {[330, 1550].map((x) => <g key={x}><path d={`M${x - 20} 826h60l-12 40q22 40 -8 80l16 34h-52l16 -34q-30 -40 -8 -80Z`} fill="#c99a4c" stroke={INK} strokeWidth={5} /><path d={hz(x - 12, 872, 44, 70, 9)} {...L} strokeWidth={2} /></g>)}
        {/* pedal bergerak sendiri */}
        {[0, 1].map((i) => <g key={i} transform={`translate(${880 + i * 90} 920) rotate(${(i ? -1 : 1) * 9 * wave(t, 6)})`}><path d="M-28 -12H48L58 26H-38Z" fill="#c99a4c" stroke={INK} strokeWidth={5} /><path d={hz(-26, -4, 72, 28, 7)} {...L} strokeWidth={2} /></g>)}
        {/* not melayang */}
        {Array.from({length: 7}, (_, i) => { const k = (t * 2 + i / 7) % 1, left = i % 2, x = (left ? 170 : 1750) + 40 * Math.sin(k * 7 + i), y = 760 - k * 640; return <g key={i} transform={`translate(${x} ${y}) rotate(${14 * Math.sin(k * 8 + i)}) scale(${1.1 * Math.min(1, k * 6) * Math.min(1, (1 - k) * 6)})`} fill={i % 3 === 0 ? RED : INK}><ellipse rx={17} ry={12} transform="rotate(-22)" /><path d="M12 -4V-74h6V-4Z" /><path d="M15 -74q34 16 22 46q0 -20 -22 -26Z" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
