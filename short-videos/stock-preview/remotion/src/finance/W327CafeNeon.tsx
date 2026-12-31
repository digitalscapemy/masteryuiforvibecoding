import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan neon cawan kopi di dinding bata basah: berkelip, padam sebahagian demi sebahagian, gelap, kemudian menyala semula. */
const r = mulberry32(327);
const BR = Array.from({length: 17}, (_, y) => Array.from({length: 13}, (_, x) => ({x: x * 160 - (y % 2) * 80 - 40, y: y * 66, c: ['#2b2140', '#332649', '#251c39', '#3b2a4f'][Math.floor(r() * 4)]}))).flat();
const RAIN = Array.from({length: 90}, () => ({x: r() * (W + 200), p: r(), k: 2 + Math.floor(r() * 3), l: 40 + r() * 70, o: 0.12 + r() * 0.25}));
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
/** nyala tiub: hidup, berkelip sebelum padam pada fasa a, hidup semula pada fasa b */
const lit = (t: number, a: number, b: number) => { const fl = (c: number) => (Math.abs(t - c) < 0.045 ? 0.5 + 0.5 * Math.sin((t - c) * TAU * 90) * Math.cos((t - c) * TAU * 37) : 1); if (t < a) return 0.94 + 0.06 * wave(t, 20); if (t < b) return Math.max(0, 1 - ss((t - a) / 0.025)) * fl(a); return ss((t - b) / 0.03) * fl(b + 0.02) * (0.94 + 0.06 * wave(t, 20)); };
const Tube: React.FC<{d: string; c: string; h: string; l: number; w?: number}> = ({d, c, h, l, w = 13}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#0a0714" strokeWidth={w + 5} opacity={0.6} transform="translate(9 12)" /><path d={d} stroke="#4c4560" strokeWidth={w} /><path d={d} stroke={c} strokeWidth={w * 5} opacity={l * 0.13} /><path d={d} stroke={c} strokeWidth={w * 3} opacity={l * 0.2} /><path d={d} stroke={c} strokeWidth={w * 1.35} opacity={l} /><path d={d} stroke={h} strokeWidth={w * 0.5} opacity={l} /></g>;
export const W327CafeNeon: React.FC = () => {
  const t = useT(), cup = lit(t, 0.42, 0.74), s1 = lit(t, 0.2, 0.82), s2 = lit(t, 0.27, 0.86), s3 = lit(t, 0.34, 0.9), sc = lit(t, 0.52, 0.7), all = (cup * 2 + s1 + s2 + s3 + sc) / 6;
  const X = 620, st = (i: number) => { const x = X - 110 + i * 110; const k = 16 * wave(t, 2, i * 0.2); return `M${x} 330C${x - 50 + k} 280 ${x + 50 + k} 240 ${x} 190C${x - 34 - k} 156 ${x + 20 - k} 126 ${x + 6} 100`; };
  return (
    <AbsoluteFill style={{background: '#1a1229'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="p327"><stop offset="0" stopColor="#ff4f9a" stopOpacity=".62" /><stop offset=".5" stopColor="#c43f9c" stopOpacity=".22" /><stop offset="1" stopColor="#c43f9c" stopOpacity="0" /></radialGradient><radialGradient id="c327"><stop offset="0" stopColor="#4fe9ff" stopOpacity=".42" /><stop offset="1" stopColor="#4fe9ff" stopOpacity="0" /></radialGradient><linearGradient id="d327" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0d0818" stopOpacity="0" /><stop offset="1" stopColor="#0d0818" stopOpacity=".72" /></linearGradient><linearGradient id="g327" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1430" /><stop offset="1" stopColor="#0a0714" /></linearGradient></defs>
      <rect width={W} height={H} fill="#150f22" />{BR.map((b, i) => <g key={i}><rect x={b.x} y={b.y} width={152} height={58} rx={4} fill={b.c} /><path d={`M${b.x + 3} ${b.y + 2}h146`} stroke="#6a5684" strokeWidth={3} opacity={0.4} /></g>)}
      <ellipse cx={X} cy={560} rx={900} ry={640} fill="url(#p327)" opacity={cup} /><ellipse cx={X} cy={220} rx={560} ry={380} fill="url(#c327)" opacity={(s1 + s2 + s3) / 3} /><rect width={W} height={H} fill="url(#d327)" />
      {/* rangka */}
      <g stroke="#0c0816" strokeWidth={12} opacity={0.85}><path d={`M${X - 330} 440V820M${X + 420} 440V820`} /></g>{[[X - 330, 440], [X - 330, 820], [X + 420, 440], [X + 420, 820]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={12} fill="#5b5074" />)}
      <Tube d={st(0)} c="#35dcff" h="#eaffff" l={s1} /><Tube d={st(1)} c="#35dcff" h="#eaffff" l={s2} /><Tube d={st(2)} c="#35dcff" h="#eaffff" l={s3} />
      <Tube d={`M${X - 250} 400H${X + 250}C${X + 250} 560 ${X + 190} 700 ${X + 90} 710H${X - 90}C${X - 190} 700 ${X - 250} 560 ${X - 250} 400Z`} c="#ff3f8e" h="#ffe6f1" l={cup} w={16} /><Tube d={`M${X + 246} 440C${X + 400} 420 ${X + 390} 620 ${X + 196} 622`} c="#ff3f8e" h="#ffe6f1" l={cup} w={16} /><Tube d={`M${X - 180} 470C${X - 176} 540 ${X - 150} 610 ${X - 110} 640`} c="#ff9fc6" h="#fff" l={cup} w={9} />
      <Tube d={`M${X - 340} 770C${X - 200} 830 ${X + 200} 830 ${X + 340} 770`} c="#ffb52e" h="#fff6d8" l={sc} />
      {/* kabel dan suis */}
      <path d={`M${X + 420} 640C${X + 560} 700 ${X + 560} 860 ${X + 700} 900`} stroke="#0c0816" strokeWidth={11} fill="none" /><rect x={X + 680} y={870} width={80} height={96} rx={10} fill="#2a2140" stroke="#5b5074" strokeWidth={4} /><circle cx={X + 720} cy={900} r={8} fill={all > 0.4 ? '#6dffb0' : '#ff3a44'} />
      {/* kaki lima basah */}
      <rect y={985} width={W} height={95} fill="url(#g327)" /><path d="M0 985H1920" stroke="#5b4a78" strokeWidth={4} opacity={0.7} /><ellipse cx={X} cy={1036} rx={430} ry={26} fill="#ff3f8e" opacity={0.4 * cup} /><ellipse cx={X} cy={1042} rx={300} ry={12} fill="#ffb52e" opacity={0.45 * sc} />
      {Array.from({length: 26}, (_, i) => { const q = (t * 6 + i * 0.381) % 1; return <ellipse key={i} cx={(i * 397) % W} cy={1000 + ((i * 53) % 70)} rx={q * 34} ry={q * 7} fill="none" stroke="#c9b8f0" strokeWidth={2} opacity={(1 - q) * 0.5} />; })}
      {RAIN.map((d, i) => { const q = (t * d.k * 2 + d.p) % 1, y = -120 + q * 1240; return <path key={i} d={`M${d.x - q * 120} ${y}l-7 ${d.l}`} stroke="#d5c8ff" strokeWidth={2.4} opacity={d.o} strokeLinecap="round" />; })}
    </svg></AbsoluteFill>
  );
};
