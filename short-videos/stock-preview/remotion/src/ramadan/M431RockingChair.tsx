import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kerusi goyang kosong di tepi tingkap senja, selimut kait dan kitab di tempat duduk; kucar cahaya lampu lantai. */
const R = mulberry32(64), RR = 760, A = 0.115;
const LEAF = Array.from({length: 5}, () => ({x: R(), p: R(), k: 1, s: 0.7 + R() * 0.6}));
export const M431RockingChair: React.FC = () => {
  const t = useT(), a = A * wave(t, 3), GY = 930, CX = 1210, cx = CX + RR * a, deg = (a * 180) / Math.PI, tas = -deg * 1.7 + 4 * wave(t, 3, -0.16);
  const arc = (x0: number, x1: number, r: number) => Array.from({length: 25}, (_, i) => { const x = x0 + ((x1 - x0) * i) / 24; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${(-RR + Math.sqrt(r * r - x * x)).toFixed(1)}`; }).join('');
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" x2="1"><stop offset="0" stopColor="#7d4a52" /><stop offset="1" stopColor="#a8615a" /></linearGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f3a78" /><stop offset="0.5" stopColor="#c25f7c" /><stop offset="1" stopColor="#ffbf72" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d08a4e" /><stop offset="1" stopColor="#7c421f" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4030" /><stop offset="1" stopColor="#4a241f" /></linearGradient>
          <radialGradient id="lp" gradientUnits="userSpaceOnUse" cx={1640} cy={420} r={760}><stop offset="0" stopColor="#ffe2a0" stopOpacity={0.85} /><stop offset="0.3" stopColor="#ffc070" stopOpacity={0.35} /><stop offset="1" stopColor="#ffc070" stopOpacity={0} /></radialGradient>
          <pattern id="kn" width={30} height={26} patternUnits="userSpaceOnUse"><path d="M0 0L15 13L30 0M0 13L15 26L30 13" stroke="#fff3df" strokeWidth={6} fill="none" opacity={0.42} strokeLinecap="round" /></pattern>
          <clipPath id="wn"><path d="M790 640V300C790 180 900 140 990 70C1080 140 1190 180 1190 300V640Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" /><path d={Array.from({length: 17}, (_, i) => `M${i * 120 + 60} 0V760`).join('')} stroke="#5f343f" strokeWidth={3} opacity={0.28} /><rect y={760} width={W} height={70} fill="#6b3a3f" /><path d={`M0 762H${W}`} stroke="#d99a7c" strokeWidth={5} opacity={0.6} />
        <path d={`M0 830H${W}V${H}H0Z`} fill="url(#fl)" /><path d={`M0 880H${W}M0 960H${W}M0 1040H${W}` + Array.from({length: 12}, (_, i) => `M${i * 180 + 40} 830v50M${i * 180 + 120} 880v80M${i * 180 + 20} 960v80`).join('')} stroke="#38191a" strokeWidth={4} opacity={0.5} />
        {/* tingkap */}
        <path d="M760 670V296C760 160 886 116 990 32C1094 116 1220 160 1220 296V670Z" fill="#f1d2ae" /><g clipPath="url(#wn)"><rect x={780} width={420} height={680} fill="url(#sk)" /><circle cx={1080} cy={470} r={52} fill="#fff0c4" /><path d="M780 560C880 500 960 540 1040 520C1110 500 1160 530 1200 510V680H780Z" fill="#5b3a63" /><path d="M880 552V470L894 440L908 470V552ZM920 552V500C920 470 950 462 962 440C974 462 1004 470 1004 500V552Z" fill="#43294f" />{LEAF.map((l, i) => { const p = (t + l.p) % 1; return <path key={i} transform={`translate(${800 + l.x * 360 + 40 * Math.sin(TAU * (p * 2 + l.p))} ${60 + p * 620}) rotate(${p * 360}) scale(${l.s})`} d="M0 -14C12 -6 12 8 0 16C-12 8 -12 -6 0 -14Z" fill="#f29a5a" opacity={Math.sin(Math.PI * p)} />; })}<path d="M990 40V680M780 330H1200" stroke="#f1d2ae" strokeWidth={14} /></g><rect x={730} y={660} width={520} height={28} rx={5} fill="#fbe3c4" />
        <circle cx={1640} cy={420} r={760} fill="url(#lp)" opacity={0.92 + 0.08 * wave(t, 2)} />
        {/* permaidani bulat */}
        <ellipse cx={1230} cy={962} rx={600} ry={74} fill="#2f6b6a" /><ellipse cx={1230} cy={962} rx={550} ry={64} fill="none" stroke="#f1d2ae" strokeWidth={9} strokeDasharray="30 16" /><ellipse cx={1230} cy={962} rx={470} ry={52} fill="#c9564a" /><ellipse cx={1230} cy={962} rx={400} ry={42} fill="none" stroke="#ffd58e" strokeWidth={7} />
        {/* lampu lantai */}
        <g><path d="M1640 340V950" stroke="#3f2320" strokeWidth={14} /><ellipse cx={1640} cy={954} rx={90} ry={17} fill="#3f2320" /><path d="M1560 250H1720L1772 430H1508Z" fill="#ffe9b8" /><path d="M1560 250H1720L1772 430H1508Z" fill="#e8955a" opacity={0.3} /><path d={Array.from({length: 6}, (_, i) => `M${1540 + i * 40} 396l14 -22l14 22l-14 22Z`).join('')} fill="#c9564a" /><path d="M1508 430H1772M1560 250H1720" stroke="#c9564a" strokeWidth={9} strokeLinecap="round" /></g>
        {/* kerusi */}
        <ellipse cx={cx - RR * a + 10} cy={944} rx={300} ry={18} fill="#2a1013" opacity={0.6} />
        <g transform={`translate(${cx} ${GY - RR}) rotate(${deg}) translate(0 ${RR})`} strokeLinecap="round" strokeLinejoin="round">
          <path d={arc(-290, 300, RR)} stroke="#4f2614" strokeWidth={30} fill="none" transform="translate(16 -10)" />
          <path d="M-150 -36L-128 -300M170 -40L150 -300" stroke="#4f2614" strokeWidth={24} transform="translate(26 -8)" /><path d="M-150 -140H160" stroke="#6b3518" strokeWidth={15} />
          {/* penyandar */}
          <path d="M-140 -300L-250 -690" stroke="url(#wd)" strokeWidth={30} /><path d="M-52 -300L-162 -690" stroke="#a8622f" strokeWidth={24} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-168 - i * 19} ${-400 - i * 68}l92 -6`} stroke="#c07a40" strokeWidth={15} />)}<path d="M-280 -684C-262 -752 -150 -752 -132 -684Z" fill="url(#wd)" stroke="#7c421f" strokeWidth={6} /><path d="M-217 -712l11 -17l11 17l-11 17Z" fill="#ffd58e" />
          {/* selimut di penyandar */}
          <path d="M-262 -650L-138 -660L-92 -498C-104 -478 -128 -480 -142 -492C-158 -474 -184 -478 -216 -488Z" fill="#c9564a" /><path d="M-262 -650L-138 -660L-92 -498C-104 -478 -128 -480 -142 -492C-158 -474 -184 -478 -216 -488Z" fill="url(#kn)" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${-206 + i * 26} ${-488}) rotate(${tas})`} d="M0 0C-3 18 3 30 0 46" stroke="#ffd58e" strokeWidth={7} fill="none" />)}
          {/* tempat duduk */}
          <path d="M-160 -300H190" stroke="#4f2614" strokeWidth={34} /><path d="M-160 -306H190" stroke="url(#wd)" strokeWidth={26} /><path d="M-160 -306H190" stroke="#c98548" strokeWidth={22} /><rect x={-134} y={-362} width={310} height={46} rx={22} fill="#2f6b6a" /><path d="M-112 -340H154" stroke="#7fc0b0" strokeWidth={5} strokeDasharray="14 11" />
          <g transform="translate(40 -364)"><rect x={-78} y={-34} width={156} height={34} rx={5} fill="#1f5a43" /><rect x={-70} y={-28} width={146} height={22} fill="#fff0d2" /><path d="M-78 -34H78V-26H-78Z" fill="#2f8a64" /><path d="M20 -6L26 30L34 20L42 30L38 -6Z" fill="#c9564a" /></g>
          {/* lengan */}
          <path d="M-172 -424C-60 -446 80 -440 186 -424" stroke="#7c421f" strokeWidth={30} fill="none" /><path d="M-172 -428C-60 -450 80 -444 186 -428" stroke="#d99a5c" strokeWidth={16} fill="none" /><path d="M160 -420L166 -306M70 -432L78 -310M-20 -436L-14 -310" stroke="#a8622f" strokeWidth={16} />
          {/* tasbih bergantung di lengan */}
          <g transform={`translate(176 -420) rotate(${tas})`}>{Array.from({length: 17}, (_, i) => { const q = (i * TAU) / 17; return <circle key={i} cx={Math.sin(q) * 24} cy={56 - Math.cos(q) * 56} r={7.5} fill={i % 4 ? '#ffd58e' : '#e8955a'} stroke="#7c421f" strokeWidth={2} />; })}<path d="M0 112V146M-7 146L-11 172M0 146V174M7 146L11 172" stroke="#c9564a" strokeWidth={6} /></g>
          {/* kaki + pelunjur depan */}
          <path d="M-150 -36L-134 -300M178 -42L166 -300" stroke="url(#wd)" strokeWidth={27} /><path d="M-144 -150H170" stroke="#c07a40" strokeWidth={15} /><path d={arc(-300, 320, RR)} stroke="#5f2f16" strokeWidth={34} fill="none" transform="translate(0 -8)" /><path d={arc(-300, 320, RR - 6)} stroke="#d08a4e" strokeWidth={15} fill="none" transform="translate(0 -12)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
