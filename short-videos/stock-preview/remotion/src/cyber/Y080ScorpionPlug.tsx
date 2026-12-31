import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const N: React.FC<{d: string; c: string; w?: number; o?: number}> = ({d, c, w = 9, o = 1}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} stroke={c} strokeWidth={w * 4.4} opacity={0.1} /><path d={d} stroke={c} strokeWidth={w * 2.3} opacity={0.22} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.36} /></g>;
/** Kala jengking neon berekor palam: sepit buka tutup, ekor melengkung menyengat ke bawah dengan arka elektrik, pasir bercahaya. */
export const Y080ScorpionPlug: React.FC = () => {
  const t = useT(), st = pulse(t, 0.3, 0.045) + pulse(t, 0.8, 0.045), hit = pulse(t, 0.31, 0.02) + pulse(t, 0.81, 0.02), V = '#b45cff', C = '#2ff0ff', P = '#ff4fb0', fl = 0.95 + 0.05 * wave(t, 17) * wave(t, 5), bx = 1180, by = 690 + 6 * wave(t, 2);
  const seg: number[][] = []; let x = bx + 250, y = by - 20, a = -0.35; for (let i = 0; i < 8; i++) { seg.push([x, y, 50 - i * 3.6]); a -= 0.36 + 0.13 * st + 0.02 * wave(t, 2, i * 0.1); const l = 86 - i * 2.4; x += Math.cos(a) * l * (1 + 0.1 * st); y += Math.sin(a) * l; } const [tx, ty] = [x, y], ta = (a * 180) / Math.PI - 30 - 16 * st;
  const claw = (s: number) => { const o = 13 + 13 * wave(t, 3, s * 0.18), X = bx - 520, Y = by + (s < 0 ? -150 : 60) + 10 * wave(t, 2, s * 0.2); return <g key={s}><N c={V} w={10} d={`M${bx - 190} ${by - 10}Q${bx - 300} ${by + s * 90 - 40} ${X + 90} ${Y + 10}`} /><g transform={`translate(${X + 80} ${Y + 8})`}><g transform={`rotate(${-o})`}><N c={C} d="M0 -8C-40 -86 -140 -100 -216 -46C-150 -52 -100 -34 -58 6" /></g><g transform={`rotate(${o})`}><N c={C} d="M0 8C-36 62 -120 74 -190 34C-140 30 -96 20 -58 -4" /></g><N c={V} d="M10 -34C-24 -40 -60 -20 -60 2C-58 30 -20 44 12 36Z" /></g></g>; };
  return (
    <AbsoluteFill style={{background: '#0b0620'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.6" cy="0.6" r="0.75"><stop offset="0" stopColor="#3a1670" /><stop offset="0.5" stopColor="#1a0b42" /><stop offset="1" stopColor="#080416" /></radialGradient><radialGradient id="g"><stop offset="0" stopColor={P} stopOpacity="0.8" /><stop offset="1" stopColor={P} stopOpacity="0" /></radialGradient><linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1160" /><stop offset="1" stopColor="#0b0620" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 337) % 1920} cy={(i * 89) % 560} r={1.4 + (i % 3)} fill={i % 4 ? '#d8c4ff' : C} opacity={0.35 + 0.35 * wave(t, 1 + (i % 3), i * 0.17)} />)}
        <path d="M0 800C260 720 520 790 860 770C1240 750 1500 800 1920 730V1080H0Z" fill="url(#sd)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M-20 ${810 + i * 32}` + Array.from({length: 25}, (_, k) => `L${k * 82} ${(808 + i * 33 - 26 * Math.sin(k * 0.27 + 0.4) + 7 * Math.sin(k * 0.9 + i + TAU * t)).toFixed(1)}`).join('')} stroke={i % 3 ? V : P} strokeWidth={3} fill="none" opacity={0.42 - i * 0.03} />)}
        <ellipse cx={bx} cy={by + 160} rx={480} ry={50} fill={V} opacity={0.16} />
        <g opacity={fl}>
          {[0, 1, 2, 3].map((i) => { const l = Math.max(0, wave(t, 4, i * 0.27)) * 18, X = bx - 120 + i * 84; return <g key={i}><N c={V} w={7} o={0.55} d={`M${X} ${by - 60}Q${X - 20 + i * 16} ${by - 150 - l} ${X - 60 + i * 44} ${by - 40 - l}`} /><N c={V} w={8} d={`M${X} ${by + 50}Q${X - 26 + i * 20} ${by - 50 - l} ${X - 70 + i * 52} ${by + 160 - l}`} /></g>; })}
          {claw(-1)}{claw(1)}
          <N c={C} w={10} d={`M${bx - 200} ${by}C${bx - 200} ${by - 80} ${bx - 60} ${by - 104} ${bx + 60} ${by - 98}C${bx + 190} ${by - 92} ${bx + 262} ${by - 60} ${bx + 262} ${by - 6}C${bx + 256} ${by + 60} ${bx + 120} ${by + 84} ${bx} ${by + 82}C${bx - 120} ${by + 80} ${bx - 200} ${by + 60} ${bx - 200} ${by}Z`} />
          {[-90, 0, 86, 166].map((q, i) => <N key={q} c={C} w={6} d={`M${bx + q} ${by - 94 + Math.abs(i - 1) * 6}Q${bx + q + 26} ${by - 6} ${bx + q} ${by + 78 - Math.abs(i - 1) * 6}`} />)}
          {[-1, 1].map((s) => <g key={s}><circle cx={bx - 156} cy={by - 8 + s * 24} r={26} fill="url(#g)" /><circle cx={bx - 156} cy={by - 8 + s * 24} r={9} fill="#fff" /></g>)}
          {seg.map(([X, Y, q], i) => <g key={i} fill="none"><circle cx={X} cy={Y} r={q} fill="#140a36" /><circle cx={X} cy={Y} r={q} stroke={i % 2 ? C : V} strokeWidth={34} opacity={0.1} /><circle cx={X} cy={Y} r={q} stroke={i % 2 ? C : V} strokeWidth={17} opacity={0.22} /><circle cx={X} cy={Y} r={q} stroke={i % 2 ? C : V} strokeWidth={8} /><circle cx={X} cy={Y} r={q} stroke="#fff" strokeWidth={2.8} /></g>)}
          <g transform={`translate(${tx} ${ty}) rotate(${ta})`}><circle r={150} cx={90} fill="url(#g)" opacity={0.3 + 0.7 * hit} /><path d="M-30 -36H24Q56 -36 56 0T24 36H-30Z" fill="#140a36" /><N c={P} w={9} d="M-30 -36H24Q56 -36 56 0T24 36H-30Z" /><N c={P} w={9} d="M58 -18H112M58 18H112" /></g>
          {hit > 0.06 && [0, 1, 2].map((i) => { const g = (ta * Math.PI) / 180 + (i - 1) * 0.5, L = 190 + 40 * wave(t, 30, i * 0.3); return <N key={i} c="#fff27a" w={6} o={hit} d={`M${tx + Math.cos(g) * 116} ${ty + Math.sin(g) * 116}L${tx + Math.cos(g + 0.16) * (116 + L * 0.3)} ${ty + Math.sin(g + 0.16) * (116 + L * 0.3)}L${tx + Math.cos(g - 0.12) * (116 + L * 0.55)} ${ty + Math.sin(g - 0.12) * (116 + L * 0.55)}L${tx + Math.cos(g + 0.05) * (116 + L)} ${ty + Math.sin(g + 0.05) * (116 + L)}`} />; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
