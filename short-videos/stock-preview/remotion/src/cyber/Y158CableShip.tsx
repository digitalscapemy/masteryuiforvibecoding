import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Infografik keratan rentas: kapal menghulur kabel dari buritan hingga ke dasar laut. */
const SEA = 430;
export const Y158CableShip: React.FC = () => {
  const t = useT();
  const s = (x: number, k: number, a: number, p = 0) => Math.sin(TAU * (x / 640 + t * k + p)) * a + Math.sin(TAU * (x / 320 + t * k + p)) * a * 0.4;
  const row = (n: number, g: number, m: number) => Array.from({length: n}, (_, i) => ({i: i % m, k: i, x: ((((i * g + t * g * m) % (n * g)) + n * g) % (n * g)) - g}));
  const by = s(700, 1, 9), CB = `M960 ${SEA - 58 + by}C1050 ${SEA - 50 + by} 1070 ${SEA + 60} 1120 ${SEA + 170}C1230 ${SEA + 400} 1380 940 1640 940H2000`;
  return (
    <AbsoluteFill style={{background: '#dff1f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#e6f4f4" /><circle cx={300} cy={190} r={86} fill="#ffcf5a" />
        {row(6, 420, 3).map((c) => <g key={c.k} transform={`translate(${c.x - 120} ${110 + c.i * 56})`} fill="#fff"><rect x={-90} y={0} width={220} height={42} rx={21} /><circle cx={-10} cy={0} r={42} /><circle cx={50} cy={8} r={30} /></g>)}
        {/* kapal */}
        <g transform={`translate(700 ${SEA + by}) rotate(${wave(t, 1, 0.1) * 1.1})`}>
          <path d="M-330 -80H300L268 44Q262 60 244 60H-250Q-290 60 -310 10Z" fill="#e4493a" /><path d="M-318 -30H286L268 44Q262 60 244 60H-250Q-290 60 -310 10Z" fill="#1f3350" /><path d="M-330 -80H300L294 -62H-326Z" fill="#fff" />
          <path d="M-220 -80V-220H-40V-80Z" fill="#fff" /><path d="M-190 -220V-280H-70V-220Z" fill="#e8eef2" /><rect x={-206} y={-196} width={150} height={30} rx={6} fill="#4aa8c9" /><rect x={-178} y={-264} width={96} height={26} rx={6} fill="#4aa8c9" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-196 + i * 44} cy={-122} r={11} fill="#4aa8c9" />)}
          <path d="M-130 -280V-370M-160 -340H-100" stroke="#1f3350" strokeWidth={9} /><g transform={`translate(-130 -374) scale(${wave(t, 3)} 1)`}><rect x={-34} y={-8} width={68} height={15} rx={6} fill="#e4493a" /></g>
          <path d="M20 -80L70 -260L130 -80M44 -166H102" stroke="#ffb52e" strokeWidth={13} fill="none" strokeLinejoin="round" /><path d="M70 -260L230 -160" stroke="#ffb52e" strokeWidth={13} /><path d="M230 -160V-126" stroke="#1f3350" strokeWidth={5} />
          <g transform={`translate(150 -106) rotate(${t * 360 * 2})`}><circle r={68} fill="#1f3350" /><circle r={56} fill="#ff8a4a" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`rotate(${i * 60})`} d="M0 0V-54" stroke="#1f3350" strokeWidth={9} />)}<circle r={17} fill="#fff" /></g>
          <path d="M150 -174C220 -174 236 -110 262 -66" stroke="#ff8a4a" strokeWidth={12} fill="none" /><circle cx={272} cy={-62} r={26} fill="#fff" stroke="#1f3350" strokeWidth={9} />
          {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <circle key={i} cx={-250 - u * 90} cy={-240 - u * 90} r={12 + u * 26} fill="#b9ccd4" opacity={(1 - u) * Math.min(1, u * 6)} />; })}<rect x={-272} y={-226} width={38} height={146} fill="#ffb52e" /><rect x={-272} y={-206} width={38} height={24} fill="#1f3350" />
        </g>
        {/* lautan berlapis */}
        {[['#4db3cf', 0, 10, 1], ['#2f93b8', 110, 8, -1], ['#1f749c', 230, 8, 1], ['#175a80', 350, 7, -1]].map(([c, dy, a, k], i) => <path key={i} d={`M0 ${H}V${SEA + +dy + s(0, +k, +a, i * 0.2)}` + Array.from({length: 49}, (_, q) => `L${q * 40} ${(SEA + +dy + s(q * 40, +k, +a, i * 0.2)).toFixed(1)}`).join('') + `V${H}Z`} fill={String(c)} opacity={i ? 1 : 0.92} />)}
        {/* kedalaman: petanda kiri */}
        {Array.from({length: 11}, (_, i) => <path key={i} d={`M70 ${500 + i * 44}h${i % 5 ? 26 : 54}`} stroke="#bfe6ef" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}<path d="M70 500V940" stroke="#bfe6ef" strokeWidth={6} strokeLinecap="round" opacity={0.7} /><g transform={`translate(142 ${720 + wave(t, 1) * 200})`}><path d="M0 0L30 -18V18Z" fill="#ffcf5a" /></g>
        {/* dasar */}
        <path d="M0 930C260 890 420 960 660 950C900 940 980 990 1240 980C1500 964 1700 952 1920 960V1080H0Z" fill="#e0b676" /><path d="M0 1000C300 970 600 1030 960 1020C1300 1010 1600 1030 1920 1010V1080H0Z" fill="#c4935a" />
        {[[260, 940], [820, 966], [1180, 1010], [480, 1020], [1560, 1040]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={46} ry={20} fill="#a87843" /><ellipse cx={x - 8} cy={y - 6} rx={30} ry={10} fill="#d3a76a" /></g>)}
        {[[380, 940], [700, 950], [960, 972]].map(([x, y], i) => <g key={i}>{[-24, 0, 24].map((d, k) => <path key={k} d={`M${x + d} ${y + 8}C${x + d - 20 + wave(t, 1, i * 0.2 + k * 0.1) * 14} ${y - 40} ${x + d + 20 + wave(t, 1, i * 0.2 + k * 0.1) * 20} ${y - 80} ${x + d + wave(t, 1, i * 0.2 + k * 0.1 - 0.1) * 30} ${y - 130 - k * 12}`} stroke={k % 2 ? '#2f9c7c' : '#3fb890'} strokeWidth={15} fill="none" strokeLinecap="round" />)}</g>)}
        {/* kabel */}
        <path d={CB} fill="none" stroke="#143049" strokeWidth={25} strokeLinecap="round" /><path d={CB} fill="none" stroke="#ff8a4a" strokeWidth={14} strokeLinecap="round" /><path d={CB} fill="none" stroke="#fff3d0" strokeWidth={14} strokeDasharray="26 94" strokeDashoffset={-t * 1200} />
        <path d="M1540 968Q1720 926 1960 962" stroke="#e0b676" strokeWidth={24} fill="none" opacity={0.75} />
        {/* ikan + paus */}
        {row(8, 300, 4).map((f) => <g key={f.k} transform={`translate(${f.x} ${570 + f.i * 74}) scale(${0.8 + f.i * 0.08})`}><path d="M46 0C24 -26 -18 -24 -40 0C-18 24 24 26 46 0Z" fill={['#ffcf5a', '#ff8a7a', '#c9f0ec', '#ffb08a'][f.i]} /><path d={`M-34 0L-66 ${-20 + wave(t, 8, f.i * 0.2) * 8}V${20 + wave(t, 8, f.i * 0.2) * 8}Z`} fill={['#e8a92e', '#e4604f', '#92d3cf', '#ea8a5c'][f.i]} /><circle cx={26} cy={-5} r={4.5} fill="#143049" /></g>)}
        {Array.from({length: 14}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.37) % 1; return <circle key={i} cx={1130 + i * 36 + Math.sin(TAU * (u * 2 + i * 0.2)) * 12} cy={940 - u * 480} r={5 + (i % 4) * 3} fill="none" stroke="#c9eef5" strokeWidth={4} opacity={Math.sin(Math.PI * u) * 0.8} />; })}
      </svg>
    </AbsoluteFill>
  );
};
