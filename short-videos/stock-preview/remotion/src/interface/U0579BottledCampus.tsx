// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** pusat data kecil dalam botol | ombak kecil, botol bergoyang | rak kayu | sisi | ukiran tembaga | sepia, hijau | atas */
export const U0579BottledCampus: React.FC = () => {
  const t = useT();
  const wv = (y, a, n, s, p, k) => { const f = (x, o) => y + o + a * Math.sin(TAU * (x / 1920 * n - t * s) + p) + a * 0.35 * Math.sin(TAU * (x / 1920 * n * 2 + t * s) + p); return <g key={k}><path d={'M-10 1090V' + f(0, 0) + A(81, (i) => `L${i * 24} ${f(i * 24, 0).toFixed(1)}`).join('') + 'V1090Z'} fill={k % 2 ? '#d9cfa8' : '#cfc79c'} stroke="#3b2c18" strokeWidth={6} />{A(6, (j) => <path key={j} d={A(81, (i) => `${i ? 'L' : 'M'}${i * 24} ${f(i * 24, 16 + j * 15 + j * j).toFixed(1)}`).join('')} stroke="#3b2c18" strokeWidth={4.2 - j * 0.45} fill="none" strokeDasharray={`${90 - j * 9} ${14 + j * 12} ${40 + j * 5} ${10 + j * 9}`} opacity={0.75} />)}</g>; };
  const rk = 5 * wave(t, 1, 0.1), by = 14 * wave(t, 2);
  const BD = 'M-470 -150H250C330 -150 350 -84 430 -72H540V72H430C350 84 330 150 250 150H-470C-540 150 -560 90 -560 0S-540 -150 -470 -150Z';
  return (
    <AbsoluteFill style={{background: '#efe2c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="h1" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 4.5H9" stroke="#3b2c18" strokeWidth="2.4" /></pattern><pattern id="h2" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 5H10" stroke="#3b2c18" strokeWidth="2.2" /></pattern><pattern id="sk" width="1920" height="26" patternUnits="userSpaceOnUse"><path d="M0 13H1920" stroke="#8a7146" strokeWidth="2.4" strokeDasharray="160 22 60 16 220 40" opacity=".5" /></pattern><clipPath id="bt"><path d={BD} /></clipPath></defs>
        <rect width={W} height={H} fill="#efe2c4" /><rect width={W} height={700} fill="url(#sk)" />{[[330, 190, 1.2], [1420, 130, 0.95], [1000, 250, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.35)} ${y}) scale(${s})`} ><path d="M-150 40C-190 40 -190 -14 -146 -18C-140 -70 -66 -84 -40 -46C-10 -92 78 -76 80 -22C130 -30 148 40 96 40Z" fill="#efe2c4" stroke="#3b2c18" strokeWidth={5} /><path d="M-120 24C-60 40 20 40 80 22L96 40H-150Z" fill="url(#h1)" opacity={0.65} /></g>)}
        {[0, 1, 2].map((i) => <path key={i} d={`M${560 + i * 70 + 20 * wave(t, 1, i * 0.2)} ${330 - i * 34}q18 -20 34 0q16 -20 34 0`} stroke="#3b2c18" strokeWidth={5} fill="none" strokeLinecap="round" />)}{wv(700, 20, 4, 1, 0, 0)}
        <g transform={`translate(1080 ${640 + by}) rotate(${-9 + rk})`}><path d={BD} fill="#a9bf9a" /><g clipPath="url(#bt)"><path d="M-560 74Q-300 52 -60 72T560 66V160H-560Z" fill="#7f8a52" stroke="#3b2c18" strokeWidth={5} /><path d="M-560 84Q-300 62 -60 82T560 76V160H-560Z" fill="url(#h1)" opacity={0.6} />
        {[[-430, 150, 96], [-250, 210, 130], [-10, 170, 104]].map(([x, w, h], i) => <g key={i}><rect x={x} y={70 - h} width={w} height={h} fill="#f3e8cc" stroke="#3b2c18" strokeWidth={5} /><path d={`M${x + w} ${70 - h}l34 -18v${h}l-34 18Z`} fill="#c9b98c" stroke="#3b2c18" strokeWidth={5} /><path d={`M${x + w} ${70 - h}l34 -18v${h}l-34 18Z`} fill="url(#h1)" opacity={0.7} /><path d={`M${x} ${70 - h}l34 -18h${w}l-34 18Z`} fill="#dccfa4" stroke="#3b2c18" strokeWidth={5} />{A(Math.floor(w / 30), (j) => <g key={j}><rect x={x + 12 + j * 30} y={84 - h} width={18} height={h - 30} fill="#3b2c18" /><rect x={x + 15 + j * 30} y={88 - h} width={12} height={h - 38} fill="#e8b93e" opacity={0.25 + 0.7 * wave(t, 2, (j * 3 + i) * 0.17)} /></g>)}</g>)}
        <path d="M236 70V-60M210 -20L236 -66L262 -20M216 10H256" stroke="#3b2c18" strokeWidth={6} fill="none" />{[0, 1].map((i) => { const u = fr(t * 2 + i / 2); return <path key={i} d={`M${236 - 14 - 34 * u} ${-70 - 20 * u}Q236 ${-94 - 44 * u} ${236 + 14 + 34 * u} ${-70 - 20 * u}`} stroke="#3b2c18" strokeWidth={5} fill="none" opacity={Math.sin(Math.PI * u)} />; })}{[-476, 196, 300].map((x, i) => <g key={x}><path d={`M${x} 76V44`} stroke="#3b2c18" strokeWidth={6} /><ellipse cx={x} cy={26} rx={20} ry={28} fill="#6f8550" stroke="#3b2c18" strokeWidth={4} /><ellipse cx={x + 6} cy={28} rx={12} ry={22} fill="url(#h1)" opacity={0.7} /></g>)}</g>
        <path d={BD} fill="url(#h2)" opacity={0.16} /><path d="M-470 96H250C316 96 330 62 430 50V72C350 84 330 150 250 150H-470C-530 150 -552 104 -558 50C-540 90 -510 96 -470 96Z" fill="url(#h2)" opacity={0.55} /><path d="M-470 -124H200M-510 -104Q-530 -70 -534 -20" stroke="#f8f3de" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.85} /><path d={BD} fill="none" stroke="#3b2c18" strokeWidth={9} /><path d="M536 -84H566V84H536Z" fill="#a9bf9a" stroke="#3b2c18" strokeWidth={7} /><path d="M566 -58L650 -50V50L566 58Z" fill="#c08a4e" stroke="#3b2c18" strokeWidth={7} /><path d="M566 6L650 4V50L566 58Z" fill="url(#h1)" /></g>
        {wv(790, 26, 3, 2, 1, 1)}{wv(930, 30, 2, 1, 3, 2)}
      </svg>
    </AbsoluteFill>
  );
};
