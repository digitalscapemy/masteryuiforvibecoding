import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Kanvas tenunan twill: 30 baris benang ditenun setiap gelung, skoci meluncur kiri kanan, kain bergerak ke bawah satu ulangan. */
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const ST = 32, CO = ['#1b2f5c', '#1f5a46', '#b5322c', '#f0e6cf', '#132040'];
const SQ = A(ST, (q) => { const i = Math.max(0, q - 2); return (i < 9 ? 0 : i < 10 ? 2 : i < 11 ? 4 : i < 18 ? 1 : i < 19 ? 4 : i < 20 ? 3 : i < 21 ? 4 : i < 28 ? 1 : i < 29 ? 4 : 2); });

export const P0164TartanLoom: React.FC = () => {
  const t = useT();
  const S = 18, y0 = 380, n = Math.floor(t * ST), f = t * ST - n, sx = lp(-260, 2180, n % 2 ? 1 - f : f), bt = pulse(f, 0.97, 0.12);
  return (
    <AbsoluteFill style={{background: '#16264a'}}>
      <Cv d={(c) => {
        c.fillStyle = '#4a2f1c'; c.fillRect(0, 0, W, H); const g = c.createLinearGradient(0, 0, 0, y0); g.addColorStop(0, '#2c1a0e'); g.addColorStop(1, '#8a5f3c'); c.fillStyle = g; c.fillRect(0, 0, W, y0);
        const nc = Math.ceil(W / S) + 1; for (let i = 0; i < nc; i++) { const x = i * S, up = (i + n) % 2 ? -1 : 1, yy = 150 + up * 16 * Math.sin(Math.PI * f); c.strokeStyle = '#00000055'; c.lineWidth = 12; c.beginPath(); c.moveTo(x + 12, -10); c.lineTo(x + 12, y0); c.stroke(); c.strokeStyle = CO[SQ[i % ST]]; c.lineWidth = 10; c.beginPath(); c.moveTo(x + 9, -10); c.lineTo(x + 9, yy); c.lineTo(x + 9, y0 + 4); c.stroke(); c.strokeStyle = '#ffffff30'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 6, -10); c.lineTo(x + 6, y0); c.stroke(); }
        for (let k = -1; k < 42; k++) { const row = n - k - 1, y = y0 + (k + f) * S; if (k < 0) continue; const w = CO[SQ[((row % ST) + ST) % ST]]; for (let i = 0; i < nc; i++) { const top = ((i + row) % 4 + 4) % 4 < 2; c.fillStyle = top ? CO[SQ[i % ST]] : w; c.fillRect(i * S, y, S, S + 0.5); c.fillStyle = top ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.16)'; if (top) c.fillRect(i * S + 3, y + 1, 4, S - 2); else c.fillRect(i * S + 1, y + S - 6, S - 2, 4); c.fillStyle = 'rgba(0,0,0,0.13)'; c.fillRect(i * S, y, 1.5, S); } }
        c.fillStyle = CO[SQ[n % ST]]; const a = n % 2 ? sx : 0, b = n % 2 ? W : sx; c.fillRect(a, y0 - 12 + 12 * f, Math.max(0, b - a), 12);
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="w" c={['#d9a06a', '#a86c3c', '#7a4a26']} /><LG id="s" c={['#f0c48a', '#c98a4c', '#8a5a2c']} /><LG id="sh" c={['#00000000', '#0000006b']} /></defs><path d="M-10 130H1930V172H-10Z" fill="url(#w)" /><path d="M-10 130H1930V138H-10Z" fill="#f0c48a" /><g transform={`translate(0 ${-70 + 70 * bt})`}><path d="M-10 236H1930V290H-10Z" fill="url(#w)" /><path d="M-10 236H1930V246H-10Z" fill="#f0c48a" />{A(54, (i) => <path key={i} d={`M${18 + i * 36} 290V330`} stroke="#c9d3da" strokeWidth={4} />)}</g><g transform={`translate(${sx} ${y0 - 22})`}><path d="M-170 0Q-90 -34 0 -34T170 0Q90 34 0 34T-170 0Z" fill="url(#s)" /><path d="M-80 0Q0 -22 80 0Q0 22 -80 0Z" fill="#5f3a1c" /><path d="M-60 0Q0 -15 60 0Q0 15 -60 0Z" fill={CO[SQ[n % ST]]} /><path d="M-130 -8Q-60 -26 0 -26" stroke="#fff3d6" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
        <rect y={760} width={W} height={320} fill="url(#sh)" opacity={0.7} /><ellipse cx={1550} cy={944} rx={130} ry={24} fill="#000" opacity={0.4} /><Ball x={1540} y={830} r={118} a={0.5 + 0.25 * wave(t, 1)} dir={0.3} /><g transform="translate(1290 920) rotate(-24)"><path d="M-130 -8Q-118 -30 -104 -30V30Q-118 30 -130 8Z" fill="#f0e6cf" /><path d="M-106 -12H60L110 0L60 12H-106Z" fill="#e0c08a" /><path d="M-106 -12H60L110 0H-106Z" fill="#fff3d6" /></g>
      </svg>
    </AbsoluteFill>
  );
};
