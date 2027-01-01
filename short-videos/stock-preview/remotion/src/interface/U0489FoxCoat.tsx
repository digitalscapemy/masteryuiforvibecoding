// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));

const FX = [['m', 'M640 800L560 720L700 640L820 690L780 800Z', 0.05], ['m', 'M700 640L860 560L900 660L820 690Z', 0.2], ['m', 'M860 560L1060 560L1040 680L900 660Z', 0.12], ['m', 'M1060 560L1160 620L1120 740L1040 680Z', -0.05], ['m', 'M820 690L900 660L1040 680L980 800L780 800Z', -0.12], ['m', 'M1040 680L1120 740L1090 830L980 800Z', -0.2],
  ['l', 'M1000 790L1070 800L1050 930L1010 930Z', -0.28], ['d', 'M1010 900L1052 900L1050 950H1000Z', 0], ['l', 'M1080 790L1130 760L1120 930L1080 930Z', -0.14], ['d', 'M1080 900L1122 900L1126 950H1072Z', 0], ['l', 'M690 790L770 800L740 930L700 930Z', -0.28], ['d', 'M704 900L744 900L742 950H690Z', 0], ['l', 'M640 780L700 800L670 930L630 930Z', -0.14], ['d', 'M634 900L674 900L672 950H620Z', 0],
  ['w', 'M1060 560L1120 520L1180 610L1120 740L1060 650Z', 0], ['m', 'M1050 560L1090 420L1180 400L1160 520L1120 560Z', 0.1], ['m', 'M1180 400L1280 430L1290 500L1160 520Z', 0.22], ['w', 'M1160 520L1290 500L1390 560L1230 600Z', 0], ['m', 'M1280 430L1390 555L1290 500Z', 0], ['w', 'M1120 560L1160 520L1230 600L1150 620Z', -0.08], ['d', 'M1370 540L1400 556L1380 574L1356 562Z', 0], ['m', 'M1096 424L1080 290L1180 400Z', -0.1], ['d', 'M1104 404L1096 326L1150 396Z', 0], ['m', 'M1180 402L1230 290L1276 432Z', 0.05], ['d', 'M1198 404L1228 330L1256 420Z', 0]];

/** musang menukar bulu ikut tema musim | bulu putih ke perang, latar bertukar | tundra | sisi | low-poly | salji, karat | kiri */
export const U0489FoxCoat: React.FC = () => {
  const t = useT();
  const k = ss(0.14, 0.38, t) - ss(0.62, 0.86, t), q = (a, b) => col(a, b, k), C = {m: q('#eef4fa', '#d9642a'), l: q('#dbe6f0', '#b54b1c'), w: q('#ffffff', '#fff0dc'), d: q('#5d6b7c', '#3a2018')}, sw = 7 * wave(t, 2), br = 4 * wave(t, 2, 0.2);
  return (
    <AbsoluteFill style={{background: '#cfe4f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={q('#8fbfe0', '#f2a65a')} /><stop offset="1" stopColor={q('#eaf4fb', '#fbe0b0')} /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" /><path d="M1500 120L1580 150L1610 230L1570 310L1490 330L1420 290L1400 210L1440 140Z" fill={q('#ffffff', '#fff1c4')} opacity={0.85} />
        {[['M0 700L260 380L430 560L640 700Z', 0], ['M260 380L640 700L430 560L330 520Z', -0.1], ['M480 700L820 330L1020 540L1180 700Z', 0.02], ['M820 330L1180 700L1000 640L900 480Z', -0.12], ['M1080 700L1500 400L1700 560L1920 480V700Z', 0.03], ['M1500 400L1700 560L1640 700L1540 560Z', -0.1]].map(([d, s], i) => <path key={i} d={d} fill={sh(['#a9c9df', '#a9c9df'][0], s)} opacity={1 - k} />)}{[['M0 700L260 380L430 560L640 700Z', 0], ['M260 380L640 700L430 560L330 520Z', -0.1], ['M480 700L820 330L1020 540L1180 700Z', 0.02], ['M820 330L1180 700L1000 640L900 480Z', -0.12], ['M1080 700L1500 400L1700 560L1920 480V700Z', 0.03], ['M1500 400L1700 560L1640 700L1540 560Z', -0.1]].map(([d, s], i) => <path key={`b${i}`} d={d} fill={sh('#c9763f', s)} opacity={k} />)}
        <path d="M0 690L480 660L900 700L1400 650L1920 700V1080H0Z" fill={q('#dcebf5', '#a8743a')} /><path d="M0 860L380 820L820 900L1300 850L1920 890V1080H0Z" fill={q('#f6fbff', '#c98f45')} /><path d="M380 820L820 900L620 1080H300Z" fill={q('#e4f0f8', '#b57c38')} /><path d="M1300 850L1920 890V1000L1500 1080Z" fill={q('#e9f3fa', '#b98240')} />
        {[[150, 760, 1], [330, 720, 0.75], [1640, 760, 1.15], [1800, 730, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-12 0H12V60H-12Z" fill="#5a3b28" />{[0, 1, 2].map((j) => <g key={j}><path d={`M0 ${-230 + j * 66}L${-54 - j * 16} ${-100 + j * 56}L0 ${-84 + j * 56}Z`} fill={q('#c3dcea', '#e08a34')} /><path d={`M0 ${-230 + j * 66}L${54 + j * 16} ${-100 + j * 56}L0 ${-84 + j * 56}Z`} fill={q('#97bdd3', '#b8612a')} /></g>)}</g>)}
        <ellipse cx={880} cy={952} rx={360} ry={26} fill={q('#7fa3bd', '#5a3715')} opacity={0.45} />
        <g transform={`rotate(${sw} 620 760)`}><path d="M640 800L560 720L470 700L400 740L430 800L540 830Z" fill={C.m} /><path d="M560 720L470 700L400 740L500 760Z" fill={sh('#ffffff', -0.03)} opacity={0.3} /><path d="M400 740L330 690L300 760L360 820L430 800Z" fill={C.w} /><path d="M430 800L540 830L640 800L500 760Z" fill={C.l} /></g>
        <g>{FX.map(([c, d, s], i) => <g key={i} transform={i > 13 ? `translate(0 ${br}) rotate(${br * 0.4} 1100 560)` : undefined}><path d={d} fill={C[c]} stroke={C[c]} strokeWidth={1.5} strokeLinejoin="round" />{s !== 0 && <path d={d} fill={s > 0 ? '#fff' : '#1c2433'} opacity={Math.abs(s)} />}</g>)}<g transform={`translate(0 ${br}) rotate(${br * 0.4} 1100 560)`}><path d={`M1206 ${480 - 18 * (1 - 0.95 * pulse(t, 0.5, 0.012) - 0.95 * pulse(t, 0.05, 0.012))}L1236 480L1206 ${486}L1188 482Z`} fill="#1a1512" /></g></g>
        {A(30, (i) => { const r = mulberry32(i + 3), u = fr(r() + t * (1 + (i % 2))), x = r() * W + 90 * Math.sin(TAU * (u + r())), y = -30 + u * 1140; return <path key={i} d={`M0 ${-11}L9 0L0 11L-9 0Z`} fill={q('#ffffff', ['#e2622a', '#f0a63a', '#c94f22'][i % 3])} transform={`translate(${x} ${y}) rotate(${360 * u}) scale(${0.7 + r()})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
