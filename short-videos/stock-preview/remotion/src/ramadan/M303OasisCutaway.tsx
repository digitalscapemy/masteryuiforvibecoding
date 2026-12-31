import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan rentas oasis: akuifer di bawah, urat air naik ke mata air, akar kurma minum. */
const Palm: React.FC<{x: number; y: number; s: number; b: number; t: number; ph: number}> = ({x, y, s, b, t, ph}) => {
  const w = wave(t, 1, ph) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({length: 7}, (_, i) => { const a = (i - 3) * 22, l = 130 + ((i * 53) % 70); return <path key={i} d={`M0 0C${a * 0.6} ${l * 0.4} ${a * 2.2} ${l * 0.5} ${a * 2.6 + wave(t, 1, i * 0.2) * 3} ${l}`} stroke="#7a4a2c" strokeWidth={9 - Math.abs(i - 3)} fill="none" strokeLinecap="round" />; })}
      <path d={`M-15 4C-10 -110 ${b * 0.4 - 8} -220 ${b - 8 + w} -330H${b + 10 + w}C${b * 0.5 + 14} -220 12 -110 17 4Z`} fill="#8d5f3a" />
      {Array.from({length: 15}, (_, i) => { const u = i / 15, cx = b * u * u + w * u; return <path key={i} d={`M${cx - 13} ${-10 - u * 315}q13 9 25 0`} stroke="#5e3b26" strokeWidth={4} fill="none" />; })}
      <g transform={`translate(${b + w} -332)`}>
        {[-200, -172, -146, -118, -92, -64, -38, -10, 18].map((a, i) => (
          <g key={i} transform={`rotate(${a + wave(t, 2, ph + i * 0.08) * 3})`}>
            {Array.from({length: 13}, (_, k) => { const u = k / 13, px = 20 + u * 165, py = u * u * 58 - 14 * u; return <path key={k} d={`M${px} ${py}l${20} ${-34 + u * 22}M${px} ${py}l${12} ${40 - u * 12}`} stroke={i % 2 ? '#2f7d4f' : '#4fa15a'} strokeWidth={8} strokeLinecap="round" />; })}
            <path d="M0 0Q100 -16 196 48" stroke="#246440" strokeWidth={7} fill="none" />
          </g>
        ))}
        {[-26, 0, 26].map((k) => <g key={k} transform={`rotate(${wave(t, 1, ph + k) * 3})`}>{Array.from({length: 12}, (_, i) => <ellipse key={i} cx={k + ((i % 3) - 1) * 9} cy={18 + i * 5} rx={6} ry={8} fill={i % 2 ? '#a4422b' : '#d0742f'} />)}</g>)}
      </g>
    </g>
  );
};
export const M303OasisCutaway: React.FC = () => {
  const t = useT(), r = mulberry32(8);
  const surf = 'M0 470C200 430 420 440 640 500C780 536 860 548 900 552H1360C1410 548 1460 520 1560 500C1700 474 1820 470 1920 486';
  const strata: [string, string, string][] = [
    ['M0 620C300 590 560 640 860 660C1160 676 1500 620 1920 640', '#cf8a52', '#e6b47a'], ['M0 740C400 720 700 780 1040 770C1400 760 1660 720 1920 748', '#a95f3d', '#c98a5a'],
    ['M0 850C300 830 640 868 1000 862C1300 856 1600 830 1920 852', '#2f8fa8', '#7ed5dd'], ['M0 990C400 976 800 1010 1100 1000C1500 990 1700 970 1920 988', '#4d3338', '#6d4a4a']];
  const veins = ['M700 860C760 790 860 780 900 700C930 640 980 620 1010 590', 'M1130 860C1110 780 1150 720 1130 660C1120 630 1130 610 1130 590', 'M1560 850C1480 800 1400 780 1350 710C1310 660 1270 630 1250 590'];
  return (
    <AbsoluteFill style={{background: '#fbe3bb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="0.5"><stop offset="0" stopColor="#8fc7c4" /><stop offset="1" stopColor="#fdebc6" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fd6d2" /><stop offset="1" stopColor="#1f7f9b" /></linearGradient>
          <linearGradient id="aq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5cc6d4" /><stop offset="1" stopColor="#17607f" /></linearGradient>
        </defs>
        <rect width={W} height={600} fill="url(#s)" />
        <circle cx={420} cy={210} r={78} fill="#fff6dc" /><circle cx={420} cy={210} r={78 + 22 + wave(t, 1) * 6} fill="#fff6dc" opacity={0.3} />
        <path d="M0 450Q260 330 520 430T1100 420T1500 400T1920 430V600H0Z" fill="#efc48b" /><path d="M260 384Q390 340 520 430L420 470Z" fill="#d99f66" opacity={0.6} /><path d="M1240 440Q1420 350 1640 412L1500 480Z" fill="#d99f66" opacity={0.5} />
        <path d={`${surf}V1080H0Z`} fill="#e8b273" /><path d={surf} stroke="#fff0c9" strokeWidth={9} fill="none" />
        {strata.map(([d, c, l], i) => <g key={i}><path d={`${d}V1080H0Z`} fill={i === 2 ? 'url(#aq)' : c} /><path d={d} stroke={l} strokeWidth={6} fill="none" /></g>)}
        {/* zarah tanah */}
        {Array.from({length: 260}, (_, i) => { const x = r() * W, y = 530 + r() * 540, wet = y > 862 && y < 985; const s = 2 + r() * 7; return wet ? null : <ellipse key={i} cx={x} cy={y} rx={s * 1.4} ry={s} fill={r() > 0.5 ? '#fff' : '#3a1a14'} opacity={0.13} transform={`rotate(${r() * 60 - 30} ${x} ${y})`} />; })}
        {[[180, 700, 60], [470, 800, 44], [1760, 690, 56], [1640, 800, 40], [320, 1040, 70], [1240, 1046, 60], [820, 1050, 40], [1800, 1040, 52]].map(([x, y, s], i) => <g key={i}><path d={`M${x - s} ${y + s * 0.2}L${x - s * 0.5} ${y - s * 0.45}L${x + s * 0.4} ${y - s * 0.5}L${x + s} ${y + s * 0.1}L${x + s * 0.5} ${y + s * 0.5}L${x - s * 0.6} ${y + s * 0.5}Z`} fill="#6a4038" opacity={0.75} /><path d={`M${x - s * 0.5} ${y - s * 0.45}L${x + s * 0.4} ${y - s * 0.5}L${x + s * 0.1} ${y - s * 0.05}L${x - s * 0.7} ${y + s * 0.1}Z`} fill="#b98164" opacity={0.8} /></g>)}
        {/* aliran akuifer */}
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M-200 ${880 + i * 12}q100 ${i % 2 ? 9 : -9} 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0`} stroke="#d5f6f3" strokeWidth={3} strokeDasharray={`${60 + i * 9} ${340 - i * 9}`} strokeDashoffset={-400 * t * (1 + (i % 2)) + i * 97} fill="none" opacity={0.6} />)}
        {/* urat air naik */}
        {veins.map((d, i) => <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#7b3f2b" strokeWidth={46} opacity={0.5} /><path d={d} stroke="#3fb2c4" strokeWidth={30} /><path d={d} stroke="#c9f5f2" strokeWidth={10} strokeDasharray="6 34" strokeDashoffset={-40 * 6 * t} /></g>)}
        {/* kolam */}
        <path d="M900 552C930 620 1040 640 1130 640C1230 640 1330 620 1360 552Z" fill="url(#wt)" />
        {Array.from({length: 22}, (_, i) => { const u = (i * 0.618 + 2 * t) % 1, x = 1010 + (i % 3) * 120 + wave(t, 2, i * 0.3) * 8; return <circle key={i} cx={x + ((i * 17) % 40) - 20} cy={634 - u * 78} r={(3 + (i % 4)) * Math.sin(u * Math.PI)} fill="#e6fffb" opacity={0.8} />; })}
        <path d="M900 552H1360" stroke="#eafffb" strokeWidth={6} />{[0, 1, 2].map((i) => [0, 0.5].map((q) => { const u = (t * 2 + q + i * 0.17) % 1; return <path key={`${i}${q}`} d={`M${1010 + i * 120 - u * 60} ${552}q${u * 60} -${10 * (1 - u)} ${u * 120} 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={1 - u} />; }))}
        <Palm x={820} y={548} s={0.9} b={-70} t={t} ph={0.1} /><Palm x={1440} y={532} s={1.0} b={80} t={t} ph={0.4} /><Palm x={1770} y={476} s={0.74} b={-24} t={t} ph={0.7} />
        {Array.from({length: 46}, (_, i) => { const x = i < 23 ? 850 + ((i * 29) % 90) : 1350 + ((i * 31) % 110), y = 553, h = 30 + ((i * 17) % 44); return <path key={i} d={`M${x} ${y}q${wave(t, 2, i * 0.05) * 5} ${-h * 0.6} ${(i % 5 - 2) * 6 + wave(t, 2, i * 0.05) * 11} ${-h}`} stroke={i % 2 ? '#3d8b52' : '#77b457'} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
