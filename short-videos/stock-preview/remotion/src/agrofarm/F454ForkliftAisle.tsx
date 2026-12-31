import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gudang hasil ladang: forklift membawa palet krat, rak dan lampu bergerak dengan kedalaman. */
const BAY = 640;
const Veg: React.FC<{k: number; w: number}> = ({k, w}) => {
  const n = 5, c = [['#e4572e', '#ff8a5c'], ['#f2a93b', '#ffd27a'], ['#6aa84f', '#a3d17a'], ['#8e4a8f', '#c07fc0'], ['#d8d05a', '#f3eda0']][k % 5];
  return <g>{Array.from({length: n * 2 - 1}, (_, i) => { const up = i >= n, x = up ? (w / n) * (i - n + 1) : (w / n) * (i + 0.5); return <g key={i}><circle cx={x} cy={up ? -20 : -5} r={w / n / 1.8} fill={c[0]} /><circle cx={x - 4} cy={(up ? -20 : -5) - 5} r={w / n / 4} fill={c[1]} />{k % 5 === 0 && <path d={`M${x - 5} ${up ? -34 : -19}l5 4l5 -4`} stroke="#3e7d3c" strokeWidth={4} fill="none" />}</g>; })}</g>;
};
const Crate: React.FC<{x: number; y: number; w: number; h: number; k: number; c?: [string, string, string]}> = ({x, y, w, h, k, c = ['#d99a5b', '#b87840', '#8d5629']}) => (
  <g transform={`translate(${x} ${y})`}><g transform={`translate(0 ${-h})`}><Veg k={k} w={w} /></g><rect y={-h} width={w} height={h} fill={c[2]} />
    {[0, 1, 2].map((i) => <rect key={i} y={-h + 3 + (i * h) / 3} width={w} height={h / 3 - 6} fill={i ? c[0] : '#e8b076'} />)}<rect y={-h} width={12} height={h} fill={c[1]} /><rect x={w - 12} y={-h} width={12} height={h} fill={c[1]} /></g>
);
const RND = (() => { const r = mulberry32(3); return Array.from({length: 60}, () => r()); })();
const Rack: React.FC<{i: number}> = ({i}) => (
  <g>
    <rect x={0} y={150} width={22} height={690} fill="#2c5d8f" /><rect x={0} y={150} width={7} height={690} fill="#5a92c7" />
    {Array.from({length: 11}, (_, j) => <circle key={j} cx={14} cy={180 + j * 62} r={4} fill="#16395e" />)}
    {[300, 500, 700].map((y, r) => <g key={y}><rect x={0} y={y} width={BAY} height={20} fill="#f28c38" /><rect x={0} y={y} width={BAY} height={6} fill="#ffc07d" />
      {[0, 1].map((p) => { const k = Math.floor(RND[(i * 7 + r * 2 + p) % 60] * 5), x = 46 + p * 300; return <g key={p}><rect x={x} y={y - 16} width={264} height={16} fill="#8d5c33" /><rect x={x} y={y - 16} width={264} height={5} fill="#c78e58" /><Crate x={x + 6} y={y - 16} w={122} h={62} k={k} /><Crate x={x + 136} y={y - 16} w={122} h={62} k={k} />{(i + r + p) % 3 !== 0 && <Crate x={x + 70} y={y - 78} w={122} h={48} k={k + 1} />}</g>; })}</g>)}
    {[0, 1].map((p) => <g key={p}><rect x={46 + p * 300} y={824} width={264} height={16} fill="#8d5c33" />{[0, 1, 2].map((s) => <g key={s} transform={`translate(${46 + p * 300 + s * 88} 824)`}><path d="M4 0C-4 -30 0 -62 14 -76H72C88 -60 92 -28 84 0Z" fill={s % 2 ? '#e3cda2' : '#d2b684'} /><path d="M16 -76C30 -84 58 -84 70 -76L64 -66H22Z" fill="#b39362" /><path d="M30 -22c-10 -18 12 -34 16 -36c12 14 10 34 -16 36z" fill="#7fa650" /></g>)}</g>)}
  </g>
);
const Wheel: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="#20262e" /><circle r={r * 0.82} fill="none" stroke="#3c4754" strokeWidth={4} /><g transform={`rotate(${a})`}><circle r={r * 0.56} fill="#f5f0e0" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cy={-r * 0.34} r={r * 0.1} transform={`rotate(${i * 72})`} fill="#68727e" />)}</g><circle r={r * 0.14} fill="#e8a21c" /></g>
);

export const F454ForkliftAisle: React.FC = () => {
  const t = useT(), roll = t * 4 * BAY, bump = 2.2 * wave(t, 10) + 1.2 * wave(t, 23), lift = 60 + 46 * wave(t, 1, -0.2);
  const spin = Math.round((4 * BAY * 0.98) / (TAU * 74) * 5) / 5 * 360 * t, spin2 = Math.round((4 * BAY) / (TAU * 58) * 5) / 5 * 360 * t;
  return (
    <AbsoluteFill style={{background: '#cfe0ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5e7f98" /><stop offset="0.35" stopColor="#a9c4d3" /><stop offset="1" stopColor="#dce9ee" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa3ae" /><stop offset="1" stopColor="#5a6f7c" /></linearGradient>
          <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff7d8" stopOpacity="0.6" /><stop offset="1" stopColor="#fff7d8" stopOpacity="0" /></linearGradient>
          <linearGradient id="ye" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd34d" /><stop offset="1" stopColor="#ef9d17" /></linearGradient>
          <linearGradient id="dim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b5a70" stopOpacity="0.55" /><stop offset="0.45" stopColor="#3b5a70" stopOpacity="0" /></linearGradient>
          <linearGradient id="beam"><stop offset="0" stopColor="#fff6cf" stopOpacity="0.7" /><stop offset="1" stopColor="#fff6cf" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {/* bumbung keluli jauh */}
        <g transform={`translate(${-((roll * 0.25) % 320)} 0)`}>{Array.from({length: 8}, (_, i) => <g key={i} transform={`translate(${i * 320} 0)`}><path d="M0 60L160 10L320 60M0 60H320M80 60V35M160 60V10M240 60V35M80 60L160 10M240 60L160 10" stroke="#486a84" strokeWidth={8} fill="none" /><rect x={-7} y={56} width={14} height={800} fill="#7f9db1" /><rect x={90} y={150} width={140} height={90} fill="#e9f7fb" opacity={0.75} /><path d="M160 150v90M90 195h140" stroke="#7f9db1" strokeWidth={5} /></g>)}</g>
        <rect y={838} width={W} height={242} fill="url(#fl)" />
        {/* rak */}
        <g transform={`translate(${-(roll % (4 * BAY))} 0)`}>{Array.from({length: 8}, (_, i) => (i * BAY - (roll % (4 * BAY)) < W && (i + 1) * BAY - (roll % (4 * BAY)) > -30) ? <g key={i} transform={`translate(${i * BAY} 0)`}><Rack i={i % 4} /></g> : null)}</g>
        <rect width={W} height={H} fill="url(#dim)" />
        {/* lampu */}
        <g transform={`translate(${-((roll * 1) % BAY)} 0)`}>{Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${i * BAY + 320} 0)`}><path d="M-46 112L-300 850H300L46 112Z" fill="url(#cone)" opacity={0.55} /><path d="M0 0V70" stroke="#2f4657" strokeWidth={6} /><path d="M-52 112C-46 76 46 76 52 112Z" fill="#2f4657" /><ellipse cy={112} rx={48} ry={9} fill="#fffbe6" /></g>)}</g>
        {/* lantai */}
        <path d="M0 872H1920M0 1030H1920" stroke="#ffd34d" strokeWidth={10} opacity={0.85} />
        <g transform={`translate(${-((roll * 1.15) % 368)} 0)`}>{Array.from({length: 7}, (_, i) => <path key={i} d={`M${i * 368} 890L${i * 368 - 60} 1018`} stroke="#4c606d" strokeWidth={4} opacity={0.7} />)}</g>
        <ellipse cx={960} cy={972} rx={520} ry={26} fill="#1b2a35" opacity={0.42} />
        {/* forklift */}
        <g transform={`translate(0 ${bump})`}>
          <path d="M1130 720L1920 610V960L1130 790Z" fill="url(#beam)" opacity={0.7} />
          <rect x={1128} y={430} width={20} height={520} fill="#38444f" /><rect x={1152} y={430} width={14} height={520} fill="#5d6c79" /><path d="M1128 440h40M1128 640h40M1128 930h40" stroke="#222b33" strokeWidth={10} />
          <path d="M1140 440V900" stroke="#c9d3da" strokeWidth={4} strokeDasharray="8 6" strokeDashoffset={lift} />
          <g transform={`translate(0 ${-lift})`}>
            <rect x={1160} y={800} width={18} height={130} fill="#2c353e" /><path d="M1160 922H1510L1516 932H1160Z" fill="#46525d" />
            <rect x={1196} y={894} width={310} height={12} fill="#c78e58" /><rect x={1196} y={914} width={310} height={9} fill="#8d5c33" />{[1200, 1336, 1472].map((x) => <rect key={x} x={x} y={904} width={30} height={14} fill="#a06d40" />)}
            {[0, 1].map((r) => [0, 1].map((q) => <Crate key={`${r}${q}`} x={1200 + q * 152} y={894 - r * 108} w={148} h={82} k={[0, 1, 2, 3][r * 2 + q]} />))}
          </g>
          <path d="M700 890V740C700 700 730 684 780 684H960L1010 760H1120V890Z" fill="url(#ye)" /><path d="M700 890V850H1120V890Z" fill="#33404c" />
          <path d="M716 760C716 720 740 702 780 702H850" stroke="#fff0b5" strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M1010 760H1120V792H1024Z" fill="#c97c0e" /><circle cx={1112} cy={776} r={13} fill="#fffbe0" />
          <path d="M790 684L806 470H1040L1096 760" stroke="#2c353e" strokeWidth={18} fill="none" strokeLinejoin="round" /><path d="M780 462H1066" stroke="#2c353e" strokeWidth={24} strokeLinecap="round" />
          <path d="M850 684V640C850 628 866 628 872 640L880 672H950V690H850Z" fill="#26303a" /><path d="M866 632L854 540C852 528 878 526 882 540L892 632Z" fill="#26303a" />
          <path d="M1000 740L976 640" stroke="#26303a" strokeWidth={9} /><ellipse cx={974} cy={634} rx={12} ry={36} transform="rotate(-66 974 634)" fill="none" stroke="#26303a" strokeWidth={9} />
          <g transform="translate(920 440)"><rect x={-20} y={-6} width={40} height={14} fill="#2c353e" /><path d="M-15 -6C-15 -34 15 -34 15 -6Z" fill="#ff8a2a" /><ellipse rx={13 * Math.abs(Math.cos(TAU * t * 5))} ry={10} cy={-14} fill="#fff2b0" /></g>
          <path d="M724 800h150M724 822h150" stroke="#c97c0e" strokeWidth={8} strokeLinecap="round" />
          <Wheel x={790} y={908} r={58} a={spin2} /><Wheel x={1050} y={892} r={74} a={spin} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
