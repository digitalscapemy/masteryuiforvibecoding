import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bauhaus: hirisan tembikai membuka seperti kipas dan menutup, bentuk asas bergerak. */
const X = 1290, Y = 640, N = 9, R = 500;
const RED = '#e63b3a', GRN = '#1f7a4c', LG = '#a9d18e', CRM = '#f4ead6', BLK = '#1c1c22', YEL = '#f4b72f', BLU = '#23539b';
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c < 0.5 ? 4 * c ** 3 : 1 - (-2 * c + 2) ** 3 / 2; };
const W0 = 180 / N + 0.0, wedge = (r: number, w = W0) => { const a = (w * Math.PI) / 360; return `M0 0L${Math.cos(a) * r} ${-Math.sin(a) * r}A${r} ${r} 0 0 1 ${Math.cos(a) * r} ${Math.sin(a) * r}Z`; };
const GR = (() => { const r = mulberry32(3); return Array.from({length: 420}, (_, i) => <circle key={i} cx={r() * W} cy={r() * H} r={0.8 + r() * 1.8} fill={r() > 0.5 ? '#fff' : BLK} opacity={0.12} />); })();

export const M100WatermelonFan: React.FC = () => {
  const t = useT(), tt = (t + 0.3) % 1;
  return (
    <AbsoluteFill style={{background: CRM}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <rect width={W} height={H} fill={CRM} />
        {/* komposisi asas */}
        <rect x={1290} y={0} width={630} height={640} fill={YEL} /><rect x={660} y={640} width={630} height={440} fill={BLU} /><path d="M1290 1080L1920 640V1080Z" fill={BLK} /><path d="M1290 1080L1920 640H1290Z" fill="#e9dcc0" />
        <circle cx={1290} cy={640} r={R + 44} fill={BLK} opacity={0.12} /><circle cx={1290} cy={640} r={R + 26} fill={CRM} />
        {/* suku bulatan bawah berputar */}
        <g transform={`translate(${X} ${Y})`}>{[0, 1, 2].map((i) => <path key={i} transform={`rotate(${360 * t * (i % 2 ? -1 : 1) / 1 + i * 120})`} d={`M0 0L${420 - i * 120} 0A${420 - i * 120} ${420 - i * 120} 0 0 1 0 ${420 - i * 120}Z`} fill={[LG, GRN, YEL][i]} opacity={0.9} />)}</g>
        <rect x={X - R - 26} y={Y} width={R * 2 + 52} height={13} fill={BLK} />
        {/* kipas hirisan */}
        <g transform={`translate(${X} ${Y})`}>
          {Array.from({length: N}, (_, i) => { const d = i * 0.022, op = ez((tt - 0.06 - d) / 0.26) - ez((tt - 0.62 - (N * 0.022 - d)) / 0.22); const a0 = -180 + W0 / 2, a = a0 + op * i * W0; const pop = 1 + 0.045 * Math.sin(Math.min(1, Math.max(0, op)) * Math.PI) + 0.018 * wave(t, 2, i / N) * op; const k = i % 3;
            return <g key={i} transform={`rotate(${a}) scale(${pop})`}><path d={wedge(R)} fill={GRN} stroke={CRM} strokeWidth={5} strokeLinejoin="round" /><path d={wedge(R - 34, W0 - 0.6)} fill={k === 1 ? '#d3e6b4' : LG} /><path d={wedge(R - 62, W0 - 0.6)} fill={CRM} /><path d={wedge(R - 78, W0 - 0.6)} fill={k === 0 ? RED : k === 1 ? '#f2605a' : '#cf2a30'} />
              {[[190, -4], [190, 4.4], [270, 0], [340, -5], [340, 5.2], [120, 0.6]].map((s, n) => { const q = (s[1] * Math.PI) / 180, rr = s[0]; return <g key={n} transform={`translate(${Math.cos(q) * rr} ${Math.sin(q) * rr}) rotate(${s[1]})`}><path d="M-15 0Q0 -10 15 0Q0 10 -15 0Z" fill={BLK} /></g>; })}<path d={`M${R - 17} ${-46}V${46}`} stroke="#0f5836" strokeWidth={9} strokeDasharray="13 13" /></g>; })}
          <circle r={44} fill={BLK} /><circle r={20} fill={YEL} />
        </g>
        {/* aksen kanan atas & bawah kiri */}
        <g transform={`translate(1790 132) rotate(${90 * ez((tt % 0.5) / 0.3) + (tt >= 0.5 ? 90 : 0)})`}><rect x={-72} y={-72} width={144} height={144} fill={BLK} /><path d="M-72 -72H72L-72 72Z" fill={RED} /><circle r={0} /></g>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={682} y={690 + i * 44} width={44 + 46 * (0.5 + 0.5 * wave(t, 2, i * 0.13))} height={20} fill={i % 2 ? YEL : CRM} />)}
        <g transform="translate(712 1010) scale(0.62)">{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={i * 62 - 40} cy={-Math.abs(wave(t, 2, i * 0.1)) * 34} r={19} fill={i % 2 ? RED : CRM} />)}</g>
        {/* kiri: ruang teks, garis nipis */}
        <rect x={90} y={940} width={420} height={13} fill={BLK} /><rect x={90} y={972} width={420 * (0.55 + 0.35 * wave(t, 1))} height={13} fill={RED} /><circle cx={128} cy={870} r={38} fill={GRN} /><path d="M196 908L236 832L276 908Z" fill={YEL} /><rect x={306} y={834} width={74} height={74} fill={BLU} transform={`rotate(${90 * ez((t % 0.5) / 0.4) } 343 871)`} />
        {GR}<circle r={TAU * 0} />
      </svg>
    </AbsoluteFill>
  );
};
