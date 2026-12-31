import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: akuarium retak membocorkan air, ikan berbadan petak data berenang gelisah. */
const R = mulberry32(215);
const wash = (seed: number, cx: number, cy: number, rx: number, ry: number, j = 0.1) => { const r = mulberry32(seed), n = 26, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = 1 + (r() - 0.5) * j * 2; return [cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]; }); let d = `M${(p[0][0] + p[n - 1][0]) / 2} ${(p[0][1] + p[n - 1][1]) / 2}`; p.forEach((q, i) => { const m = p[(i + 1) % n]; d += `Q${q[0].toFixed(0)} ${q[1].toFixed(0)} ${((q[0] + m[0]) / 2).toFixed(0)} ${((q[1] + m[1]) / 2).toFixed(0)}`; }); return d + 'Z'; };
const BL = Array.from({length: 26}, (_, i) => ({d: wash(300 + i, R() * W, R() * 760, 120 + R() * 260, 80 + R() * 150, 0.18), c: ['#ffd9a8', '#f7b9a0', '#cfe3dc', '#fff'][i % 4]}));
const TX = 830, TY = 270, TW = 850, TH = 520;
const FISH = [{y: 440, r: 280, k: 1, p: 0.1, s: 1.15, c: '#e8743b'}, {y: 560, r: 230, k: -1, p: 0.55, s: 0.95, c: '#e9a13a'}, {y: 640, r: 290, k: 1, p: 0.8, s: 0.8, c: '#d6503f'}, {y: 500, r: 170, k: -1, p: 0.3, s: 0.62, c: '#e8743b'}, {y: 390, r: 250, k: 1, p: 0.45, s: 0.55, c: '#e9a13a'}];
const BUB = Array.from({length: 34}, () => ({x: R(), p: R(), k: 2 + Math.floor(R() * 2), r: 4 + R() * 9}));

const Fish: React.FC<{c: string; t: number; ph: number}> = ({c, t, ph}) => {
  const w = wave(t, 8, ph) * 16;
  return (
    <g>
      <path d={`M-60 0C-90 ${-10 + w} -120 ${-50 + w} -138 ${-46 + w}C-126 ${-16 + w} -126 ${16 + w} -138 ${46 + w}C-120 ${50 + w} -90 ${10 + w} -60 0Z`} fill={c} opacity={0.66} /><path d={`M-10 -40C-30 -86 -70 -80 -74 -66C-56 -60 -50 -40 -46 -30Z`} fill={c} opacity={0.6} />
      <path d="M-74 0C-46 -56 40 -66 86 -6C44 54 -46 52 -74 0Z" fill={c} opacity={0.6} /><path d="M-64 2C-40 -44 34 -54 78 -6C40 44 -40 42 -64 2Z" fill={c} opacity={0.62} />
      {[[-34, -20], [-12, -30], [10, -28], [-40, 2], [-18, -8], [4, -6], [24, -10], [-24, 16], [-2, 18], [20, 14]].map(([x, y], i) => <rect key={i} x={x} y={y} width={16} height={16} fill={i % 3 ? '#fff2d8' : '#7c2f22'} opacity={0.62} />)}
      <path d={`M-6 26C-16 ${54 + w * 0.6} -34 ${58 + w * 0.6} -40 ${50 + w * 0.6}C-30 40 -26 30 -22 24Z`} fill={c} opacity={0.7} /><circle cx={56} cy={-12} r={10} fill="#fff8ea" /><circle cx={58} cy={-12} r={5.5} fill="#26343c" />
    </g>
  );
};

export const Y215AquariumCrack: React.FC = () => {
  const t = useT(), lv = TY + 74 + 5 * wave(t, 1);
  const surf = Array.from({length: 31}, (_, i) => `${TX + 14 + ((TW - 28) * i) / 30} ${lv + 7 * Math.sin((i / 30) * TAU * 2 + TAU * t * 2) + 3 * Math.sin((i / 30) * TAU * 5 - TAU * t * 3)}`).join('L');
  const jets = [[838, 560, 560, 5], [836, 640, 640, 6]];
  return (
    <AbsoluteFill style={{background: '#fbf3e3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="w" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8fd3c7" stopOpacity="0.75" /><stop offset="0.5" stopColor="#3f9f9f" stopOpacity="0.8" /><stop offset="1" stopColor="#1c5f73" stopOpacity="0.92" /></linearGradient>
          <linearGradient id="tb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c98d62" /><stop offset="1" stopColor="#8d5638" /></linearGradient>
        </defs>
        {BL.map((b, i) => <path key={i} d={b.d} fill={b.c} opacity={0.22} />)}
        <path d="M0 812C400 800 1200 818 1920 806V1080H0Z" fill="url(#tb)" opacity={0.82} /><path d="M0 830C500 816 1300 838 1920 824V900C1200 880 600 912 0 890Z" fill="#e8b184" opacity={0.45} />
        {[860, 930, 1010].map((y, i) => <path key={y} d={`M0 ${y}C500 ${y - 14} 1200 ${y + 18} 1920 ${y - 6}`} stroke="#6f3f28" strokeWidth={4} fill="none" opacity={0.3 + i * 0.06} />)}
        <path d={wash(5, 1260, 842, 520, 42, 0.05)} fill="#4a2a1e" opacity={0.4} />
        {/* lopak */}
        <path d={wash(9, 560, 900, 330 + 12 * wave(t, 1), 62, 0.08)} fill="#4fa9a8" opacity={0.6} /><path d={wash(10, 560, 896, 260 + 12 * wave(t, 1, 0.1), 42, 0.1)} fill="#b6e4da" opacity={0.7} />
        {/* air */}
        <path d={`M${surf}V${TY + TH - 14}H${TX + 14}Z`} fill="url(#w)" />
        {[[TX + 260, 500, 200, 120], [TX + 620, 620, 220, 110], [TX + 460, 420, 280, 70]].map(([x, y, a, b], i) => <path key={i} d={wash(40 + i, x + 14 * wave(t, 1, i * 0.3), y, a, b, 0.16)} fill={i % 2 ? '#13506a' : '#c4efe4'} opacity={0.16} />)}
        {/* sinar */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${TX + 120 + i * 190} ${lv + 6}l${60 + 20 * wave(t, 1, i * 0.25)} 0l-60 390h-90z`} fill="#fff" opacity={0.1 + 0.04 * wave(t, 2, i * 0.3)} />)}
        {/* pasir + rumpai */}
        <path d={`M${TX + 14} ${TY + TH - 60}C${TX + 250} ${TY + TH - 100} ${TX + 560} ${TY + TH - 30} ${TX + TW - 14} ${TY + TH - 82}V${TY + TH - 14}H${TX + 14}Z`} fill="#edc98f" opacity={0.92} />
        {[70, 120, 640, 700, 760, 800].map((x, i) => { const s = wave(t, 1, i * 0.17) * 26, h = 170 + (i % 3) * 70; return <path key={i} d={`M${TX + x - 9} ${TY + TH - 56}C${TX + x - 26 + s * 0.3} ${TY + TH - 56 - h * 0.5} ${TX + x + 22 + s} ${TY + TH - h * 0.8} ${TX + x + s} ${TY + TH - 56 - h}C${TX + x + 40 + s} ${TY + TH - h * 0.8} ${TX + x + 6 + s * 0.3} ${TY + TH - h * 0.5} ${TX + x + 12} ${TY + TH - 56}Z`} fill={i % 2 ? '#3f7f4c' : '#6aa35a'} opacity={0.75} />; })}
        {BUB.map((b, i) => { const u = (b.p + t * b.k) % 1; return <circle key={i} cx={TX + 40 + b.x * (TW - 80) + 9 * wave(t, 4, b.p)} cy={TY + TH - 70 - u * (TH - 160)} r={b.r * Math.sin(Math.PI * Math.min(1, u * 1.02))} fill="#fff" fillOpacity={0.25} stroke="#fff" strokeWidth={2.5} opacity={0.75} />; })}
        {FISH.map((f, i) => { const a = TAU * (f.k * t + f.p), x = 1262 + Math.cos(a) * f.r, dir = -Math.sin(a) * f.k, sx = Math.sign(dir || 1) * Math.max(0.22, Math.min(1, Math.abs(dir) * 1.8)); return <g key={i} transform={`translate(${x} ${f.y + 24 * Math.sin(a * 2)}) scale(${sx * f.s} ${f.s}) rotate(${10 * Math.cos(a * 2) * 0.6})`}><Fish c={f.c} t={t} ph={f.p} /></g>; })}
        {/* kaca */}
        <path d={`M${TX} ${TY}V${TY + TH}H${TX + TW}V${TY}`} fill="none" stroke="#2b5a68" strokeWidth={11} opacity={0.8} strokeLinejoin="round" /><rect x={TX - 14} y={TY - 14} width={TW + 28} height={26} rx={9} fill="#2b5a68" opacity={0.85} /><rect x={TX - 14} y={TY + TH - 6} width={TW + 28} height={30} rx={9} fill="#2b5a68" opacity={0.9} />
        <path d={`M${TX + TW - 60} ${TY + 60}V${TY + TH - 60}M${TX + TW - 88} ${TY + 60}V${TY + 220}`} stroke="#fff" strokeWidth={13} opacity={0.5} strokeLinecap="round" />
        {/* retak */}
        <path d={`M${TX} 560L${TX + 60} 530L${TX + 84} 560L${TX + 150} 516L${TX + 196} 536M${TX + 60} 530L${TX + 74} 470L${TX + 112} 440M${TX} 640L${TX + 52} 626L${TX + 90} 664L${TX + 160} 650M${TX + 52} 626L${TX + 84} 560M${TX + 90} 664L${TX + 98} 716`} fill="none" stroke="#fdfaf0" strokeWidth={6} strokeLinejoin="round" /><path d={`M${TX} 562L${TX + 60} 533L${TX + 84} 563L${TX + 150} 519M${TX} 643L${TX + 52} 629L${TX + 90} 667L${TX + 160} 653`} fill="none" stroke="#17333c" strokeWidth={2.5} />
        {jets.map(([x, y, tx, k], j) => <g key={j}>{[0, 1, 2].map((q) => <path key={q} d={`M${x} ${y}Q${(x + tx) / 2 + 40} ${y - 6 + 7 * wave(t, k, q * 0.3)} ${tx + q * 16 - 16} 890`} stroke={['#3f9f9f', '#8fd3c7', '#eafaf4'][q]} strokeWidth={[30, 19, 7][q]} fill="none" opacity={0.72} strokeLinecap="round" />)}
          {Array.from({length: 13}, (_, i) => { const u = (t * k + i / 13) % 1, a = 1 - u; const px = a * a * x + 2 * a * u * ((x + tx) / 2 + 40) + u * u * tx, py = a * a * y + 2 * a * u * y + u * u * 890; return <rect key={i} x={px - 7} y={py - 7 + ((i * 7) % 18) - 9} width={14} height={14} fill="#fff" opacity={0.75} transform={`rotate(${i * 40 + 360 * u} ${px} ${py})`} />; })}
          {[0, 0.5].map((p) => { const u = (t * 3 + p + j * 0.2) % 1; return <ellipse key={p} cx={tx} cy={894} rx={20 + 120 * u} ry={5 + 22 * u} fill="none" stroke="#fff" strokeWidth={5 * (1 - u)} opacity={1 - u} />; })}
        </g>)}
      </svg>
    </AbsoluteFill>
  );
};
