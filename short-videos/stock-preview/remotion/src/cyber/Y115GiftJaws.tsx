import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kotak hadiah comel; penutup naik dan rahang perangkap besi menyambar keluar. */
const r0 = mulberry32(115);
const CONF = Array.from({length: 34}, () => ({a: -2.7 + r0() * 2.3, d: 300 + r0() * 420, s: 10 + r0() * 15, r: r0() * 360, c: ['#ffd166', '#ff8fa3', '#7bdff2', '#fff'][Math.floor(r0() * 4)]}));
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

export const Y115GiftJaws: React.FC = () => {
  const t = useT();
  const open = ss(0.12, 0.3, t) - ss(0.74, 0.9, t), snap = [0.4, 0.52, 0.64].reduce((m, c) => m + Math.exp(-(((t - c) / 0.022) ** 2)), 0);
  const rise = open * 250, gape = open * (50 - snap * 44), sq = (1 - open) * Math.max(0, wave(t, 5)) * 0.02 * 1;
  const u = ss(0.16, 0.2, t) * (1 - ss(0.5, 0.72, t)), fly = ss(0.16, 0.62, t);
  const jaw = (s: number) => (
    <g transform={`rotate(${s * gape})`}>
      <path d={`M0 0C${s * 40} -60 ${s * 190} -120 ${s * 190} -250C${s * 190} -350 ${s * 90} -410 0 -420`} fill="none" stroke="#2c3138" strokeWidth={46} strokeLinecap="round" />
      <path d={`M0 0C${s * 40} -60 ${s * 190} -120 ${s * 190} -250C${s * 190} -350 ${s * 90} -410 0 -420`} fill="none" stroke="url(#me)" strokeWidth={34} strokeLinecap="round" />
      <path d={`M${s * 176} -300C${s * 170} -350 ${s * 90} -400 ${s * 20} -418`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
      {[[172, -160, -62], [186, -230, -82], [180, -300, -100], [146, -356, -128], [96, -394, -150]].map(([x, y, a], i) => <path key={i} transform={`translate(${s * x} ${y}) rotate(${s * a})`} d="M-22 0L0 -66L22 0Z" fill="url(#me)" stroke="#2c3138" strokeWidth={5} strokeLinejoin="round" />)}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#ffe3c2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".66" cy=".4" r=".85"><stop offset="0" stopColor="#fff4e0" /><stop offset=".6" stopColor="#ffdcb4" /><stop offset="1" stopColor="#eeb07d" /></radialGradient>
          <linearGradient id="rd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6b63" /><stop offset=".55" stopColor="#e02f3f" /><stop offset="1" stopColor="#9b1530" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe99a" /><stop offset=".6" stopColor="#f4b62f" /><stop offset="1" stopColor="#b87712" /></linearGradient>
          <linearGradient id="me" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe7ee" /><stop offset=".5" stopColor="#8b98a6" /><stop offset="1" stopColor="#4b5663" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b0a18" /><stop offset="1" stopColor="#7a1428" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#7a3a1a" stopOpacity=".6" /><stop offset="1" stopColor="#7a3a1a" stopOpacity="0" /></radialGradient>
          <clipPath id="ab"><path d="M600 -200H2000V702C1700 742 1100 742 940 702Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 850C600 830 1300 830 1920 850V1080H0Z" fill="#f3b887" /><ellipse cx={1290} cy={968} rx={520} ry={64} fill="url(#sh)" />
        <g transform={`translate(1270 960) scale(${1 + sq} ${1 - sq * 1.6}) translate(-1270 -960)`}>
          <path d="M946 690C1100 660 1440 660 1594 690C1440 730 1100 730 946 690Z" fill="url(#in)" />
          <g clipPath="url(#ab)"><g transform={`translate(1270 ${1130 - rise * 1.46}) rotate(${wave(t, 3) * 2 * open})`}>{jaw(-1)}{jaw(1)}<circle r={36} fill="url(#me)" stroke="#2c3138" strokeWidth={7} /></g></g>
          {/* badan */}
          <path d="M950 690C1100 726 1440 726 1590 690L1566 930C1560 962 1540 966 1510 968C1360 978 1170 978 1030 968C1000 966 980 962 974 930Z" fill="url(#rd)" /><path d="M1200 716C1240 718 1300 718 1340 716L1334 976H1206Z" fill="url(#gd)" />
          <path d="M984 730L1002 924" stroke="#ffb0a4" strokeWidth={13} strokeLinecap="round" opacity={0.7} />{[[1060, 790], [1110, 880], [1450, 800], [1500, 890], [1400, 900], [1050, 920]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill="#ffd9cf" opacity={0.85} />)}
          {/* penutup */}
          <g transform={`translate(${open * 210} ${-open * 330 - snap * 12}) rotate(${open * 27} 1590 690)`}>
            <path d="M922 620C920 600 940 594 960 594H1580C1604 594 1620 602 1618 622L1612 690C1610 708 1596 712 1578 714C1380 728 1160 728 962 714C944 712 930 708 928 690Z" fill="url(#rd)" /><path d="M1194 594H1346L1342 723C1300 725 1240 725 1198 723Z" fill="url(#gd)" /><path d="M944 616H1170" stroke="#ffb0a4" strokeWidth={12} strokeLinecap="round" opacity={0.75} />
            <path d="M1270 596C1180 600 1080 560 1096 490C1110 440 1220 480 1270 580Z" fill="url(#gd)" stroke="#b87712" strokeWidth={6} /><path d="M1270 596C1360 600 1460 560 1444 490C1430 440 1320 480 1270 580Z" fill="url(#gd)" stroke="#b87712" strokeWidth={6} /><path d="M1240 566C1190 560 1140 534 1142 506M1300 566C1350 560 1400 534 1398 506" stroke="#8f5a0a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} /><ellipse cx={1270} cy={578} rx={44} ry={36} fill="url(#gd)" stroke="#b87712" strokeWidth={6} />
          </g>
        </g>
        {u > 0.001 && CONF.map((c, i) => { const d = c.d * (1 - (1 - fly) ** 2.4); return <rect key={i} x={-c.s / 2} y={-c.s / 3} width={c.s} height={c.s * 0.66} rx={3} fill={c.c} stroke="#e0a070" strokeWidth={1.5} opacity={u} transform={`translate(${1270 + Math.cos(c.a) * d} ${640 + Math.sin(c.a) * d + fly * fly * 260}) rotate(${c.r + fly * 620})`} />; })}
        {[0.4, 0.52, 0.64].map((c) => { const k = Math.exp(-(((t - c - 0.008) / 0.02) ** 2)); return <g key={c} opacity={k} stroke="#e02f3f" strokeWidth={13} strokeLinecap="round">{[-150, -120, -90, -60, -30].map((a) => <path key={a} d={`M${1270 + Math.cos((a * Math.PI) / 180) * 330} ${520 + Math.sin((a * Math.PI) / 180) * 330}L${1270 + Math.cos((a * Math.PI) / 180) * 410} ${520 + Math.sin((a * Math.PI) / 180) * 410}`} />)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
