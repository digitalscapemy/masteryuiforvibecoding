import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Buku cerita gouache: katil kayu dengan selimut bernafas terapung atas awan malam, bintang berkelip dan hiasan mimpi. */
const R = mulberry32(161);
const ST = Array.from({length: 130}, () => ({x: R() * W, y: R() * 800, r: 1 + R() * 2.6, p: R()})), BR = Array.from({length: 90}, () => [R() * W, R() * H, 120 + R() * 300, R()]);
const cloud = (seed: number, n: number, w: number, h: number) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => { const u = i / (n - 1); return {x: (u - 0.5) * w, y: -Math.sin(Math.PI * u) * h * (0.6 + 0.5 * r()), s: 60 + 60 * Math.sin(Math.PI * u) + r() * 34, p: r()}; }); };
const C1 = cloud(3, 11, 1050, 70), C2 = cloud(8, 9, 760, 60), C3 = cloud(21, 13, 1500, 80), S8 = 'M0 -14L3.4 -3.4L14 0L3.4 3.4L0 14L-3.4 3.4L-14 0L-3.4 -3.4Z';
export const D161CloudBed: React.FC = () => {
  const t = useT(), fy = 12 * wave(t, 1), br = 0.5 + 0.5 * wave(t, 3), b = br * 13;
  const Puff: React.FC<{c: typeof C1; a: string; l: string; ph?: number}> = ({c, a, l, ph = 0}) => <g>{c.map((p, i) => <circle key={i} cx={p.x + 7 * wave(t, 1, p.p + ph)} cy={p.y + 5 * wave(t, 1, p.p)} r={p.s} fill={a} />)}{c.map((p, i) => <circle key={i} cx={p.x + 7 * wave(t, 1, p.p + ph) - p.s * 0.12} cy={p.y + 5 * wave(t, 1, p.p) - p.s * 0.16} r={p.s * 0.8} fill={l} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#1f2a5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141c45" /><stop offset="0.5" stopColor="#2c3a78" /><stop offset="1" stopColor="#6b70ae" /></linearGradient>
          <radialGradient id="mg"><stop offset="0" stopColor="#ffeec2" stopOpacity="0.6" /><stop offset="1" stopColor="#ffeec2" stopOpacity="0" /></radialGradient>
          <linearGradient id="qt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f8fd8" /><stop offset="1" stopColor="#3f56a4" /></linearGradient>
          <clipPath id="qc"><path d={`M-215 ${-66 - b * 0.6}C-150 ${-118 - b} -20 ${-124 - b * 1.5} 90 ${-104 - b}C190 ${-90 - b * 0.6} 270 -78 300 -66L306 60Q46 96 -222 60Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {BR.map((s, i) => <path key={i} d={`M${s[0]} ${s[1]}q${s[2] / 2} ${10 * (s[3] - 0.5)} ${s[2]} 0`} stroke={s[3] > 0.5 ? '#8b93d2' : '#0e1436'} strokeWidth={14} opacity={0.07} fill="none" strokeLinecap="round" />)}
        {ST.map((s, i) => i % 9 === 0 ? <path key={i} d={S8} transform={`translate(${s.x} ${s.y}) scale(${0.35 + 0.75 * pulse(t, s.p, 0.14)})`} fill="#fff3cf" /> : <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff8e2" opacity={0.35 + 0.6 * pulse(t, s.p, 0.16)} />)}
        <circle cx={1560} cy={230} r={330} fill="url(#mg)" /><path d="M1610 100A150 150 0 1 0 1706 286A128 128 0 0 1 1610 100Z" fill="#ffe9b0" /><path d="M1590 122A132 132 0 0 0 1500 270" stroke="#fff7da" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.7} />
        <g transform={`translate(${330 + 40 * wave(t, 1)} 860)`} opacity={0.6}><Puff c={C2} a="#5a63a8" l="#7d86c4" ph={0.3} /></g>
        {/* katil */}
        <g transform={`translate(1200 ${640 + fy})`} strokeLinejoin="round">
          <g transform="translate(0 210)"><Puff c={C1} a="#a9b0dc" l="#dfe2f7" /></g>
          <path d="M-346 150V-190Q-346 -214 -322 -214Q-300 -214 -300 -190V150Z" fill="#8a5a44" /><path d="M-322 -190H-240Q-226 -190 -226 -170V60H-322Z" fill="#a8704f" /><path d="M-306 -166H-244V-20H-306Z" fill="#c48a62" /><circle cx={-323} cy={-224} r={22} fill="#e2b070" />
          <path d="M-300 20H330V84H-300Z" fill="#8a5a44" /><path d="M-300 20H330V38H-300Z" fill="#b57c58" />
          <path d="M-236 -46H318Q334 -46 334 -28V34H-250V-30Q-250 -46 -236 -46Z" fill="#fdf4e4" /><path d="M-250 10H334V34H-250Z" fill="#d9d2dc" />
          <g transform={`rotate(-9 -200 -70)`}><path d={`M-268 -64C-276 ${-116 - b * 0.2} -220 -134 -160 -126C-106 -120 -92 -88 -104 -58C-116 -36 -250 -34 -268 -64Z`} fill="#fffaf0" /><path d="M-262 -58C-230 -44 -140 -42 -108 -58C-112 -38 -250 -34 -262 -58Z" fill="#d8d3e4" /><path d="M-236 -104Q-196 -116 -156 -106" stroke="#d8d3e4" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
          <g clipPath="url(#qc)"><rect x={-230} y={-160} width={560} height={260} fill="url(#qt)" />{Array.from({length: 6}, (_, i) => Array.from({length: 3}, (_, k) => { const x = -190 + i * 92 + (k % 2) * 46, y = -92 + k * 58 - b * Math.sin(Math.PI * Math.min(1, Math.max(0, (x + 215) / 515))) * (1 - k * 0.3); return (i + k) % 2 ? <path key={`${i}${k}`} d={S8} transform={`translate(${x} ${y}) scale(1.25)`} fill="#ffe9b0" /> : <path key={`${i}${k}`} d="M6 -14A14 14 0 1 0 14 6A12 12 0 0 1 6 -14Z" transform={`translate(${x} ${y})`} fill="#c9d6ff" />; }))}<path d={`M-230 ${-40 - b * 0.4}Q40 ${-10 - b * 0.4} 320 -34`} stroke="#2f4288" strokeWidth={5} fill="none" opacity={0.4} /></g>
          <path d={`M-215 ${-66 - b * 0.6}C-150 ${-118 - b} -20 ${-124 - b * 1.5} 90 ${-104 - b}C190 ${-90 - b * 0.6} 270 -78 300 -66`} stroke="#c9d6ff" strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d="M306 150V-96Q306 -118 328 -118Q350 -118 350 -96V150Z" fill="#8a5a44" /><path d="M300 -70H310V70H300Z" fill="#6d4434" /><circle cx={328} cy={-128} r={20} fill="#e2b070" />
          <g transform="translate(0 236)"><Puff c={C1} a="#c3c8ea" l="#f7f4fb" ph={0.5} /></g>
          {/* gelembung mimpi: bintang naik dari bantal */}
          {[0, 1, 2, 3, 4].map((i) => { const u = (i / 5 + t * 1) % 1; return <path key={i} d={S8} transform={`translate(${-190 - u * 150 + 26 * Math.sin(u * 9 + i)} ${-150 - u * 330}) rotate(${u * 180}) scale(${(0.7 + u * 1.5) * Math.sin(Math.PI * u) ** 0.6})`} fill={i % 2 ? '#ffd98a' : '#f7b9c4'} />; })}
        </g>
        <g transform={`translate(${880 - 50 * wave(t, 1)} 1090)`}><Puff c={C3} a="#8d94cc" l="#c6cbec" ph={0.7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
