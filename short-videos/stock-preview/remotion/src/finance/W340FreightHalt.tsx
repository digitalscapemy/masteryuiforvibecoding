import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cetakan balok kayu Jepun: kereta api kargo berhenti di isyarat merah dalam salji, bergerak satu gerabak lalu terhenti lagi. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(340), N = '#1c2f5c', NL = '#3f5f94', C = '#f2ead6', R = '#c93a2c', M = '#8fa9bd', K = '#14192a';
const SN = Array.from({length: 130}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 3 + r() * 7, w: r()}));
const G = 470;
const pine = (x: number, y: number, s: number) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-9 0V-60H9V0Z" fill={K} />{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M${-90 + i * 18} ${-40 - i * 58}Q0 ${-66 - i * 58} ${90 - i * 18} ${-40 - i * 58}L0 ${-140 - i * 58}Z`} fill={N} /><path d={`M${-62 + i * 15} ${-62 - i * 58}Q${-20} ${-84 - i * 58} 0 ${-138 - i * 58}Q8 ${-96 - i * 58} ${40 - i * 9} ${-72 - i * 58}Q0 ${-92 - i * 58} ${-62 + i * 15} ${-62 - i * 58}Z`} fill={C} /></g>)}</g>;
const Car: React.FC<{k: number; roll: number}> = ({k, roll}) => <g><rect x={-222} y={-46} width={444} height={20} fill={K} />
  {k === 0 && <g><rect x={-212} y={-196} width={424} height={150} fill={R} />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${-200 + i * 25} -190V-52`} stroke="#8f2219" strokeWidth={6} />)}</g>}{k === 1 && <g><path d="M-212 -50V-170C-212 -206 212 -206 212 -170V-50Z" fill={NL} /><path d="M-212 -120H212" stroke={C} strokeWidth={9} /><path d="M-60 -196V-218H-10V-196" fill={K} /></g>}{k === 2 && <g><path d="M-212 -160H212L186 -50H-186Z" fill="#c98b45" /><path d="M-204 -160C-150 -206 -90 -176 -30 -204S110 -180 204 -160Z" fill={K} />{[-130, -50, 30, 110].map((x) => <path key={x} d={`M${x} -154L${x * 0.92} -56`} stroke="#8a5722" strokeWidth={8} />)}</g>}
  <path d={k === 1 ? 'M-206 -176C-160 -210 160 -210 206 -176C160 -190 -160 -190 -206 -176Z' : 'M-214 -196Q-100 -216 0 -204T214 -196V-186Q100 -194 0 -188T-214 -186Z'} fill={C} opacity={k === 2 ? 0 : 1} />
  {[-160, -92, 92, 160].map((x) => <g key={x} transform={`translate(${x} -16) rotate(${roll})`}><circle r={27} fill={K} /><circle r={17} fill={M} /><path d="M-15 0H15M0 -15V15" stroke={K} strokeWidth={5} /></g>)}<path d="M222 -36H250" stroke={K} strokeWidth={10} /></g>;
export const W340FreightHalt: React.FC = () => {
  const t = useT(), mv = ss((t - 0.3) / 0.4), s = mv * G * 3, red = mv > 0.02 && mv < 0.9 ? 0 : 1;
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s340" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c4678" /><stop offset=".3" stopColor="#8fa9bd" /><stop offset=".62" stopColor="#ecdcc0" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s340)" />
      {/* awan jalur gaya ukiyo-e */}
      {[[0, 200, 520], [0.4, 280, 700], [0.7, 150, 420]].map(([p, y, w], i) => { const x = ((p + t) % 1) * (W + 1600) - 800; return <g key={i} fill={C} opacity={0.82}><rect x={x} y={y} width={w} height={22} rx={11} /><rect x={x + 70} y={y + 30} width={w * 0.7} height={18} rx={9} /><rect x={x - 60} y={y - 26} width={w * 0.5} height={16} rx={8} /></g>; })}
      {/* gunung */}
      <path d="M240 760C480 640 640 330 800 268C840 254 880 254 916 270C1080 350 1260 640 1520 760Z" fill={NL} /><path d="M640 446C700 350 760 284 800 268C840 254 880 254 916 270C970 298 1030 366 1090 450L1040 420L1000 480L950 410L900 500L850 420L800 490L750 420L700 470Z" fill={C} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${600 + i * 36} ${560 + (i % 3) * 24}q${(i - 8) * 5} 80 ${(i - 8) * 14} 170`} stroke={N} strokeWidth={5} opacity={0.3} fill="none" />)}
      <path d="M-10 720C300 640 560 700 900 676S1500 640 1930 700V880H-10Z" fill={M} /><path d="M-10 760C400 720 900 750 1930 736V880H-10Z" fill={C} />
      {[60, 210, 330, 1330, 1470, 1840].map((x, i) => pine(x, 780 + (i % 2) * 20, 0.8 + (i % 3) * 0.16))}
      {/* landasan */}
      <path d="M-10 860H1930V1090H-10Z" fill="#dcd5c4" /><path d="M-10 902C500 884 1200 910 1930 892V1090H-10Z" fill={C} />{Array.from({length: 33}, (_, i) => <rect key={i} x={i * 60} y={872} width={34} height={14} fill="#6b4a33" />)}<rect y={860} width={W} height={11} fill={K} /><rect y={858} width={W} height={4} fill={M} />
      <ellipse cx={960} cy={878} rx={1100} ry={10} fill={K} opacity={0.35} />
      {/* kereta: 3 jenis gerabak, anjakan 3 gerabak = satu kitaran */}
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => { const x = 140 + i * G + s; return x > -260 && x < W + 260 ? <g key={i} transform={`translate(${x} 862)`}><Car k={((i % 3) + 3) % 3} roll={mv * 1800} /></g> : null; })}
      {/* isyarat */}
      <g transform="translate(1650 900)"><rect x={-13} y={-620} width={26} height={620} fill={K} /><path d="M-60 0H60V24H-60Z" fill={K} /><path d="M-56 -640C-56 -690 56 -690 56 -640V-440C56 -390 -56 -390 -56 -440Z" fill={K} /><path d="M-70 -648C-60 -700 60 -700 70 -648Q30 -664 0 -662T-70 -648Z" fill={C} /><circle cy={-600} r={92} fill={R} opacity={red * (0.3 + 0.18 * wave(t, 5))} /><circle cy={-600} r={38} fill={red ? '#ff5138' : '#5a1d1a'} /><circle cy={-484} r={38} fill={red ? '#1c3a3a' : '#7fd3a0'} />{[-600, -484].map((y) => <path key={y} d={`M-44 ${y - 6}A46 46 0 0 1 44 ${y - 6}`} stroke={C} strokeWidth={6} fill="none" opacity={0.7} />)}</g>
      {/* lalang salji depan */}
      <path d="M-10 1000C300 960 520 1010 900 990S1500 1010 1930 970V1090H-10Z" fill="#fffaf0" />{Array.from({length: 26}, (_, i) => { const x = 30 + i * 74, b = 14 * wave(t, 2, i * 0.09); return <path key={i} d={`M${x} 1060Q${x + b * 0.3} ${1010 - (i % 4) * 12} ${x + b + 12} ${960 - (i % 4) * 22}`} stroke={N} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      {SN.map((f, i) => { const q = (t * f.k + f.p) % 1; return <circle key={i} cx={f.x + 60 * Math.sin(q * 7 + f.w * 6) - q * 120} cy={-20 + q * (H + 40)} r={f.s} fill="#fffaf0" opacity={0.92} />; })}
      <path d="M20 20H1900V1060H20Z" fill="none" stroke={C} strokeWidth={26} />
    </svg></AbsoluteFill>
  );
};
