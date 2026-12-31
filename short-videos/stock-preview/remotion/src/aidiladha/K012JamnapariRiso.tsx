import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Risograf dua warna: kambing Jamnapari berhidung melengkung dan telinga labuh berayun, mengunyah ranting. */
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
const B = '#2348b8', P = '#ff6f91', PP = '#fbf3e6', D = '#1a2c78';
export const K012JamnapariRiso: React.FC = () => {
  const t = useT(), ch = wave(t, 8), nod = wave(t, 1) * 2.4, ear = wave(t, 2) * 8 + wave(t, 4, 0.2) * 3;
  const NECK = curve([[1180, 1160], [1236, 900], [1290, 700], [1330, 520], [1440, 440], [1560, 560], [1640, 760], [1760, 980], [1840, 1160]]);
  const HEAD = curve([[1500, 330], [1440, 262], [1340, 262], [1236, 316], [1130, 412], [1062, 520], [1040, 584], [1076, 640], [1160, 648], [1270, 640], [1380, 640], [1480, 600], [1540, 480]]);
  const JAW = curve([[1090, 630], [1100, 676 + ch * 12], [1170, 700 + ch * 13], [1300, 686 + ch * 6], [1420, 630], [1300, 590]]);
  const EAR = (k: number) => curve([[1452, 330], [1520, 380], [1540, 520], [1528, 700], [1476, 860], [1412, 880], [1400, 760], [1404, 580], [1412, 410]].map(([x, y]): Pt => [x + (y > 420 ? (y - 420) * 0.03 * k : 0), y]));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="d1" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><circle cx={7.5} cy={7.5} r={3.6} fill={B} /></pattern>
          <pattern id="d2" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><circle cx={7.5} cy={7.5} r={5.6} fill={B} /></pattern>
          <pattern id="d3" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx={8.5} cy={8.5} r={4.4} fill={P} /></pattern>
          <pattern id="d4" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(42)"><circle cx={6.5} cy={6.5} r={2.3} fill={PP} /></pattern>
          <pattern id="sp" width="300" height="300" patternUnits="userSpaceOnUse">{Array.from({length: 110}, (_, i) => <circle key={i} cx={(i * 97) % 300} cy={(i * 173) % 300} r={0.8 + (i % 3) * 0.6} fill={i % 3 ? PP : D} opacity={i % 3 ? 0.7 : 0.18} />)}</pattern>
          <clipPath id="nk"><path d={NECK} /></clipPath><clipPath id="hd"><path d={HEAD} /></clipPath>
        </defs>
        <rect width={W} height={H} fill={PP} />
        <circle cx={1330} cy={520} r={450 + wave(t, 1) * 8} fill={P} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${690 + i * 48 + wave(t, 1, i * 0.12) * 8}C400 ${640 + i * 48} 700 ${760 + i * 46} 1100 ${700 + i * 48}S1700 ${650 + i * 50} 1920 ${700 + i * 48}`} stroke={i % 2 ? 'url(#d3)' : P} strokeWidth={i % 2 ? 26 : 5} fill="none" opacity={0.8} />)}
        <path d="M0 1080V900C300 840 620 900 900 960S1500 1000 1920 930V1080Z" fill="url(#d1)" />
        {/* leher */}
        <path d={NECK} fill={PP} transform="translate(9 -7)" /><path d={NECK} fill={PP} />
        <g clipPath="url(#nk)"><path d="M1560 420C1600 640 1660 860 1720 1160H1900V420Z" fill="url(#d2)" /><path d="M1200 640C1400 720 1540 900 1560 1160H1100Z" fill={P} opacity={0.35} />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${1260 + ((i * 79) % 460)} ${700 + ((i * 53) % 340)}q6 26 -4 52`} stroke={B} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>
        <path d={NECK} fill="none" stroke={B} strokeWidth={8} />
        <g transform={`rotate(${nod} 1460 480)`}>
          {[[1408, 280, 40], [1452, 296, 0]].map(([x, y, o], i) => { const h = tube([[x, y], [x + 24, y - 90], [x + 84 + o * 0.4, y - 158], [x + 168 + o, y - 176]], [54, 44, 28, 6]); return <g key={i}><path d={h} fill={i ? 'url(#d2)' : B} stroke={B} strokeWidth={7} /></g>; })}
          <path d={EAR(ear - 5)} fill={B} transform="translate(-96 -8)" />
          {/* ranting & daun */}
          <g transform={`translate(${1096} ${668 + ch * 6}) rotate(${ch * 4 - 8})`}><path d="M40 0C-60 20 -160 0 -270 60" stroke={D} strokeWidth={9} fill="none" strokeLinecap="round" />{[-60, -110, -160, -210, -260].map((x, i) => <g key={x} transform={`translate(${x} ${14 + i * 8}) rotate(${(i % 2 ? 50 : -60) + wave(t, 4, i * 0.12) * 9})`}><path d="M0 0C-50 -34 -110 -26 -132 0C-110 26 -50 34 0 0Z" fill={i % 2 ? P : B} /><path d="M-6 0H-118" stroke={PP} strokeWidth={4} /></g>)}</g>
          <path d={JAW} fill={PP} stroke={B} strokeWidth={8} /><path d="M1100 690C1170 716 1290 700 1390 656" stroke="url(#d2)" strokeWidth={22} fill="none" />
          <path d={HEAD} fill={PP} />
          <g clipPath="url(#hd)"><path d="M1040 660C1180 600 1320 610 1560 500V700H1000Z" fill="url(#d1)" /><path d={curve([[1330, 230], [1450, 240], [1560, 340], [1540, 480], [1440, 470], [1380, 380]])} fill={B} /><path d={curve([[1330, 230], [1450, 240], [1560, 340], [1540, 480], [1440, 470], [1380, 380]])} fill="url(#d4)" /><path d={curve([[1020, 560], [1080, 520], [1120, 560], [1110, 650], [1030, 660]])} fill={P} /></g>
          <path d={HEAD} fill="none" stroke={B} strokeWidth={8} />
          <path d="M1076 566q24 -20 40 6" stroke={D} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M1056 634C1130 ${656 + ch * 3} 1220 660 1290 632`} stroke={D} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={`M1296 422Q1336 ${376} 1384 414Q1342 446 1296 422Z`} fill={P} stroke={D} strokeWidth={8} /><rect x={1322} y={400} width={38} height={15} rx={7} fill={D} /><path d="M1284 404Q1332 352 1398 396" stroke={D} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d={EAR(ear)} fill={PP} transform="translate(8 -6)" /><path d={EAR(ear)} fill={P} /><path d={EAR(ear)} fill="url(#d1)" /><path d={EAR(ear)} fill="none" stroke={B} strokeWidth={8} />
          <path d={curve([[1462, 400], [1494, 540 + 1], [1482 + ear, 720], [1450 + ear * 1.3, 820]], false)} stroke={B} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
        {/* loceng kecil di leher */}
        <path d="M1262 800C1360 880 1540 860 1644 760" stroke={D} strokeWidth={22} fill="none" /><g transform={`translate(1430 862) rotate(${wave(t, 4) * 12})`}><path d="M-34 66C-30 20 -24 0 0 0C24 0 30 20 34 66Z" fill={P} stroke={D} strokeWidth={8} /><circle cy={76} r={10} fill={D} /></g>
        {Array.from({length: 12}, (_, i) => { const u = (t + i / 12) % 1, x = 120 + ((i * 211) % 800), y = 1120 - u * 1240; return <g key={i} transform={`translate(${x + Math.sin(u * TAU + i) * 50} ${y}) rotate(${u * 360 + i * 60}) scale(${0.5 + (i % 3) * 0.16})`}><path d="M0 0C-40 -30 -90 -22 -108 0C-90 22 -40 30 0 0Z" fill={i % 2 ? 'url(#d1)' : P} opacity={0.75} /></g>; })}
        <rect width={W} height={H} fill="url(#sp)" />
      </svg>
    </AbsoluteFill>
  );
};
