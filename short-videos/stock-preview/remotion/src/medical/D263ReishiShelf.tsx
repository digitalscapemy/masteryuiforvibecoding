import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Linocut: cendawan lingzhi tumbuh berlapis pada batang balak di hutan malam, spora emas terapung. */
const INK = '#1b1512', RED = '#b8371f', OR = '#e2773a', GO = '#f2c35b', PA = '#f3e6c8';
const r = mulberry32(263);
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const M = [[330, 300, 1.15, 0, -1], [700, 250, 1.3, 0.1, 1], [360, 520, 1.45, 0.05, -1], [690, 500, 1.05, 0.16, 1], [350, 745, 1.1, 0.12, -1], [700, 735, 1.55, 0.2, 1]] as const;
const SP = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, p: r(), k: 1 + Math.floor(r() * 2), s: 3 + r() * 6}));
const TR = Array.from({length: 13}, (_, i) => ({x: 860 + i * 96 + r() * 40, w: 16 + r() * 30, l: r()}));
export const D263ReishiShelf: React.FC = () => {
  const t = useT();
  const cap = (s: number, g: number) => {
    // topi kipas: lengkung sepusat
    const a = (q: number) => `M0 ${18 * q}C${-20 * q} ${-70 * q} ${60 * q} ${-104 * q} ${150 * q} ${-84 * q}C${232 * q} ${-66 * q} ${262 * q} ${-8 * q} ${214 * q} ${24 * q}C${150 * q} ${54 * q} ${50 * q} ${54 * q} 0 ${18 * q}Z`;
    return (
      <g transform={`scale(${s * g} ${g})`} strokeLinejoin="round">
        <path d="M0 20C50 66 160 64 220 26C214 58 150 86 90 80C40 74 6 52 0 20Z" fill={PA} stroke={INK} strokeWidth={7} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${22 + i * 15} ${40 + Math.sin((i / 12) * Math.PI) * 12}l${-4} ${17}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />)}
        <path d={a(1)} fill={GO} stroke={INK} strokeWidth={8} /><path d={a(0.86)} fill={OR} /><path d={a(0.72)} fill={RED} /><path d={a(0.5)} fill="#8c2212" /><path d={a(0.3)} fill={RED} />
        {[0.93, 0.79, 0.62, 0.4].map((q, i) => <path key={q} d={a(q)} fill="none" stroke={INK} strokeWidth={4 - i * 0.4} strokeDasharray={i % 2 ? '18 7' : '34 6 8 6'} />)}
        <path d="M60 -66C100 -84 150 -78 186 -58M46 -40C80 -56 120 -54 150 -42" stroke={PA} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: INK}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={INK} />
        {/* bulan + garisan langit */}
        <g transform="translate(1420 330)">{Array.from({length: 26}, (_, i) => <circle key={i} r={230 + i * 38 + wave(t, 1, -i * 0.06) * 8} fill="none" stroke={i % 3 ? '#4a372a' : '#6d4d33'} strokeWidth={5} strokeDasharray={`${60 + (i % 4) * 26} ${14 + (i % 3) * 9}`} transform={`rotate(${(i % 2 ? 1 : -1) * wave(t, 1, i * 0.1) * 5})`} />)}<circle r={190} fill={GO} /><circle r={190} fill="none" stroke={PA} strokeWidth={7} strokeDasharray="30 12" />{[[-60, -40, 34], [50, 30, 48], [20, -90, 20], [-70, 70, 22]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="none" stroke="#c98f35" strokeWidth={8} strokeDasharray="22 9" />)}</g>
        {/* hutan */}
        {TR.map((q, i) => <g key={i}><path d={`M${q.x} 1080L${q.x + q.w * 0.3} ${120 + q.l * 200}L${q.x + q.w} 1080Z`} fill="#0e0a08" />{Array.from({length: 7}, (_, k) => <path key={k} d={`M${q.x + q.w * 0.4} ${300 + q.l * 180 + k * 74}q${(k % 2 ? 1 : -1) * 52} ${-22} ${(k % 2 ? 1 : -1) * (92 - k * 4)} ${-58}`} stroke="#0e0a08" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>)}
        <path d="M600 1010C900 950 1300 980 1920 940V1080H600Z" fill="#0e0a08" />{Array.from({length: 60}, (_, i) => <path key={i} d={`M${760 + i * 20} ${1000 + ((i * 31) % 50)}q${4 + wave(t, 2, i * 0.05) * 7} -34 ${14 + wave(t, 2, i * 0.05) * 10} -58`} stroke={i % 3 ? '#4d5a2c' : '#7d8a3f'} strokeWidth={5} fill="none" strokeLinecap="round" />)}
        {/* balak */}
        <path d="M330 -20C350 200 320 420 340 640C350 820 320 960 290 1100H760C720 960 700 820 706 640C716 420 690 200 712 -20Z" fill="#6b452b" stroke={INK} strokeWidth={10} />
        {Array.from({length: 11}, (_, i) => {const x = 360 + i * 32; return <path key={i} d={`M${x} -10C${x + 14} 200 ${x - 16} 420 ${x + 4} 640S${x - 6} 900 ${x - 24 + i * 5} 1090`} stroke={i % 2 ? '#a06c40' : INK} strokeWidth={i % 2 ? 6 : 8} fill="none" strokeDasharray={i % 2 ? '70 16 26 12' : '120 22'} />;})}
        {[[520, 390], [560, 880]].map(([x, y], i) => <g key={i}>{[46, 32, 18].map((q, k) => <ellipse key={q} cx={x} cy={y} rx={q} ry={q * 1.4} fill={k % 2 ? '#a06c40' : INK} />)}</g>)}
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={346 + ((i * 67) % 90)} cy={850 + ((i * 43) % 220)} r={8 + (i % 4) * 4} fill={i % 2 ? '#7d8a3f' : '#4d5a2c'} />)}
        {/* cendawan: tumbuh kembang berperingkat */}
        {M.map(([x, y, s, p, d], i) => {const c = (t + 0.5 + p) % 1, g = (0.42 + 0.58 * (sm(0.02, 0.4, c) * (1 - sm(0.78, 0.98, c)))) * s; return <g key={i} transform={`translate(${x} ${y}) rotate(${d * wave(t, 2, p) * 1.6})`}>{cap(d, g)}</g>;})}
        {SP.map((q, i) => {const u = (t * q.k + q.p) % 1; return <path key={i} d="M0 -1L0.35 -0.35L1 0L0.35 0.35L0 1L-0.35 0.35L-1 0L-0.35 -0.35Z" transform={`translate(${q.x * 0.9 + u * 190 + wave(t, 2, q.p) * 22} ${q.y - u * 170}) scale(${q.s * Math.sin(u * Math.PI)})`} fill={i % 3 ? GO : PA} />;})}
        <path d="M0 0H1920V1080H0ZM30 34L28 1050L1892 1046L1888 30Z" fillRule="evenodd" fill={PA} />
      </svg>
    </AbsoluteFill>
  );
};
