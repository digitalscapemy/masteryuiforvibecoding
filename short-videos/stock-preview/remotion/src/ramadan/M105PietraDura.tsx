import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Tatahan pietra dura makro: kepingan batu permata turun satu demi satu ke soket marmar, kemudian terangkat semula. */
type P = {d: string; x: number; y: number; a: number; s: number; c: number; o: number};
const PETAL = 'M0 6C-52 -30 -70 -120 -30 -186C-18 -204 -6 -196 0 -212C8 -196 22 -206 34 -184C72 -118 52 -30 0 6Z';
const LEAF = 'M0 0C-46 -30 -58 -104 -14 -176C-6 -188 2 -196 8 -206C44 -140 46 -48 0 0Z';
const BUD = 'M0 0C-30 -14 -34 -62 0 -96C34 -62 30 -14 0 0Z';
const CAL = 'M-26 4C-34 -20 -20 -44 0 -26C20 -44 34 -20 26 4C14 16 -14 16 -26 4Z';
const COLS = [['#e2592f', '#8f1f12', '#ffb27a'], ['#21459c', '#0b1c55', '#7fa6ee'], ['#1f8a63', '#0b4634', '#7fd9ac'], ['#e3a22e', '#94540f', '#ffe29a'], ['#7a3a86', '#3b1549', '#cf9be0']];
const PIECES: P[] = [];
const add = (d: string, x: number, y: number, a: number, s: number, c: number) => PIECES.push({d, x, y, a, s, c, o: 0});
const FX = 640, FY = 420;
for (let i = 0; i < 6; i++) add(PETAL, FX + Math.sin((i * Math.PI) / 3 + 0.52) * 44, FY - Math.cos((i * Math.PI) / 3 + 0.52) * 44, i * 60 + 30, 0.92, 3);
for (let i = 0; i < 6; i++) add(PETAL, FX + Math.sin((i * Math.PI) / 3) * 46, FY - Math.cos((i * Math.PI) / 3) * 46, i * 60, 1.12, 0);
for (let i = 0; i < 8; i++) add('M0 -12C-9 -24 -9 -40 0 -50C9 -40 9 -24 0 -12Z', FX, FY, i * 45, 1, 1);
add('M0 -15A15 15 0 1 1 -0.01 -15Z', FX, FY, 0, 1, 3);
for (const [x, y, a, s] of [[634, 700, -66, 1.0], [634, 790, 62, 1.05], [545, 906, -40, 0.95], [640, 1000, 68, 1.05], [268, 540, -84, 0.75], [300, 860, -112, 0.8], [1040, 712, 74, 0.75], [985, 762, -30, 0.7]] as number[][]) add(LEAF, x, y, a, s, 2);
for (const [x, y, a] of [[236, 470, -18], [1090, 566, 24], [180, 760, -46]] as number[][]) { add(BUD, x - 16, y - 6, a - 24, 0.95, 1); add(BUD, x + 16, y - 6, a + 24, 0.95, 1); add(BUD, x, y - 12, a, 1.15, 4); add(CAL, x, y + 6, a, 1, 2); }
PIECES.forEach((p, i) => { p.o = i / PIECES.length; });
const STEM = 'M640 480C650 640 600 780 640 1110M618 760C500 700 360 720 252 500M624 900C480 930 300 890 190 780M634 830C800 830 1020 800 1086 592';
const r = mulberry32(4);
const VEINS = Array.from({length: 16}, () => { let x = r() * W, y = -40; let d = `M${x} ${y}`; while (y < H + 60) { x += (r() - 0.32) * 230; y += 60 + r() * 120; d += `Q${x + (r() - 0.5) * 150} ${y - 60} ${x} ${y}`; } return {d, w: 1 + r() * 7, o: 0.06 + r() * 0.14}; });
const ss = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * k * (k * (6 * k - 15) + 10); };

export const M105PietraDura: React.FC = () => {
  const t = useT(), sx = -500 + ((t * 2) % 1) * 2900;
  return (
    <AbsoluteFill style={{background: '#efeae2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="mb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffdf8" /><stop offset="0.55" stopColor="#efebe4" /><stop offset="1" stopColor="#c6c0bb" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          {COLS.map((c, i) => <radialGradient key={i} id={`g${i}`} cx="0.38" cy="0.35" r="0.85"><stop offset="0" stopColor={c[2]} /><stop offset="0.35" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></radialGradient>)}
          <pattern id="tex" width="64" height="52" patternUnits="userSpaceOnUse"><path d="M0 12Q18 2 34 16T64 12M0 34Q20 46 36 32T64 38" fill="none" stroke="#fff" strokeWidth="2.4" opacity="0.26" /><path d="M0 24Q24 12 40 26T64 22" fill="none" stroke="#1a0820" strokeWidth="2" opacity="0.2" /></pattern>
          <clipPath id="all">{PIECES.map((p, i) => <path key={i} d={p.d} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(${p.s})`} />)}</clipPath>
          <radialGradient id="vg" cx="0.36" cy="0.4" r="0.9"><stop offset="0.45" stopColor="#3b2f3a" stopOpacity="0" /><stop offset="1" stopColor="#3b2f3a" stopOpacity="0.32" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#mb)" />
        {VEINS.map((v, i) => <path key={i} d={v.d} fill="none" stroke="#7f8492" strokeWidth={v.w} opacity={v.o} strokeLinecap="round" />)}
        {/* bingkai tatahan kanan */}
        <g transform="translate(1800 0)"><rect x={-4} width={70} height={H} fill="#2a2230" opacity={0.18} /><rect x={-8} width={66} height={H} fill="#21180f" /><rect x={-2} width={54} height={H} fill="#d9a33a" /><rect x={3} width={44} height={H} fill="#1b2f63" />{Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(25 ${i * 90 + 10})`}><path d="M0 -40L18 0L0 40L-18 0Z" fill="#f4ecdc" /><path d="M0 -26L11 0L0 26L-11 0Z" fill={i % 2 ? '#c8432a' : '#1f8a63'} /></g>)}</g>
        <path d={STEM} fill="none" stroke="#5d5560" strokeWidth={17} opacity={0.35} transform="translate(2 3)" /><path d={STEM} fill="none" stroke="#1d5c43" strokeWidth={13} strokeLinecap="round" /><path d={STEM} fill="none" stroke="#66b98d" strokeWidth={3} strokeLinecap="round" transform="translate(-3 -2)" />
        {PIECES.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(${p.s})`}><path d={p.d} fill="#b9b0aa" /><path d={p.d} fill="none" stroke="#6e6468" strokeWidth={5} /><path d={p.d} fill="none" stroke="#fff" strokeWidth={2} transform={`rotate(${-p.a}) translate(3 4) rotate(${p.a})`} opacity={0.6} /></g>)}
        {PIECES.map((p, i) => {
          const q = t - p.o * 0.34, up = 1 - ss((q - 0.03) / 0.11) + ss((q - 0.52) / 0.12), h = Math.min(1, up);
          const pop = Math.exp(-(((q - 0.14) / 0.012) ** 2)) * 0;
          const dx = (p.x - FX) * 0.1 * h, dy = (p.y - FY) * 0.08 * h - 46 * h;
          return (
            <g key={i}>
              {h > 0.01 && <path d={p.d} transform={`translate(${p.x + dx + 58 * h} ${p.y + dy + 100 * h}) rotate(${p.a + 10 * h}) scale(${p.s * (1 + 0.05 * h)})`} fill="#4a3d4a" opacity={0.1 + 0.16 * (1 - h * 0.5)} />}
              <g transform={`translate(${p.x + dx} ${p.y + dy}) rotate(${p.a + 10 * h}) scale(${p.s * (1 + 0.16 * h - pop)})`}>
                {h > 0.01 && <path d={p.d} transform={`rotate(${-p.a - 10 * h}) translate(4 ${9 * h}) rotate(${p.a + 10 * h})`} fill={COLS[p.c][1]} />}
                <path d={p.d} fill={`url(#g${p.c})`} /><path d={p.d} fill="url(#tex)" /><path d={p.d} fill="none" stroke={COLS[p.c][2]} strokeWidth={2.4} opacity={0.75} />
              </g>
            </g>
          );
        })}
        <g clipPath="url(#all)" opacity={0.6 * ss((t - 0.42) / 0.06) * (1 - ss((t - 0.56) / 0.05))}><rect x={-200 + ((t - 0.42) / 0.19) * 1700} y={0} width={260} height={H} fill="url(#gl)" transform="skewX(-14)" /></g>
        <rect x={sx} width={420} height={H} fill="url(#gl)" opacity={0.22} transform="skewX(-20)" /><rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
