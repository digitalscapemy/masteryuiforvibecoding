import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Arnab Angora seperti bola kapas bercahaya belakang: ribuan helai bulu dikira dalam canvas. */
const N = 5200;
const HR = R(4, N, (r) => { const a = r() * TAU, q = Math.sqrt(r()); return [a, q, r(), r()]; }).sort((a, b) => b[1] - a[1]);
const GR = R(7, 150, (r, i) => [i * 13 - 10 + r() * 8, 50 + r() * 170, (r() - 0.5) * 70, r()]);
const BOK = R(8, 26, (r) => [r() * W, r() * 760, 24 + r() * 80, r()]);
export const G0071AngoraRabbit: React.FC = () => {
  const t = useT(), br = wave(t, 2) * 0.02, tw = wave(t, 14) * 3 * (0.5 + 0.5 * wave(t, 1)), e1 = gate(t * 2, 0.3, 0.36, 0.42, 0.5) * 16, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.7) / 0.025), CX = 1240, CY = 700;
  return (
    <AbsoluteFill style={{background: '#e9a46a'}}>
      <Svg><defs>{lg('b', [[0, '#f9d9a0'], [0.5, '#eda06a'], [1, '#6b5a3f']])}{rg('su', [[0, '#fffbe2', 1], [0.3, '#ffe9ae', 0.8], [1, '#ffd58a', 0]])}{rg('bk', [[0, '#fff0c4', 0.55], [0.8, '#fff0c4', 0.3], [1, '#fff0c4', 0]])}{rg('pf', [[0, '#8f8a96'], [0.6, '#b5aeb5'], [1, '#e9dcd2']])}</defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1400} cy={330} r={620} fill="url(#su)" />{BOK.map(([x, y, r, q], i) => <circle key={i} cx={x + wave(t, 1, q) * 24} cy={y + wave(t, 1, q + 0.3) * 14} r={r} fill="url(#bk)" opacity={0.4 + 0.4 * wave(t, 1, q)} />)}
        <path d="M0 860C400 820 900 870 1920 830V1080H0Z" fill="#7a7a3a" />
        {[-1, 1].map((s) => { const a = (s < 0 ? -12 : 14) + wave(t, 2, s * 0.1) * 3 - s * e1; return <g key={s} transform={`translate(${CX - 90 + s * 64} 470) rotate(${a})`}><path d={sm([-40, 20, -56, -110, -34, -230, 0, -270, 34, -230, 52, -110, 38, 20])} fill="#a59aa0" /><path d={sm([-20, 10, -30, -110, -16, -210, 0, -236, 18, -210, 28, -110, 18, 10])} fill="#f2a98f" /><path d={hairs([-44, 0, -56, -110, -34, -230, 0, -270, 34, -230, 52, -110, 42, 0], 90, 44, 5 + s, 0.1, false)} stroke="#fff0dc" strokeWidth={3} fill="none" /><path d={hairs([-20, -236, 0, -262, 20, -236], 30, 74, 9 + s, 0, false)} stroke="#fffaf0" strokeWidth={3.4} fill="none" /></g>; })}
        <ellipse cx={CX} cy={CY} rx={330} ry={270} fill="url(#pf)" /></Svg>
      <Cv draw={(c) => { c.scale(2, 2); c.lineCap = 'round'; for (const [a, q, z, v] of HR) { const s = 1 + br, x = CX + Math.cos(a) * q * 350 * s, y = CY + Math.sin(a) * q * 290 * s, f = Math.max(0, 1 - Math.hypot((x - (CX - 90)) / 130, (y - 560) / 110)); if (f > 0.15) continue; const wd = wave(t, 1, x / 1600 + v * 0.1) * 0.35, A = a + (z - 0.5) * 0.7 + wd, L = (46 + z * 66) * (0.5 + q * 0.7), rim = Math.pow(q, 5) * Math.max(0.15, 0.55 - Math.sin(a) * 0.6), up = 0.5 - Math.sin(a) * q * 0.5; c.strokeStyle = mix(mix('#857c8a', '#d9cdca', up * 0.8 + v * 0.25), '#fff6e0', rim + v * 0.1); c.globalAlpha = 0.85; c.lineWidth = 1.2 + v * 1.8; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(A) * L * 0.6, y + Math.sin(A) * L * 0.6, x + Math.cos(A + wd) * L, y + Math.sin(A + wd) * L + L * 0.16); c.stroke(); } }} />
      <Svg><g transform={`translate(${CX - 90} 560)`}><ellipse rx={112} ry={92} fill="#a59ca4" opacity={0.9} /><path d={hairs([-112, 0, -80, -70, 0, -96, 80, -70, 112, 0, 80, 70, 0, 92, -80, 70], 170, 40, 4, 0, true)} stroke="#cbbfc2" strokeWidth={3} fill="none" /><path d={hairs([-60, -80, 0, -98, 60, -80], 44, 70, 6, 0.1, false)} stroke="#f2e6de" strokeWidth={3} fill="none" />{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 62} -8)`}><ellipse rx={23} ry={25} fill="#1a1216" /><circle cx={6} cy={-9} r={8} fill="#fff" /><circle cx={-7} cy={9} r={4} fill="#c98a5a" />{bl > 0.05 && <ellipse rx={25} ry={27 * bl} cy={-26 * (1 - bl)} fill="#a59ca4" />}</g>)}<path d={`M-15 ${34 + tw}Q0 ${26 + tw} 15 ${34 + tw}L0 ${50 + tw}Z`} fill="#e58a86" /><path d={`M0 ${50 + tw}V62Q-16 76 -30 66M0 62Q16 76 30 66`} stroke="#6b5560" strokeWidth={4} fill="none" strokeLinecap="round" />{[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={s + '' + i} d={`M${s * 28} ${46 + i * 8 + tw}Q${s * 90} ${36 + i * 16 + tw * 2} ${s * 150} ${40 + i * 24 + tw * 3}`} stroke="#fff6e8" strokeWidth={2.6} fill="none" opacity={0.85} />))}</g>
        {GR.map(([x, h, b, q], i) => { const s = wave(t, 2, -x / 1900 + q * 0.05) * 14; return <path key={i} d={`M${x - 6} 1090Q${x + b * 0.3} ${1080 - h * 0.6} ${x + b + s} ${1080 - h}Q${x + b * 0.4 + 8} ${1080 - h * 0.5} ${x + 7} 1090Z`} fill={['#3f4a22', '#5a6a2f', '#8a8f3f', '#d9b45f'][Math.floor(q * 4)]} />; })}</Svg>
    </AbsoluteFill>
  );
};
