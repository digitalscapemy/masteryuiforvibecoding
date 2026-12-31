import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Komik dakwat: mesin kopi pintar mengamuk, kopi mencurah melimpah dari cawan, wap berpusar, panel merah. */
const K = '#14182b', B = '#2f6fe0', LB = '#cfe2ff', R = '#e8303a', CF = '#6b3a1f';
const o = {stroke: K, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const LINES = (() => { const r = mulberry32(17); return Array.from({length: 64}, (_, i) => { const a = (i / 64) * 6.283 + r() * 0.05, d = 640 + r() * 160; return {a, d, w: 0.012 + r() * 0.02}; }); })();
const SPL = (() => { const r = mulberry32(23); return Array.from({length: 26}, () => ({s: r() > 0.5 ? 1 : -1, v: 0.4 + r() * 0.9, p: r(), h: 60 + r() * 150, r: 6 + r() * 13})); })();

export const Y337CoffeeMachineRansom: React.FC = () => {
  const t = useT(), sh = wave(t, 20) * 3.5, X = 660, sw = (y: number, k: number) => 5 * wave(t, 8, y / 200 + k);
  return (
    <AbsoluteFill style={{background: LB}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="d" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="8" cy="8" r="3.4" fill="#7fb0ff" /></pattern><pattern id="hx" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 6.5H13" stroke={K} strokeWidth="3.6" /></pattern></defs>
        <rect width={W} height={H} fill="#e9f2ff" /><rect width={W} height={H} fill="url(#d)" opacity={0.55} />
        {LINES.map((l, i) => { const d = l.d + 36 * wave(t, 6, i * 0.31); return <path key={i} d={`M${X + Math.cos(l.a) * d} ${520 + Math.sin(l.a) * d * 0.8}L${X + Math.cos(l.a - l.w) * 2200} ${520 + Math.sin(l.a - l.w) * 2200}L${X + Math.cos(l.a + l.w) * 2200} ${520 + Math.sin(l.a + l.w) * 2200}Z`} fill={B} opacity={0.5} />; })}
        {/* kaunter */}
        <path d="M-20 900H1940V1100H-20Z" fill={B} {...o} /><path d="M0 912H1920V948H0Z" fill="#fff" opacity={0.35} /><path d="M0 980H1920V1080H0Z" fill="url(#hx)" opacity={0.5} />
        <g transform="translate(40 110) scale(0.88)">
        {/* limpahan kopi */}
        <path d={`M330 940C300 906 ${440 + sw(0, 0)} 900 560 906S820 ${896 + sw(1, 0.2)} 960 910S1130 940 1060 962S820 990 700 984C690 ${1030 + 14 * wave(t, 2)} 640 1040 630 985C540 990 ${380} 985 330 940Z`} fill={CF} {...o} /><path d={`M400 936Q520 920 640 928`} stroke="#c58a55" strokeWidth={9} strokeLinecap="round" fill="none" />
        <g transform={`translate(${sh} ${Math.abs(sh) * -0.6})`}>
          {/* badan mesin */}
          <path d="M330 890V200Q330 150 380 150H940Q990 150 990 200V330H960V420H880V330H520V800H990V890Z" fill="#fff" {...o} strokeWidth={13} />
          <path d="M330 890V200Q330 150 380 150H440V890Z" fill={LB} /><path d="M330 500H440V890H330Z" fill="url(#hx)" opacity={0.75} /><path d="M330 890V200Q330 150 380 150H940Q990 150 990 200V330H960V420H880V330H520V800H990V890Z" fill="none" {...o} strokeWidth={13} />
          <path d="M500 330H1000" {...o} /><path d="M700 330H880V392Q880 410 862 410H718Q700 410 700 392Z" fill={K} /><path d="M740 410h26v28h-26zM812 410h26v28h-26z" fill="#8a93a8" {...o} strokeWidth={8} />
          <path d="M520 800H990V890H520Z" fill={LB} {...o} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${548 + i * 34} 812V832`} {...o} strokeWidth={9} />)}
          {/* tangki air */}
          <path d="M376 220H470V420H376Z" fill="#9cc6ff" {...o} /><path d={`M382 ${290 + 8 * wave(t, 4)}Q423 ${276 + 8 * wave(t, 4, 0.5)} 464 ${290 + 8 * wave(t, 4)}V414H382Z`} fill={B} />{[0, 1, 2].map((i) => { const k = (t * 4 + i / 3) % 1; return <circle key={i} cx={402 + i * 20} cy={404 - k * 100} r={7} fill="#fff" opacity={Math.sin(Math.PI * k)} />; })}
          {/* panel */}
          <rect x={550} y={190} width={270} height={104} rx={16} fill={wave(t, 6) > -0.3 ? R : '#8f1422'} {...o} /><g transform={`translate(612 242) scale(${1 + 0.08 * wave(t, 6)})`}><path d="M0 -38L42 32H-42Z" fill="#fff" {...o} strokeWidth={7} /><path d="M0 -12V10M0 20v1" stroke={R} strokeWidth={9} strokeLinecap="round" /></g>{[0, 1, 2].map((i) => <path key={i} d={`M680 ${216 + i * 26}h${40 + 60 * Math.abs(wave(t, 5, i * 0.21))}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />)}
          {[862, 924].map((x, i) => <g key={x} transform={`translate(${x} 242)`}><circle r={25} fill={i ? '#ffd23f' : B} {...o} strokeWidth={8} /><path d="M0 0V-17" stroke={K} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 360 * (i ? 4 : -6)})`} /></g>)}
          {/* penutup melompat */}
          <g transform={`rotate(${-7 - 6 * wave(t, 9)} 380 150)`}><path d="M390 146V116Q390 98 410 98H920Q944 98 944 116V146Z" fill={B} {...o} /><path d="M620 98V74H710V98" fill="#fff" {...o} /></g>
        </g>
        {/* curahan */}
        {[753, 825].map((x, i) => <g key={x}><path d={`M${x - 15} 440C${x - 17 + sw(1, i)} 500 ${x - 13 + sw(2, i)} 560 ${x - 16} 610H${x + 16}C${x + 13 + sw(2, i)} 560 ${x + 17 + sw(1, i)} 500 ${x + 15} 440Z`} fill={CF} {...o} strokeWidth={8} /><path d={`M${x - 3} 450V600`} stroke="#c58a55" strokeWidth={6} strokeDasharray="34 40" strokeDashoffset={-t * 74 * 12} strokeLinecap="round" /></g>)}
        {/* cawan */}
        <path d="M900 660Q1000 640 994 710T888 770" fill="none" stroke={K} strokeWidth={44} /><path d="M900 660Q1000 640 994 710T888 770" fill="none" stroke="#fff" strokeWidth={24} />
        <path d="M670 616H906Q910 740 880 800H696Q666 740 670 616Z" fill="#fff" {...o} strokeWidth={12} /><path d="M850 622H904Q908 740 880 796H820Q856 720 850 622Z" fill="url(#hx)" opacity={0.7} /><path d="M752 716c-16 -26 -52 -6 -34 22q12 20 34 34q22 -14 34 -34c18 -28 -18 -48 -34 -22Z" fill={R} {...o} strokeWidth={7} />
        <path d={`M660 622Q690 ${594 + sw(1, 0)} 740 604T850 ${600 + sw(2, 0.4)}T918 622Q930 ${690 + sw(1, 0.6) * 2} 912 ${740 + 10 * wave(t, 3)}Q896 760 892 700Q888 648 870 646Q800 640 730 648Q712 652 712 ${700 + 12 * wave(t, 3, 0.3)}Q706 760 686 ${720 + 12 * wave(t, 3, 0.3)}Q650 640 660 622Z`} fill={CF} {...o} />
        <path d="M722 618Q780 608 836 618" stroke="#c58a55" strokeWidth={8} strokeLinecap="round" fill="none" />
        {SPL.map((s, i) => { const k = (t * 3 + s.p) % 1, x = 790 + s.s * (90 + k * 260 * s.v), y = 610 - Math.sin(Math.PI * Math.min(1, k * 1.1)) * s.h + k * k * 280; return <circle key={i} cx={x} cy={y} r={s.r * Math.min(1, k * 9) * Math.min(1, (1 - k) * 6)} fill={CF} stroke={K} strokeWidth={6} />; })}
        {/* wap */}
        {[430, 560, 700, 850].map((x, i) => { const k = (t * 2 + i * 0.27) % 1, y = 110 - k * 190; return <g key={x} transform={`translate(${x + 24 * wave(t, 2, i * 0.3)} ${y}) scale(${(0.6 + k) * Math.sin(Math.PI * k)})`}><path d="M-70 24C-110 10 -90 -40 -50 -32C-46 -76 24 -84 38 -44C80 -58 110 -10 76 14C70 40 -40 44 -70 24Z" fill="#fff" {...o} strokeWidth={9} /><path d="M-26 -4Q-10 -26 10 -10" fill="none" stroke={K} strokeWidth={7} strokeLinecap="round" /></g>; })}
        </g>
        <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke="#fff" strokeWidth={32} /><rect x={32} y={32} width={W - 64} height={H - 64} fill="none" stroke={K} strokeWidth={12} />
      </svg>
    </AbsoluteFill>
  );
};
