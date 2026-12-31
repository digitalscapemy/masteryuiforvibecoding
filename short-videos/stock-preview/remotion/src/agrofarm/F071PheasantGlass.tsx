import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ayam pegar dalam kaca berwarna: panel berplumbum, cahaya di belakang kaca bergerak dan menyalakan panel bergilir. */
const LEAD = '#14151a';
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const r = mulberry32(71);
const hsl = (h: number, s: number, l: number) => `hsl(${h} ${s}% ${l}%)`;
/** Kepingan kaca; terang ikut jarak ke cahaya bergerak. */
type G = {d: string; x: number; y: number; h: number; s: number; l: number; w?: number};
const BACK: G[] = (() => {
  const o: G[] = [], X = 13, Y = 8, P = Array.from({length: X + 1}, (_, i) => Array.from({length: Y + 1}, (_, j) => [i * 148 + (i % X ? (r() - 0.5) * 80 : 0), j * 135 + (j % Y ? (r() - 0.5) * 70 : 0)]));
  for (let i = 0; i < X; i++) for (let j = 0; j < Y; j++) { const q = [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]], c = q.reduce((a, b) => [a[0] + b[0] / 4, a[1] + b[1] / 4], [0, 0]), k = j / Y, sun = Math.hypot(c[0] - 1500, c[1] - 260); const col = sun < 330 ? [44, 88, 66] : j > 5 ? [96 + r() * 50, 46, 36 + r() * 12] : [196 + r() * 24 - k * 30, 52 - k * 14, 62 + k * 12 + r() * 8]; const t = r() > 0.5; const tri = (a: number[][]) => o.push({d: 'M' + a.join('L') + 'Z', x: a.reduce((z, b) => z + b[0] / a.length, 0), y: a.reduce((z, b) => z + b[1] / a.length, 0), h: col[0] + r() * 8, s: col[1], l: col[2] + r() * 5}); if (r() > 0.55) { tri(t ? [q[0], q[1], q[2]] : [q[0], q[1], q[3]]); tri(t ? [q[0], q[2], q[3]] : [q[1], q[2], q[3]]); } else tri(q); }
  return o;
})();
/** Bulu ekor panjang: 4 jalur, setiap satu dipotong jadi panel. */
const TAIL = [0, 1, 2, 3].map((k) => ({ax: [660 - k * 6, 560 + k * 22], b: [430 - k * 10, 560 + k * 44], c: [250 + k * 10, 330 + k * 100], e: [70 + k * 40, 210 + k * 170], w: 34 - k * 3, k}));

export const F071PheasantGlass: React.FC = () => {
  const t = useT(), a = TAU * t, LX = 960 + Math.cos(a) * 760, LY = 470 + Math.sin(a) * 330;
  const lum = (x: number, y: number) => { const d = Math.hypot(x - LX, y - LY) / 620; return 0.76 + 0.36 * Math.exp(-d * d) + 0.05 * wave(t, 2, x / 900 + y / 700); };
  const Pc: React.FC<{g: G}> = ({g}) => { const k = lum(g.x, g.y); return <path d={g.d} fill={hsl(g.h, g.s, Math.min(93, g.l * k))} stroke={LEAD} strokeWidth={g.w ?? 9} strokeLinejoin="round" />; };
  const head = wave(t, 1, 0.1) * 4, sway = wave(t, 1);
  return (
    <AbsoluteFill style={{background: LEAD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="lg"><stop offset="0" stopColor="#fff8dc" stopOpacity="0.36" /><stop offset="0.5" stopColor="#ffe9ae" stopOpacity="0.18" /><stop offset="1" stopColor="#ffe9ae" stopOpacity="0" /></radialGradient>
          <filter id="gt" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={3} seed={3} /><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.5 -0.66" /></filter>
        </defs>
        {BACK.map((g, i) => <Pc key={i} g={g} />)}
        {/* dahan + daun */}
        <path d={sp([[300, 900], [620, 862], [980, 850], [1330, 880], [1640, 830], [1930, 850]], false)} stroke={LEAD} strokeWidth={66} fill="none" /><path d={sp([[300, 900], [620, 862], [980, 850], [1330, 880], [1640, 830], [1930, 850]], false)} stroke={hsl(24, 48, 30 * lum(1000, 860))} strokeWidth={46} fill="none" />{[430, 640, 820, 1010, 1180, 1360, 1540, 1740].map((x) => <path key={x} d={`M${x} 826L${x + 16} 900`} stroke={LEAD} strokeWidth={8} />)}
        {[[1330, 860, -50], [1430, 850, 40], [1580, 830, -70], [1700, 836, 30], [1820, 840, -40], [420, 886, 60], [560, 868, 130], [1480, 870, 140], [1650, 842, 150]].map(([x, y, q], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${q + wave(t, 1, i * 0.17) * 4})`}><Pc g={{d: 'M0 0C20 -50 90 -60 150 -10C96 6 40 12 0 0Z', x, y, h: 92 + (i % 4) * 22, s: 56, l: 40}} /><Pc g={{d: 'M0 0C40 12 96 6 150 -10C110 44 40 44 0 0Z', x, y: y + 20, h: 80 + (i % 3) * 20, s: 60, l: 52}} /></g>)}
        {/* ekor */}
        {TAIL.map((f) => { const s = sway * (10 + f.k * 5), P = (u: number, o: number) => { const v = 1 - u, k = u * u * s, B = (i: number) => v ** 3 * f.ax[i] + 3 * v * v * u * f.b[i] + 3 * v * u * u * f.c[i] + u ** 3 * f.e[i], D = (i: number) => 3 * v * v * (f.b[i] - f.ax[i]) + 6 * v * u * (f.c[i] - f.b[i]) + 3 * u * u * (f.e[i] - f.c[i]), l = Math.hypot(D(0), D(1)), w = f.w * (u > 0.88 ? Math.sqrt(Math.max(0, (1 - u) / 0.12)) : 0.7 + u * 0.4) * o; return [B(0) - (D(1) / l) * w + k * 0.4, B(1) + (D(0) / l) * w + k]; }; const n = 11; return <g key={f.k}>{Array.from({length: n}, (_, i) => { const u = i / n, u2 = (i + 1) / n, m = (u + u2) / 2, q = [P(u, -1), P(m, -1), P(u2, -1), P(u2, 1), P(m, 1), P(u, 1)]; return <Pc key={i} g={{d: `M${q[0]}Q${q[1]} ${q[2]}L${q[3]}Q${q[4]} ${q[5]}Z`, x: q[1][0], y: q[1][1], h: i % 2 ? 26 : 42, s: i % 2 ? 70 : 82, l: i % 2 ? 30 : 62, w: 7}} />; })}</g>; })}
        {/* kaki */}
        <path d="M880 760V856M960 756L972 850M880 846l-30 14M880 846l34 12M972 840l-28 18M972 840l38 14" stroke={LEAD} strokeWidth={24} strokeLinecap="round" fill="none" /><path d="M880 760V850M960 756L972 846" stroke={hsl(38, 70, 60)} strokeWidth={9} strokeLinecap="round" fill="none" />
        {/* badan: panel */}
        <Pc g={{d: sp([[640, 570], [720, 510], [860, 486], [1000, 500], [1100, 560], [1120, 650], [1060, 740], [920, 780], [780, 750], [680, 670]]), x: 880, y: 640, h: 18, s: 78, l: 40, w: 13}} />
        {[['M1000 500C1080 530 1130 600 1118 660C1080 640 1040 580 1000 500Z', 1070, 580, 352, 74, 42], ['M1000 500C1040 590 1080 640 1118 660C1100 710 1070 740 1030 756C1010 680 1000 590 1000 500Z', 1050, 680, 8, 80, 48], ['M880 490L1000 500C1000 590 1010 680 1030 756L930 778C900 690 880 590 880 490Z', 950, 640, 20, 86, 54], ['M930 778C900 700 890 640 884 600L770 640L790 752C840 776 890 782 930 778Z', 850, 720, 34, 86, 60]].map(([d, x, y, h, s, l], i) => <Pc key={i} g={{d: d as string, x: x as number, y: y as number, h: h as number, s: s as number, l: l as number}} />)}
        {[['M650 566C720 520 800 500 890 520L860 580C790 566 720 580 650 566Z', 770, 545, 176, 58, 42], ['M650 566C720 580 790 566 860 580L820 640C760 630 700 620 650 566Z', 760, 600, 48, 80, 62], ['M690 612C740 634 780 636 820 640L770 700C730 690 700 660 690 612Z', 755, 660, 14, 76, 44], ['M890 520C940 540 960 590 940 640C900 660 860 660 820 640L860 580Z', 890, 595, 200, 60, 48]].map(([d, x, y, h, s, l], i) => <Pc key={i} g={{d: d as string, x: x as number, y: y as number, h: h as number, s: s as number, l: l as number}} />)}
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={930 + (i % 3) * 46 + Math.floor(i / 3) * 6} cy={556 + Math.floor(i / 3) * 62} r={11} fill={hsl(280, 30, 18)} stroke={LEAD} strokeWidth={4} />)}
        {/* leher + kepala */}
        <g transform={`rotate(${head} 1040 540)`}>
          <Pc g={{d: 'M990 508L1006 430C1040 446 1090 446 1116 430L1110 570C1070 560 1020 540 990 508Z', x: 1050, y: 490, h: 158, s: 72, l: 30, w: 11}} /><Pc g={{d: 'M1010 402C1040 420 1090 420 1120 402L1116 432C1090 448 1040 448 1006 432Z', x: 1060, y: 424, h: 48, s: 30, l: 92}} />
          <Pc g={{d: 'M1010 402C1012 350 1026 310 1068 292C1112 280 1146 306 1150 344C1148 372 1130 392 1120 402C1090 420 1040 420 1010 402Z', x: 1080, y: 350, h: 168, s: 74, l: 34, w: 11}} />
          <Pc g={{d: 'M1078 326C1106 312 1136 322 1142 348C1132 376 1096 380 1080 360C1074 350 1072 338 1078 326Z', x: 1110, y: 350, h: 356, s: 86, l: 52}} /><Pc g={{d: 'M1148 332L1204 352L1146 366Z', x: 1170, y: 350, h: 44, s: 76, l: 68}} />
          <Pc g={{d: 'M1030 312C1010 296 996 276 994 252C1020 262 1044 278 1058 296Z', x: 1020, y: 280, h: 190, s: 60, l: 40}} /><circle cx={1108} cy={342} r={13} fill="#ffe9a8" stroke={LEAD} strokeWidth={6} /><circle cx={1110} cy={342} r={5} fill={LEAD} />
        </g>
        <g style={{mixBlendMode: 'screen'}}><circle cx={LX} cy={LY} r={700} fill="url(#lg)" /></g>
        <rect width={W} height={H} filter="url(#gt)" opacity={0.3} />
        <rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke={LEAD} strokeWidth={30} /><rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke="#5a606e" strokeWidth={3} opacity={0.7} />
      </svg>
    </AbsoluteFill>
  );
};
