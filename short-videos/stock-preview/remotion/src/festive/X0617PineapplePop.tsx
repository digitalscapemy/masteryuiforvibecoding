import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {Cv, f1, leaf, ring, Svg, TAU} from './k13';
const Pine: React.FC<{t: number; c: [string, string, string]}> = ({t, c}) => <g>
  {ring(11).map((i) => { const a = (i - 5) * 15 + 4 * wave(t, 2, i * 0.1); return <path key={i} d={leaf(250 - Math.abs(i - 5) * 24, 62, (i - 5) * 9)} transform={`translate(0 -196) rotate(${f1(a)})`} fill={i % 2 ? c[2] : '#0f9d6b'} stroke="#15101c" strokeWidth={9} strokeLinejoin="round" />; })}
  <clipPath id="pc"><path d="M0 -215C120 -215 172 -110 168 20C164 160 96 240 0 240C-96 240 -164 160 -168 20C-172 -110 -120 -215 0 -215Z" /></clipPath>
  <g clipPath="url(#pc)"><rect x={-180} y={-220} width={360} height={470} fill={c[0]} /><path d="M60 -230C140 -60 120 130 10 250H190V-230Z" fill={c[1]} />
    <path d={ring(13).map((i) => `M${-420 + i * 68} -240L${-60 + i * 68} 260M${420 - i * 68} -240L${60 - i * 68} 260`).join('')} stroke="#15101c" strokeWidth={6} />
    {ring(7).flatMap((j) => ring(6).map((i) => <circle key={`${i}${j}`} cx={-170 + i * 68 + (j % 2) * 34} cy={-190 + j * 47 * 1.48} r={8} fill="#15101c" />))}</g>
  <path d="M0 -215C120 -215 172 -110 168 20C164 160 96 240 0 240C-96 240 -164 160 -168 20C-172 -110 -120 -215 0 -215Z" fill="none" stroke="#15101c" strokeWidth={12} /><path d="M-118 -60C-122 -110 -100 -150 -66 -170" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" /></g>;
export const X0617PineapplePop: React.FC = () => { const t = useT(), roll = wave(t, 1), x = 1390 + 190 * roll, rot = 44 * roll, hop = Math.abs(wave(t, 2)) * 46; return (
  <AbsoluteFill style={{background: '#1fb5d8'}}><Svg>
    {ring(24).map((i) => <path key={i} d="M0 0L-190 -2400H190Z" transform={`translate(1390 560) rotate(${f1(i * 15 + 30 * t)})`} fill={i % 2 ? '#ff2f7d' : '#ffd11f'} />)}
    <path d={`M-20 -20H1010L690 1100H-20Z`} fill="#15101c" /><path d="M-20 -20H984L664 1100H-20Z" fill="#26c0e0" /></Svg>
    <Cv draw={(c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(984, 0); c.lineTo(664, H); c.lineTo(0, H); c.clip(); c.fillStyle = '#0f7fb0'; for (let j = -1; j < 46; j++) for (let i = -1; i < 40; i++) { const px = i * 27 + (j % 2) * 13.5, py = j * 24 + 48 * t * 0, k = (px / 1000) * 0.55 + (py / H) * 0.55, s = Math.max(0, k - 0.18 + 0.1 * Math.sin(TAU * (t - px / 900 - py / 1500))) * 17; if (s > 0.6) { c.beginPath(); c.arc(px, py, Math.min(s, 15), 0, TAU); c.fill(); } } }} />
    <Cv draw={(c) => { c.fillStyle = 'rgba(255,255,255,.55)'; for (let j = 0; j < 46; j++) for (let i = 0; i < 46; i++) { const px = 860 + i * 25 + (j % 2) * 12, py = j * 24, d = Math.hypot(px - 1390, py - 560); const s = 9 * Math.max(0, 1 - Math.abs(d - 430 - 50 * wave(t, 2)) / 130); if (s > 0.7) { c.beginPath(); c.arc(px, py, s, 0, TAU); c.fill(); } } }} />
    <Svg><ellipse cx={f1(x)} cy={905} rx={210 - hop * 1.2} ry={30} fill="#15101c" opacity={0.85} /><g transform={`translate(${f1(x + 15)} ${f1(655 - hop + 14)}) rotate(${f1(rot)})`} opacity={0.9}><path d="M0 -215C120 -215 172 -110 168 20C164 160 96 240 0 240C-96 240 -164 160 -168 20C-172 -110 -120 -215 0 -215Z" fill="#15101c" /></g><g transform={`translate(${f1(x)} ${f1(650 - hop)}) rotate(${f1(rot)})`}><Pine t={t} c={['#ffc816', '#ff8a1c', '#28c76f']} /></g>
      {ring(8).map((i) => { const a = (i / 8) * TAU + 0.2, s = Math.max(0, wave(t, 2, i * 0.5)) ** 0.5; const px = 1390 + Math.cos(a) * 470, py = 540 + Math.sin(a) * 420; return <path key={i} d="M0 -46L12 -12L46 0L12 12L0 46L-12 12L-46 0L-12 -12Z" transform={`translate(${f1(px)} ${f1(py)}) scale(${s.toFixed(3)})`} fill="#fff" stroke="#15101c" strokeWidth={8} strokeLinejoin="round" />; })}</Svg>
  </AbsoluteFill>); void W; };
