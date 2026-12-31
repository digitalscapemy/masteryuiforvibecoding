import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Anak kambing menyusu botol pada rak dinding: paras susu turun, buih naik, ekor mengibas laju. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const STRAW = (() => { const r = mulberry32(8); return Array.from({length: 230}, () => ({x: r() * W, y: 925 + r() * 150, a: (r() - 0.5) * 60, l: 40 + r() * 80, c: ['#f7d88e', '#eac06b', '#fbe7ae', '#d8a752'][Math.floor(r() * 4)]})).sort((a, b) => a.y - b.y); })();
export const K004KidBottle: React.FC = () => {
  const t = useT();
  const suck = wave(t, 10), lvl = 0.5 + 0.38 * Math.cos(TAU * t), tail = wave(t, 20) * 17, hx = suck * 7, hy = suck * 3;
  const G = (id: string, a: string, b: string) => <linearGradient id={id} x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>;
  const leg = (x: number, c: string, b: number) => <g><path d={tube([[x, 690], [x + b, 790], [x + b * 0.4, 880], [x + b * 0.4, 946]], [76, 48, 36, 38])} fill={c} /><path d={`M${x + b * 0.4 - 23} 930h44l10 36h-58Z`} fill="#5b4038" /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{G('wl', '#c9ebdd', '#9fd4c3')}{G('fr', '#fffaf2', '#e9cbb0')}{G('fr2', '#d79a74', '#b9744f')}{G('bt', '#ffffff', '#dff1f6')}{G('mk', '#fffef8', '#f6ecd8')}
          <clipPath id="bc"><path d={curve([[1376, 236], [1510, 330], [1452, 432], [1350, 566], [1290, 610], [1236, 566], [1262, 486], [1330, 350]])} /></clipPath>
          <radialGradient id="sh"><stop offset="0" stopColor="#6b4a35" stopOpacity=".5" /><stop offset="1" stopColor="#6b4a35" stopOpacity="0" /></radialGradient>
          <clipPath id="body"><path d={curve([[560, 600], [610, 520], [740, 500], [900, 520], [1000, 500], [1050, 560], [1036, 690], [960, 760], [780, 770], [630, 750], [566, 700]])} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {Array.from({length: 13}, (_, i) => <g key={i}><rect x={i * 150 - 10} width={146} height={920} fill="#fff" opacity={i % 2 ? 0.08 : 0.16} /><path d={`M${i * 150 - 12} 0V920`} stroke="#7dbba8" strokeWidth={3} opacity={0.55} /></g>)}
        <path d={`M${-200 + wave(t, 1) * 20} 0L380 0L900 920L200 920Z`} fill="#fffbe0" opacity={0.28} />
        <rect y={900} width={W} height={180} fill="#dfae67" /><rect y={890} width={W} height={18} fill="#8fc7b4" />
        {STRAW.map((s, i) => <rect key={i} x={s.x} y={s.y} width={s.l} height={5} rx={2} fill={s.c} transform={`rotate(${s.a} ${s.x} ${s.y})`} />)}
        {/* rak botol */}
        <g><rect x={1640} y={0} width={56} height={920} fill="#b97f57" /><rect x={1640} y={0} width={14} height={920} fill="#d9a479" />
          <path d="M1690 250L1420 250L1420 292L1690 330Z" fill="#a86c46" /><path d="M1690 470L1400 420L1386 456L1690 520Z" fill="#a86c46" />{[270, 470].map((y) => <circle key={y} cx={1668} cy={y + 20} r={9} fill="#f3e2cd" />)}</g>
        <ellipse cx={850} cy={962} rx={420} ry={34} fill="url(#sh)" />
        {/* anak kambing */}
        {leg(690, '#b9744f', -26)}{leg(985, '#dcb698', 14)}
        <g transform={`rotate(${tail} 580 560)`}><path d={tube([[592, 580], [548, 520], [530, 452], [552, 410]], [50, 60, 48, 12])} fill="#fff3e2" /><path d={tube([[548, 500], [534, 452], [552, 410]], [36, 34, 10])} fill="#cf8f68" /></g>
        {leg(620, 'url(#fr2)', -26)}{leg(925, 'url(#fr)', 14)}
        <path d={curve([[560, 600], [610, 520], [740, 500], [900, 520], [1000, 500], [1050, 560], [1036, 690], [960, 760], [780, 770], [630, 750], [566, 700]])} fill="url(#fr)" />
        <g clipPath="url(#body)"><path d={curve([[520, 480], [690, 470], [760, 560], [720, 690], [610, 800], [500, 760]])} fill="#cf8f68" /><path d={curve([[840, 480], [930, 500], [950, 590], [880, 640], [820, 580]])} fill="#cf8f68" /><path d="M540 740C700 800 900 800 1060 690V820H540Z" fill="#a96a4a" opacity={0.22} /></g>
        {Array.from({length: 60}, (_, i) => <path key={i} d={`M${590 + (i * 71) % 430} ${540 + (i * 37) % 200}q9 7 20 7`} stroke="#a96a4a" strokeWidth={3} opacity={0.28} fill="none" strokeLinecap="round" />)}
        <g transform={`translate(${hx} ${hy})`}>
          <path d={tube([[950, 640], [1020, 540], [1068, 440 + suck * 2]], [220, 170, 130])} fill="url(#fr)" />
          <path d={tube([[1062, 404], [962, 420 + wave(t, 3) * 12], [872, 486 + wave(t, 3) * 26]], [44, 88, 22])} fill="#cf8f68" /><path d={tube([[1040, 412], [964, 430 + wave(t, 3) * 12], [898, 480 + wave(t, 3) * 22]], [18, 46, 10])} fill="#f6b8a8" />
          <path d={curve([[1000, 420], [1030, 330], [1110, 310], [1180, 372], [1240, 440], [1282, 500], [1270, 552], [1210, 568], [1110, 540], [1030, 510]])} fill="url(#fr)" />
          <path d={curve([[1004, 400], [1030, 330], [1108, 310], [1150, 344], [1100, 400], [1040, 440]])} fill="#cf8f68" />
          <path d={tube([[1066, 330], [1050, 288], [1022, 262]], [30, 24, 10])} fill="#8d6a55" /><path d={tube([[1104, 322], [1098, 280], [1078, 250]], [30, 24, 10])} fill="#a37e66" />
          <path d={curve([[1236, 470], [1282, 496], [1286, 536], [1262, 558], [1230, 540]])} fill="#f3a99a" /><path d="M1262 498q8 4 12 14" stroke="#b96a5c" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M1150 552C1190 ${560 - suck * 3} 1230 ${566 - suck * 5} 1266 550`} stroke="#b98a70" strokeWidth={6} fill="none" strokeLinecap="round" />
          <g transform={`translate(1132 420) scale(1 ${1 - 0.93 * Math.max(pulse(t, 0.12, 0.012), pulse(t, 0.65, 0.012))})`}><ellipse rx={24} ry={28} fill="#33211c" /><circle cx={8} cy={-10} r={8} fill="#fff" /><circle cx={-6} cy={10} r={4} fill="#fff" opacity={0.6} /><path d="M-22 -22q20 -18 44 -2" stroke="#33211c" strokeWidth={6} fill="none" /></g>
          <ellipse cx={1160} cy={490} rx={34} ry={20} fill="#f6a08f" opacity={0.55} />
        </g>
        {/* botol */}
        <path d={curve([[1376, 236], [1510, 330], [1452, 432], [1350, 566], [1290, 610], [1236, 566], [1262, 486], [1330, 350]])} fill="url(#bt)" stroke="#a9d3de" strokeWidth={5} />
        <g clipPath="url(#bc)"><rect x={1200} y={250 + (1 - lvl) * 230 + wave(t, 4) * 3} width={340} height={420} fill="url(#mk)" /><path d={`M1200 ${250 + (1 - lvl) * 230}q80 ${10 * wave(t, 4)} 170 0t170 0v14h-340Z`} fill="#fff" />
          {Array.from({length: 9}, (_, i) => { const u = (t * 3 + i / 9) % 1; return <circle key={i} cx={1300 + ((i * 47) % 100) + u * 60} cy={560 - u * 300 * (0.3 + lvl * 0.7)} r={5 + (i % 3) * 4} fill="#fff" stroke="#e3d3b4" strokeWidth={2} opacity={Math.sin(Math.PI * u)} />; })}</g>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${1452 - i * 38} ${392 + i * 50}l-34 -24`} stroke="#8fc0cd" strokeWidth={5} strokeLinecap="round" />)}
        <path d="M1396 270C1360 330 1320 400 1300 460" stroke="#fff" strokeWidth={16} opacity={0.75} fill="none" strokeLinecap="round" />
        <path d={tube([[1322, 580], [1262, 536]], [96, 96])} fill="#ef7f6d" /><path d={tube([[1290, 566], [1268, 550]], [100, 100])} fill="#d9604f" />
        <path d={curve([[1284 + hx, 508], [1256 + hx * 0.6, 580], [1222 + hx, 570], [1226 + hx, 530]])} fill="#f8b28c" />
        <path d="M1700 400q40 -100 -10 -400" stroke="#8a5a3c" strokeWidth={0} fill="none" />
        {Array.from({length: 7}, (_, i) => { const u = (t + i / 7) % 1; return <path key={i} transform={`translate(${1140 + i * 24 + Math.sin(u * 9 + i) * 22} ${300 - u * 220}) scale(${Math.sin(Math.PI * u) * (0.7 + (i % 3) * 0.25)})`} d="M0 14C-26 -4 -16 -24 0 -10C16 -24 26 -4 0 14Z" fill="#f58f86" />; })}
      </svg>
    </AbsoluteFill>
  );
};
