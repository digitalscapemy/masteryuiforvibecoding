import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Tekstil tenunan: telefon meluncur masuk ke kantung Faraday benang tembaga; gelombang isyarat jahitan terputus. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const X = 1210, PT = 470, PW = 560, PH = 500;

export const Y344FaradayPouch: React.FC = () => {
  const t = useT(), inn = ss(0.14, 0.4, t) - ss(0.7, 0.92, t), y = 150 + inn * 362, sig = 1 - ss(0.3, 0.38, t) + ss(0.74, 0.82, t), puff = 1 + 0.02 * Math.sin(Math.PI * inn) + 0.006 * wave(t, 1);
  const pouch = `M${X - PW / 2} ${PT}Q${X} ${PT + 34} ${X + PW / 2} ${PT}L${X + PW / 2 + 14} ${PT + PH - 40}Q${X + PW / 2 + 10} ${PT + PH} ${X + PW / 2 - 34} ${PT + PH}H${X - PW / 2 + 34}Q${X - PW / 2 - 10} ${PT + PH} ${X - PW / 2 - 14} ${PT + PH - 40}Z`;
  return (
    <AbsoluteFill style={{background: '#22262c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="bgw" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="32" height="32" fill="#272c33" /><rect x="1" y="1" width="14" height="14" rx="5" fill="#39404a" /><rect x="17" y="17" width="14" height="14" rx="5" fill="#39404a" /><rect x="17" y="1" width="14" height="14" rx="5" fill="#2f353e" /><rect x="1" y="17" width="14" height="14" rx="5" fill="#2f353e" /><path d="M3 5h10M3 10h10M19 21h10M19 26h10M21 3v10M26 3v10M5 19v10M10 19v10" stroke="#171a1f" strokeWidth="1.4" opacity="0.6" /></pattern>
          <pattern id="cu" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#6b3a1c" /><rect x="1" y="1" width="12" height="12" rx="5" fill="#e09a5c" /><rect x="15" y="15" width="12" height="12" rx="5" fill="#e09a5c" /><rect x="15" y="1" width="12" height="12" rx="5" fill="#b56c35" /><rect x="1" y="15" width="12" height="12" rx="5" fill="#b56c35" /><path d="M3 4h8M17 18h8" stroke="#ffd9ad" strokeWidth="2.4" strokeLinecap="round" /><path d="M18 3v8M4 17v8" stroke="#d98d50" strokeWidth="2.4" strokeLinecap="round" /></pattern>
          <pattern id="in" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#2a1409" /><rect x="1" y="1" width="12" height="12" rx="5" fill="#5e3216" /><rect x="15" y="15" width="12" height="12" rx="5" fill="#5e3216" /><rect x="15" y="1" width="12" height="12" rx="5" fill="#43230f" /><rect x="1" y="15" width="12" height="12" rx="5" fill="#43230f" /></pattern>
          <linearGradient id="fl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1b0b03" stopOpacity="0.55" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.14" /><stop offset="0.6" stopColor="#1b0b03" stopOpacity="0" /><stop offset="1" stopColor="#1b0b03" stopOpacity="0.6" /></linearGradient>
          <linearGradient id="sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3f8fe0" /><stop offset="1" stopColor="#1b3f86" /></linearGradient><radialGradient id="v" cx="0.55" cy="0.5" r="0.75"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.6" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#000" stopOpacity="0.7" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bgw)" />
        <ellipse cx={X + 26} cy={PT + PH - 6} rx={400} ry={60} fill="url(#sh)" />
        {/* gelombang jahitan */}
        {Array.from({length: 5}, (_, i) => { const k = (t * 3 + i / 5) % 1, r = 170 + k * 420, o = Math.sin(Math.PI * k) * Math.min(1, Math.max(0, sig)); return [-1, 1].map((s) => { const a = 0.62, cy = y + 60; return <g key={`${i}${s}`} opacity={o} fill="none" strokeLinecap="round"><path d={`M${X + s * Math.cos(a) * r} ${cy - Math.sin(a) * r}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${X + s * Math.cos(a) * r} ${cy + Math.sin(a) * r}`} stroke="#0d1116" strokeWidth={15} transform="translate(4 6)" opacity={0.6} /><path d={`M${X + s * Math.cos(a) * r} ${cy - Math.sin(a) * r}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${X + s * Math.cos(a) * r} ${cy + Math.sin(a) * r}`} stroke="#5fc0ff" strokeWidth={13} strokeDasharray="24 17" /><path d={`M${X + s * Math.cos(a) * r} ${cy - Math.sin(a) * r}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${X + s * Math.cos(a) * r} ${cy + Math.sin(a) * r}`} stroke="#c9ebff" strokeWidth={3} strokeDasharray="24 17" /></g>; }); })}
        {/* belakang kantung */}
        <path d={`M${X - PW / 2} ${PT}Q${X} ${PT - 56} ${X + PW / 2} ${PT}L${X + PW / 2} ${PT + 120}H${X - PW / 2}Z`} fill="url(#in)" stroke="#e09a5c" strokeWidth={8} strokeDasharray="20 12" />
        {/* telefon */}
        <g transform={`translate(${X} ${y}) rotate(${1.5 * wave(t, 2) * (1 - inn)})`}><rect x={-126} y={-30} width={264} height={480} rx={44} fill="#000" opacity={0.45} transform="translate(8 14)" /><rect x={-132} y={-36} width={264} height={480} rx={44} fill="#e8ecf1" /><rect x={-120} y={-24} width={240} height={456} rx={34} fill="#0d1420" /><rect x={-110} y={-14} width={220} height={436} rx={26} fill="url(#sc)" /><rect x={-34} y={0} width={68} height={16} rx={8} fill="#0d1420" />
          <g stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" transform="translate(0 116)">{[0, 1, 2].map((i) => <path key={i} d={`M${-20 - i * 21} ${-6 - i * 22}A${29 + i * 31} ${29 + i * 31} 0 0 1 ${20 + i * 21} ${-6 - i * 22}`} opacity={sig > 0.5 ? 0.35 + 0.65 * Math.max(0, wave(t, 5, -i / 5)) : 0.3} />)}<circle cy={16} r={7} fill="#fff" />{sig < 0.5 && <path d="M-60 -64L60 30" stroke="#ff8f6b" strokeWidth={14} />}</g>
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-84 + (i % 3) * 62} y={190 + Math.floor(i / 3) * 66} width={44} height={44} rx={13} fill="#fff" opacity={0.75} />)}</g>
        {/* depan kantung */}
        <g transform={`translate(${X} ${PT + PH}) scale(${puff} 1) translate(${-X} ${-(PT + PH)})`}>
          <path d={pouch} fill="url(#cu)" /><path d={pouch} fill="url(#fl)" /><path d={`M${X - PW / 2} ${PT}Q${X} ${PT + 34} ${X + PW / 2} ${PT}l1 40Q${X} ${PT + 78} ${X - PW / 2 - 1} ${PT + 40}Z`} fill="#8a4a22" stroke="#f3bd86" strokeWidth={5} strokeDasharray="17 10" />
          <path d={`M${X - PW / 2 + 22} ${PT + 78}L${X - PW / 2 + 12} ${PT + PH - 50}Q${X - PW / 2 + 14} ${PT + PH - 26} ${X - PW / 2 + 44} ${PT + PH - 26}H${X + PW / 2 - 44}Q${X + PW / 2 - 14} ${PT + PH - 26} ${X + PW / 2 - 12} ${PT + PH - 50}L${X + PW / 2 - 22} ${PT + 78}`} fill="none" stroke="#ffd9ad" strokeWidth={6} strokeDasharray="20 13" strokeLinecap="round" />
          {/* lencana perisai */}
          <g transform={`translate(${X} ${PT + 268})`}><path d="M0 -112L92 -76V4C92 66 50 102 0 122C-50 102 -92 66 -92 4V-76Z" fill="#1d2b3d" opacity={0.5} transform="translate(5 9)" /><path d="M0 -112L92 -76V4C92 66 50 102 0 122C-50 102 -92 66 -92 4V-76Z" fill="#24476f" stroke="#ffd9ad" strokeWidth={7} strokeDasharray="17 9" /><path d="M-38 6L-10 36L44 -28" fill="none" stroke={inn > 0.8 ? '#7dffc0' : '#9fc6ea'} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" /></g>
        </g>
        {/* tag kulit */}
        <g transform={`translate(${X + PW / 2 + 8} ${PT + 190}) rotate(${6 * wave(t, 1)})`}><rect x={-12} y={-34} width={74} height={68} rx={8} fill="#8a4a22" stroke="#f3bd86" strokeWidth={4} strokeDasharray="10 7" /><path d="M12 0H42M27 -15V15" stroke="#f3bd86" strokeWidth={6} strokeLinecap="round" /></g>
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
