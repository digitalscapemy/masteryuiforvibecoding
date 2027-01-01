import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
const LV = Array.from({length: 16}, (_, i) => [i * 130 - 40, (i * 67) % 130, (i * 53) % 360, i % 3]);
/** Kungkang tanah liat bertopi kon berayun perlahan terbalik pada dahan. */
export const N0617SlothSwing: React.FC = () => {
  const t = useT();
  const a = wave(t, 1) * 13, head = wave(t, 1, -0.1) * 9, bl = pulse(t, 0.55, 0.018) + pulse(t, 0.05, 0.018);
  return (
    <AbsoluteFill style={{background: '#f6c7a6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.35" cy="0.35" r="0.95"><stop offset="0" stopColor="#ffe3c8" /><stop offset="1" stopColor="#eea888" /></radialGradient><radialGradient id="f" cx="0.35" cy="0.25" r="0.9"><stop offset="0" stopColor="#b9a06c" /><stop offset="0.6" stopColor="#8c7448" /><stop offset="1" stopColor="#5d4a2b" /></radialGradient><radialGradient id="c" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#fff2dc" /><stop offset="1" stopColor="#dcbf94" /></radialGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8704a" /><stop offset="1" stopColor="#5d3520" /></linearGradient><linearGradient id="h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#58c2b4" /><stop offset="1" stopColor="#1f7f78" /></linearGradient>{['#7f9c4a', '#9cb85c', '#5f7f3b'].map((q, i) => <radialGradient key={i} id={'l' + i} cx="0.3" cy="0.3" r="0.9"><stop offset="0" stopColor={q} /><stop offset="1" stopColor="#3c5426" /></radialGradient>)}</defs>
<rect width={W} height={H} fill="url(#g)" /><ellipse cx={1160 - a * 9} cy={1010} rx={330} ry={34} fill="#c77c5e" opacity={0.4} />
<path d="M-30 190Q600 130 1180 178T1950 130V220Q1500 250 1180 262T-30 280Z" fill="url(#w)" /><path d="M1560 190Q1680 300 1800 290" stroke="#7a4a2c" strokeWidth={34} strokeLinecap="round" fill="none" />
{LV.map(([x, y, q, c], i) => <g key={i} transform={`translate(${x} ${y + 30}) rotate(${q + wave(t, 2, i * 0.13) * 7})`}><path d="M0 0C50 -70 150 -70 200 0C150 60 50 60 0 0Z" fill={`url(#l${c})`} /><path d="M10 0H180" stroke="#2f4420" strokeWidth={5} opacity={0.5} /></g>)}
<g transform={`rotate(${a} 1160 210) translate(174 26) scale(0.85 0.86)`}>
  {[[960, 1010], [1360, 1310]].map(([x, b], i) => <path key={i} d={`M${x} 200Q${x + (i ? 40 : -40)} 330 ${b} 470`} stroke="url(#f)" strokeWidth={76} fill="none" strokeLinecap="round" />)}
  <path d="M930 520C930 400 1060 380 1160 390C1290 380 1400 420 1390 530C1380 670 1260 730 1150 724C1030 724 930 650 930 520Z" fill="url(#f)" /><path d="M1000 470C1020 420 1100 420 1160 424C1230 420 1310 430 1322 480C1330 560 1240 610 1160 606C1080 606 990 560 1000 470Z" fill="url(#c)" opacity={0.75} />
  {[[1000, 930], [1320, 1400]].map(([x, b], i) => <path key={i} d={`M${x} 500Q${b} 380 ${b + (i ? -6 : 20)} 210`} stroke="#9a8150" strokeWidth={66} fill="none" strokeLinecap="round" />)}
  {[930, 960, 1360, 1394].map((x, i) => <g key={i}>{[-20, 0, 20].map((d) => <path key={d} d={`M${x + d} 220Q${x + d - 10} 140 ${x + d + 16} 150`} stroke="#f7ead0" strokeWidth={13} fill="none" strokeLinecap="round" />)}</g>)}
  {Array.from({length: 26}, (_, i) => <path key={i} d={`M${950 + (i * 83) % 420} ${480 + (i * 47) % 210}q12 16 6 34`} stroke="#4c3b20" strokeWidth={5} fill="none" opacity={0.35} strokeLinecap="round" />)}
  <g transform={`rotate(${head} 1160 690) translate(1160 790)`}><circle r={134} fill="url(#f)" /><path d="M-104 20C-110 -70 -60 -84 0 -60C60 -84 110 -70 104 20C96 90 50 112 0 112C-50 112 -96 90 -104 20Z" fill="url(#c)" /><path d="M-100 20Q-70 -40 -24 -6Q-34 34 -84 52ZM100 20Q70 -40 24 -6Q34 34 84 52Z" fill="#6a5434" />
    {[-52, 52].map((x) => <g key={x}><ellipse cx={x} cy={8} rx={17} ry={17 * (1 - 0.92 * cl(bl))} fill="#1c130a" /><circle cx={x + 5} cy={3} r={5.5 * (1 - cl(bl))} fill="#fff" /></g>)}<ellipse cy={38} rx={25} ry={17} fill="#3b2a18" /><path d="M-34 62Q0 92 34 62" stroke="#3b2a18" strokeWidth={7} fill="none" strokeLinecap="round" /><ellipse cx={-78} cy={66} rx={18} ry={11} fill="#f09a84" opacity={0.7} /><ellipse cx={78} cy={66} rx={18} ry={11} fill="#f09a84" opacity={0.7} />
    <path d="M-76 116Q0 152 76 116L0 300Z" fill="url(#h)" /><path d="M-60 150Q0 180 58 150L44 184Q0 206 -44 184Z" fill="#ffe08a" /><path d="M-32 216Q0 234 32 216L20 244Q0 256 -20 244Z" fill="#ffe08a" /><circle cy={306} r={24} fill="#ff7c6b" /><path d="M-76 116Q0 152 76 116" stroke="#ff7c6b" strokeWidth={13} fill="none" strokeLinecap="round" /></g></g>
{Array.from({length: 7}, (_, i) => { const u = md(t + i / 7); return <g key={i} transform={`translate(${200 + (i * 281) % 620 + wave(u, 2, i * 0.2) * 60} ${200 + u * 980}) rotate(${u * 360 + i * 50}) scale(${Math.min(1, u * 8) * 0.5})`}><path d="M0 0C50 -70 150 -70 200 0C150 60 50 60 0 0Z" fill={`url(#l${i % 3})`} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
