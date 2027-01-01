import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** satu garis menjadi belon hati | garis mengalir tanpa putus | kertas | hadapan | line art | putih, merah | kiri */
const md = (v: number) => ((v % 1) + 1) % 1;
/** Lengkung licin melalui titik. */
const sp = (p: number[][], z = false) => { const n = p.length, q = (i: number) => z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const heart = (s: number) => `M0 ${s * 0.9}C${-s * 1.5} ${-s * 0.1} ${-s * 0.9} ${-s * 1.1} 0 ${-s * 0.4}C${s * 0.9} ${-s * 1.1} ${s * 1.5} ${-s * 0.1} 0 ${s * 0.9}Z`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const HP = sp([[-60, 880], [180, 860], [420, 910], [640, 850], [800, 760], [900, 830], [820, 900], [770, 800], [900, 700], [1030, 740], [1080, 800], [1180, 760], [1250, 660], [1290, 590], [1230, 480], [1060, 360], [1040, 220], [1150, 150], [1260, 200], [1306, 300], [1350, 200], [1470, 150], [1570, 230], [1550, 370], [1390, 490], [1320, 588], [1296, 640], [1330, 690], [1290, 730], [1260, 690], [1340, 660], [1390, 760], [1350, 880], [1450, 950], [1620, 880], [1800, 900], [1990, 860]]);

export const C0234OneLineHeart: React.FC = () => {
  const t = useT();
const bob = wave(t, 2) * 8;
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" a={[0, 0, 1, 1]} s={[[0, '#ffffff'], [1, '#f6f1ee']]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    <g transform={`translate(0 ${bob})`}>
      <g transform={`translate(1318 380) scale(${1 + wave(t, 2, 0.3) * 0.025})`}><path d="M-10 200C-100 90 -270 40 -262 -130C-250 -250 -80 -260 -8 -70C60 -260 250 -230 256 -100C250 50 70 90 -10 200Z" fill="#ee3a4c" opacity={0.92} /><path d="M-214 -110C-210 -170 -160 -196 -122 -180C-160 -168 -180 -140 -184 -96Q-200 -80 -214 -110Z" fill="#fff" opacity={0.55} /></g>
      <path d={HP} fill="none" stroke="#1f1b22" strokeOpacity={0.16} strokeWidth={6} strokeLinecap="round" /><path d={HP} pathLength={1000} fill="none" stroke="#1f1b22" strokeWidth={8} strokeLinecap="round" strokeDasharray="760 240" strokeDashoffset={-t * 1000} />
      <path d={HP} pathLength={1000} fill="none" stroke="#ee3a4c" strokeWidth={13} strokeLinecap="round" strokeDasharray="0.1 999.9" strokeDashoffset={-md(t + 0.76) * 1000} /></g>
    {[0, 1, 2, 3].map((i) => { const u = md(t + i / 4); return <path key={i} d={heart(16)} transform={`translate(${1660 + Math.sin(u * 7 + i * 2) * 44 + (i % 2) * 90} ${820 - u * 640}) scale(${Math.sin(u * Math.PI) * (0.9 + (i % 2) * 0.6)})`} fill="none" stroke="#1f1b22" strokeWidth={3.5} />; })}
  </Svg></AbsoluteFill>;
};
