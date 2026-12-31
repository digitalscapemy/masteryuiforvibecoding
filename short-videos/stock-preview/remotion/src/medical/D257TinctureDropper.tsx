import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Kaca realistik: botol ambar terbuka, penitis di atasnya diperah, titis minyak herba jatuh dan membentuk riak dalam botol. */
export const D257TinctureDropper: React.FC = () => {
  const t = useT(), CX = 1260;
  const c = (t * 3 + 0.35) % 1, sq = Math.exp(-(((c - 0.2) / 0.12) ** 2)), form = Math.min(1, c / 0.42), fall = Math.max(0, (c - 0.42) / 0.3), rip = Math.max(0, (c - 0.68) / 0.32);
  const tipY = 330, surf = 690, dy = tipY + 14 + form * 20 + Math.min(1, fall) ** 2 * (surf - tipY - 34);
  const leaf = (x: number, y: number, a: number, s: number, c1: string, p: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 3}) scale(${s})`}><path d="M0 0C40 -60 130 -74 210 -10C140 50 50 50 0 0Z" fill={c1} /><path d="M0 0C70 -14 140 -16 204 -10" stroke="#d5e8b8" strokeWidth={4} fill="none" opacity={0.6} />{[50, 90, 130].map((q) => <path key={q} d={`M${q} -12l24 -26M${q} -12l28 20`} stroke="#d5e8b8" strokeWidth={2.4} opacity={0.4} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#21402f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.42" r="0.85"><stop offset="0" stopColor="#7fa372" /><stop offset="0.45" stopColor="#3f6b4d" /><stop offset="1" stopColor="#13291f" /></radialGradient>
          <linearGradient id="am" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4b1d06" /><stop offset="0.12" stopColor="#c86a16" /><stop offset="0.35" stopColor="#8d3f0a" stopOpacity="0.86" /><stop offset="0.7" stopColor="#a95212" stopOpacity="0.82" /><stop offset="0.9" stopColor="#f0a03a" /><stop offset="1" stopColor="#4b1d06" /></linearGradient>
          <linearGradient id="oi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb52e" /><stop offset="1" stopColor="#a8480b" /></linearGradient>
          <radialGradient id="dr" cx="0.38" cy="0.4" r="0.75"><stop offset="0" stopColor="#fff3b8" /><stop offset="0.45" stopColor="#ffb52e" /><stop offset="1" stopColor="#b3540e" /></radialGradient>
          <linearGradient id="pi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity="0.75" /><stop offset="0.3" stopColor="#e4f1ee" stopOpacity="0.25" /><stop offset="0.8" stopColor="#cfe2dc" stopOpacity="0.3" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="ru" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0c0f0e" /><stop offset="0.3" stopColor="#5b6562" /><stop offset="0.6" stopColor="#1f2725" /><stop offset="1" stopColor="#090b0a" /></linearGradient>
          <linearGradient id="stn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8d5c6" /><stop offset="0.12" stopColor="#a9a697" /><stop offset="1" stopColor="#5d5c52" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#10160f" stopOpacity="0.65" /><stop offset="1" stopColor="#10160f" stopOpacity="0" /></radialGradient>
          <radialGradient id="ca"><stop offset="0" stopColor="#ffc45c" stopOpacity="0.75" /><stop offset="1" stopColor="#ffc45c" stopOpacity="0" /></radialGradient>
          <radialGradient id="bk"><stop offset="0" stopColor="#e6f4c9" stopOpacity="0.4" /><stop offset="0.85" stopColor="#e6f4c9" stopOpacity="0.2" /><stop offset="1" stopColor="#e6f4c9" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={((i * 263) % 1900) + wave(t, 1, i * 0.19) * 22} cy={((i * 137) % 760) + wave(t, 1, i * 0.27) * 12} r={36 + ((i * 47) % 80)} fill="url(#bk)" opacity={0.6 + 0.25 * wave(t, 1, i * 0.31)} />)}
        {leaf(1530, 760, -34, 1.5, '#3f7a4a', 0.1)}{leaf(1560, 830, -4, 1.6, '#2c5d3a', 0.4)}{leaf(980, 800, 206, 1.35, '#3a7046', 0.7)}
        <path d="M0 930C300 906 900 900 1300 902S1800 910 1920 922V1080H0Z" fill="url(#stn)" />{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 149) % 1920} cy={950 + ((i * 53) % 120)} r={2 + (i % 4)} fill="#4b4a41" opacity={0.35} />)}
        <ellipse cx={CX} cy={946} rx={270} ry={26} fill="url(#sh)" /><ellipse cx={CX + 190} cy={972} rx={270} ry={34} fill="url(#ca)" opacity={0.7 + 0.2 * wave(t, 3)} />
        {/* badan botol */}
        <g transform={`translate(${CX} 0)`}>
          <path d="M-84 500V560C-84 590 -180 600 -180 660V900C-180 926 -164 940 -140 940H140C164 940 180 926 180 900V660C180 600 84 590 84 560V500Z" fill="#2c1204" opacity={0.6} />
          <path d={`M-168 ${surf}V898C-168 916 -156 928 -138 928H138C156 928 168 916 168 898V${surf}Z`} fill="url(#oi)" opacity={0.85} />
          <ellipse cy={surf} rx={168} ry={19} fill="#ffc64d" opacity={0.9} />{[0, 0.18, 0.36].map((d) => {const u = rip - d * 0.6; return u > 0 ? <ellipse key={d} cy={surf} rx={12 + u * 170} ry={1.4 + u * 19} fill="none" stroke="#fff0b8" strokeWidth={5 * (1 - u)} opacity={1 - u} /> : null;})}
          {rip > 0 && rip < 0.6 && <path d={`M-9 ${surf}Q0 ${surf - Math.sin((rip / 0.6) * Math.PI) * 62} 9 ${surf}Z`} fill="#ffc64d" />}
          {/* titis */}
          {fall < 1 && <g transform={`translate(0 ${dy})`}><path d="M0 -40C9 -16 20 -4 20 12A20 20 0 0 1 -20 12C-20 -4 -9 -16 0 -40Z" transform={`scale(${0.3 + form * 0.7} ${(0.3 + form * 0.7) * (1 + Math.min(1, fall) * 0.16)})`} fill="url(#dr)" /><ellipse cx={-6} cy={6} rx={4 * form} ry={8 * form} fill="#fff" opacity={0.9} /></g>}
          <path d="M-84 500V560C-84 590 -180 600 -180 660V900C-180 926 -164 940 -140 940H140C164 940 180 926 180 900V660C180 600 84 590 84 560V500Z" fill="url(#am)" opacity={0.62} />
          <path d="M-96 486H96V512H-96Z" fill="url(#am)" /><ellipse cy={486} rx={96} ry={16} fill="#7a3a10" /><ellipse cy={486} rx={78} ry={11} fill="#2c1204" />{[528, 546].map((y) => <path key={y} d={`M-86 ${y}Q0 ${y + 12} 86 ${y}`} stroke="#f0a03a" strokeWidth={5} fill="none" opacity={0.7} />)}
          <path d="M-152 672V890" stroke="#ffe3b0" strokeWidth={15} strokeLinecap="round" opacity={0.75} /><path d="M150 690V850" stroke="#ffd08a" strokeWidth={7} strokeLinecap="round" opacity={0.7} /><path d="M-150 640C-140 616 -110 606 -84 596" stroke="#ffe3b0" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.7} />
          <rect x={-128} y={726} width={256} height={148} rx={8} fill="#f4efdd" /><rect x={-116} y={738} width={232} height={124} rx={4} fill="none" stroke="#7a9a63" strokeWidth={3} /><path d="M-52 816C-30 770 20 762 58 782C34 820 -10 834 -52 816Z" fill="#5d8a4c" /><path d="M-52 816C-20 800 20 790 58 782" stroke="#f4efdd" strokeWidth={4} fill="none" /><path d="M-70 848H70" stroke="#b9a878" strokeWidth={7} strokeLinecap="round" />
          {/* penitis */}
          <path d={`M-26 40H26V230C26 270 9 286 8 ${tipY}H-8C-9 286 -26 270 -26 230Z`} fill="url(#pi)" stroke="#e4f1ee" strokeWidth={3} /><path d={`M-20 ${120 + sq * 34}H20V228C20 262 5 282 5 ${tipY - 2}H-5C-5 282 -20 262 -20 228Z`} fill="url(#oi)" opacity={0.92} /><ellipse cy={120 + sq * 34} rx={20} ry={5} fill="#ffd36b" /><path d="M-15 56V236" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
          <rect x={-72} y={-20} width={144} height={74} rx={10} fill="url(#ru)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-62 + i * 10.4} -14V48`} stroke="#000" strokeWidth={3} opacity={0.45} />)}<path d={`M-44 -18C${-60 + sq * 24} -60 ${-54 + sq * 24} -150 -30 -190H30C${54 - sq * 24} -150 ${60 - sq * 24} -60 44 -18Z`} fill="url(#ru)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
