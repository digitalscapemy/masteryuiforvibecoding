import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache Maghribi: tudung tagine terangkat, wap berpilin keluar. */
const CX = 1240, BY = 830;
const ST = (() => { const r = mulberry32(51); return Array.from({length: 150}, () => ({x: r() * W, y: r() * 760, l: 90 + r() * 260, w: 8 + r() * 26, o: 0.05 + r() * 0.1, c: r() > 0.5 ? '#3f79d8' : '#0c2f7a', a: -8 + r() * 16})); })();
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const LID = 'M-330 0C-300 -120 -150 -200 -92 -390C-84 -420 -60 -430 -62 -452C-66 -490 66 -490 62 -452C60 -430 84 -420 92 -390C150 -200 300 -120 330 0Z';

export const M060TagineLid: React.FC = () => {
  const t = useT(), up = sm(t / 0.28) - sm((t - 0.68) / 0.26), ly = -112 - up * 165, tilt = up * 7 + wave(t, 3) * up * 0.8;
  return (
    <AbsoluteFill style={{background: '#1c4fae'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><clipPath id="lc"><path d={LID} /></clipPath><clipPath id="arch"><path d="M900 830V430C900 250 1080 210 1240 80C1400 210 1580 250 1580 430V830Z" /></clipPath></defs>
        <rect width={W} height={H} fill="#2059bf" />
        {ST.map((s, i) => <rect key={i} x={s.x} y={s.y} width={s.l} height={s.w} rx={s.w / 2} fill={s.c} opacity={s.o * 2} transform={`rotate(${s.a} ${s.x} ${s.y})`} />)}
        {/* gerbang */}
        <path d="M856 830V430C856 220 1060 180 1240 30C1420 180 1624 220 1624 430V830Z" fill="#f6ead2" />
        <path d="M900 830V430C900 250 1080 210 1240 80C1400 210 1580 250 1580 430V830Z" fill="#f29a3f" />
        <g clipPath="url(#arch)"><circle cx={1240} cy={520} r={260} fill="#f8b95a" /><circle cx={1240} cy={520} r={180} fill="#fbd07e" /><path d="M880 760C1000 690 1100 730 1240 700C1390 670 1480 720 1600 690V840H880Z" fill="#c9582c" />
          {[[950, 700, 1], [1530, 690, 0.86]].map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${p[2]})`}><path d="M-8 90Q0 -40 6 -160L18 -160Q14 -40 14 90Z" fill="#6b3420" />{[-160, -130, -95, -60, -25, 10].map((a, k) => <path key={k} transform={`translate(12 -160) rotate(${a + wave(t, 2, k * 0.1 + i * 0.3) * 4})`} d="M0 0Q50 -34 112 14Q54 -6 0 10Z" fill={k % 2 ? '#2f7a4d' : '#1f5b3c'} />)}</g>)}</g>
        {Array.from({length: 13}, (_, i) => <circle key={i} cx={878 + (i % 2) * 0} cy={450 + i * 31} r={8} fill="#d3482c" />)}{Array.from({length: 13}, (_, i) => <circle key={i} cx={1602} cy={450 + i * 31} r={8} fill="#d3482c" />)}
        {/* meja zellige */}
        <rect y={BY} width={W} height={H - BY} fill="#0f6b63" /><rect y={BY} width={W} height={16} fill="#f6ead2" />
        {Array.from({length: 17}, (_, i) => [0, 1].map((r) => <g key={`${i}${r}`} transform={`translate(${i * 122 - 20 + r * 61} ${900 + r * 104})`}>{Array.from({length: 8}, (_, k) => <path key={k} transform={`rotate(${k * 45})`} d="M0 -14L14 -30L0 -56L-14 -30Z" fill={k % 2 ? '#f29a3f' : '#f6ead2'} />)}<circle r={13} fill="#d3482c" /></g>))}
        {/* wap */}
        {[0, 1, 2, 3, 4].map((i) => { const x = CX - 160 + i * 80, s = i % 2 ? 1 : -1; let d = ''; for (let k = 0; k <= 34; k++) { const f = k / 34, y = BY - 150 - f * (300 + up * 330); d += `${k ? 'L' : 'M'}${(x + s * Math.sin(f * 8 - TAU * 2 * t + i) * (14 + 74 * f) + (i - 2) * 60 * f).toFixed(1)} ${y.toFixed(1)}`; } return <path key={i} d={d} stroke="#fff8e8" strokeWidth={30 - Math.abs(i - 2) * 6} strokeLinecap="round" fill="none" opacity={0.55 * sm(up * 1.4)} />; })}
        <ellipse cx={CX + 20} cy={BY + 40} rx={430} ry={34} fill="#0a3f3c" />
        {/* isi */}
        <g opacity={1}><ellipse cx={CX} cy={BY - 112} rx={330} ry={50} fill="#7a2c14" /><ellipse cx={CX} cy={BY - 118} rx={300} ry={44} fill="#c96a24" />
          {[[-230, -120, 0], [-150, -140, 1], [-60, -152, 2], [40, -156, 0], [130, -146, 1], [215, -126, 2], [-190, -108, 2], [-100, -112, 0], [0, -116, 1], [95, -112, 2], [180, -106, 0]].map((v, i) => <g key={i} transform={`translate(${CX + v[0]} ${BY + v[1] - Math.abs(wave(t, 4, i * 0.21)) * 5 * up}) rotate(${(i * 47) % 60 - 30})`}>
            {v[2] === 0 ? <><ellipse rx={56} ry={22} fill="#e2661c" /><ellipse rx={46} ry={12} cy={-5} fill="#f78f3a" /></> : v[2] === 1 ? <><circle r={34} fill="#5d7f2a" /><circle r={24} cx={-4} cy={-6} fill="#86a83e" /></> : <><path d="M-46 12Q-40 -34 6 -34Q48 -30 46 12Q0 26 -46 12Z" fill="#f3d24c" /><path d="M-32 4Q-20 -22 8 -24" stroke="#fff3b0" strokeWidth={7} fill="none" strokeLinecap="round" /></>}</g>)}
          {Array.from({length: 14}, (_, i) => <path key={i} transform={`translate(${CX - 200 + i * 31} ${BY - 142 + ((i * 37) % 30)}) rotate(${i * 61})`} d="M0 -12Q12 0 0 12Q-12 0 0 -12Z" fill="#2f7a3a" />)}</g>
        {/* tapak */}
        <path d={`M${CX - 372} ${BY - 116}C${CX - 340} ${BY + 10} ${CX - 230} ${BY + 46} ${CX} ${BY + 46}C${CX + 230} ${BY + 46} ${CX + 340} ${BY + 10} ${CX + 372} ${BY - 116}C${CX + 250} ${BY - 60} ${CX - 250} ${BY - 60} ${CX - 372} ${BY - 116}Z`} fill="#d3482c" />
        <path d={`M${CX - 372} ${BY - 116}C${CX - 250} ${BY - 60} ${CX + 250} ${BY - 60} ${CX + 372} ${BY - 116}L${CX + 362} ${BY - 88}C${CX + 250} ${BY - 34} ${CX - 250} ${BY - 34} ${CX - 362} ${BY - 88}Z`} fill="#f6ead2" />
        {Array.from({length: 17}, (_, i) => { const f = (i - 8) / 8.6, y = BY - 8 - f * f * 44; return <path key={i} transform={`translate(${CX + f * 336} ${y}) rotate(${-f * 16})`} d="M0 -16L14 0L0 16L-14 0Z" fill={i % 2 ? '#2059bf' : '#f8b95a'} />; })}
        <path d={`M${CX + 372} ${BY - 116}C${CX + 340} ${BY + 10} ${CX + 230} ${BY + 46} ${CX} ${BY + 46}C${CX + 150} ${BY + 24} ${CX + 270} ${BY - 20} ${CX + 372} ${BY - 116}Z`} fill="#8e2414" opacity={0.5} />
        {/* tudung */}
        <g transform={`translate(${CX + up * 26} ${BY + ly}) rotate(${tilt})`}>
          <ellipse rx={330} ry={48} fill="#5c1d0d" />
          <path d={LID} fill="#dc5230" />
          <g clipPath="url(#lc)">
            <path d="M-340 6C-200 60 200 60 340 6V-44C200 10 -200 10 -340 -44Z" fill="#f6ead2" />
            {Array.from({length: 19}, (_, i) => { const f = (i - 9) / 9; return <path key={i} transform={`translate(${f * 318} ${4 - f * f * 24})`} d="M-17 12L0 -20L17 12Z" fill={i % 2 ? '#0f6b63' : '#2059bf'} />; })}
            {Array.from({length: 9}, (_, i) => { const f = (i - 4) / 4; return <g key={i} transform={`translate(${f * 232} ${-92 - f * f * 6}) scale(${1 - Math.abs(f) * 0.25})`}><path d="M0 -58C30 -30 30 14 0 34C-30 14 -30 -30 0 -58Z" fill="#f8b95a" /><path d="M0 -36C14 -18 14 6 0 18C-14 6 -14 -18 0 -36Z" fill="#2059bf" /></g>; })}
            <path d="M-200 -176C-90 -146 90 -146 200 -176L186 -196C90 -168 -90 -168 -186 -196Z" fill="#f6ead2" />
            {Array.from({length: 7}, (_, i) => <circle key={i} cx={(i - 3) * 34} cy={-228 - Math.abs(i - 3) * 3} r={11} fill={i % 2 ? '#f8b95a' : '#f6ead2'} />)}
            <path d="M-140 -290H140V-310H-140ZM-120 -372H120V-390H-120Z" fill="#2059bf" /><path d="M-100 -330L-50 -356L0 -330L50 -356L100 -330" stroke="#f8b95a" strokeWidth={9} fill="none" />
            <path d="M80 -480C90 -300 170 -170 350 10H200C120 -120 60 -260 40 -480Z" fill="#8e2414" opacity={0.42} /><path d="M-66 -380C-110 -220 -220 -130 -276 -40" stroke="#ff9c74" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.7} />
          </g>
        </g>
        {/* kon rempah kecil */}
        {[[170, '#f8b95a'], [330, '#d3482c'], [480, '#86a83e']].map(([x, c], i) => <g key={i} transform={`translate(${x} ${BY + 60 + i * 6})`}><ellipse cx={8} cy={12} rx={62} ry={12} fill="#0a3f3c" /><path d="M-66 -34C-56 30 56 30 66 -34Z" fill="#f6ead2" /><path d="M-58 -34Q-20 -90 4 -94Q26 -86 58 -34Z" fill={c as string} /><path d="M4 -94Q26 -86 58 -34H20Z" fill="#3a1408" opacity={0.2} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
