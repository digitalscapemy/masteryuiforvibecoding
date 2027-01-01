// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** pelembap udara pintar | wap berpusar keluar, cincin sentuh berputar | meja | depan | titik halftone | ungu, kelabu | kanan */
export const U0417HumidifierTouch: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e6e1f0'); g.addColorStop(1, '#bfb5d6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const src = A(9, (i) => { const k = fr(i / 9 + t * 2), y = 560 - k * 620, x = 640 + Math.sin(TAU * (k * 1.1 + t) + i * 0.3) * 190 * k + 240 * k * k; return [x, y, 46 + 210 * k, Math.sin(Math.PI * Math.pow(k, 0.7)) * 1.15]; });
    c.fillStyle = '#ffffff';
    for (let j = 0; j < 58; j++) for (let i = 0; i < 96; i++) { const x = i * 20 + (j % 2) * 10, y = j * 19 * 0.95; if (y > 640) break; let v = 0; for (const [sx, sy, r, a] of src) { const d = ((x - sx) ** 2 + (y - sy) ** 2) / (r * r); if (d < 4) v += a * Math.exp(-d * 1.6); } v = Math.min(1, v); if (v > 0.06) { c.beginPath(); c.arc(x, y, 11.5 * Math.sqrt(v), 0, TAU); c.fill(); } }
    c.fillStyle = '#7c6aa8'; for (let j = 0; j < 12; j++) for (let i = 0; i < 97; i++) { const r = 9 * (j + 1) / 12; c.beginPath(); c.arc(i * 20 + (j % 2) * 10, 850 + j * 20, r, 0, TAU); c.fill(); }
  });
  return (
    <AbsoluteFill style={{background: '#d9d3e6'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="b" h c="#f4f1fa,#cfc6e2,#8d7fb3" /><LG id="k" h c="#5d4c8c,#3b2c66" /><pattern id="h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="7" cy="7" r="3.2" fill="#5d4c8c" /></pattern><LG id="fm" h c="#000,#000,#fff" /><mask id="m"><rect x={440} y={540} width={420} height={460} fill="url(#fm)" /></mask></defs>
        <ellipse cx={680} cy={960} rx={330} ry={34} fill="#3b2c66" opacity={0.45} />
        <path d="M470 640Q470 560 560 556H720Q810 560 810 640L836 900Q840 960 780 962H500Q440 960 444 900Z" fill="url(#b)" /><path d="M470 640Q470 560 560 556H720Q810 560 810 640L836 900Q840 960 780 962H500Q440 960 444 900Z" fill="url(#h)" mask="url(#m)" opacity={0.55} />
        <ellipse cx={640} cy={568} rx={96} ry={20} fill="url(#k)" /><ellipse cx={640} cy={566} rx={58} ry={10} fill="#1f1540" />
        <circle cx={640} cy={780} r={104} fill="#3b2c66" /><circle cx={640} cy={780} r={82} fill="none" stroke="#5d4c8c" strokeWidth={14} /><circle cx={640} cy={780} r={82} fill="none" stroke="#ffb8e0" strokeWidth={14} strokeLinecap="round" strokeDasharray={`${257 + 200 * wave(t, 1)} 600`} transform={`rotate(${-90 + 360 * t} 640 780)`} /><path d="M640 738C664 768 672 780 672 794A32 32 0 0 1 608 794C608 780 616 768 640 738Z" fill="#fff" />
      </svg>
    </AbsoluteFill>
  );
};
