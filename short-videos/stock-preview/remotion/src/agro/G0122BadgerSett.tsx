import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Engraving hitam putih: luak mengintai dari sarang bawah tembok hidup, arsiran jejari dan daun hijau. */
const K = '#14181a', P = '#f1ecdf';
const RT = R(4, 26, (r) => { let x = 120 + r() * 1700, y = 60 + r() * 220, d = `M${x} ${y}`; for (let i = 0; i < 5; i++) { x += (r() - 0.5) * 130; y += 60 + r() * 60; d += `S${x - 30} ${y - 40} ${x} ${y}`; } return d; });
export const G0122BadgerSett: React.FC = () => {
  const t = useT(), o = 0.5 - 0.5 * Math.cos(t * TAU * 2), z = 0.74 + o * 0.3, sn = wave(t, 12) * 3, hd = wave(t, 1) * 5, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.5) / 0.03), CX = 1180, CY = 690;
  return (
    <AbsoluteFill style={{background: P}}><Svg>
      <defs>{rg('h', [[0, '#05080a'], [0.7, '#10171a'], [1, '#1f2a2c']])}<clipPath id="hl"><path d={sm([CX - 360, 940, CX - 380, 700, CX - 260, 480, CX, 400, CX + 260, 480, CX + 370, 700, CX + 350, 940])} /></clipPath></defs>
      <path d={Array.from({length: 76}, (_, i) => `M0 ${i * 14.4}Q${480} ${i * 14.4 + Math.sin(i * 0.5) * 16} 960 ${i * 14.4}T1920 ${i * 14.4}`).join('')} stroke={K} strokeWidth={3} opacity={0.3} fill="none" />
      {Array.from({length: 120}, (_, i) => { const a = -Math.PI * 1.06 + (i / 119) * Math.PI * 1.12, r0 = 400 + (i % 3) * 14, r1 = 560 + ((i * 37) % 90); return <path key={i} d={`M${CX + Math.cos(a) * r0} ${CY + 60 + Math.sin(a) * r0 * 0.86}L${CX + Math.cos(a) * r1} ${CY + 60 + Math.sin(a) * r1 * 0.9}`} stroke={K} strokeWidth={4 + (i % 4)} strokeLinecap="round" />; })}
      <path d={RT.join('')} stroke={K} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={RT.join('')} stroke={P} strokeWidth={12} fill="none" strokeLinecap="round" /><path d={RT.join('')} stroke={K} strokeWidth={3} strokeDasharray="14 8" fill="none" />
      <path d={sm([CX - 360, 940, CX - 380, 700, CX - 260, 480, CX, 400, CX + 260, 480, CX + 370, 700, CX + 350, 940])} fill="url(#h)" stroke={K} strokeWidth={10} />
      <g clipPath="url(#hl)"><g transform={`translate(${CX} ${CY + 130 - o * 40}) scale(${z}) rotate(${hd})`}>
        <path d={sm([-230, 300, -250, 60, -170, -80, 170, -80, 250, 60, 230, 300])} fill="#39444a" />{R(8, 190, (r, i) => { const x = -230 + r() * 460, y = -60 + r() * 330; return <path key={i} d={`M${x} ${y}q${x * 0.03} 18 ${x * 0.09} ${34 + r() * 18}`} stroke={i % 3 ? P : '#8f9a9c'} strokeWidth={3.4} opacity={0.75} fill="none" strokeLinecap="round" />; })}
        {[-1, 1].map((s) => <g key={s}><circle cx={s * 128} cy={-160} r={38} fill={K} stroke={P} strokeWidth={5} /><path d={`M${s * 110} ${-190}a38 38 0 0 1 ${s * 40} 8`} stroke={P} strokeWidth={13} fill="none" strokeLinecap="round" /></g>)}
        <path d={sym([0, -210, 90, -196, 150, -120, 140, -20, 90, 60, 60, 140, 34, 176, 0, 184])} fill={P} stroke={K} strokeWidth={6} />{[-1, 1].map((s) => <path key={s} d={sm([s * 36, -204, s * 96, -186, s * 126, -110, s * 104, -30, s * 70, 40, s * 44, 110, s * 30, 90, s * 40, 10, s * 44, -80])} fill={K} />)}{R(9, 70, (r, i) => { const s = i % 2 ? 1 : -1, y = -180 + r() * 220, x = s * (14 - y * 0.02 + r() * 14); return <path key={i} d={`M${x} ${y}q${s * 3} 10 ${s * 2} 22`} stroke={K} strokeWidth={2.4} opacity={0.5} fill="none" />; })}{[-1, 1].map((s) => <g key={s}><circle cx={s * 72} cy={-60} r={19} fill={K} stroke={P} strokeWidth={5} /><circle cx={s * 72 - 5} cy={-66} r={5.5} fill="#fff" />{bl > 0.05 && <ellipse cx={s * 72} cy={-60} rx={20} ry={20 * bl} fill="#39444a" />}</g>)}
        <g transform={`translate(${sn} ${Math.abs(sn)})`}><path d={sym([0, 120, 40, 124, 46, 152, 22, 178, 0, 184])} fill={K} /><ellipse cx={-12} cy={136} rx={12} ry={7} fill={P} opacity={0.6} /><path d="M0 184v14M-30 200q30 22 60 0" stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        {[-1, 1].map((s) => <g key={s}><path d={sm([s * 90, 220, s * 150, 200, s * 190, 240, s * 170, 290, s * 110, 290])} fill={K} stroke={P} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${s * (106 + i * 22)} 282l${s * 3} 32`} stroke={P} strokeWidth={9} strokeLinecap="round" />)}</g>)}</g></g>
      <path d="M0 950C300 900 600 960 820 930S1500 950 1920 900V1080H0Z" fill={K} /><path d={R(6, 260, (r) => { const x = r() * W, y = 930 + r() * 150; return `M${x} ${y}q${12 + r() * 20} ${-8 + r() * 16} ${30 + r() * 30} 0`; }).join('')} stroke={P} strokeWidth={4} fill="none" strokeLinecap="round" />
      {R(5, 92, (r, i) => { const x = r() * W, y = -10 + r() * 190 - Math.abs(x - CX) * -0.02, s = 0.8 + r() * 1, a = r() * 360; return <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, r()) * 6}) scale(${s})`}><path d="M0 46C-36 24 -34 -20 0 -46C34 -20 36 24 0 46Z" fill={i % 3 ? '#3f8a5a' : '#2a6b45'} stroke={K} strokeWidth={4} /><path d="M0 46V-40M0 26L-18 10M0 26L18 10M0 4L-18 -12M0 4L18 -12" stroke={K} strokeWidth={3} /></g>; })}
      {R(12, 22, (r, i) => { const side = i % 2, x = side ? 1600 + r() * 320 : r() * 640, h = 150 + r() * 260, q = r(), b = wave(t, 1, q) * 12 + (side ? -40 : 40); return <g key={i}><path d={`M${x} 1000Q${x + b * 0.2} ${1000 - h * 0.6} ${x + b} ${1000 - h}`} stroke={K} strokeWidth={6} fill="none" />{Array.from({length: 9}, (_, j) => { const u = 0.2 + j * 0.09, X = x + b * u * u, Y = 1000 - h * u, l = 60 * Math.sin(u * 2.9) + 8; return <path key={j} d={`M${X} ${Y}q${-l * 0.6} -14 ${-l} 6q${l * 0.5} 10 ${l} -6M${X} ${Y}q${l * 0.6} -14 ${l} 6q${-l * 0.5} 10 ${-l} -6`} fill="#3f8a5a" stroke={K} strokeWidth={2.6} />; })}</g>; })}
      {R(14, 8, (r, i) => { const u = (t + r()) % 1, q = r(); return <path key={i} transform={`translate(${r() * W + wave(t, 2, q) * 70} ${u * 1180 - 50}) rotate(${q * 360 + wave(t, 2, q) * 60})`} d="M0 30C-24 16 -22 -14 0 -30C22 -14 24 16 0 30Z" fill="#5fae6f" stroke={K} strokeWidth={4} />; })}
      <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={K} strokeWidth={14} />
    </Svg></AbsoluteFill>
  );
};
