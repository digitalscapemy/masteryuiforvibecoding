import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pelan teknikal pokok ubi kentang: ubi membesar pada stolon, garis imbas dan dimensi bergerak. */
const CX = 700, GY = 470;
const TUB = [{x: -330, y: 190, r: 92, a: -14, p: 0}, {x: -120, y: 300, r: 118, a: 10, p: 0.16}, {x: 130, y: 240, r: 100, a: -22, p: 0.32}, {x: 345, y: 160, r: 82, a: 18, p: 0.5}, {x: 330, y: 380, r: 74, a: 4, p: 0.66}, {x: -350, y: 420, r: 70, a: 26, p: 0.82}];
const blob = (r: number, k: number) => { const n = 40; return 'M' + Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = r * (1 + 0.05 * Math.sin(3 * a + k) + 0.035 * Math.sin(2 * a + k * 2)); return `${(Math.cos(a) * q * 1.28).toFixed(1)} ${(Math.sin(a) * q * 0.86).toFixed(1)}`; }).join('L') + 'Z'; };
const LEAVES = (() => { const o: {x: number; y: number; a: number; s: number; p: number}[] = []; [[0, 0, -90], [-26, -30, -128], [26, -34, -52], [-14, -10, -160], [14, -14, -22]].forEach(([sx, sy, a0], j) => { const L = j ? 250 : 330; for (let k = 1; k <= 5; k++) { const d = (L * k) / 5, x = sx + Math.cos((a0 * Math.PI) / 180) * d, y = sy + Math.sin((a0 * Math.PI) / 180) * d; if (k === 5) o.push({x, y, a: a0, s: 1.15, p: j * 0.2}); else o.push({x, y, a: a0 - 62, s: 0.6 + k * 0.08, p: j * 0.2 + k * 0.05}, {x, y, a: a0 + 62, s: 0.6 + k * 0.08, p: j * 0.2 + k * 0.07}); } }); return o; })();
const STEM = [[0, 0, -90, 330], [-26, -30, -128, 250], [26, -34, -52, 250], [-14, -10, -160, 250], [14, -14, -22, 250]];
const roots = (() => { const r = mulberry32(9); return Array.from({length: 22}, (_, i) => { const x = (i - 11) * 34 + r() * 20; return `M${(i - 11) * 4} 20C${x * 0.4} ${80 + r() * 60} ${x} ${110 + r() * 90} ${x * 1.25} ${230 + r() * 270}`; }); })();
const C = '#dff1ff';

export const F154PotatoBlueprint: React.FC = () => {
  const t = useT(), scan = 0.5 - 0.5 * Math.cos(TAU * t), sy = GY + 30 + scan * 510;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <radialGradient id="bg" cx="0.38" cy="0.5" r="0.9"><stop offset="0" stopColor="#1f67b5" /><stop offset="0.6" stopColor="#124a8e" /><stop offset="1" stopColor="#0a2f63" /></radialGradient>
          <pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#9fd0ff" strokeWidth="1" opacity="0.16" /></pattern>
          <pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#c6e4ff" strokeWidth="2" opacity="0.22" /></pattern>
          <pattern id="ht" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V13" stroke={C} strokeWidth="2.4" opacity="0.55" /></pattern>
          <linearGradient id="sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7ff0ff" stopOpacity="0" /><stop offset="1" stopColor="#7ff0ff" stopOpacity="0.3" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={C} strokeWidth={3} opacity={0.7} /><rect x={54} y={54} width={W - 108} height={H - 108} fill="none" stroke={C} strokeWidth={1.2} opacity={0.6} />
        <path d={`M120 ${GY}H1290`} stroke={C} strokeWidth={5} />
        {Array.from({length: 58}, (_, i) => <path key={i} d={`M${130 + i * 20} ${GY + 4}l-16 20`} stroke={C} strokeWidth={2} opacity={0.6} />)}
        <path d={`M${CX} 80V1010`} stroke={C} strokeWidth={2} strokeDasharray="34 10 6 10" strokeDashoffset={-t * 60 * 4} opacity={0.6} />
        <g transform={`translate(${CX} ${GY})`} fill="none" stroke={C}>
          {roots.map((d, i) => <path key={i} d={d} strokeWidth={1.8} opacity={0.55} strokeDasharray="16 9" strokeDashoffset={-t * 25 * 8} />)}
          {STEM.map(([x, y, a, l], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.2) * 1.2})`}><path d={`M0 -5L${l} -2M0 5L${l} 2`} strokeWidth={3} /></g>)}
          {LEAVES.map((l, i) => (
            <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a + wave(t, 2, l.p) * 5}) scale(${l.s})`}>
              <path d="M0 0C24 -38 78 -40 112 0C78 40 24 38 0 0Z" fill="#17559f" strokeWidth={3} /><path d="M0 0H100M26 0L44 -20M26 0L44 20M54 0L72 -17M54 0L72 17" strokeWidth={1.6} opacity={0.8} />
            </g>
          ))}
          {TUB.map((b, i) => {
            const s = 0.34 + 0.66 * (0.5 - 0.5 * Math.cos(TAU * (t + b.p)));
            const hot = Math.exp(-(((GY + b.y - sy) / 90) ** 2));
            return (
              <g key={i}>
                <path d={`M0 ${20 + i * 3}C${b.x * 0.3} ${40 + b.y * 0.1} ${b.x * 0.7} ${b.y * 0.5} ${b.x} ${b.y}`} strokeWidth={5} />
                <g transform={`translate(${b.x} ${b.y})`}>
                  <path d={blob(b.r * 1.02, i)} transform={`rotate(${b.a})`} strokeWidth={1.6} strokeDasharray="8 8" opacity={0.55} />
                  <g transform={`rotate(${b.a}) scale(${s})`}>
                    <path d={blob(b.r, i)} fill="#134b92" /><path d={blob(b.r, i)} fill="url(#ht)" stroke={C} strokeWidth={4 / s} />
                    <path d={blob(b.r * 0.86, i)} fill="#1a5dab" fillOpacity={0.75} stroke={C} strokeWidth={1.6 / s} />
                    <path d={blob(b.r, i)} fill="#8ff4ff" opacity={hot * 0.45} stroke="none" />
                    {[[-0.5, -0.2], [0.3, -0.3], [0.6, 0.2], [-0.1, 0.35]].map(([u, v], k) => <path key={k} transform={`rotate(${k * 67 + i * 31} ${u * b.r} ${v * b.r})`} d={`M${u * b.r - 5} ${v * b.r}h10m-14 6h18`} strokeWidth={3 / s} />)}
                  </g>
                  <g opacity={0.9} strokeWidth={2}>
                    <path d={`M${-b.r * 1.28 * s} ${b.r * 1.12}H${b.r * 1.28 * s}M${-b.r * 1.28 * s} ${b.r * 1.12 - 11}v22M${b.r * 1.28 * s} ${b.r * 1.12 - 11}v22`} />
                    <circle cx={b.r * 1.28 * s} cy={b.r * 1.12} r={4.5} fill={C} /><circle cx={-b.r * 1.28 * s} cy={b.r * 1.12} r={4.5} fill={C} />
                  </g>
                </g>
              </g>
            );
          })}
        </g>
        <rect x={120} y={sy - 90} width={1170} height={90} fill="url(#sc)" /><path d={`M120 ${sy}H1290`} stroke="#9ff5ff" strokeWidth={3} />
        <path d="M1300 500H1330M1300 990H1330M1315 500V990" stroke={C} strokeWidth={2.4} opacity={0.8} />
        {Array.from({length: 24}, (_, i) => <path key={i} d={`M1315 ${500 + i * 20.4}h${i % 4 ? -8 : -16}`} stroke={C} strokeWidth={2} opacity={0.8} />)}
        <path d={`M1342 ${sy}l26 -15v30Z`} fill="#9ff5ff" />
        <g transform="translate(1690 890)" fill="none" stroke={C}>
          <circle r={104} strokeWidth={2.4} opacity={0.75} /><circle r={84} strokeWidth={1.2} opacity={0.6} strokeDasharray="6 7.2" />
          <g transform={`rotate(${t * 360})`}><path d="M0 0L98 0" strokeWidth={3} stroke="#9ff5ff" /><path d="M0 0L98 0A98 98 0 0 0 69.3 -69.3Z" fill="#9ff5ff" opacity={0.25} stroke="none" /></g>
          <path d="M-120 0H120M0 -120V120" strokeWidth={1.4} opacity={0.7} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
