import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cukilan kayu: burung hering bertenggek atas dahan kering, yang lain mengitar guni duit. Dakwat hitam + merah saga atas krim. */
const K = '#1a1311', RD = '#b5301f', PA = '#f1e4c8', r = mulberry32(37);
const cut = (n: number, f: (i: number, q: () => number) => string, seed: number) => { const q = mulberry32(seed); return Array.from({length: n}, (_, i) => f(i, q)).join(''); };
/** Parut cukil: baji nipis. */
const wedge = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${x} ${y}L${x + c * l * 0.4 - s * w} ${y + s * l * 0.4 + c * w}L${x + c * l} ${y + s * l}L${x + c * l * 0.4 + s * w} ${y + s * l * 0.4 - c * w}Z`; };
const SKY = cut(210, (i, q) => { const a = q() * TAU, d = 250 + q() * 1300; return wedge(960 + Math.cos(a) * d, 520 + Math.sin(a) * d, a, 50 + q() * 120, 2.4 + q() * 3); }, 5);
const GND = cut(260, (i, q) => { const y = 880 + q() ** 1.3 * 210; return wedge(q() * W, y, (q() - 0.5) * 0.16, 60 + q() * 170, 2 + q() * 4); }, 6);
const TR = 'M330 1010C360 900 350 780 330 660C318 580 250 520 170 470L186 446C270 480 330 530 356 590C360 500 330 400 300 320L330 306C370 380 392 470 396 560C450 480 560 440 720 430C860 420 980 440 1080 470L1076 496C960 470 850 462 740 474C600 486 480 540 420 660C410 780 430 900 470 1010Z';
const BARK = cut(80, (i, q) => { const u = q(); return wedge(345 + q() * 60 + (u > 0.7 ? 20 : 0), 560 + u * 420, Math.PI / 2 + (q() - 0.5) * 0.3, 40 + q() * 60, 2.2); }, 7);
const feathers = (n: number, seed: number) => cut(n, (i, q) => wedge(-60 + q() * 120, -60 + q() * 150, 1.35 + (q() - 0.5) * 0.4, 26 + q() * 40, 2.6), seed);

const Perched: React.FC<{x: number; y: number; s: number; t: number; p: number; f?: number}> = ({x, y, s, t, p, f = 1}) => {
  const nod = wave(t, 2, p) * 7, sh = Math.max(0, wave(t, 1, p + 0.3)) ** 4 * 20;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}>
      <path d="M-24 90L-30 122M18 92L20 122" stroke={K} strokeWidth={12} strokeLinecap="round" /><path d="M-46 122h36M4 122h36" stroke={K} strokeWidth={11} strokeLinecap="round" />
      <path d={`M-76 ${96 + sh * 0.5}C-120 20 ${-108 - sh} -80 -40 -112C10 -134 76 -108 84 -40C92 30 60 90 10 104C-10 150 -40 190 -70 200C-60 160 -66 130 -76 ${96 + sh * 0.5}Z`} fill={K} /><path d={feathers(34, 11)} fill={PA} />
      <path d={`M-90 -60C${-120 - sh * 1.4} 0 ${-112 - sh * 1.4} 70 -76 130`} stroke={PA} strokeWidth={6} fill="none" opacity={0.9} />
      <path d="M-20 -108C10 -140 70 -130 86 -96C60 -84 10 -84 -20 -108Z" fill={PA} stroke={K} strokeWidth={6} />
      <g transform={`rotate(${nod} 40 -110)`}><path d="M24 -112C30 -170 60 -190 84 -196" stroke={K} strokeWidth={40} fill="none" strokeLinecap="round" /><path d="M24 -112C30 -170 60 -190 84 -196" stroke={RD} strokeWidth={28} fill="none" strokeLinecap="round" /><circle cx={94} cy={-200} r={31} fill={RD} stroke={K} strokeWidth={7} /><path d="M112 -214C146 -222 170 -200 164 -166C154 -184 136 -186 116 -184Z" fill={PA} stroke={K} strokeWidth={7} strokeLinejoin="round" /><circle cx={98} cy={-206} r={7} fill={PA} stroke={K} strokeWidth={4} /></g>
    </g>
  );
};
const Fly: React.FC<{x: number; y: number; s: number; w: number; b: number}> = ({x, y, s, w, b}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)}) rotate(${b})`}>
    {[1, -1].map((d) => <g key={d} transform={`scale(${d} 1)`}><path d={`M10 -10C60 ${-50 - w * 30} 150 ${-60 - w * 60} 236 ${-34 - w * 84}L262 ${-6 - w * 88}L232 ${-10 - w * 76}L244 ${16 - w * 74}L210 ${4 - w * 62}L214 ${30 - w * 58}L176 ${14 - w * 44}C120 ${20 - w * 20} 60 26 8 24Z`} fill={K} /><path d={`M50 ${-20 - w * 16}L170 ${-26 - w * 50}M50 0L160 ${0 - w * 40}M60 12L130 ${10 - w * 22}`} stroke={PA} strokeWidth={5} strokeLinecap="round" /></g>)}
    <path d="M-20 -20C-10 -34 14 -34 22 -20L18 40L30 76L0 64L-30 76L-18 40Z" fill={K} /><circle cx={0} cy={-34} r={13} fill={RD} stroke={K} strokeWidth={5} /><path d="M-5 -44L0 -60L6 -44Z" fill={PA} stroke={K} strokeWidth={3} />
  </g>
);

export const W124VultureSack: React.FC = () => {
  const t = useT();
  const birds = [0, 1 / 3, 2 / 3].map((p) => { const a = TAU * (t + p); return {x: 1440 + Math.cos(a) * 300, y: 260 + Math.sin(a) * 120, s: (0.62 + 0.2 * Math.sin(a)) * (Math.sin(a) > 0 ? 1 : 1), b: Math.sin(a + 1.57) * -14, z: Math.sin(a), p}; }).sort((m, n) => m.z - n.z);
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={PA} />
        <circle cx={1230} cy={520} r={280} fill={RD} /><g transform={`rotate(${t * 30} 1230 520)`}>{Array.from({length: 24}, (_, i) => <path key={i} d={wedge(1230 + Math.cos((i / 24) * TAU) * 305, 520 + Math.sin((i / 24) * TAU) * 305, (i / 24) * TAU, 90 + (i % 2) * 60, 9)} fill={RD} />)}</g>
        {Array.from({length: 13}, (_, i) => <path key={i} d={wedge(1230 - Math.sqrt(Math.max(0, 78400 - (i * 20 - 60) ** 2)) + 20, 540 + i * 20 - 60, 0, 2 * Math.sqrt(Math.max(0, 78400 - (i * 20 - 60) ** 2)) - 40, 1 + i * 0.45)} fill={PA} opacity={i > 2 ? 1 : 0} />)}
        <path d={SKY} fill={K} opacity={0.16} />
        <path d="M0 880L180 800L330 850L560 730H760L820 850L1100 870L1380 760L1420 740H1620L1700 830L1920 870V1090H0Z" fill={K} /><path d={cut(90, (i, q) => { const x = 560 + (i % 2) * 860 + q() * 190; return wedge(x, 748 + q() * 60, Math.PI / 2, 30 + q() * 50, 3); }, 9)} fill={PA} />
        <path d="M0 900C400 860 1500 860 1920 900V1090H0Z" fill={PA} /><path d="M0 900C400 860 1500 860 1920 900" stroke={K} strokeWidth={9} fill="none" /><path d={GND} fill={K} />
        {birds.map((b) => <Fly key={b.p} x={b.x} y={b.y} s={b.s} w={wave(t, 6, b.p) * 0.7 * (0.3 + 0.7 * Math.max(0, wave(t, 1, b.p)))} b={b.b} />)}
        {/* pokok */}
        <path d={TR} fill={K} /><path d={BARK} fill={PA} /><path d="M560 450C600 400 640 370 700 350M900 440C940 400 960 360 962 320M220 490C190 440 180 400 184 350M330 330C350 290 390 260 420 250" stroke={K} strokeWidth={15} fill="none" strokeLinecap="round" />
        <Perched x={640} y={338} s={0.96} t={t} p={0} /><Perched x={880} y={352} s={0.8} t={t} p={0.4} /><Perched x={196} y={360} s={0.7} t={t} p={0.7} f={1} />
        {/* guni */}
        <g transform={`translate(1230 900) scale(${1 + wave(t, 2) * 0.012} ${1 - wave(t, 2) * 0.012})`}>
          <ellipse cx={30} cy={60} rx={290} ry={26} fill={K} /><path d="M-70 -196C-190 -120 -240 0 -200 50C-160 84 160 84 200 50C240 0 190 -120 70 -196Z" fill={PA} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M-88 -200C-60 -230 -110 -270 -84 -290C-40 -270 40 -270 84 -290C110 -270 60 -230 88 -200Z" fill={PA} stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d="M-84 -200H84" stroke={RD} strokeWidth={26} strokeLinecap="round" /><path d="M-84 -200H84" stroke={K} strokeWidth={5} strokeDasharray="12 9" />
          <path d={cut(46, (i, q) => { const a = q(); return wedge(-180 + a * 90, -110 + q() * 150, 1.5 + (q() - 0.5) * 0.3, 30 + q() * 50, 3); }, 13)} fill={K} /><path d={cut(26, (i, q) => wedge(110 + q() * 70, -60 + q() * 90, 1.6, 26 + q() * 40, 2.6), 14)} fill={K} />
          <circle cx={10} cy={-50} r={66} fill={RD} stroke={K} strokeWidth={9} /><circle cx={10} cy={-50} r={44} fill="none" stroke={PA} strokeWidth={6} /><path d="M10 -78L18 -58L40 -57L22 -43L29 -22L10 -34L-9 -22L-2 -43L-20 -57L2 -58Z" fill={PA} />
          {[[-250, 50], [250, 56], [310, 66]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y + 8} rx={36} ry={16} fill={K} /><ellipse cx={x} cy={y} rx={36} ry={16} fill={RD} stroke={K} strokeWidth={6} /></g>)}
        </g>
        {/* tengkorak kaktus kecil + batu */}
        <g transform="translate(1700 960)"><path d="M-20 60V-110A24 24 0 0 1 28 -110V60ZM-20 -10H-52A20 20 0 0 1 -72 -30V-66A14 14 0 0 1 -44 -66V-40H-20ZM28 10H64A20 20 0 0 0 84 -10V-50A14 14 0 0 0 56 -50V-20H28Z" fill={K} /><path d="M-6 -100V50M8 -110V50M18 -90V40M-58 -60v24M70 -44v26" stroke={PA} strokeWidth={4} strokeDasharray="22 9" /></g>
        <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={K} strokeWidth={16} /><path d={cut(120, (i, q) => { const s = i % 4, u = q(); return s === 0 ? wedge(u * W, 22, 0, 60, 3) : s === 1 ? wedge(u * W, H - 22, 0, 60, 3) : s === 2 ? wedge(22, u * H, 1.57, 60, 3) : wedge(W - 22, u * H, 1.57, 60, 3); }, 15)} fill={PA} /><circle r={r() * 0} />
      </svg>
    </AbsoluteFill>
  );
};
