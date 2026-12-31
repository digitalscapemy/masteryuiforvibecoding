import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };

/** Makro oksimeter klip: cahaya merah menyala dalam celah, skrin memaparkan denyut dan bar. */
const pl = (x: number) => { const p = mod(x); return Math.pow(Math.sin(Math.PI * Math.pow(p, 0.5)), 1.7) * 0.85 + 0.18 * Math.exp(-(((p - 0.6) / 0.09) ** 2)); };
export const D064PulseOximeter: React.FC = () => {
  const t = useT(), b = Math.pow(Math.sin(Math.PI * Math.pow(mod(t * 10), 0.5)), 1.7), op = 9 + 3 * wave(t, 1);
  return (
    <Sv bg="#0b1430">
      <defs><R id="bg" cx={0.62} cy={0.5} r={0.85} s="0 #2a3f86, .5 #141f4d, 1 #070c20" /><R id="rd" s="0 #ff9a8a .95, .25 #ff4a40 .7, .6 #e0201c .25, 1 #e0201c 0" /><G id="tp" v s="0 #ffffff, .3 #e4e9f5, .8 #a9b5d3, 1 #7482ab" /><G id="bt" v s="0 #8795bd, .3 #c9d2e8, 1 #5c6a96" /><G id="pd" v s="0 #3a4676, 1 #1b2450" /><G id="sc" v s="0 #0b1026, 1 #131b3e" /><G id="tb" v s="0 #101736, 1 #060a1c" /><R id="sh" s="0 #02040d .8, 1 #02040d 0" /><G id="gl" d="0 0 1 1" s="0 #fff .25, .4 #fff .04, .41 #fff 0, 1 #fff 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect y={860} width={W} height={220} fill="url(#tb)" /><path d="M0 860H1920" stroke="#5c74c4" strokeWidth={3} opacity={0.5} />
      <ellipse cx={1190} cy={912} rx={620} ry={56} fill="url(#sh)" /><ellipse cx={920} cy={890} rx={560} ry={60} fill="url(#rd)" opacity={0.25 + 0.35 * b} />
      <path d="M1700 640Q1840 640 1850 760T1980 900" stroke="#04081a" strokeWidth={34} fill="none" /><path d="M1700 632Q1840 634 1850 752T1980 892" stroke="#4a5a94" strokeWidth={9} fill="none" />
      <g transform="translate(1640 620)">
        <path d="M60 6H-560Q-740 10 -900 70Q-920 80 -914 104L-900 190Q-890 236 -840 240H20Q90 236 96 170V60Q94 10 60 6Z" fill="url(#bt)" /><path d="M-905 150L-900 190Q-890 236 -840 240H20Q90 236 96 170V140Q0 176 -905 150Z" fill="#4a5785" opacity={0.7} /><path d="M-560 12Q-740 16 -890 72Q-700 112 -420 100Q-220 92 -60 40V12Z" fill="url(#pd)" />
        <circle cx={-520} cy={52} r={34} fill="#1a0a14" /><circle cx={-520} cy={46} r={24} fill={mix('#ff4a40', '#ffd0c8', b)} />
        <path d="M-520 40L-790 -130H-250Z" fill="#ff4a40" opacity={0.18 + 0.3 * b} />
      </g>
      <ellipse cx={1120} cy={620} rx={420} ry={190} fill="url(#rd)" opacity={0.4 + 0.6 * b} />
      <g transform={`rotate(${op} 1660 600)`}>
        <path d="M1700 612H1080Q900 606 742 546Q722 536 728 512L742 420Q752 372 804 368H1660Q1730 372 1736 440V560Q1734 608 1700 612Z" fill="url(#tp)" /><path d="M1080 606Q900 600 750 546Q940 506 1220 518Q1420 528 1580 580V606Z" fill="url(#pd)" /><path d="M742 420Q752 372 804 368H1660Q1730 372 1736 440V452Q1240 410 740 440Z" fill="#fff" opacity={0.65} />
        <circle cx={1120} cy={562} r={26} fill="#1a0a14" /><circle cx={1120} cy={566} r={17} fill={mix('#ff4a40', '#ffd0c8', b)} />
        <path d="M880 396H1420L1440 488H858Z" fill="url(#sc)" stroke="#5c6a96" strokeWidth={4} strokeLinejoin="round" />
        <g transform="translate(884 404) skewX(-3)"><path d={N(121).map((i) => `${i ? 'L' : 'M'}${i * 2.7 + 6} ${70 - 52 * pl(i / 40 - t * 10)}`).join('')} stroke="#ff6a5c" strokeWidth={5.500} fill="none" strokeLinejoin="round" /><path d={N(121).map((i) => `${i ? 'L' : 'M'}${i * 2.7 + 6} ${70 - 52 * pl(i / 40 - t * 10)}`).join('') + 'L330 78H6Z'} fill="#ff6a5c" opacity={0.16} />{N(9).map((i) => <rect key={i} x={356} y={68 - i * 8} width={36} height={6} rx={2} fill={i < 1 + b * 8 ? (i > 6 ? '#ffd34f' : '#4dff9d') : '#26315e'} />)}<path transform={`translate(456 40) scale(${0.62 + 0.13 * b})`} d="M0 40C-60 -2 -58 -50 -26 -50C-10 -50 -3 -42 0 -30C3 -42 10 -50 26 -50C58 -50 60 -2 0 40Z" fill="#ff6a5c" /></g><path d="M880 396H1420L1440 488H858Z" fill="url(#gl)" />
        <circle cx={1530} cy={446} r={36} fill="#8795bd" /><circle cx={1530} cy={440} r={30} fill="#3f6fe0" /><circle cx={1530} cy={440} r={11} fill="none" stroke="#fff" strokeWidth={4} /><path d="M1530 424V438" stroke="#fff" strokeWidth={5} />
        {N(4).map((i) => <path key={i} d={`M${1620 + i * 22} 402V560`} stroke="#6a78a5" strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
      </g>
      <circle cx={1664} cy={616} r={46} fill="#5c6a96" /><circle cx={1664} cy={616} r={33} fill="url(#tp)" /><circle cx={1664} cy={616} r={11} fill="#3a4676" />
    </Sv>
  );
};
