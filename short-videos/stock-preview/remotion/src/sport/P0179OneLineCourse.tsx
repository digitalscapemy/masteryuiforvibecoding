import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Satu laluan tunggal (bukit, pokok, bendera, bola); cahaya hijau berlari sepanjang garis, garis asas nipis kekal. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const LINE = 'M-60 800C60 800 120 760 200 770C250 776 262 776 262 740L262 620C262 600 200 610 180 560C160 500 210 440 262 450C320 440 372 500 350 560C330 612 276 600 274 622L276 740C278 780 320 776 380 760C440 744 452 744 452 716L452 560C400 590 380 540 410 520C370 490 400 450 430 460C420 410 480 400 488 450C530 450 534 500 500 516C530 546 500 586 462 562L464 720C466 760 540 740 620 690C760 600 860 620 940 690C1010 750 1100 790 1200 780C1290 772 1330 772 1330 740L1330 330C1330 320 1338 318 1346 322C1420 352 1470 300 1560 336C1540 380 1548 410 1560 436C1480 410 1420 462 1344 430L1342 744C1342 790 1400 780 1440 770C1500 756 1520 716 1560 716C1620 716 1640 780 1600 808C1560 830 1510 800 1524 756C1536 712 1600 704 1640 740C1690 790 1780 800 1980 770';

export const P0179OneLineCourse: React.FC = () => {
  const t = useT();
  const o = -100 * t;
  return (
    <AbsoluteFill style={{background: '#f7f0e1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.4} r={0.9} c={['#fffaf0', '#f7efdf', '#e4d6ba']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(70, (i) => <path key={i} d={`M${(i * 331) % W} ${(i * 197) % H}l${20 + (i % 5) * 8} ${(i % 3) * 3 - 3}`} stroke="#b9a67f" strokeWidth={2} opacity={0.16} />)}<circle cx={980 + 6 * wave(t, 1)} cy={470} r={170} fill="#bfe3c4" opacity={0.75} /><path d={blob(4, 262, 530, 110, 100, 9, 0.2)} fill="#bfe3c4" opacity={0.7} transform={`translate(${5 * wave(t, 1, 0.2)} 0)`} /><path d={blob(7, 470, 490, 84, 92, 9, 0.2)} fill="#d9eecb" opacity={0.8} transform={`translate(${5 * wave(t, 1, 0.4)} 0)`} /><path d="M1100 800Q1400 740 1760 806Q1420 860 1100 800Z" fill="#bfe3c4" opacity={0.85} /><path d="M1346 332L1548 346L1552 424L1346 422Z" fill="#ff8f6a" opacity={0.55} />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={LINE} stroke="#1d2420" strokeWidth={8} /><path d={LINE} pathLength={100} stroke="#1f9a5c" strokeWidth={11} strokeDasharray="16 34" strokeDashoffset={o} /></g>{A(6, (i) => { const x = 1520 + (i % 3) * 30, y = 744 + Math.floor(i / 3) * 24; return <circle key={i} cx={x + 10} cy={y + 8} r={4.500} fill="#1d2420" />; })}{[0, 1, 2].map((i) => { const u = fr(t + i * 0.04), x = 500 + u * 1100 + i * 30, y = 300 - 120 * u + i * 26; return <path key={i} d={`M${x - 24} ${y - 9 * wave(t, 8, i * 0.3)}Q${x - 9} ${y - 10} ${x} ${y}Q${x + 9} ${y - 10} ${x + 24} ${y - 9 * wave(t, 8, i * 0.3)}`} stroke="#1d2420" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.min(1, 8 * u, 8 * (1 - u))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
