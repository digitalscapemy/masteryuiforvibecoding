// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';


const RD = Array.from({length: 17}, (_, i) => [300 + ((i * 131) % 560) + (i % 3) * 20, 690 + ((i * 79) % 250), 320 + ((i * 97) % 230), (i * 0.171) % 1, i % 3]).sort((a, b) => a[1] - b[1]);
/** Batang mensiang di tasik pagi; riak isyarat merebak dari batang, minimal. */
export const Z0359ReedRipples: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9deec" /><stop offset="0.7" stopColor="#f1ece2" /><stop offset="1" stopColor="#fdeed0" /></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6ead2" /><stop offset="0.3" stopColor="#cfe1ea" /><stop offset="1" stopColor="#88b2cc" /></linearGradient><radialGradient id="sn"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#fff3cf" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe6a8" stopOpacity="0" /></radialGradient><linearGradient id="fg" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs><rect width={W} height={620} fill="url(#sk)" /><circle cx={1380} cy={430} r={300} fill="url(#sn)" /><circle cx={1380} cy={430} r={62} fill="#fffdf4" /><path d="M0 560Q260 500 520 540T1000 530T1500 550T1920 520V620H0Z" fill="#a9c6d6" opacity={0.7} /><path d="M0 590Q360 556 760 582T1400 578T1920 570V620H0Z" fill="#8fb4c8" opacity={0.7} /><rect y={610} width={W} height={470} fill="url(#wt)" />
{Array.from({length: 13}, (_, i) => <rect key={i} x={1380 - (70 + i * 16) + 16 * wave(t, 2, i * 0.27)} y={622 + i * 34} width={140 + i * 32} height={6 + i * 0.7} rx={4} fill="#fffaf0" opacity={0.65 - i * 0.035} />)}{[0, 1, 2].map((i) => <rect key={i} x={-300 + i * 560 + 130 * wave(t, 1, i * 0.33)} y={560 + i * 24} width={1300} height={60} rx={30} fill="url(#fg)" opacity={0.6} />)}
{RD.map(([x, y, h, p, k], i) => { const s = 0.7 + (y - 690) / 420, sg = (i * 3) % 2 === 0; return <g key={i}>{[0, 1, 2].map((j) => { const u = (t * 2 + j / 3 + p) % 1; return <ellipse key={j} cx={x} cy={y} rx={10 + u * 230 * s} ry={2 + u * 42 * s} fill="none" stroke={sg && j === 0 ? '#e8b030' : '#fff'} strokeWidth={4 * (1 - u) + 0.6} opacity={Math.min(1, u * 8) * (1 - u) * 0.85} />; })}</g>; })}
{RD.map(([x, y, h, p, k], i) => { const s = 0.7 + (y - 690) / 420, sw = 13 * wave(t, 1, p) + 5 * wave(t, 2, p), H1 = h * s * 1.05, c = ['#3f6a72', '#547f80', '#2f5560'][k], on = pulse((t * 2 + p) % 1, 0, 0.18); return <g key={i}><path d={`M${x} ${y}Q${x + sw * 0.3} ${y + H1 * 0.2} ${x + sw * 0.8} ${y + H1 * 0.42}`} stroke={c} strokeWidth={7 * s} opacity={0.2} fill="none" strokeLinecap="round" /><path d={`M${x} ${y}Q${x + sw * 0.2} ${y - H1 * 0.5} ${x + sw} ${y - H1}`} stroke={c} strokeWidth={6.5 * s} fill="none" strokeLinecap="round" /><path d={`M${x} ${y}Q${x - 26 * s} ${y - H1 * 0.4} ${x - 62 * s + sw * 1.5} ${y - H1 * 0.74}Q${x - 12 * s} ${y - H1 * 0.36} ${x + 4} ${y}Z`} fill={c} opacity={0.85} /><path d={`M${x} ${y}Q${x + 22 * s} ${y - H1 * 0.34} ${x + 70 * s + sw * 1.4} ${y - H1 * 0.54}Q${x + 14 * s} ${y - H1 * 0.28} ${x - 3} ${y}Z`} fill={c} opacity={0.75} /><path d={`M${x + sw * 0.82} ${y - H1 * 0.86}L${x + sw * 0.97} ${y - H1 * 0.98}`} stroke="#8a5f3c" strokeWidth={21 * s} strokeLinecap="round" /><circle cx={x + sw} cy={y - H1 * 1.07} r={(4 + 5 * on) * s} fill={on > 0.2 ? '#f0b428' : '#d8c48a'} /></g>; })}
    </svg></AbsoluteFill>
  );
};
