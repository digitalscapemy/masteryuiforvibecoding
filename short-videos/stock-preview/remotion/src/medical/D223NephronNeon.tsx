import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neon: nefron. Darah masuk glomerulus merah jambu, turasan kuning melalui gelung Henle cyan ke duktus pengumpul. */
const TUB = 'M700 330C780 330 760 220 840 230C930 240 860 380 950 380C1030 380 1000 260 1080 270C1150 280 1130 380 1130 460V860C1130 940 1250 940 1250 860V470C1250 380 1240 270 1330 270C1420 270 1370 390 1460 380C1530 372 1510 280 1590 290';
const COLL = 'M1600 150C1600 250 1600 300 1600 420V1100';
const VAS = 'M1080 560C1010 620 1200 660 1200 720S1060 780 1190 850C1290 900 1330 780 1310 700S1180 640 1300 560';
const GLO = (() => {const r = mulberry32(9); let d = 'M520 330'; for (let i = 0; i < 26; i++) {const a = i * 2.3, q = 30 + r() * 76; d += `Q${(590 + Math.cos(a + 1) * 122).toFixed(0)} ${(330 + Math.sin(a + 1) * 112).toFixed(0)} ${(590 + Math.cos(a + 1.9) * q).toFixed(0)} ${(330 + Math.sin(a + 1.9) * q).toFixed(0)}`;} return d;})();
const N: React.FC<{d: string; c: string; w?: number; o?: number; fill?: string}> = ({d, c, w = 9, o = 1}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>{[[w * 6.5, 0.05], [w * 4.4, 0.08], [w * 2.8, 0.14], [w * 1.7, 0.3]].map(([s, q]) => <path key={s} d={d} stroke={c} strokeWidth={s} opacity={q} />)}<path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} opacity={0.9} /></g>
);
export const D223NephronNeon: React.FC = () => {
  const t = useT();
  const fl = (k: number) => 0.9 + 0.1 * wave(t, 5, k) * wave(t, 3, k * 2);
  const run = (d: string, c: string, n: number, len: number, g: number, w: number) => <><path d={d} pathLength={1000} stroke={c} strokeWidth={w * 2.6} opacity={0.3} fill="none" strokeLinecap="round" strokeDasharray={`${len} ${g}`} strokeDashoffset={-t * (len + g) * n} /><path d={d} pathLength={1000} stroke="#fff" strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={`${len} ${g}`} strokeDashoffset={-t * (len + g) * n} /></>;
  return (
    <AbsoluteFill style={{background: '#0a0616'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="br" width="180" height="80" patternUnits="userSpaceOnUse"><rect width="180" height="80" fill="#0d081b" /><g fill="#171029"><rect x="3" y="3" width="174" height="34" rx="3" /><rect x="-87" y="43" width="174" height="34" rx="3" /><rect x="93" y="43" width="174" height="34" rx="3" /></g></pattern>
          <radialGradient id="p"><stop offset="0" stopColor="#ff3fa4" stopOpacity="0.5" /><stop offset="1" stopColor="#ff3fa4" stopOpacity="0" /></radialGradient>
          <radialGradient id="c"><stop offset="0" stopColor="#24e0ff" stopOpacity="0.42" /><stop offset="1" stopColor="#24e0ff" stopOpacity="0" /></radialGradient>
          <radialGradient id="y"><stop offset="0" stopColor="#ffd84a" stopOpacity="0.38" /><stop offset="1" stopColor="#ffd84a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#br)" />
        <circle cx={590} cy={330} r={430} fill="url(#p)" opacity={fl(0)} /><ellipse cx={1160} cy={560} rx={520} ry={560} fill="url(#c)" opacity={fl(0.3)} /><ellipse cx={1600} cy={640} rx={330} ry={640} fill="url(#y)" opacity={fl(0.6)} />
        {/* pengapit */}
        {[[1096, 560], [1284, 560], [1630, 560], [1630, 900], [1096, 800]].map(([x, y], i) => <rect key={i} x={x - 11} y={y - 7} width={22} height={14} rx={3} fill="#3a3352" />)}
        <N d={VAS} c="#ff4f5e" w={5} o={0.55 * fl(0.2)} />{run(VAS, '#ff8a8a', 6, 14, 111, 6)}
        {/* arteriol */}
        <N d="M220 210C330 210 400 220 470 270" c="#ff3f5f" w={14} o={fl(0.1)} /><N d="M220 460C330 460 400 440 470 390" c="#a04bff" w={11} o={fl(0.15)} />
        {run('M220 210C330 210 400 220 470 270', '#ff8a8a', 8, 40, 85, 8)}{run('M470 390C400 440 330 460 220 460', '#cfa0ff', 8, 40, 85, 7)}
        <g transform={`translate(590 330) scale(${1 + 0.035 * wave(t, 6)}) translate(-590 -330)`}><N d={GLO} c="#ff3fa4" w={6.5} o={fl(0.05)} /></g>
        <N d="M480 236C530 180 640 170 700 230C740 272 720 310 742 316M480 424C530 480 640 490 700 430C730 396 716 356 742 344" c="#24e0ff" w={10} o={fl(0.3)} />
        {Array.from({length: 16}, (_, i) => {const u = (t * 3 + i / 16) % 1, a = (i * 2.4) % TAU, x = 590 + Math.cos(a) * 60 * (1 - u) + (120 * u), y = 330 + Math.sin(a) * 100 * (1 - u) ** 0.6; return <circle key={i} cx={x} cy={y} r={5.5} fill="#ffe98a" opacity={Math.sin(u * Math.PI)} />;})}
        <N d={TUB} c="#24e0ff" w={11} o={fl(0.35)} />{run(TUB, '#ffe26a', 5, 16, 34, 11)}
        <N d={COLL} c="#ffcf3a" w={15} o={fl(0.6)} />{run(COLL, '#fff0a8', 5, 40, 85, 10)}
        <circle cx={1595} cy={290} r={20} fill="#fff" opacity={0.6 + 0.4 * wave(t, 5)} />
        <g opacity={0.16}><rect y={985} width={W} height={95} fill="#24e0ff" opacity={0.25} /><rect x={1500} y={985} width={210} height={95} fill="#ffcf3a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
