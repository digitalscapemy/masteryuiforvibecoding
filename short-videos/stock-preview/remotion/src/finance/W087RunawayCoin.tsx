import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Poster pertengahan abad: syiling besar bergolek menuruni bukit tanpa henti; bukit, pokok dan awan bergerak pepenjuru mengikut cerun. */
const SL = 0.34, r = mulberry32(187), PER = 2400, CX = 760, R = 168;
const LOL = Array.from({length: 11}, (_, i) => ({x: i * 218 + r() * 90, s: 0.7 + r() * 0.8, k: Math.floor(r() * 3), c: ['#2f7f6d', '#d9553a', '#e8a92e', '#1f5f66'][i % 4], p: r()}));
const FG = Array.from({length: 26}, (_, i) => ({x: i * 92 + r() * 40, h: 40 + r() * 60, p: r(), c: i % 3 ? '#174a45' : '#d9553a'}));
const ROCK = Array.from({length: 12}, (_, i) => ({x: i * 200 + r() * 90, y: 90 + r() * 330, w: 60 + r() * 190}));
const Tree: React.FC<{q: any; t: number}> = ({q, t}) => <g transform={`scale(${q.s}) rotate(${2.4 * wave(t, 2, q.p)})`}><path d="M-4 6L-3 -190H3L4 6Z" fill="#3a2a22" />{q.k === 0 ? <g><ellipse cy={-220} rx={54} ry={92} fill={q.c} /><path d="M0 -300V-140M0 -240l24 -24M0 -210l-26 -26M0 -180l26 -26" stroke="#f6e7c4" strokeWidth={4} fill="none" /></g> : q.k === 1 ? <g><path d="M0 -330L62 -110H-62Z" fill={q.c} /><path d="M-34 -160H34M-24 -200H24M-14 -240H14" stroke="#f6e7c4" strokeWidth={4} /></g> : <g><circle cy={-230} r={74} fill={q.c} /><circle cy={-230} r={50} fill="none" stroke="#f6e7c4" strokeWidth={4} /><circle cy={-230} r={25} fill="none" stroke="#f6e7c4" strokeWidth={4} /></g>}</g>;
export const W087RunawayCoin: React.FC = () => {
  const t = useT(), md = (x: number, k: number, per = PER) => ((x - t * PER * k) % per + per) % per, gy = (x: number) => 640 + (x - CX) * SL, an = Math.atan(SL) * 57.3, hop = 26 * Math.abs(wave(t, 3)), n = Math.round((PER * 3 * Math.hypot(1, SL)) / (2 * Math.PI * R)), rot = n * 360 * t;
  const nx = Math.sin(Math.atan(SL)), ny = -Math.cos(Math.atan(SL)), px = CX + nx * (R + hop), py = gy(CX) + ny * (R + hop);
  return (
    <AbsoluteFill style={{background: '#f3d58a'}}>
      <svg width={W} height={H}>
        <circle cx={1440} cy={250} r={150} fill="#d9553a" /><circle cx={1440} cy={250} r={196 + 5 * wave(t, 2)} fill="none" stroke="#d9553a" strokeWidth={7} strokeDasharray="4 24" strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => { const x = md(i * 600 + 100, 1) - 260; return <g key={i} transform={`translate(${x} ${110 + (i * 67) % 170})`}><path d="M0 0H210a22 22 0 0 0 0 -44H150a30 30 0 0 0 -30 -26H70a30 30 0 0 0 -30 26H0a22 22 0 0 0 0 44Z" fill="#f6e7c4" /><path d="M40 -22H170" stroke="#e0bd6a" strokeWidth={5} strokeLinecap="round" /></g>; })}
        {[0, 1].map((k) => <g key={k} transform={`translate(${-((t * PER) % PER) + k * PER} 0)`}><path d="M0 560C300 380 500 430 760 560S1300 640 1560 500S2160 420 2400 560V1100H0Z" fill="#e8a92e" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 270 + 30} 1090Q${i * 270 + 120} 760 ${i * 270 + 60} ${600 + (i % 3) * 30}`} stroke="#d9922a" strokeWidth={9} fill="none" />)}</g>)}
        {[0, 1].map((k) => <g key={k} transform={`translate(${-((t * PER * 2) % PER) + k * PER} 0)`}><path d="M0 760C260 640 560 620 860 740S1500 860 1760 720S2200 680 2400 760V1100H0Z" fill="#2f7f6d" opacity={0.85} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 200} 1090Q${i * 200 + 70} 900 ${i * 200 + 30} ${800 + (i % 3) * 24}`} stroke="#22685a" strokeWidth={8} fill="none" />)}</g>)}
        {LOL.map((q, i) => { const x = md(q.x, 3) - 240; return <g key={i} transform={`translate(${x} ${gy(x) + 6})`}><Tree q={q} t={t} /></g>; })}
        <path d={`M-20 ${gy(-20)}L1940 ${gy(1940)}V1100H-20Z`} fill="#1f5f66" /><path d={`M-20 ${gy(-20) + 7}L1940 ${gy(1940) + 7}`} stroke="#f6e7c4" strokeWidth={14} />
        {ROCK.map((q, i) => { const x = md(q.x, 3) - 240; return <path key={i} d={`M${x} ${gy(x) + q.y}l${q.w} ${q.w * SL}`} stroke="#17494f" strokeWidth={15} strokeLinecap="round" />; })}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${px - 210 - i * 26 - 40 * ((t * 12 + i * 0.3) % 1)} ${py - 110 + i * 46 - (210 + i * 26) * SL}l-${120 - (i % 2) * 44} ${-(120 - (i % 2) * 44) * SL}`} stroke="#f6e7c4" strokeWidth={10} strokeLinecap="round" />)}
        <ellipse cx={CX} cy={gy(CX) + 12} rx={120 - hop * 1.2} ry={15} transform={`rotate(${an} ${CX} ${gy(CX)})`} fill="#0f3b40" opacity={0.7} />
        <g transform={`translate(${px} ${py})`}><circle r={R + 6} fill="#3a2a22" cx={-13} cy={-5} /><circle r={R} fill="#e8a92e" /><path d={`M${-R} 0A${R} ${R} 0 0 0 ${R} 0A${R} ${R * 0.7} 0 0 1 ${-R} 0Z`} fill="#d9922a" /><g transform={`rotate(${rot})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d={`M0 ${-R + 5}v21`} stroke="#3a2a22" strokeWidth={8} strokeLinecap="round" />)}<circle r={R * 0.72} fill="none" stroke="#3a2a22" strokeWidth={8} /><path d="M0 -88L25 -28L88 -26L38 14L56 76L0 40L-56 76L-38 14L-88 -26L-25 -28Z" fill="#f6e7c4" stroke="#3a2a22" strokeWidth={8} strokeLinejoin="round" /></g><path d={`M${-R * 0.72} ${-R * 0.42}A${R * 0.84} ${R * 0.84} 0 0 1 ${-R * 0.16} ${-R * 0.82}`} stroke="#f6e7c4" strokeWidth={13} strokeLinecap="round" fill="none" /></g>
        {Array.from({length: 9}, (_, i) => { const u = (t * 9 + i / 9) % 1, x = CX - 40 - u * 330; return <circle key={i} cx={x} cy={gy(x) - 14 - 70 * Math.sin(u * Math.PI) * (0.5 + (i % 3) * 0.3)} r={(9 + (i % 3) * 5) * (1 - u)} fill="#f6e7c4" />; })}
        {FG.map((q, i) => { const x = md(q.x, 4) - 200, y = gy(x) + 330; return y < 1180 && <path key={i} d={`M${x - 8} ${y}Q${x + 12 * wave(t, 3, q.p)} ${y - q.h * 0.6} ${x + 16 + 14 * wave(t, 3, q.p)} ${y - q.h}Q${x + 14} ${y - q.h * 0.4} ${x + 10} ${y}Z`} fill={q.c} />; })}
      </svg>
    </AbsoluteFill>
  );
};
