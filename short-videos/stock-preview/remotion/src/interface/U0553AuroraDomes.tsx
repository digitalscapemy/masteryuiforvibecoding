// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** kubah data di tundra kutub | aurora beralun, lampu kubah | Artik | depan | gradien cahaya | hijau, nila | atas */
export const U0553AuroraDomes: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#070b24'); g.addColorStop(0.5, '#12245a'); g.addColorStop(0.72, '#24567a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 190; i++) { const r = mulberry32(i + 5), x = r() * W, y = r() * 660; c.globalAlpha = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(TAU * (t * (1 + Math.floor(r() * 3)) + r()))); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 0.8 + r() * 1.8, 0, TAU); c.fill(); } c.globalAlpha = 1;
    c.globalCompositeOperation = 'lighter';
    for (let b = 0; b < 3; b++) for (let i = 0; i <= 240; i++) { const u = i / 240, x = u * W, y = [420, 330, 480][b] + [110, 90, 70][b] * Math.sin(TAU * (u * (1 + b * 0.5) + b * 0.3) + 0.9 * Math.sin(TAU * t + b)) + 34 * Math.sin(TAU * (u * 4 - t + b * 0.4)), h = [330, 260, 210][b] * (0.6 + 0.4 * Math.sin(TAU * (u * 3 + t + b * 0.3))), v = 0.5 + 0.5 * Math.sin(TAU * (u * 11 + t * (b % 2 ? 2 : -2) + b)), al = (0.1 + 0.16 * v) * Math.sin(Math.PI * Math.min(1, u * 1.1 + 0.03)) * [1, 0.75, 0.6][b]; const q = c.createLinearGradient(0, y - h, 0, y + 26); q.addColorStop(0, 'rgba(120,90,255,0)'); q.addColorStop(0.45, `rgba(60,210,190,${al * 0.55})`); q.addColorStop(0.9, `rgba(110,255,160,${al * 1.9})`); q.addColorStop(1, 'rgba(110,255,160,0)'); c.fillStyle = q; c.fillRect(x - 5, y - h, 10.5, h + 26); }
    c.globalCompositeOperation = 'source-over';
  });
  return (
    <AbsoluteFill style={{background: '#0c1538'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="dm" cx="0.4" cy="0.2" r="0.95" c="#eafcff,#8fd8e0,#3a7f9c,#1f4a6a" /><LG id="sn" c="#b9ecd9,#7fb6c9,#3b5f8a,#1c2f58" /><LG id="mt" c="#2f5578,#173056" /><RG id="lt" c="#ffe7a8cc,#ffe7a800" /></defs>
        <path d="M0 760L170 640L300 720L480 590L640 710L860 620L1040 730L1260 600L1450 720L1640 630L1920 740V860H0Z" fill="url(#mt)" /><path d="M480 590L430 630L480 650L520 625L560 655ZM1260 600L1214 632L1262 654L1300 630L1340 652ZM170 640L130 668L176 682L220 672Z" fill="#9fe0d4" opacity={0.7} /><path d="M0 800Q480 750 960 790T1920 770V1080H0Z" fill="url(#sn)" />
        {[[470, 850, 120], [1560, 845, 150], [760, 880, 190], [1180, 890, 250]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y + 14} rx={r * 1.25} ry={r * 0.16} fill="#14284e" opacity={0.5} /><path d={`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Q${x} ${y + r * 0.2} ${x - r} ${y}Z`} fill="url(#dm)" />{[0.33, 0.66].map((k) => <path key={k} d={`M${x - r * Math.cos(k * 1.57)} ${y - r * Math.sin(k * 1.57)}Q${x} ${y - r * Math.sin(k * 1.57) + r * 0.14} ${x + r * Math.cos(k * 1.57)} ${y - r * Math.sin(k * 1.57)}`} stroke="#1f4a6a" strokeWidth={3} fill="none" opacity={0.5} />)}{[-0.62, -0.22, 0.22, 0.62].map((k) => <path key={k} d={`M${x} ${y - r}Q${x + k * r * 1.2} ${y - r * 0.62} ${x + k * r} ${y + r * 0.09}`} stroke="#1f4a6a" strokeWidth={3} fill="none" opacity={0.5} />)}{A(7, (j) => <rect key={j} x={x - r * 0.8 + j * r * 0.24} y={y - r * 0.24 + 4 * Math.sin(j)} width={r * 0.15} height={r * 0.11} rx={4} fill="#ffe7a8" opacity={0.65 + 0.35 * wave(t, 2, j * 0.21 + i * 0.3)} />)}<path d={`M${x - r * 0.16} ${y + r * 0.1}V${y - r * 0.08}A${r * 0.16} ${r * 0.16} 0 0 1 ${x + r * 0.16} ${y - r * 0.08}V${y + r * 0.1}Z`} fill="#fff3cf" /><ellipse cx={x} cy={y + r * 0.24} rx={r * 0.9} ry={r * 0.16} fill="url(#lt)" opacity={0.75} /><path d={`M${x + r * 0.3} ${y - r * 0.94}V${y - r * 1.34}`} stroke="#8fd8e0" strokeWidth={5} /><circle cx={x + r * 0.3} cy={y - r * 1.36} r={7} fill="#ff7a6b" opacity={0.3 + 0.7 * Math.max(0, wave(t, 4, i * 0.25))} /></g>)}
        <path d="M470 862Q620 900 760 892M760 892Q980 930 1180 904M1180 904Q1400 900 1560 858" stroke="#5f8fb0" strokeWidth={13} fill="none" opacity={0.55} /><path d="M0 980Q500 930 1000 985T1920 960V1080H0Z" fill="#d3f2ec" opacity={0.28} />{A(40, (i) => { const r = mulberry32(i + 300), u = fr(r() + t * (1 + (i % 2))); return <circle key={i} cx={-40 + u * 2000} cy={700 + r() * 370 + 14 * Math.sin(u * 14 + i)} r={1.5 + r() * 3} fill="#fff" opacity={0.55} />; })}
      </svg>
    </AbsoluteFill>
  );
};
