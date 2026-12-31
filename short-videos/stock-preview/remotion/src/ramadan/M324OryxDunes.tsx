import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Oryx Arab di gurun putih: menoleh turun naik, bayang berayun ikut cahaya. Bentuk geometri lengkung. */
const dune = (y: number, a: number, k: number, ph: number, n: number) => `M-20 ${y}${Array.from({length: 49}, (_, i) => { const x = -20 + i * 41; return `L${x} ${(y - a * (0.5 + 0.5 * Math.sin(x / k + ph)) ** 1.5 + n).toFixed(1)}`; }).join('')}`;
const Oryx: React.FC<{t: number; ph: number; sil?: string}> = ({t, ph, sil}) => {
  const q = 0.5 - 0.5 * Math.cos(Math.PI * 2 * (t + ph)), k = q * q * (3 - 2 * q), c = (x: string) => sil ?? x, tail = wave(t, 3, ph) * 16;
  const nx = 268 + 40 * k, ny = -560 + 300 * k, ha = 6 + 40 * k;
  const leg = (x: number, d: number, far?: boolean) => <g><path d={`M${x - 26} -230C${x - 24} -170 ${x - 16 + d} -150 ${x - 11 + d} -116L${x - 12} 0H${x + 12}L${x + 12 + d} -116C${x + 20} -160 ${x + 34} -180 ${x + 36} -230Z`} fill={c(far ? '#d8b99c' : '#fffaf0')} /><path d={`M${x - 13 + d * 0.8} -96L${x - 12} -22H${x + 12}L${x + 13 + d * 0.8} -96Z`} fill={c(far ? '#5a2f28' : '#6f3a2c')} /><path d={`M${x - 14} 0L${x - 12} -20H${x + 12}L${x + 16} 0Z`} fill={c('#26181c')} /></g>;
  return (
    <g>
      <path d={`M-262 -390C-310 -350 ${-318 + tail} -280 ${-306 + tail} -210C${-300 + tail} -150 ${-286 + tail} -130 ${-292 + tail} -100C${-262 + tail} -140 -262 -230 -246 -300Z`} fill={c('#3d2420')} />
      {leg(-196, 8, true)}{leg(150, -4, true)}
      <path d={`M150 -410C200 -440 ${nx - 60} ${ny + 30} ${nx - 34} ${ny - 26}L${nx + 46} ${ny + 30}C${nx + 10} ${ny + 110} 250 -300 190 -250Z`} fill={c('#fffaf0')} /><path d={`M206 -262C250 -310 ${nx + 6} ${ny + 110} ${nx + 40} ${ny + 34}L${nx + 20} ${ny + 26}C${nx - 14} ${ny + 90} 230 -330 180 -290Z`} fill={c('#c98f6a')} />
      <path d="M-262 -380C-220 -430 -80 -410 20 -408C90 -406 150 -440 200 -410C240 -380 230 -280 180 -234C100 -200 -100 -196 -200 -220C-260 -240 -290 -320 -262 -380Z" fill={c('#fffaf0')} /><path d="M-240 -270C-120 -220 80 -220 210 -290C200 -250 190 -240 180 -234C100 -200 -100 -196 -200 -220C-220 -230 -232 -248 -240 -270Z" fill={c('#e3bf9c')} />
      {leg(-226, -8)}{leg(186, 6)}
      <g transform={`translate(${nx} ${ny}) rotate(${ha})`}>
        <path d="M-20 -30C-60 -170 -100 -290 -176 -420C-122 -300 -70 -170 -36 -26Z" fill={c('#5a2f28')} transform="translate(12 6)" /><path d="M-6 -34C-40 -180 -76 -300 -150 -440C-92 -310 -44 -180 -22 -28Z" fill={c('#26181c')} />
        {!sil && Array.from({length: 8}, (_, i) => <path key={i} d={`M${-28 - i * 9} ${-64 - i * 24}l15 -5`} stroke="#c98f6a" strokeWidth={4} />)}
        <path d="M-44 -14C-84 -30 -100 -20 -112 2C-90 14 -62 14 -40 6Z" fill={c('#fffaf0')} /><path d="M-50 -8C-76 -18 -90 -12 -100 0C-82 6 -64 6 -48 2Z" fill={c('#c98f6a')} />
        <path d="M-46 -30C-10 -54 30 -40 60 -6C90 24 128 54 134 76C136 96 112 102 92 94C50 86 -20 60 -46 26Z" fill={c('#fffaf0')} />
        <path d="M2 -36C24 -32 44 -20 58 -4L44 26C26 14 8 -6 2 -36Z" fill={c('#3d2420')} /><path d="M8 -8C14 18 36 50 62 82L38 74C18 56 -2 26 -8 -2Z" fill={c('#3d2420')} /><path d="M84 30C108 48 130 62 134 76C120 78 98 70 78 54Z" fill={c('#3d2420')} />
        <circle cx={14} cy={-6} r={8} fill={c('#26181c')} />{!sil && <circle cx={16} cy={-9} r={3} fill="#fff" />}
      </g>
    </g>
  );
};
export const M324OryxDunes: React.FC = () => {
  const t = useT(), sk = 58 + wave(t, 1) * 12;
  const D: [number, number, number, number, string, string][] = [[640, 120, 270, 0.4, '#f3cdb0', '#fff1de'], [760, 150, 340, 2.4, '#e6ab8a', '#ffe2c6'], [870, 110, 420, 4.6, '#fff3e2', '#ffffff'], [1010, 80, 300, 1.2, '#c9765a', '#f6b990']];
  return (
    <AbsoluteFill style={{background: '#f0b596'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7c3f4e" /><stop offset="0.6" stopColor="#e2937a" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {[430, 360, 290, 220].map((R, i) => <circle key={R} cx={620} cy={470} r={R + wave(t, 1, -i * 0.12) * 10} fill={['#c96f66', '#df8d72', '#f3b487', '#fff0cf'][i]} />)}
        {D.slice(0, 2).map(([y, a, k, p, c, l], i) => <g key={i}>{Array.from({length: 6}, (_, j) => <path key={j} d={`${dune(y, a, k, p, j * 26)}V1100H-20Z`} fill={j ? c : l} opacity={j ? 1 - j * 0.02 : 1} stroke={l} strokeWidth={j ? 1.6 : 0} />)}</g>)}
        {[[1500, 660, 0.24, 0.3], [1640, 672, 0.2, 0.6]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${i ? -s : s} ${s})`}><Oryx t={t} ph={p} sil="#8f4a48" /></g>)}
        {D.slice(2, 3).map(([y, a, k, p, c, l], i) => <g key={i}><path d={`${dune(y, a, k, p, 0)}V1100H-20Z`} fill={c} />{Array.from({length: 11}, (_, j) => <path key={j} d={dune(y + 14 + j * 17, a * (1 - j * 0.05), k, p, 0)} fill="none" stroke="#e6ab8a" strokeWidth={3.4} strokeDasharray="190 26" strokeDashoffset={-216 * t * (j % 2 ? 1 : 2) + j * 40} opacity={0.75 - j * 0.04} />)}</g>)}
        {/* bayang + oryx utama */}
        <g transform="translate(620 926) scale(0.86)"><g transform={`skewX(${-sk}) scale(1 -0.42)`} opacity={0.5}><g transform="scale(1 1)"><Oryx t={t} ph={0} sil="#b5674f" /></g></g><Oryx t={t} ph={0} /></g>
        {D.slice(3).map(([y, a, k, p, c, l], i) => <g key={i}>{Array.from({length: 5}, (_, j) => <path key={j} d={`${dune(y, a, k, p, j * 22)}V1100H-20Z`} fill={j ? ['#c9765a', '#b9654f', '#a65546', '#8f4740'][j - 1] : l} />)}</g>)}
        {[[1330, 1010, 1], [1460, 1030, 0.7], [170, 1010, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[-60, -40, -20, 0, 20, 40, 60].map((a, k) => <path key={a} transform={`rotate(${a + wave(t, 2, k * 0.06 + i * 0.2) * 6})`} d={`M-6 30Q0 -60 ${a * 0.3} ${-150 + Math.abs(a)}Q6 -60 7 30Z`} fill={k % 2 ? '#5a2f38' : '#7c3f4e'} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
