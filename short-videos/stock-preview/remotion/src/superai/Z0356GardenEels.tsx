// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';


const EL = Array.from({length: 21}, (_, i) => ({x: 90 + ((i * 187) % 1740) + (i % 3) * 20, l: i % 3, p: (i * 0.137) % 1, h: 300 + ((i * 53) % 130)})).sort((a, b) => a.l - b.l || a.x - b.x);
/** Taman belut kebun berayun sebagai antena; belut naik turun dan isyarat merebak, papercut. */
export const Z0356GardenEels: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><filter id="d" x="-30%" y="-20%" width="160%" height="140%"><feDropShadow dx={5} dy={8} stdDeviation={6} floodColor="#0b2e33" floodOpacity={0.4} /></filter></defs><rect width={W} height={H} fill="#8ed0c8" /><path d="M0 0H1920V190Q1500 260 1000 210T0 250Z" fill="#a8ded4" /><path d="M0 560Q500 480 960 540T1920 510V1080H0Z" fill="#5fb0ac" /><path d="M0 690Q420 620 1000 670T1920 640V1080H0Z" fill="#3b8c8e" />
<g fill="none" strokeWidth={5}>{[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <ellipse key={i} cx={960} cy={830} rx={100 + u * 1100} ry={24 + u * 190} stroke="#f5ecd2" opacity={Math.min(1, u * 5) * (1 - u) * 0.75} />; })}</g>
{[0, 1, 2].map((l) => <g key={l}>{EL.filter((e) => e.l === l).map((e, i) => { const s = [0.66, 0.85, 1.08][l], by = [800, 905, 1030][l], dist = Math.abs(e.x - 960) / 1100, w = pulse((t * 2) % 1, dist % 1, 0.16), up = 0.78 + 0.22 * wave(t, 1, e.p), h = e.h * s * up, sw = 30 * s * wave(t, 1, e.p + 0.2) + 14 * s * wave(t, 2, e.p), x1 = e.x + sw * 0.4, x2 = e.x + sw, hx = x2 + 44 * s, c = ['#a8b06a', '#8c9a4c', '#6e8038'][l]; return <g key={i} filter="url(#d)"><path d={`M${e.x} ${by + 30}C${x1 - 10} ${by - h * 0.4} ${x2 - 30 * s} ${by - h * 0.75} ${x2} ${by - h}Q${x2 + 12 * s} ${by - h - 28 * s} ${hx} ${by - h - 20 * s}`} stroke={c} strokeWidth={34 * s} strokeLinecap="round" fill="none" /><path d={`M${e.x} ${by + 30}C${x1 - 10} ${by - h * 0.4} ${x2 - 30 * s} ${by - h * 0.75} ${x2} ${by - h}`} stroke="#f5ecd2" strokeWidth={9 * s} strokeDasharray={`${4 * s} ${34 * s}`} strokeLinecap="round" fill="none" /><circle cx={hx - 4 * s} cy={by - h - 25 * s} r={9 * s} fill="#fff" /><circle cx={hx - 2 * s} cy={by - h - 25 * s} r={5 * s} fill="#12343a" /><path d={`M${x2 + 8 * s} ${by - h - 36 * s}V${by - h - 78 * s}`} stroke="#f5ecd2" strokeWidth={5 * s} /><circle cx={x2 + 8 * s} cy={by - h - 84 * s} r={(9 + 7 * w) * s} fill={w > 0.25 ? '#ffb84a' : '#f5ecd2'} />{w > 0.05 && <circle cx={x2 + 8 * s} cy={by - h - 84 * s} r={(20 + 40 * (1 - w)) * s} fill="none" stroke="#ffb84a" strokeWidth={4} opacity={w} />}</g>; })}<g filter="url(#d)"><path d={[`M0 ${812}Q300 770 640 800T1300 795T1920 785V1080H0Z`, `M0 905Q360 865 760 900T1400 895T1920 880V1080H0Z`, `M0 1024Q420 985 900 1015T1920 1000V1080H0Z`][l]} fill={['#cfc89a', '#e2d8ae', '#f5ecd2'][l]} /></g></g>)}
{[[0, 260, 1], [0.37, 360, 0.7], [0.68, 180, 0.8]].map(([p, y, s], i) => { const u = (t + p) % 1, x = -120 + u * 2160; return <g key={i} transform={`translate(${x} ${y + 24 * wave(t, 2, p)}) scale(${s})`} filter="url(#d)"><path d={`M-52 0L-96 ${-28 + 10 * wave(t, 8, p)}V${28 + 10 * wave(t, 8, p)}Z`} fill="#e8743a" /><ellipse rx={60} ry={33} fill="#f0954a" /><path d="M-10 -32Q10 0 -10 32H8Q28 0 8 -32Z" fill="#f5ecd2" /><circle cx={36} cy={-7} r={7} fill="#12343a" /></g>; })}
    </svg></AbsoluteFill>
  );
};
