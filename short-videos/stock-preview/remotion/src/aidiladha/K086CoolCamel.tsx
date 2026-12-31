import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Pop art: unta berkaca mata gelap mengunyah santai, leher beralun, pantulan gurun bergerak pada lensa, sinar dan titik Ben-Day. */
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
const X = 640, INK = '#1b1030';
export const K086CoolCamel: React.FC = () => {
  const t = useT(), ch = TAU * t * 8, jx = Math.sin(ch) * 17, jy = 9 - Math.cos(ch) * 9, sw = wave(t, 2) * 20, br = wave(t, 4) * 5, sx = X + sw, tl = wave(t, 2, -0.1) * 3.2, ear = wave(t, 4, 0.2) * 7 + pulse(t, 0.55, 0.03) * 18;
  const nk: Pt[] = [[X - 60, 1190], [X - 60 + sw * 0.25, 980], [X - 30 + sw * 0.6, 780], [sx, 600]];
  const lens = (s: number) => <g transform={`translate(${s * 122} -58)`}>
    <clipPath id={`le${s}`}><path d={s < 0 ? 'M-104 -56H92C100 -10 74 66 -8 66C-88 66 -112 4 -104 -56Z' : 'M104 -56H-92C-100 -10 -74 66 8 66C88 66 112 4 104 -56Z'} /></clipPath>
    <g clipPath={`url(#le${s})`}><rect x={-130} y={-70} width={260} height={150} fill="#ff4f9a" /><rect x={-130} y={-70} width={260} height={62} fill="#ffb52e" /><circle cx={wave(t, 1) * 34} cy={-6} r={30} fill="#fff27a" />
      <g transform={`translate(${-t * 240} 0)`}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-200 + i * 240} 90C${-160 + i * 240} -6 ${-110 + i * 240} -10 ${-80 + i * 240} 20C${-50 + i * 240} 40 ${0 + i * 240} 20 ${40 + i * 240} 90Z`} fill="#6a1fa8" />)}{[0, 1, 2, 3].map((i) => <path key={'b' + i} d={`M${-120 + i * 240} 90C${-60 + i * 240} 20 ${10 + i * 240} 24 ${120 + i * 240} 90Z`} fill="#341259" />)}</g>
      <path d={`M${-190 + ((t * 2) % 1) * 460} -80l46 0l-80 170l-46 0Z`} fill="#fff" opacity={0.55} /></g>
    <path d={s < 0 ? 'M-104 -56H92C100 -10 74 66 -8 66C-88 66 -112 4 -104 -56Z' : 'M104 -56H-92C-100 -10 -74 66 8 66C88 66 112 4 104 -56Z'} fill="none" stroke={INK} strokeWidth={19} strokeLinejoin="round" /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="bd" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="17" cy="17" r="8.5" fill="#ff9d1c" /></pattern><pattern id="bp" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="11" cy="11" r="6" fill="#d9731c" /></pattern><linearGradient id="fd" x1="0" x2="1"><stop offset="0" stopColor="#ffe135" stopOpacity="0" /><stop offset="1" stopColor="#ffe135" /></linearGradient>
          <clipPath id="nk"><path d={tube(nk, [420, 330, 260, 250])} /></clipPath></defs>
        <rect width={W} height={H} fill="#ffe135" /><rect width={W} height={H} fill="url(#bd)" opacity={0.55} />
        <g transform={`translate(${X} 520) rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d="M0 0L-105 -1700H105Z" fill={i % 2 ? '#ffe135' : '#ff5fa2'} />)}</g>
        <rect x={820} width={484} height={H} fill="url(#fd)" /><rect x={1300} width={620} height={H} fill="#ffe135" /><rect x={1300} width={620} height={H} fill="url(#bd)" opacity={0.35} />
        {/* letupan komik */}
        <path d={Array.from({length: 36}, (_, i) => { const a = (i / 36) * TAU, r = (i % 2 ? 392 : 486 + (i % 3) * 26) + wave(t, 2, i / 36 * 3) * 12; return `${i ? 'L' : 'M'}${f1(X + Math.cos(a) * r * 1.12)} ${f1(500 + Math.sin(a) * r)}`; }).join('') + 'Z'} fill="#1fb6e8" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
        {/* leher */}
        <path d={tube(nk, [420, 330, 260, 250])} fill="#f7a13a" stroke={INK} strokeWidth={15} strokeLinejoin="round" /><g clipPath="url(#nk)"><rect x={X + 10} y={560} width={400} height={600} fill="url(#bp)" />{Array.from({length: 9}, (_, i) => { const y = 1070 - i * 44; return <path key={i} d={`M${X - 250} ${y + 30}l26 -40l26 36l26 -40l26 36l26 -38`} fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" opacity={i % 2 ? 0 : 1} />; })}</g>
        {/* kepala */}
        <g transform={`translate(${f1(sx)} ${f1(500 + br)}) rotate(${f1(tl)} 0 200) scale(1.12)`}>
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 128} -210) rotate(${s * (26 + ear)})`}><path d="M-32 34C-50 -30 -34 -100 0 -124C34 -100 50 -30 32 34Z" fill="#f7a13a" stroke={INK} strokeWidth={13} strokeLinejoin="round" /><path d="M-13 20C-22 -20 -16 -66 0 -88C16 -66 22 -20 13 20Z" fill="#ff5fa2" /></g>)}
          <path d={curve([[-96 + jx, 190], [-74 + jx, 262 + jy], [jx, 292 + jy], [74 + jx, 262 + jy], [96 + jx, 190]])} fill="#e07f22" stroke={INK} strokeWidth={13} />
          <path d={curve([[-60, -258], [60, -258], [150, -196], [176, -70], [130, 40], [140, 130], [146, 190], [84, 240], [0, 226], [-84, 240], [-146, 190], [-140, 130], [-130, 40], [-176, -70], [-150, -196]])} fill="#ffb54d" stroke={INK} strokeWidth={14} />
          <path d={curve([[60, -240], [140, -190], [166, -70], [120, 40], [132, 130], [134, 186], [96, 214], [80, 100], [90, -60]])} fill="url(#bp)" />
          <path d={curve([[-132, 120], [-60, 84], [0, 96], [60, 84], [132, 120], [140, 188], [82, 230], [0, 216], [-82, 230], [-140, 188]])} fill="#ffd9a0" />
          <path d="M-128 186C-80 232 -30 214 0 196C30 214 80 232 128 186M0 196V150" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />{[-1, 1].map((s) => <path key={s} d={`M${s * 30} 138C${s * 44} ${118 + jy * 0.4} ${s * 72} ${116 + jy * 0.4} ${s * 84} 132`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />)}{[[-100, 160], [-84, 180], [-108, 182], [100, 160], [84, 180], [108, 182]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill={INK} />)}
          {/* jambul */}
          <path d={curve([[-86, -224], [-98, -276], [-60, -266], [-56, -318], [-18, -284], [10, -334 + wave(t, 4) * 7], [30, -284], [68, -312], [66, -264], [102, -270], [86, -222], [40, -240], [0, -226], [-40, -240]])} fill="#d9731c" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
          {lens(-1)}{lens(1)}<path d="M-34 -96Q0 -112 34 -96M-226 -104L-252 -122M226 -104L252 -122" stroke={INK} strokeWidth={19} fill="none" strokeLinecap="round" />
          {[-1, 1].map((s) => { const k = pulse(t, s < 0 ? 0.22 : 0.72, 0.04); return <path key={s} transform={`translate(${s * 196} -112) scale(${(k * 1.25).toFixed(3)}) rotate(${t * 90})`} d="M0 -58L11 -11L58 0L11 11L0 58L-11 11L-58 0L-11 -11Z" fill="#fff" stroke={INK} strokeWidth={6} />; })}
          <path d={`M${88 + jx} 250Q${150 + jx} ${250 + jy} ${196 + jx * 1.6} ${226 + jy * 2.2}`} stroke="#2fae4e" strokeWidth={12} fill="none" strokeLinecap="round" /><path transform={`translate(${196 + jx * 1.6} ${226 + jy * 2.2}) rotate(${-24 + jy * 1.6})`} d="M0 0C24 -26 62 -26 84 -4C60 18 24 20 0 0Z" fill="#54d468" stroke={INK} strokeWidth={8} />
        </g>
        {/* hiasan pop di kanan */}
        {[[1210, 180, 1], [1130, 905, 0.8], [1790, 930, 1.15]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 2, i * 0.3) * 14}) scale(${s}) rotate(${wave(t, 1, i * 0.3) * 14})`}><path d="M10 -76L-52 14H-8L-24 84L52 -16H8L40 -76Z" fill={['#1fb6e8', '#fff', '#ff5fa2'][i]} stroke={INK} strokeWidth={12} strokeLinejoin="round" /></g>)}
        <rect x={12} y={12} width={W - 24} height={H - 24} fill="none" stroke="#fff" strokeWidth={24} /><rect x={27} y={27} width={W - 54} height={H - 54} fill="none" stroke={INK} strokeWidth={8} />
      </svg>
    </AbsoluteFill>
  );
};
