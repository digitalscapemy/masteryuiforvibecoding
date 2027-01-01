// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** semangkuk ramen dengan mi kabel | penyepit mengangkat kabel, wap naik | meja | atas condong | komik makanan | merah, kuning | kiri */
export const U0527CableRamen: React.FC = () => {
  const t = useT();
  const lf = 0.5 - 0.5 * Math.cos(TAU * t), X = 1230, Y = 620, UY = Y - 210 - 130 * lf, CB = ['#ffd23c', '#3f8ff0', '#ffffff', '#36c08a', '#ffd23c', '#3f8ff0'], K2 = '#1d1210';
  return (
    <AbsoluteFill style={{background: '#e8402f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="d" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="12" cy="12" r="5.5" fill="#c42a1e" /></pattern><clipPath id="sp"><ellipse cx={X} cy={Y} rx={344} ry={120} /></clipPath></defs>
        <rect width={W} height={H} fill="#e8402f" />{A(20, (i) => <path key={i} d={`M${X} ${Y}L${X - 1900} ${Y - 130}V${Y + 20}Z`} fill="#f2604a" transform={`rotate(${i * 18} ${X} ${Y})`} />)}<rect width={W} height={H} fill="url(#d)" opacity={0.5} />
        <g stroke={K2} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round"><ellipse cx={X} cy={1010} rx={300} ry={36} fill={K2} opacity={0.4} stroke="none" /><path d={`M${X - 390} ${Y}Q${X - 370} 950 ${X - 130} 990H${X + 130}Q${X + 370} 950 ${X + 390} ${Y}Z`} fill="#fff4e0" /><path d={`M${X - 383} ${Y + 50}Q${X} ${Y + 240} ${X + 383} ${Y + 50}L${X + 372} ${Y + 110}Q${X} ${Y + 300} ${X - 372} ${Y + 110}Z`} fill="#2f6fd0" />{A(9, (i) => { const u = (i + 0.5) / 9, x = X - 360 + u * 720, y = Y + 80 + 95 * 4 * u * (1 - u); return <path key={i} d={`M${x - 20} ${y - 14}h40v28h-28v-14h14`} stroke="#fff4e0" strokeWidth={7} fill="none" />; })}<path d={`M${X - 130} 990H${X + 130}L${X + 112} 1030H${X - 112}Z`} fill="#fff4e0" /><ellipse cx={X} cy={Y} rx={392} ry={144} fill="#fff4e0" /><ellipse cx={X} cy={Y} rx={346} ry={120} fill="#f2a33c" /></g>
        <g clipPath="url(#sp)">{A(15, (i) => { const r = mulberry32(i + 3), a = r() * TAU, d = 60 + r() * 210, cx = X + d * Math.cos(a), cy = Y + 20 + d * 0.33 * Math.sin(a), w = 60 + r() * 80; const p = `M${cx - w} ${cy}C${cx - w} ${cy - 46} ${cx + w} ${cy - 46} ${cx + w} ${cy}S${cx - w * 0.5} ${cy + 46} ${cx - w * 0.5} ${cy + 4}`; return <g key={i}><path d={p} stroke={K2} strokeWidth={31} fill="none" strokeLinecap="round" /><path d={p} stroke={CB[i % 6]} strokeWidth={17} fill="none" strokeLinecap="round" /></g>; })}</g>
        <g stroke={K2} strokeWidth={9} strokeLinejoin="round"><g transform={`translate(${X - 220} ${Y - 26}) rotate(-12)`}><ellipse rx={84} ry={58} fill="#fffdf6" /><ellipse cx={4} cy={4} rx={46} ry={32} fill="#ff9d2e" /><ellipse cx={-10} cy={-6} rx={14} ry={8} fill="#ffd08a" stroke="none" /></g><g transform={`translate(${X + 232} ${Y - 30}) rotate(14)`}><path d="M-80 -34H80V40H-80Z" fill="#2f9e68" />{[0, 1, 2].map((i) => <rect key={i} x={-64 + i * 46} y={-20} width={34} height={30} fill="#26303c" strokeWidth={6} />)}<path d="M-70 40V54M-50 40V54M-30 40V54M-10 40V54M10 40V54M30 40V54M50 40V54M70 40V54" stroke="#ffd23c" strokeWidth={9} /></g></g>
        {A(6, (i) => { const x0 = X - 60 + i * 24, sw = 12 * wave(t, 2, i * 0.13), p = `M${x0 + (i - 2.5) * 14} ${Y + 40}C${x0 - 30 + sw} ${Y - 60} ${x0 + 24 + sw} ${UY + 110} ${x0} ${UY}C${x0 - 4} ${UY - 46} ${x0 + 34 + i * 4} ${UY - 46} ${x0 + 40} ${UY}C${x0 + 52 + sw} ${UY + 60} ${x0 + 50 + sw} ${UY + 90} ${x0 + 46 + sw * 1.5} ${UY + 130 + (i % 3) * 22}`; return <g key={i}><path d={p} stroke={K2} strokeWidth={31} fill="none" strokeLinecap="round" /><path d={p} stroke={CB[i]} strokeWidth={17} fill="none" strokeLinecap="round" /><g transform={`translate(${x0 + 46 + sw * 1.5} ${UY + 138 + (i % 3) * 22})`} stroke={K2} strokeWidth={7} strokeLinejoin="round"><path d="M-17 -8H17V40H-17Z" fill="#dff1fb" /><path d="M-8 40v-14M0 40v-14M8 40v-14" stroke="#e09a2a" strokeWidth={5} /></g></g>; })}
        <g stroke={K2} strokeWidth={9} strokeLinejoin="round">{[0, 1].map((i) => <path key={i} d={`M${X - 110} ${UY - 14 + i * 26}L${X + 640} ${UY - 250 + i * 60}L${X + 648} ${UY - 216 + i * 60}L${X - 106} ${UY + 4 + i * 26}Z`} fill={i ? '#b9762f' : '#d9974a'} />)}</g>
        {[-170, -30, 150].map((dx, i) => { const u = fr(t * 2 + i / 3); return <path key={i} d={'M' + A(14, (k) => `${X + dx - 40 + 26 * Math.sin(k * 0.55 + u * 5 + i)} ${Y - 130 - u * 190 - k * 15}`).join('L')} stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6 * Math.sin(Math.PI * u) * (i === 1 ? 0.5 : 1)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
