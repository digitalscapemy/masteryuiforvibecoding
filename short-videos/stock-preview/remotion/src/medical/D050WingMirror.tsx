import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Cermin sisi kereta: ambulans membesar perlahan dalam pantulan, jalan berundur, cahaya biru berdenyut. */
export const D050WingMirror: React.FC = () => {
  const t = useT(), b = 0.5 + 0.5 * wave(t, 10), gz = 0.5 - 0.5 * Math.cos(TAU * t), s = 0.62 + 0.42 * gz, vx = 1130, vy = 470;
  const MR = 'M840 330Q850 262 930 250L1390 222Q1500 220 1516 320L1530 600Q1530 706 1430 722L980 742Q872 742 858 640Z';
  return (
    <Sv bg="#2a1f4a">
      <defs><G id="sk" v s="0 #2c2460, .4 #7a4a8c, .7 #ef8a78, 1 #ffc98a" /><G id="rs" v s="0 #4a3a7a, .5 #d97a84, 1 #ffcf94" /><G id="rr" v s="0 #6a5578, 1 #1c1a34" /><clipPath id="mc"><path d={MR} /></clipPath><G id="hs" v s="0 #5a6b8c, .2 #2b3652, .7 #141a30, 1 #0a0d1c" /><G id="dr" v s="0 #41507a, .3 #1f2848, 1 #0b0f20" /><R id="bl" s="0 #7cc4ff .95, .4 #3f8fff .35, 1 #3f8fff 0" /><R id="hd" s="0 #fffbe6, .2 #fff0b8 .7, 1 #ffe59a 0" /><G id="gl" d="0 0 1 1" s="0 #fff .28, .35 #fff .03, .6 #fff 0, 1 #fff .1" /><R id="bk" s="0 #ffd9a0 .7, .75 #ffc27a .4, 1 #ffc27a 0" /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {L(22, 4, (r, i) => { const x = mod(r() + t * (1 + (i % 2))) * 2300 - 190; return <circle key={i} cx={x} cy={420 + r() * 260} r={30 + r() * 70} fill="url(#bk)" opacity={0.35 + r() * 0.4} />; })}
      {N(7).map((i) => { const x = mod(i / 7 + t * 2) * 2600 - 340, h = 120 + ((i * 67) % 130); return <ellipse key={i} cx={x} cy={720} rx={260} ry={h} fill="#2c1f48" opacity={0.75} />; })}
      <rect y={720} width={W} height={360} fill="#2a2342" />{N(9).map((i) => <path key={i} d={`M${mod(i / 9 + t * 6) * 2500 - 300} 800h170l16 16h-190z`} fill="#e9d9ea" opacity={0.35} />)}
      <path d="M1960 860Q1500 800 1330 790Q1180 780 1170 720L1130 690L1320 660L1420 720Q1660 720 1960 690Z" fill="url(#dr)" /><path d="M1960 950Q1400 880 900 960L700 1090H1960Z" fill="url(#dr)" /><path d="M1960 950Q1400 880 900 960" stroke="#8a9ccc" strokeWidth={5} fill="none" opacity={0.7} />
      <path d="M800 320Q806 220 920 206L1400 176Q1552 172 1568 310L1584 620Q1584 756 1440 772L960 790Q832 790 816 660Z" fill="url(#hs)" /><path d="M806 330Q812 226 922 212L1400 182Q1546 180 1562 312" stroke="#a9bbe0" strokeWidth={6} fill="none" opacity={0.8} /><path d="M850 218L1390 186Q1420 184 1440 188L1000 214Z" fill="#fff" opacity={0.25} />
      <g clipPath="url(#mc)">
        <rect x={800} y={200} width={760} height={vy - 200} fill="url(#rs)" /><rect x={800} y={vy} width={760} height={320} fill="url(#rr)" />
        <path d={`M800 ${vy}V420L880 400L960 440L1050 410L1140 446L1260 404L1360 440L1460 410L1560 440V${vy}Z`} fill="#5b3f78" opacity={0.8} />
        <path d={P([[vx - 12, vy], [vx + 12, vy], [vx + 640, 800], [vx - 560, 800]])} fill="#2d2845" />
        {N(8).map((i) => { const p = 1 - mod(i / 8 + t * 5), z = p * p, y = vy + z * 330, y2 = vy + Math.min(1.2, z * 1.35 + 0.006) * 330; return <g key={i}><path d={P([[vx - 2 - z * 200, y], [vx + 2 - z * 184, y], [vx + 2 - z * 184 * 1.35, y2], [vx - 2 - z * 200 * 1.35, y2]])} fill="#fff" opacity={0.75 * Math.min(1, z * 9)} /><path d={P([[vx - 2 + z * 200, y], [vx + 2 + z * 218, y], [vx + 2 + z * 218 * 1.35, y2], [vx - 2 + z * 200 * 1.35, y2]])} fill="#fff" opacity={0.75 * Math.min(1, z * 9)} /></g>; })}
        {N(6).map((i) => { const p = 1 - mod(i / 6 + t * 3), z = p * p; return [-1, 1].map((q) => <g key={`${i}${q}`} transform={`translate(${vx + q * (16 + z * 660)} ${vy + z * 180}) scale(${z * 1.5})`}><path d="M-6 0V-330H-90" stroke="#1d1836" strokeWidth={13} fill="none" transform={`scale(${q} 1)`} /><circle cx={-90 * q} cy={-326} r={46} fill="url(#hd)" /></g>); })}
        <ellipse cx={vx + 4} cy={vy + 30 + 190 * s} rx={190 * s} ry={20 * s} fill="#0b0a1c" opacity={0.65} />
        <g transform={`translate(${vx + 6 * wave(t, 3)} ${vy + 30 + 190 * s + 1.5 * wave(t, 9)}) scale(${s})`}>
          <circle cy={-300} r={520} fill="url(#bl)" opacity={0.25 + 0.55 * b} />
          <path d="M-150 -40V-270Q-148 -306 -112 -310H112Q148 -306 150 -270V-40Q148 -24 132 -24H-132Q-148 -24 -150 -40Z" fill="#f7f9fc" /><path d="M-128 -210Q-126 -282 -100 -286H100Q126 -282 128 -210Q0 -190 -128 -210Z" fill="#1d2742" /><path d="M-108 -214L-76 -280H-30L-66 -204Z" fill="#fff" opacity={0.18} />
          <path d="M-150 -168H150V-142H-150Z" fill="#f2c230" />{N(6).map((i) => <path key={i} d={`M${-150 + i * 52} -168h26v26h-26z`} fill="#1f9d76" />)}<path d={plus(0, -118, 0.1)} /><path d="M-70 -128H70L60 -84H-60Z" fill="#26304c" />{[0, 1, 2].map((i) => <path key={i} d={`M${-64 + i * 3} ${-118 + i * 12}H${64 - i * 3}`} stroke="#5b6b8c" strokeWidth={4} />)}<path d="M-150 -70H150V-40Q148 -24 132 -24H-132Q-148 -24 -150 -40Z" fill="#aebbd0" /><path d="M-134 -24V6H-96V-24ZM96 -24V6H134V-24Z" fill="#0f1222" />
          {[-112, 112].map((x) => <g key={x}><rect x={x - 28} y={-130} width={56} height={34} rx={12} fill="#fffbe6" /><circle cx={x} cy={-113} r={130} fill="url(#hd)" opacity={0.85} /></g>)}<path d="M-168 -236h18v40h-18zM150 -236h18v40h-18z" fill="#26304c" />
          <rect x={-110} y={-336} width={100} height={28} rx={11} fill={mix('#2a62b8', '#e0f4ff', b)} /><rect x={10} y={-336} width={100} height={28} rx={11} fill={mix('#2a62b8', '#e0f4ff', 1 - b)} /><circle cx={-60} cy={-322} r={190} fill="url(#bl)" opacity={b} /><circle cx={60} cy={-322} r={190} fill="url(#bl)" opacity={1 - b} />
        </g>
        <path d={MR} fill="url(#gl)" />
      </g>
      <path d={MR} fill="none" stroke="#060914" strokeWidth={11} /><path d="M850 640Q866 730 976 736L1430 716" stroke="#8a9ccc" strokeWidth={4} fill="none" opacity={0.6} /><circle cx={1180} cy={500} r={760} fill="url(#bl)" opacity={0.2 * b} />
      <path d="M1602 330Q1590 300 1586 260L1600 262Q1610 420 1604 470Z" fill="#ffb84a" opacity={0.4 + 0.5 * pulse(mod(t * 5), 0.5, 0.2)} />
    </Sv>
  );
};
