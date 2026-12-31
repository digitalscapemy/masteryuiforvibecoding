import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kaca berwarna: badak berperisai panel; urat litar emas mengalirkan cahaya melalui badannya. */
const LD = '#12100f', R = mulberry32(265);
// badak menghadap kiri; panel badan
const PAN: [string, string][] = [
  ['M700 420L860 340L900 560L720 640Z', '#5f86a8'], ['M860 340L1040 318L1070 540L900 560Z', '#7da3c0'], ['M1040 318L1220 330L1240 560L1070 540Z', '#6a92b4'], ['M1220 330L1380 400L1400 590L1240 560Z', '#87adc8'], ['M1380 400L1470 520L1460 680L1400 590Z', '#5a80a2'],
  ['M720 640L900 560L920 720L760 740Z', '#4d7294'], ['M900 560L1070 540L1080 730L920 720Z', '#5f86a8'], ['M1070 540L1240 560L1250 730L1080 730Z', '#4a6d8f'], ['M1240 560L1400 590L1400 740L1250 730Z', '#5f86a8'], ['M1400 590L1460 680L1440 780L1400 740Z', '#466887'],
  // leher + kepala
  ['M700 420L610 430L600 600L720 640Z', '#8fb4cd'], ['M610 430L520 440L500 590L600 600Z', '#6f97b7'], ['M520 440L440 500L430 610L500 590Z', '#82a8c4'], ['M440 500L372 570L360 650L430 610Z', '#94b9d2'], ['M430 610L360 650L390 700L470 690Z', '#6a92b4'], ['M500 590L430 610L470 690L560 690Z', '#5a80a2'], ['M600 600L500 590L560 690L640 700Z', '#4d7294'], ['M720 640L600 600L640 700L760 740Z', '#5f86a8'],
];
const LEG = (x: number, w: number): [string, string][] => [[`M${x} 720L${x + w} 726L${x + w - 8} 820L${x + 6} 816Z`, '#6a92b4'], [`M${x + 6} 816L${x + w - 8} 820L${x + w} 900L${x - 4} 900Z`, '#4d7294'], [`M${x - 4} 900L${x + w} 900L${x + w + 6} 940L${x - 12} 940Z`, '#c9d8e2']];
const BACKLEG = (x: number, w: number): [string, string][] => [[`M${x} 720L${x + w} 722L${x + w - 8} 830L${x + 6} 830Z`, '#35526e'], [`M${x + 6} 830L${x + w - 8} 830L${x + w} 936L${x} 936Z`, '#2c4660']];
const CIR = ['M470 560H560L620 500H760L820 440H980', 'M640 640H780L850 590H1010L1070 640H1220', 'M900 400L960 460H1120L1180 400H1290', 'M1130 690L1190 640V560L1260 500H1390', 'M820 690V640L880 590'];
const NODE = [[470, 560], [980, 440], [640, 640], [1220, 640], [900, 400], [1290, 400], [1130, 690], [1390, 500], [820, 690]];
const SKY: {d: string; c: string; p: number}[] = [];
const G = Array.from({length: 10}, (_, j) => Array.from({length: 13}, (_, i) => [i * 165 - 30 + (j % 2) * 40 + (R() - 0.5) * 80, j * 112 - 20 + (R() - 0.5) * 56]));
for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) { const a = G[j][i], b = G[j][i + 1], c = G[j + 1][i + 1], d = G[j + 1][i], y = (a[1] + d[1]) / 2, x = (a[0] + c[0]) / 2, sun = Math.hypot(x - 1560, y - 260); const pal = y > 800 ? ['#4f7a3a', '#6b9444', '#3f6632', '#8aa84c'] : sun < 190 ? ['#ffd76a', '#ffc23f', '#ffe9a0'] : sun < 380 ? ['#ff9d4a', '#f58a3c', '#ffb46a'] : y > 560 ? ['#e8804a', '#d96a4a', '#c95a55'] : ['#b04f6a', '#8a4478', '#6f3f80', '#a34a70']; for (const q of R() > 0.4 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]) SKY.push({d: `M${q.map((p) => p.map((v) => v.toFixed(0)).join(' ')).join('L')}Z`, c: pal[Math.floor(R() * pal.length)], p: x / 2600 + R() * 0.12}); }

export const Y265CircuitRhino: React.FC = () => {
  const t = useT(), nod = 2.2 * wave(t, 1), tl = 9 * wave(t, 2);
  const P = (a: [string, string][], k: string) => a.map(([d, c], i) => <g key={k + i}><path d={d} fill={c} stroke={LD} strokeWidth={9} strokeLinejoin="round" /><path d={d} fill="#eaf8ff" opacity={0.34 * Math.max(0, wave(t, 1, -(i * 0.045) + 0.2)) ** 2} /></g>);
  return (
    <AbsoluteFill style={{background: LD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="sn" gradientUnits="userSpaceOnUse" cx="1560" cy="260" r="900"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.75" /><stop offset="0.4" stopColor="#ffb85a" stopOpacity="0.22" /><stop offset="1" stopColor="#ffb85a" stopOpacity="0" /></radialGradient><radialGradient id="vg" cx="0.55" cy="0.5" r="0.75"><stop offset="0.5" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="0.6" /></radialGradient></defs>
        {SKY.map((s, i) => { const o = 0.3 * Math.max(0, wave(t, 1, -s.p)) ** 3; return <g key={i}><path d={s.d} fill={s.c} stroke={LD} strokeWidth={8} strokeLinejoin="round" />{o > 0.02 ? <path d={s.d} fill="#fff" opacity={o} /> : null}</g>; })}
        <rect width={W} height={H} fill="url(#sn)" opacity={0.85 + 0.15 * wave(t, 1)} />
        <path d="M520 960L700 930H1420L1560 970L1380 1010H640Z" fill="#2c4a26" stroke={LD} strokeWidth={9} strokeLinejoin="round" />
        {P(BACKLEG(880, 90), 'a')}{P(BACKLEG(1200, 96), 'b')}
        <g transform={`rotate(${tl} 1440 470)`}><path d="M1440 470L1530 520L1522 640L1504 640L1496 540L1452 520Z" fill="#6a92b4" stroke={LD} strokeWidth={8} strokeLinejoin="round" /><path d="M1500 636L1528 636L1540 700L1494 704Z" fill="#ffc23f" stroke={LD} strokeWidth={7} strokeLinejoin="round" /></g>
        {P(LEG(740, 118), 'c')}{P(LEG(1300, 128), 'd')}
        {P(PAN.slice(0, 10), 'e')}
        <g transform={`rotate(${nod} 720 540)`}>
          <path d="M600 436L588 350L640 330L668 424Z" fill="#8fb4cd" stroke={LD} strokeWidth={9} strokeLinejoin="round" /><path d="M612 420L606 366L634 354L650 416Z" fill="#e8a08a" stroke={LD} strokeWidth={5} strokeLinejoin="round" />
          {P(PAN.slice(10), 'f')}
          <path d="M372 572L330 420L322 330L372 420L430 508Z" fill="#fff0c4" stroke={LD} strokeWidth={9} strokeLinejoin="round" /><path d="M330 420L372 420L430 508L372 572Z" fill="#ffd76a" stroke={LD} strokeWidth={6} strokeLinejoin="round" /><path d="M448 494L444 400L506 446Z" fill="#fff0c4" stroke={LD} strokeWidth={9} strokeLinejoin="round" />
          <path d="M506 520L540 508L556 526L532 540Z" fill="#ffe9a0" stroke={LD} strokeWidth={7} strokeLinejoin="round" /><circle cx={531} cy={524} r={7} fill={LD} /><path d="M388 640L404 632L408 648Z" fill={LD} /><path d="M396 690L470 668L540 676" stroke={LD} strokeWidth={8} fill="none" />
        </g>
        {/* litar emas + denyut */}
        {CIR.map((d, i) => <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={LD} strokeWidth={19} /><path d={d} stroke="#e8a52c" strokeWidth={10} /><path d={d} stroke="#fff6cf" strokeWidth={9} strokeDasharray="46 154" strokeDashoffset={-t * 200 * 4 - i * 60} /></g>)}
        {NODE.map(([x, y], i) => { const g = 0.5 + 0.5 * wave(t, 3, i * 0.17); return <g key={i}><circle cx={x} cy={y} r={34} fill="#ffd76a" opacity={0.3 * g} /><circle cx={x} cy={y} r={16} fill="#ffc23f" stroke={LD} strokeWidth={6} /><circle cx={x} cy={y} r={7} fill="#fff" opacity={g} /></g>; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
