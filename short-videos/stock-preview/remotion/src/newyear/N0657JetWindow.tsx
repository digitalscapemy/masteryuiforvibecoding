import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(657);
const CL = [0, 1, 2].map((k) => Array.from({length: 26}, () => [r() * 2400, r() * 70, 60 + r() * 90]));
/** Tingkap kabin kapal terbang dengan sayap dan matahari terbit di atas lautan awan. */
export const N0657JetWindow: React.FC = () => {
  const t = useT();
  const sh = wave(t, 1) * 5;
  return (
    <AbsoluteFill style={{background: '#d9dde6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f6fb5" /><stop offset="0.45" stopColor="#f7b38c" /><stop offset="0.62" stopColor="#ffe3ae" /><stop offset="1" stopColor="#e79a8c" /></linearGradient><linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#aab2c2" /><stop offset="0.5" stopColor="#e6e9ef" /><stop offset="1" stopColor="#c3c9d6" /></linearGradient><radialGradient id="s"><stop offset="0" stopColor="#fffbe4" /><stop offset="0.2" stopColor="#ffeeb0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd28a" stopOpacity="0" /></radialGradient><linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8f97a8" /><stop offset="0.5" stopColor="#f6f7fa" /><stop offset="1" stopColor="#a8b0c0" /></linearGradient><linearGradient id="wg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1dc" /><stop offset="1" stopColor="#8f97b5" /></linearGradient>{['#f8c9b0', '#ffe9d2', '#fff8ee'].map((c, i) => <linearGradient key={i} id={'c' + i} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={['#c98a9a', '#dfa39c', '#f0c0ae'][i]} /></linearGradient>)}<clipPath id="w"><rect x={1000} y={120} width={600} height={800} rx={270} /></clipPath></defs>
<rect width={W} height={H} fill="url(#wl)" /><path d="M0 0H1920V90Q960 130 0 90Z" fill="#9aa3b5" opacity={0.5} />{[420, 1810].map((x) => <path key={x} d={`M${x} 0Q${x - 20} 540 ${x} 1080`} stroke="#9aa3b5" strokeWidth={6} fill="none" opacity={0.7} />)}
<rect x={930} y={54} width={740} height={936} rx={336} fill="#8a92a4" opacity={0.4} transform="translate(8 14)" /><rect x={930} y={54} width={740} height={936} rx={336} fill="url(#fr)" /><rect x={974} y={96} width={652} height={850} rx={296} fill="#7f889c" />
<g clipPath="url(#w)"><rect x={980} y={100} width={650} height={840} fill="url(#sk)" /><circle cx={1180} cy={540 + sh} r={420} fill="url(#s)" /><circle cx={1180} cy={540 + sh} r={46} fill="#fffdf0" />
  {[0, 1, 2].map((k) => <g key={k} fill={`url(#c${k})`}>{CL[k].map(([x, y, q], i) => <ellipse key={i} cx={900 + md(x + t * 2400 * (1 + (k > 1 ? 1 : 0)) * (k ? 1 : 1), 2400) * (1) - 300} cy={650 + k * 90 + y + sh * k} rx={q * (1.5 + k * 0.5)} ry={q * (0.5 + k * 0.16)} />)}<rect x={900} y={700 + k * 90 + sh * k} width={800} height={400} /></g>)}
  <g transform={`translate(0 ${sh * 2}) rotate(${sh * 0.12} 1640 820)`}><path d="M1700 760L1230 566L1208 500L1196 500L1206 580L1700 900Z" fill="url(#wg)" /><path d="M1700 838L1214 584L1206 580L1700 900Z" fill="#5f6a8c" /><path d="M1400 640L1380 690M1520 690L1496 762" stroke="#6f7a9a" strokeWidth={5} /><path d="M1196 500L1208 500L1216 524H1199Z" fill="#e0574a" /><circle cx={1204} cy={504} r={7 + 12 * pulse(t * 4, 0.5, 0.06)} fill="#ff5a4a" opacity={0.3 + 0.7 * pulse(t * 4, 0.5, 0.06)} /></g>
  <path d="M1000 120H1210L1060 920H1000Z" fill="#fff" opacity={0.12} /><path d="M1250 120H1300L1150 920H1100Z" fill="#fff" opacity={0.08} /></g>
<rect x={1000} y={120} width={600} height={800} rx={270} fill="none" stroke="#5f687c" strokeWidth={8} /><path d={`M1000 390V${330}Q1020 120 1300 120T1600 ${330}V390Q1300 ${340} 1000 390Z`} fill="#eef0f4" opacity={0} /><path d="M1016 300Q1050 130 1300 126T1584 300Q1300 250 1016 300Z" fill="#f4f5f8" /><path d="M1016 300Q1300 250 1584 300" stroke="#aab2c2" strokeWidth={8} fill="none" /><rect x={1250} y={250} width={100} height={17} rx={8} fill="#c3c9d6" />
<path d="M0 1080V960Q700 930 1920 970V1080Z" fill="#7f889c" opacity={0.5} /><g transform="translate(560 830)" opacity={0.9}><path d="M-330 250V-60C-330 -260 -210 -330 0 -330C210 -330 330 -260 330 -60V250Z" fill="#2f4468" /><path d="M-290 250V-60C-290 -220 -190 -290 0 -290C190 -290 290 -220 290 -60V250Z" fill="#3b5480" /><path d="M-190 -290Q0 -330 190 -290V-130Q0 -100 -190 -130Z" fill="#f1ede4" /><path d="M-250 40Q0 80 250 40V90Q0 130 -250 90Z" fill="#2f4468" /></g>
<path d={`M1000 940Q700 1020 380 1080H1700Q1650 980 1560 930Z`} fill="#ffe3ae" opacity={0.18 + 0.06 * wave(t, 1, 0.2)} />
      </svg>
    </AbsoluteFill>
  );
};
