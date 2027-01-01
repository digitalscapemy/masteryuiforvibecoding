// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const Sp = ({x, y, w, h, l}) => <g transform={`translate(${x} ${y}) rotate(${l})`}><path d={`M${-w} 10C${-w * 0.5} 0 ${-w * 0.18} ${-h * 0.5} 0 ${-h}C${w * 0.18} ${-h * 0.5} ${w * 0.5} 0 ${w} 10Z`} fill="url(#bk)" /><path d={`M${-w * 0.5} 4C${-w * 0.25} ${-h * 0.1} ${-w * 0.1} ${-h * 0.5} 0 ${-h * 0.94}C${-w * 0.02} ${-h * 0.5} ${-w * 0.12} ${-h * 0.1} ${-w * 0.28} 6Z`} fill="#cdbcff" opacity={0.85} /><path d={`M${w * 0.62} 6C${w * 0.3} ${-h * 0.06} ${w * 0.14} ${-h * 0.4} ${w * 0.04} ${-h * 0.8}C${w * 0.2} ${-h * 0.3} ${w * 0.4} 0 ${w * 0.8} 8Z`} fill="#7d3cff" opacity={0.6} /></g>;
const r = mulberry32(212);
const PT = Array.from({length: 7}, (_, j) => Array.from({length: 9 + (j % 2)}, (_, i) => ({x: (i - (8 + (j % 2)) / 2) * 66, z: (j - 3) * 62, p: r()}))).flat();
/** Magnet penggenggam menarik cecair ferro; duri hitam berkilat tumbuh dan surut. */
export const Z0212FerrofluidGrip: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  const near = kf(t, [0, 0.06], [0.3, 1], [0.5, 0.94], [0.58, 1], [0.86, 0.06]), my = 250 + near * 190, mx = 1240 + 26 * wave(t, 1);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#efeaf8" /><stop offset="0.5" stopColor="#cfc4e6" /><stop offset="1" stopColor="#8d7bb8" /></linearGradient><linearGradient id="bk" x1="0" x2="1"><stop offset="0" stopColor="#0a0812" /><stop offset="0.45" stopColor="#38305a" /><stop offset="0.6" stopColor="#0d0a18" /><stop offset="1" stopColor="#241147" /></linearGradient><linearGradient id="ch" x1="0" x2="1"><stop offset="0" stopColor="#6a6f80" /><stop offset="0.2" stopColor="#fff" /><stop offset="0.45" stopColor="#8b91a3" /><stop offset="0.7" stopColor="#dfe3ec" /><stop offset="1" stopColor="#4c5060" /></linearGradient><radialGradient id="sd"><stop offset="0" stopColor="#1d1236" stopOpacity="0.65" /><stop offset="1" stopColor="#1d1236" stopOpacity="0" /></radialGradient><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0.25" /></linearGradient><radialGradient id="po" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor="#5b4f86" /><stop offset="0.3" stopColor="#171226" /><stop offset="1" stopColor="#05040a" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#bg)" /><path d="M0 830H1920V1080H0Z" fill="#a696cb" /><path d="M0 830H1920V836H0Z" fill="#fff" opacity={0.7} /><ellipse cx={1240} cy={935} rx={600} ry={80} fill="url(#sd)" />
<path d="M800 800C800 930 980 956 1240 956S1680 930 1680 800Z" fill="url(#gl)" opacity={0.5} /><ellipse cx={1240} cy={800} rx={440} ry={112} fill="#fff" opacity={0.55} /><ellipse cx={1240} cy={806} rx={416} ry={98} fill="url(#po)" /><path d="M870 790Q960 730 1130 716Q960 750 890 806Z" fill="#cdbcff" opacity={0.7} />{[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <ellipse key={i} cx={1240} cy={806} rx={200 + u * 200} ry={(200 + u * 200) * 0.235} fill="none" stroke="#a78bff" strokeWidth={3} opacity={(1 - u) * 0.5} />; })}
{PT.map((p, i) => { const d = Math.hypot((p.x - (mx - 1240)) / 250, p.z / 190), k = Math.max(0, 1 - d * d * 0.8), h = (14 + 250 * near * k * k + 30 * near * k) * (1 + 0.07 * wave(t, 6, p.p)), x = 1240 + p.x * (0.86 + p.z * 0.0006); return Math.hypot(p.x / 350, p.z / 230) < 1 && <Sp key={i} x={x} y={806 + p.z * 0.4} w={36} h={h} l={(-p.x + (mx - 1240)) * -0.05 * near} />; })}
{near > 0.5 && <path d={`M${mx - 26} ${my + 60}Q${mx - 8} ${my + 170} ${mx - 40} 760H${mx + 40}Q${mx + 8} ${my + 170} ${mx + 26} ${my + 60}Z`} fill="url(#bk)" opacity={ez((near - 0.8) * 5)} />}
{Array.from({length: 11}, (_, i) => { const a = (i - 5) / 5, h = (52 + 90 * near * (1 - a * a * 0.7)) * (1 + 0.06 * wave(t, 5, i * 0.17)); return <g key={i} transform={`translate(${mx + a * 88} ${my + 22 - Math.abs(a) * 10}) rotate(${180 - a * 52})`}><Sp x={0} y={0} w={25} h={h} l={0} /></g>; })}
<path d={`M${mx - 118} ${my - 20}Q${mx} ${my + 70} ${mx + 118} ${my - 20}Z`} fill="url(#po)" />
<path d={`M${mx - 46} -20V${my - 210}H${mx + 46}V-20Z`} fill="url(#ch)" /><rect x={mx - 100} y={my - 230} width={200} height={70} rx={16} fill="#3b2a6b" /><rect x={mx - 100} y={my - 216} width={200} height={9} fill="#a78bff" /><rect x={mx - 118} y={my - 160} width={236} height={150} rx={20} fill="url(#ch)" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={mx - 124} y={my - 142 + i * 20} width={248} height={12} rx={6} fill={i % 2 ? '#c97b3a' : '#e59a55'} />)}<rect x={mx - 122} y={my - 22} width={244} height={16} rx={8} fill="#22183f" />
{Array.from({length: 6}, (_, i) => { const s = i % 2 ? 1 : -1, k = 1 + (i >> 1) * 0.5; return <path key={i} d={`M${mx + s * 120} ${my - 140}C${mx + s * 300 * k} ${my - 160} ${mx + s * 300 * k} ${my + 130} ${mx + s * 110} ${my + 110 + i * 10}`} fill="none" stroke="#7d3cff" strokeWidth={3} strokeDasharray="6 18" strokeDashoffset={-t * 240} opacity={near * 0.6} strokeLinecap="round" />; })}
    </svg></AbsoluteFill>
  );
};
