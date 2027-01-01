// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const Ros = ({x, y, r: q, a, c}) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{rg(8, (i) => <g key={i} transform={`rotate(${i * 45})`}><path d={`M0 0C${-q * 0.34} ${-q * 0.4} ${-q * 0.3} ${-q * 0.86} 0 ${-q}C${q * 0.3} ${-q * 0.86} ${q * 0.34} ${-q * 0.4} 0 0Z`} fill={i % 2 ? c[0] : c[1]} /><path d={`M0 ${-q * 0.3}V${-q * 0.78}`} stroke="#f6ecd6" strokeWidth={q * 0.05} strokeLinecap="round" /></g>)}<circle r={q * 0.3} fill={c[2]} /><circle r={q * 0.14} fill="#f6ecd6" /></g>;
/** burung jentera seni rakyat nordik pada dahan: ekor membuka, bunga berputar. */
export const Z0970FolkBirds: React.FC = () => {
  const t = useT();
  const op = 0.5 + 0.5 * wave(t, 1);
  const Bird = () => <g><g>{rg(7, (i) => { const a = -98 + (i - 3) * lp(9, 19, op); return <g key={i} transform={`translate(-150 30) rotate(${a})`}><path d="M0 0C-38 -90 -44 -230 0 -300C44 -230 38 -90 0 0Z" fill={['#c8392b', '#f0a63c', '#f6ecd6'][i % 3]} /><path d="M0 -40C-18 -110 -20 -190 0 -236C20 -190 18 -110 0 -40Z" fill={['#f6ecd6', '#c8392b', '#3f7fb0'][i % 3]} /><circle cy={-256} r={11} fill={['#f0a63c', '#f6ecd6', '#c8392b'][i % 3]} />{[-90, -130, -170].map((y) => <circle key={y} cy={y} r={6} fill={['#c8392b', '#f6ecd6', '#f6ecd6'][i % 3]} />)}</g>; })}</g>
    <g transform={`rotate(${3 * wave(t, 2)} -20 60)`}><path d="M-190 40C-170 -50 -60 -80 40 -50C70 -130 110 -190 180 -190C250 -186 270 -120 240 -70C210 40 150 150 20 160C-90 164 -170 120 -190 40Z" fill="#c8392b" /><path d="M-130 46C-110 -16 -30 -36 50 -10C40 60 -10 116 -70 112C-110 106 -130 80 -130 46Z" fill="#f6ecd6" transform={`rotate(${5 * wave(t, 2, 0.2)} 40 0)`} /><path d="M-100 50C-84 10 -30 -6 24 8C14 56 -20 86 -60 82C-86 78 -100 66 -100 50Z" fill="#3f7fb0" transform={`rotate(${5 * wave(t, 2, 0.2)} 40 0)`} />{[0, 1, 2].map((i) => <circle key={i} cx={-64 + i * 32} cy={40 - i * 4} r={8} fill="#f6ecd6" />)}<path d="M236 -130L310 -112L238 -92Z" fill="#f0a63c" /><circle cx={190} cy={-126} r={19} fill="#f6ecd6" /><circle cx={194} cy={-126} r={9} fill="#14233f" /><path d="M170 -188q-16 -34 4 -56M188 -190q0 -36 18 -54M204 -186q14 -26 34 -34" stroke="#f0a63c" strokeWidth={8} strokeLinecap="round" fill="none" /><circle cx={174} cy={-250} r={9} fill="#f6ecd6" /><circle cx={208} cy={-250} r={9} fill="#f6ecd6" /><circle cx={242} cy={-224} r={9} fill="#f6ecd6" /><path d="M110 -96Q150 -70 206 -66M96 -66Q140 -36 196 -34" stroke="#f0a63c" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="2 15" />
      <g transform={`translate(60 84) rotate(${t * 360})`}>{rg(8, (i) => <rect key={i} x={-5} y={-38} width={10} height={14} fill="#f0a63c" transform={`rotate(${i * 45})`} />)}<circle r={28} fill="#f0a63c" /><circle r={12} fill="#c8392b" /></g></g><path d="M-20 158V214M30 156V214" stroke="#f0a63c" strokeWidth={10} /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[960, 600, 1150]} s={[[0, '#25457a'], [0.7, '#182f58'], [1, '#101f3d']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(44, (i) => <circle key={i} cx={hs(i, 1) * W} cy={hs(i, 2) * H} r={4} fill="#f6ecd6" opacity={0.2 + 0.25 * wave(t, 1 + (i % 2), hs(i, 3))} />)}
        {[1, -1].map((s) => <g key={s} transform={`translate(960 0) scale(${s} 1)`}>
          <path d="M0 1080V700C40 830 160 872 330 860S640 836 800 900" fill="none" stroke="#3f9a6b" strokeWidth={15} strokeLinecap="round" /><path d="M0 900C90 930 130 980 240 980S420 1010 470 1080M330 860C420 830 470 770 560 770" fill="none" stroke="#3f9a6b" strokeWidth={11} strokeLinecap="round" />
          {[[110, 838, -30], [220, 872, 20], [420, 850, -24], [520, 850, 24], [640, 850, -20], [730, 876, 22], [130, 950, 24], [300, 984, -22], [470, 794, -36]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 5 * wave(t, 2, i * 0.12)})`}><path d="M0 0C-22 -26 -20 -60 0 -84C20 -60 22 -26 0 0Z" fill={i % 2 ? '#5fc08a' : '#f0a63c'} /><path d="M0 -12V-64" stroke="#182f58" strokeWidth={4} /></g>)}
          <g transform="translate(-370 642) scale(-1 1) translate(-740 0)"><Bird /></g>
          <Ros x={820} y={880} r={92} a={t * 90} c={['#c8392b', '#f0a63c', '#3f7fb0']} /><Ros x={570} y={752} r={58} a={-t * 90} c={['#f6ecd6', '#3f7fb0', '#c8392b']} /><Ros x={250} y={1000} r={64} a={t * 90} c={['#f0a63c', '#f6ecd6', '#c8392b']} /></g>)}
        <Ros x={960} y={620} r={104} a={t * 90} c={['#c8392b', '#f6ecd6', '#f0a63c']} /><path d="M960 490C930 440 890 440 890 400C890 366 940 360 960 396C980 360 1030 366 1030 400C1030 440 990 440 960 490Z" fill="#c8392b" transform={`translate(960 430) scale(${1 + 0.06 * wave(t, 4)}) translate(-960 -430)`} /><circle cx={960} cy={420} r={10} fill="#f6ecd6" />
        {rg(25, (i) => <path key={i} d={`M${i * 80 - 40} 1080l40 -38 40 38Z`} fill={i % 2 ? '#c8392b' : '#f0a63c'} />)}
      </svg>
    </AbsoluteFill>
  );
};
