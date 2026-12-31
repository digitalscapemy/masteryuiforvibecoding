import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph: tengkorak lembu jantan bertanduk panjang di gurun; bahang beralun, pasir ditiup, kaktus dan rumput kering bergoyang. */
const O = '#ff7a3a', P = '#4b2a86', C = '#fdeed6', K = '#ff4d8b', r = mulberry32(388);
const GR = Array.from({length: 520}, () => ({x: r() * W, y: r() * H, s: 0.7 + r() * 2.1, c: r() > 0.5}));
const RIP = Array.from({length: 15}, (_, i) => ({y: 790 + i * 21, p: r() * 6, a: 5 + r() * 6}));
export const W388BullSkull: React.FC = () => {
  const t = useT();
  const mesa = (y: number, pts: number[][], f: string, k: number) => <path d={`M-20 1100L${pts.map(([x, v]) => `${x + 3.5 * wave(t, 5, v * 0.01 + k)} ${v + y}`).join('L')}L1940 1100Z`} fill={f} />;
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="o388" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><circle cx="7" cy="7" r="4.6" fill={O} /></pattern><pattern id="p388" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(58)"><circle cx="6" cy="6" r="3.5" fill={P} /></pattern><pattern id="k388" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><circle cx="6" cy="6" r="3.2" fill={K} /></pattern></defs>
      <rect width={W} height={H} fill={C} /><rect width={W} height={330} fill="url(#k388)" opacity={0.55} /><rect y={300} width={W} height={420} fill="url(#o388)" opacity={0.42} />
      {/* matahari berjalur */}<g transform="translate(960 480)"><circle r={300} fill={O} /><circle r={300} cx={7} cy={-6} fill="none" stroke={K} strokeWidth={5} opacity={0.8} />{[0, 1, 2, 3, 4, 5].map((i) => { const q = (i + t * 2) % 6, y = -20 + q * 56; return <path key={i} d={`M-320 ${y}C-160 ${y - 9 + 7 * wave(t, 3, i * 0.2)} 160 ${y + 9} 320 ${y}V${y + 3 + q * 5}C160 ${y + 12 + q * 5} -160 ${y - 6 + q * 5} -320 ${y + 3 + q * 5}Z`} fill={C} />; })}</g>
      {mesa(0, [[-20, 640], [110, 632], [150, 520], [350, 512], [400, 640], [560, 660], [760, 690], [1200, 690], [1380, 650], [1440, 480], [1560, 472], [1590, 440], [1700, 436], [1740, 560], [1940, 600]], O, 0)}<path d="M150 520L350 512L400 640L330 660L300 560L200 600ZM1440 480L1560 472L1590 440L1700 436L1740 560L1690 620L1640 520L1520 560Z" fill="url(#p388)" opacity={0.75} />
      {mesa(0, [[-20, 730], [300, 716], [700, 744], [1100, 726], [1500, 748], [1940, 720]], '#ff9a5c', 0.5)}<path d="M-20 780C300 750 660 790 960 770S1600 760 1940 790V1100H-20Z" fill={C} /><path d="M-20 780C300 750 660 790 960 770S1600 760 1940 790V1100H-20Z" fill="url(#o388)" opacity={0.62} />
      {RIP.map((q, i) => <path key={i} d={`M${Array.from({length: 41}, (_, k) => `${k * 50 - 40} ${(q.y + q.a * Math.sin(k * 0.5 + q.p) + 2 * wave(t, 1, k * 0.05 + i * 0.1)).toFixed(1)}`).join('L')}`} fill="none" stroke={P} strokeWidth={3} strokeDasharray="60 22 18 30" opacity={0.4} />)}
      {/* kaktus */}{[[250, 860, 1.1, 0], [1660, 850, 1.25, 0.4]].map(([x, y, s, p]) => <g key={x} transform={`translate(${x} ${y}) scale(${s}) rotate(${1.6 * wave(t, 1, p)})`}><g fill="none" stroke={P} strokeWidth={56} strokeLinecap="round" strokeLinejoin="round"><path d="M0 20V-290" /><path d="M0 -90H-94V-200M0 -140H88V-240" strokeWidth={40} /></g><g fill="none" stroke={K} strokeWidth={6} strokeDasharray="13 13" strokeLinecap="round" opacity={0.95}><path d="M-12 10V-290M12 10V-290M-94 -100V-200M88 -150V-240" /></g><circle cy={-322} r={14} fill={K} /></g>)}
      {/* tengkorak */}
      <ellipse cx={1000} cy={984} rx={390} ry={36} fill={P} opacity={0.75} /><ellipse cx={1020} cy={992} rx={420} ry={40} fill="url(#p388)" opacity={0.6} />
      <g transform={`translate(960 740) rotate(${-4 + 0.7 * wave(t, 1)})`}>
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M96 -120C190 -150 300 -130 380 -190C440 -236 450 -300 440 -350C480 -280 484 -190 420 -124C340 -50 200 -52 104 -60Z" fill={C} stroke={P} strokeWidth={9} strokeLinejoin="round" /><path d="M250 -72C330 -80 400 -130 432 -200C444 -240 446 -290 440 -350C480 -280 484 -190 420 -124C370 -78 310 -62 250 -60Z" fill={P} /><path d="M140 -134V-66M166 -140L168 -62M192 -142L196 -60" stroke={P} strokeWidth={5} opacity={0.75} /></g>)}
        <path d="M-112 -130C-60 -166 60 -166 112 -130C128 -80 140 -50 122 -10C104 20 86 40 78 90C72 140 66 190 52 220C30 244 -30 244 -52 220C-66 190 -72 140 -78 90C-86 40 -104 20 -122 -10C-140 -50 -128 -80 -112 -130Z" fill={C} stroke={P} strokeWidth={10} strokeLinejoin="round" /><path d="M20 -156C60 -156 90 -146 112 -130C128 -80 140 -50 122 -10C104 20 86 40 78 90C72 140 66 190 52 220C40 234 20 238 0 238C30 140 40 0 20 -156Z" fill="url(#o388)" opacity={0.85} />
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M56 -58C84 -76 112 -60 108 -30C102 0 66 2 54 -18C48 -32 48 -50 56 -58Z" fill={P} /><path d="M10 124C26 122 36 150 32 186C22 200 8 186 8 160Z" fill={P} /></g>)}<path d="M-6 -140L8 -90L-10 -40L6 20M-60 60L-34 96M58 50L40 88M-40 226V206M-14 236V214M14 236V214M40 226V206" stroke={P} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      {/* rumput kering */}{Array.from({length: 26}, (_, i) => { const x = [560, 640, 1310, 1400, 1480, 430][i % 6] + ((i * 23) % 60), y = 940 + ((i * 37) % 90), b = 18 * wave(t, 2, -x / 1200 + i * 0.03), h = 60 + ((i * 41) % 60); return <path key={i} d={`M${x} ${y}Q${x + b * 0.2} ${y - h * 0.6} ${x + b + (i % 2 ? 24 : -20)} ${y - h}`} stroke={i % 3 ? P : K} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      {/* pasir ditiup */}{Array.from({length: 34}, (_, i) => { const q = (t * (1 + (i % 3)) + i * 0.381) % 1, y = 800 + ((i * 83) % 260); return <path key={i} d={`M${-200 + q * (W + 400)} ${y + 12 * Math.sin(q * 12)}h${30 + (i % 4) * 30}`} stroke={i % 2 ? O : C} strokeWidth={5} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}
      {[0, 1].map((i) => { const x = ((t + i * 0.5) % 1) * (W + 900) - 450; return <g key={i} transform={`translate(${x} ${120 + i * 90})`}><path d="M-220 0C-140 -44 -60 -40 -10 -58C60 -76 130 -40 230 0Z" fill={C} /><path d="M-220 0C-140 -44 -60 -40 -10 -58C60 -76 130 -40 230 0Z" fill="none" stroke={P} strokeWidth={5} transform="translate(6 5)" /></g>; })}
      {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.c ? P : C} opacity={0.32} />)}<g opacity={0}>{TAU}</g>
    </svg></AbsoluteFill>
  );
};
