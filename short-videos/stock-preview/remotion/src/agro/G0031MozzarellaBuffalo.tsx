import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Poster retro: kerbau Mediterranean memandang bebola mozarela yang ditarik garpu, daun selasih. */
const RD = '#d23a2a', GR = '#2f6b45', CR = '#f6ecd6', K = '#2a1c1a';
const BAS = 'M0 50C-40 30 -44 -20 0 -56C44 -20 40 30 0 50Z';
export const G0031MozzarellaBuffalo: React.FC = () => {
  const t = useT(), p = gate(t, 0.05, 0.4, 0.55, 0.9), fy = 560 - p * 250, sw = wave(t, 2) * 10 * p, nd = wave(t, 1, 0.2) * 3, ch = wave(t, 8) * 5, eye = -p * 7;
  const strand = (x0: number, x1: number, w0: number, q: number) => { const y0 = 738, y1 = fy + 96, m = (y0 + y1) / 2, th = w0 * (1 - p * 0.72), bx = (x0 + x1) / 2 + Math.sin(t * TAU * 2 + q) * 12 * p; return <path key={q} d={`M${x0 - w0} ${y0}C${x0 - th} ${y0 - 60} ${bx - th} ${m + 20} ${bx - th} ${m}S${x1 - th} ${y1 + 30} ${x1 - w0 * 0.8} ${y1}H${x1 + w0 * 0.8}C${x1 + th} ${y1 + 30} ${bx + th} ${m + 20} ${bx + th} ${m}S${x0 + th} ${y0 - 60} ${x0 + w0} ${y0}Z`} fill="#fffaf0" stroke="#e3d4b4" strokeWidth={4} />; };
  return (
    <AbsoluteFill style={{background: CR}}><Svg>
      <defs>{rg('m', [[0, '#ffffff'], [0.7, '#fbf3e2'], [1, '#dfcfae']], 0.4, 0.3, 0.75)}{lg('bf', [[0, '#4a3b38'], [1, '#221817']])}{lg('fk', [[0, '#eef2f2'], [1, '#9fb0b2']], 1, 0)}</defs>
      <path d={Array.from({length: 24}, (_, i) => { const a = (i / 24 + t / 12) * TAU, b = a + TAU / 48; return `M1290 620L${1290 + Math.cos(a) * 1900} ${620 + Math.sin(a) * 1900}L${1290 + Math.cos(b) * 1900} ${620 + Math.sin(b) * 1900}Z`; }).join('')} fill="#f3d9a6" opacity={0.7} /><circle cx={1290} cy={560} r={330} fill={GR} /><circle cx={1290} cy={560} r={300} fill="none" stroke={CR} strokeWidth={6} />
      <g transform={`rotate(${nd} 560 900)`}>
        <path d={sm([100, 1000, 130, 760, 260, 620, 430, 560, 640, 600, 760, 760, 780, 1000])} fill="url(#bf)" />
        <path d={tube([470, 420, 340, 430, 210, 360, 180, 230, 250, 170], [36, 36, 28, 18, 3])} fill="#6b5a50" stroke={K} strokeWidth={6} /><path d={tube([600, 410, 730, 400, 850, 320, 860, 200, 790, 150], [36, 36, 28, 18, 3])} fill="#8b7566" stroke={K} strokeWidth={6} />{[-1, 1].map((s) => [0, 1, 2, 3].map((i) => <path key={s + '' + i} d={`M${535 + s * (130 + i * 42)} ${396 - i * i * 4}q${s * 12} 26 0 54`} stroke={K} strokeWidth={4} fill="none" opacity={0.6} />))}
        <path d={sm([430, 500, 330, 500 + wave(t, 3) * 7, 250, 550 + wave(t, 3) * 9, 300, 600, 420, 570])} fill="#3b2e2b" stroke={K} strokeWidth={5} /><path d={sm([650, 490, 740, 480 + wave(t, 3) * 7, 820, 530 + wave(t, 3) * 9, 770, 580, 660, 560])} fill="#3b2e2b" stroke={K} strokeWidth={5} />
        <path d={sym([0, 380, 84, 392, 128, 480, 120, 600, 104, 720, 128, 820, 92, 890, 0, 904], 540)} fill="url(#bf)" stroke={K} strokeWidth={6} /><path d={hairs([470, 404, 540, 384, 610, 404], 34, 54, 4, 0.2, false)} stroke="#6b5a50" strokeWidth={7} fill="none" strokeLinecap="round" />
        {[-1, 1].map((s) => <g key={s}><ellipse cx={540 + s * 74} cy={556} rx={34} ry={32} fill="#fff8ea" stroke={K} strokeWidth={6} /><circle cx={540 + s * 74 + 13} cy={556 + eye} r={17} fill={K} /><circle cx={540 + s * 74 + 8} cy={550 + eye} r={5} fill="#fff" /><path d={`M${540 + s * 74 - 40} ${514 - p * 8}q40 -26 80 0`} stroke="#8b7566" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
        <path d={sym([0, 770, 110, 778, 132, 830, 92, 892, 0, 904], 540)} fill="#8b7566" stroke={K} strokeWidth={5} />{[-1, 1].map((s) => <path key={s} d={sm([540 + s * 34, 820, 540 + s * 70, 806, 540 + s * 84, 832, 540 + s * 54, 850])} fill={K} />)}
        <g transform={`translate(660 ${866 + ch}) rotate(${ch * 2})`}><path d="M-40 0Q20 -20 70 -6" stroke={GR} strokeWidth={8} fill="none" /><path d={BAS} transform="translate(90 -14) rotate(80) scale(.9)" fill="#4f9a5f" stroke={GR} strokeWidth={5} /></g><path d={`M480 ${868 + ch * 0.6}Q560 ${890 + ch} 650 ${862 + ch * 0.6}`} stroke={K} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
      <rect y={900} width={W} height={180} fill={RD} /><rect y={900} width={W} height={16} fill="#8f2018" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${i * 120} 1080V960h60v120zM${i * 120 + 60} 1080v-60h60v60z`} fill={CR} opacity={0.95} />)}
      <ellipse cx={1290} cy={892} rx={370} ry={44} fill="#b9c9c4" /><ellipse cx={1290} cy={878} rx={370} ry={44} fill="#fff" stroke="#9fb0b2" strokeWidth={5} /><ellipse cx={1290} cy={876} rx={270} ry={27} fill="#e9eeea" />
      {[[1060, 850, -70], [1100, 870, -110], [1510, 850, 60], [1470, 872, 100]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.2) * 3})`}><path d={BAS} fill={i % 2 ? '#4f9a5f' : '#3f8550'} stroke={GR} strokeWidth={5} /><path d="M0 44V-44M0 20L-20 4M0 20L20 4M0 -8L-18 -22M0 -8L18 -22" stroke={GR} strokeWidth={4} /></g>)}
      {[1150, 1440].map((x, i) => <g key={i}><path d={sm([x - 54, 850, x - 46, 796, x, 776, x + 46, 796, x + 54, 850, x, 872])} fill="#e5432f" stroke="#8f2018" strokeWidth={5} /><path d={`M${x} 780l-22 -14M${x} 780l22 -14M${x} 780v-22`} stroke={GR} strokeWidth={8} strokeLinecap="round" /><path d={`M${x - 32} 820q4 -22 20 -28`} stroke="#fff" strokeWidth={7} opacity={0.7} fill="none" strokeLinecap="round" /></g>)}
      <path d={sm([1160, 820, 1180, 740 + p * 10, 1240, 700 + p * 16, 1290, 690 + p * 8, 1350, 700 + p * 16, 1404, 740 + p * 10, 1420, 820, 1380, 868, 1290, 880, 1200, 868])} fill="url(#m)" stroke="#dcc9a2" strokeWidth={5} />
      {strand(1240, 1256 + sw, 30, 1)}{strand(1345, 1330 + sw, 28, 2)}{strand(1292, 1292 + sw, 42, 0)}
      <g transform={`translate(${1292 + sw} ${fy})`}><path d={sm([-84, 100, -70, 54, -20, 36, 40, 40, 82, 60, 86, 104, 30, 122, -40, 120])} fill="url(#m)" stroke="#dcc9a2" strokeWidth={5} /><path d="M-13 -560H13L9 -60H-9Z" fill="url(#fk)" stroke="#74878a" strokeWidth={4} /><path d="M-50 -60C-50 -20 50 -20 50 -60V74H36V-36H24V82H8V-30H-8V82H-24V-36H-36V74H-50Z" fill="url(#fk)" stroke="#74878a" strokeWidth={4} /><path d={sm([-70, 84, -30, 66, 30, 70, 74, 88, 40, 116, -44, 114])} fill="#fffdf6" opacity={0.9} /></g>
    </Svg></AbsoluteFill>
  );
};
