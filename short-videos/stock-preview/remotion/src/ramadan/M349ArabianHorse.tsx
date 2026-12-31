import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kuda Arab, satu garisan tembaga di atas kertas gading; surai mengalir seperti angin gurun. */
const CO = '#a8562e';
export const M349ArabianHorse: React.FC = () => {
  const t = useT(), r = mulberry32(5), nod = wave(t, 1) * 2.6, ear = wave(t, 2, 0.2) * 5, nos = 1 + 0.12 * wave(t, 3), blink = Math.max(0, 1 - Math.abs((((t * 1 + 0.3) % 1) - 0.5) * 22));
  // profil menghadap kanan: dahi -> hidung cekung -> muncung -> rahang -> leher
  const HEAD = 'M700 214C742 226 776 262 800 306C832 356 868 384 912 420C950 452 990 476 1004 508C1016 534 1008 560 986 566C978 584 950 592 928 584C900 588 878 574 856 566C826 556 800 556 776 548C742 536 712 516 690 484';
  const NECK1 = 'M690 484C676 560 668 640 690 730C712 820 780 930 910 1060', NECK2 = 'M664 208C560 250 470 350 410 480C350 610 290 790 90 1060';
  const strands = Array.from({length: 46}, (_, i) => { const u = i / 45, v = r(), bx = 676 - 262 * u + (v - 0.5) * 14 - 40 * Math.sin(u * 2.4), by = 206 + 250 * u ** 0.92 + u * u * 90, l = 300 + 330 * Math.sin(Math.PI * (0.22 + u * 0.62)) + v * 130, dir = 3.0 + u * 0.36 + (v - 0.5) * 0.16; let x = bx, y = by, a = dir + 0.5; const p: string[] = [`${x.toFixed(1)} ${y.toFixed(1)}`]; for (let k = 1; k <= 22; k++) { const q = k / 22; a = dir + 0.5 * (1 - q) ** 2 + (0.16 + 0.46 * q) * Math.sin(TAU * (2 * t - q * 1.05 + u * 0.55 + v * 0.06)) + 0.16 * q * Math.sin(TAU * (t + u * 1.3)); x += (l / 22) * Math.cos(a); y += (l / 22) * Math.sin(a); p.push(`${x.toFixed(1)} ${y.toFixed(1)}`); } return {d: 'M' + p.join('L'), w: 2.4 + v * 4.6, v, u}; });
  const fore = Array.from({length: 9}, (_, i) => { const u = i / 8; let x = 694 - u * 26, y = 212 - u * 4, a = 0.5 + u * 0.34; const p = [`${x} ${y}`]; for (let k = 1; k <= 9; k++) { const q = k / 9; a = 0.5 + u * 0.3 + q * 0.5 + 0.38 * q * Math.sin(TAU * (2 * t - q * 0.7 + u * 0.3)); x += (11 + u * 3) * Math.cos(a); y += (11 + u * 3) * Math.sin(a); p.push(`${x.toFixed(1)} ${y.toFixed(1)}`); } return 'M' + p.join('L'); });
  const L: React.FC<{d: string; w?: number; o?: number}> = ({d, w = 7, o = 1}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} stroke="#6b3a24" strokeWidth={w} transform="translate(3 5)" opacity={0.14} /><path d={d} stroke="url(#cu)" strokeWidth={w} /></g>;
  return (
    <AbsoluteFill style={{background: '#f5ecdc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="cu" gradientUnits="userSpaceOnUse" x1={-300 + 2225 * ((t * 1) % 1)} y1="0" x2={500 + 2225 * ((t * 1) % 1)} y2="500" spreadMethod="repeat"><stop offset="0" stopColor="#8a4424" /><stop offset="0.35" stopColor="#b8643a" /><stop offset="0.5" stopColor="#f3b98a" /><stop offset="0.65" stopColor="#b8643a" /><stop offset="1" stopColor="#8a4424" /></linearGradient>
          <radialGradient id="bg" cx="0.42" cy="0.42" r="0.85"><stop offset="0" stopColor="#fdf7ea" /><stop offset="1" stopColor="#e6d4b8" /></radialGradient>
          <filter id="pp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="2" /><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0 0.18  0 0 0 0.7 -0.32" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} filter="url(#pp)" opacity={0.3} />
        {/* cakera pucat + sabit nipis */}
        <circle cx={760} cy={470} r={390} fill="#efd3b4" opacity={0.6} /><circle cx={760} cy={470} r={410} fill="none" stroke={CO} strokeWidth={2} opacity={0.5} />
        {Array.from({length: 32}, (_, i) => <g key={i} transform={`translate(760 470) rotate(${i * 11.25 + 11.25 * t})`}><path d="M0 -424L4 -434L0 -444L-4 -434Z" fill={CO} opacity={0.6} /></g>)}
        <path transform="translate(1560 260) scale(0.8)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="none" stroke="url(#cu)" strokeWidth={6} />
        {/* bukit pasir satu garisan */}
        <g transform={`rotate(${nod} 560 860)`}>
          {/* isi lembut kepala dan leher */}
          <path d={`${HEAD}C676 560 668 640 690 730C712 820 780 930 910 1060L90 1060C290 790 350 610 410 480C470 350 560 250 664 208Z`} fill="#fffaf0" opacity={0.92} /><path d="M690 484C676 560 668 640 690 730C712 820 780 930 910 1060L660 1060C600 840 590 640 640 480Z" fill="#e3b48c" opacity={0.42} /><path d="M776 548C742 536 712 516 690 484C680 440 690 400 716 380C760 400 790 470 800 552Z" fill="#e3b48c" opacity={0.42} />
          {strands.filter((s) => s.v < 0.5).map((s, i) => <path key={i} d={s.d} stroke="#c98a5c" strokeWidth={s.w} fill="none" strokeLinecap="round" opacity={0.7} />)}
          <L d={NECK2} w={7} /><L d={NECK1} w={7} /><L d={HEAD} w={9} />
          {/* telinga */}
          <g transform={`rotate(${ear} 672 206)`}><path d="M640 214C628 170 636 122 668 84C692 120 700 166 690 208" fill="#fffaf0" /><L d="M640 214C628 170 636 122 668 84C692 120 700 166 690 208" w={8} /><L d="M660 200C652 170 656 138 670 112" w={4} o={0.8} /></g><g transform={`rotate(${-ear * 0.7} 712 214)`}><L d="M702 208C706 170 722 136 750 116C756 150 748 190 730 226" w={6} o={0.85} /></g>
          {/* mata, lubang hidung, mulut, tulang pipi */}
          <path d={`M756 322C770 ${300 + blink * 24} 800 ${300 + blink * 26} 816 330C798 344 772 342 756 322Z`} fill="#3a1f18" /><circle cx={782} cy={318 + blink * 8} r={5 * (1 - blink)} fill="#fff" /><L d={`M748 322C766 ${292 + blink * 28} 806 ${294 + blink * 30} 824 334`} w={6} /><L d="M752 292C772 276 800 280 818 300" w={3.6} o={0.8} />
          <g transform={`translate(966 506) scale(${nos})`}><path d="M-20 10C-22 -8 -4 -20 14 -14C6 0 -4 10 -20 10Z" fill="#6b3a24" /></g><L d="M1004 540C980 546 958 544 936 536" w={5} /><L d="M716 380C700 420 706 470 740 500C776 524 812 500 820 462" w={4.4} o={0.85} /><L d="M850 404C866 440 890 466 920 482M880 520C860 516 844 508 832 496" w={3.4} o={0.6} />
          {/* tali kekang + batu */}
          <L d="M860 382C870 440 866 510 846 562M690 240C720 330 724 430 700 500M862 420C800 420 740 390 706 330" w={6} o={0.95} />{[[862, 420], [706, 330], [856, 520]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-12} y={-12} width={24} height={24} fill="#b8643a" /><rect x={-12} y={-12} width={24} height={24} transform="rotate(45)" fill="#b8643a" /><circle r={7} fill="#1f8a86" /></g>)}
          {[0, 1, 2, 3, 4].map((i) => { const x = 712 + i * 30, y = 352 + i * 15 - i * i * 0.6; return <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 3, i * 0.1) * 12})`}><path d="M0 0V14" stroke={CO} strokeWidth={3} /><path d="M-6 14H6L8 38Q0 42 -8 38Z" fill={i % 2 ? '#1f8a86' : '#b8643a'} /></g>; })}
          {strands.filter((s) => s.v >= 0.5).map((s, i) => <path key={i} d={s.d} stroke="url(#cu)" strokeWidth={s.w} fill="none" strokeLinecap="round" />)}
          {fore.map((d, i) => <path key={i} d={d} stroke="url(#cu)" strokeWidth={3.4 + (i % 3) * 1.2} fill="none" strokeLinecap="round" />)}
        </g>
        <path d={'M' + Array.from({length: 97}, (_, i) => { const q = i * 20, y = 950 - 70 * Math.exp(-(((q - 1350) / 260) ** 2)) - 40 * Math.exp(-(((q - 1760) / 180) ** 2)) + 6 * Math.sin(TAU * (q / 640 - t)); return `${q} ${y.toFixed(1)}`; }).join('L') + 'V1100H0Z'} fill="#eddfc6" />
        {[0, 1, 2].map((k) => <L key={k} w={4 - k} o={0.75 - k * 0.2} d={'M' + Array.from({length: 97}, (_, i) => { const x = i * 20, y = 950 + k * 34 - 70 * Math.exp(-(((x - 1350 - k * 120) / 260) ** 2)) - 40 * Math.exp(-(((x - 1760) / 180) ** 2)) + 6 * Math.sin(TAU * (x / 640 - t + k * 0.2)); return `${x} ${y.toFixed(1)}`; }).join('L')} />)}
        {Array.from({length: 40}, (_, i) => { const k = 1 + (i % 2), u = (r() + k * t) % 1; return <circle key={i} cx={760 - u * 900 + r() * 200} cy={300 + r() * 520 + wave(u, 1, r()) * 40} r={1.6 + r() * 4} fill={CO} opacity={0.6 * Math.sin(u * Math.PI)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
