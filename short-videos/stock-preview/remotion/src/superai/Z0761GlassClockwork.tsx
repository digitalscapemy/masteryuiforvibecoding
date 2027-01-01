import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** minda dalam kotak kaca telus, gear kelihatan | gear putar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
const gear = (n: number, r: number, h: number) => { let d = ''; for (let i = 0; i < n; i++) for (const [k, q] of [[0, 0], [0.16, 1], [0.38, 1], [0.54, 0]]) { const a = ((i + k) / n) * TAU, m = r + q * h; d += `${d ? 'L' : 'M'}${(Math.cos(a) * m).toFixed(1)} ${(Math.sin(a) * m).toFixed(1)}`; } return d + 'Z'; };

const S0: React.FC = () => {
  const t = useT();
const GR = (x: number, y: number, n: number, r: number, h: number, c: string, d: number, k: number, ph = 0) => <g key={k} transform={`translate(${x} ${y}) rotate(${d * 360 / n * 16 * t + ph})`}><path d={gear(n, r, h)} fill={sh(c, -0.5)} transform={`rotate(${-(d * 360 / n * 16 * t + ph)}) translate(5 8) rotate(${d * 360 / n * 16 * t + ph})`} /><path d={gear(n, r, h)} fill={c} /><circle r={r * 0.8} fill={sh(c, -0.14)} /><circle r={r * 0.8} fill="none" stroke={sh(c, 0.35)} strokeWidth={3} />{N(n % 5 ? 6 : 5).map((i) => <circle key={i} cy={-r * 0.5} r={r * 0.17} fill="#2a1b4e" transform={`rotate(${i * (n % 5 ? 60 : 72)})`} />)}<circle r={r * 0.2} fill={sh(c, 0.5)} /><circle r={r * 0.08} fill="#2a1b4e" /></g>, X = 1260, Y = 470, D = 70;
return <>
  <Bg c={['#43307a', '#2a1b54', '#150c30']} r={[1260, 420, 1300]} /><Gl x={X} y={Y} r={620} c="#8f6bff" o={0.45} /><rect y={930} width={W} height={160} fill="#1a1038" /><Gl x={X} y={945} r={640} ry={70} c="#9f7bff" o={0.5} />
  <path d="M1010 800H1510L1560 960H960Z" fill="#3a2a68" /><path d="M1010 800H1510L1516 820H1004Z" fill="#7f66c9" /><path d="M960 960H1560V990H960Z" fill="#241648" />
  <g><path d={`M${X - 270 + D} ${Y - 310 - D}H${X + 270 + D}V${Y + 310 - D}H${X - 270 + D}Z`} fill="#b9a8ff" opacity={0.1} stroke="#cfc2ff" strokeWidth={4} /><path d={`M${X - 270} ${Y + 310}L${X - 270 + D} ${Y + 310 - D}H${X + 270 + D}L${X + 270} ${Y + 310}Z`} fill="#cfc2ff" opacity={0.25} /></g>
  <Gl x={X + 14} y={Y - 10} r={250 + 20 * wave(t, 2)} c="#ffcf7a" o={0.6} />{GR(X - 126, Y + 130, 24, 108, 16, '#d9a03f', 1, 0)}{GR(X + 76, Y + 150, 16, 70, 16, '#b98aff', -1, 1, 8)}{GR(X + 14, Y - 14, 12, 50, 15, '#ffd98a', 1, 2, 4)}{GR(X - 118, Y - 92, 20, 88, 16, '#7fd0ff', -1, 3, 3)}{GR(X + 130, Y - 114, 24, 108, 16, '#d9a03f', -1, 4, 5)}{GR(X - 20, Y - 224, 12, 50, 15, '#ff9ab8', 1, 5)}{GR(X + 182, Y + 92, 12, 50, 15, '#7fd0ff', 1, 6, 9)}
  <circle cx={X + 14} cy={Y - 14} r={24} fill="#fff6d8" /><Gl x={X + 14} y={Y - 14} r={90 + 12 * wave(t, 4)} c="#fff0b8" />{N(14).map((i) => { const u = mod(t * 2 + i / 14), a = i * 2.4, r = 30 + u * 230; return <circle key={i} cx={X + 14 + Math.cos(a) * r} cy={Y - 14 + Math.sin(a) * r * 1.05} r={5 * (1 - u) + 1.5} fill="#fff3c9" opacity={Math.sin(Math.PI * u)} />; })}
  <path d={`M${X - 270} ${Y - 310}H${X + 270}V${Y + 310}H${X - 270}Z`} fill="#ffffff" opacity={0.06} /><path d={`M${X + 270} ${Y - 310}L${X + 270 + D} ${Y - 310 - D}V${Y + 310 - D}L${X + 270} ${Y + 310}Z`} fill="#ffffff" opacity={0.1} /><path d={`M${X - 270} ${Y - 310}L${X - 270 + D} ${Y - 310 - D}H${X + 270 + D}L${X + 270} ${Y - 310}Z`} fill="#ffffff" opacity={0.2} />
  <g stroke="#efe8ff" strokeWidth={6} fill="none" strokeLinejoin="round"><path d={`M${X - 270} ${Y - 310}H${X + 270}V${Y + 310}H${X - 270}ZM${X - 270} ${Y - 310}L${X - 270 + D} ${Y - 310 - D}H${X + 270 + D}L${X + 270} ${Y - 310}M${X + 270 + D} ${Y - 310 - D}V${Y + 310 - D}L${X + 270} ${Y + 310}`} /></g>{(() => { const u = mod(t) * 1100 - 560; return <><defs><clipPath id="gb"><rect x={X - 267} y={Y - 307} width={534} height={614} /></clipPath></defs><g clipPath="url(#gb)"><path d={`M${X + u - 60} ${Y - 320}h70l-180 640h-70ZM${X + u + 40} ${Y - 320}h20l-180 640h-20Z`} fill="#fff" opacity={0.22} /></g></>; })()}<path d={`M${X - 240} ${Y - 270}V${Y - 60}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.7} />
</>;
};

export const Z0761GlassClockwork: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
