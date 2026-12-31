import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro: refluks asid sebagai gunung berapi. Perut dalam gunung, asid meletus melalui esofagus. */
const r = mulberry32(73);
const DROP = Array.from({length: 54}, () => ({a: (r() - 0.5) * 1.5, v: 560 + r() * 420, p: r(), s: 9 + r() * 24, c: r()}));
const BUB = Array.from({length: 18}, () => ({x: 800 + r() * 320, p: r(), s: 8 + r() * 18}));
const STAR = Array.from({length: 40}, () => ({x: r() * W, y: r() * 480, s: 2 + r() * 4, p: r()}));

export const D215RefluxVolcano: React.FC = () => {
  const t = useT(), er = 0.6 + 0.4 * Math.sin(TAU * 3 * t);
  const glow = (k: number) => 0.9 + 0.1 * Math.sin(TAU * (3 * t - k * 0.12));
  return (
    <AbsoluteFill style={{background: '#3b1c5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#3b1c5a" />
        {[560, 450, 340, 230].map((q, i) => <circle key={q} cx={960} cy={330} r={q * glow(i)} fill={['#63256b', '#9a2f69', '#d8475a', '#f47b45'][i]} />)}
        {STAR.map((s, i) => (Math.hypot(s.x - 960, s.y - 330) > 580 ? <path key={i} d="M0 -5L1.4 -1.4L5 0L1.4 1.4L0 5L-1.4 1.4L-5 0L-1.4 -1.4Z" transform={`translate(${s.x} ${s.y}) scale(${s.s * (0.6 + 0.4 * wave(t, 2, s.p))})`} fill="#ffd9a0" /> : null))}
        {/* awan asap bergaya */}
        {[[540, 210, 1.1, 0], [1390, 180, 1.25, 0.4], [320, 360, 0.8, 0.7], [1650, 340, 0.85, 0.2]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 30} ${y}) scale(${s})`}><path d="M-150 30A44 44 0 0 1 -108 -40A66 66 0 0 1 10 -62A56 56 0 0 1 106 -26A36 36 0 0 1 140 30Z" fill="#5b2a72" /><path d="M-96 -12A40 40 0 0 1 -26 -34M20 -34A34 34 0 0 1 70 -14" stroke="#8b4590" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
        {/* pancutan */}
        {DROP.map((d, i) => {
          const u = (t * 3 + d.p) % 1, vx = Math.sin(d.a) * d.v * 0.62, x = 960 + vx * u * 1.4, y = 420 - d.v * 1.35 * u + 1050 * u * u, s = d.s * Math.min(1, u * 10) * (0.7 + er * 0.3);
          return y < 1000 ? <path key={i} d="M0 -1.7C0.7 -0.8 1 -0.3 1 0.2A1 1 0 0 1 -1 0.2C-1 -0.3 -0.7 -0.8 0 -1.7Z" transform={`translate(${x} ${y}) rotate(${(Math.atan2(-d.v * 1.35 + 2100 * u, vx * 1.4) * 180) / Math.PI - 90 + 180}) scale(${s})`} fill={d.c > 0.6 ? '#fff0a8' : d.c > 0.3 ? '#ffd23f' : '#a8d94a'} /> : null;
        })}
        <path d={`M912 440C${890 - er * 26} 300 ${840 - er * 50} ${230 - er * 50} ${760 - er * 40} ${250 - er * 30}C${850} ${150 - er * 40} ${920} ${190 - er * 60} 940 ${240 - er * 60}C950 ${110 - er * 60} 990 ${120 - er * 70} 1000 ${230 - er * 50}C1040 ${170 - er * 40} 1110 ${170 - er * 30} 1170 ${250 - er * 30}C1070 ${240 - er * 40} ${1030 + er * 20} 320 1008 440Z`} fill="#ffd23f" />
        <path d={`M930 450C920 340 890 ${280 - er * 40} 850 ${270 - er * 36}C920 ${240 - er * 40} 950 ${290 - er * 40} 958 ${200 - er * 40}C968 ${290 - er * 40} 1010 ${230 - er * 30} 1070 ${270 - er * 34}C1016 ${290 - er * 30} 996 350 990 450Z`} fill="#fff0a8" />
        {/* gunung belakang */}
        <path d="M0 860L230 640L360 730L520 600L760 820H1920V1080H0Z" fill="#7b2b62" /><path d="M1100 850L1370 610L1500 700L1680 560L1920 760V1080H1100Z" fill="#7b2b62" />
        {/* gunung utama */}
        <path d="M250 1080C480 960 700 760 850 440C880 424 1040 424 1070 440C1220 760 1440 960 1670 1080Z" fill="#c23a4e" /><path d="M960 428C1000 428 1050 432 1070 440C1220 760 1440 960 1670 1080H1180C1120 860 1040 620 960 428Z" fill="#8f2551" />
        <path d="M850 440C880 424 1040 424 1070 440L1104 510C1070 500 1060 540 1030 536C1000 530 990 566 960 560C930 556 924 520 896 530C870 540 850 512 818 512Z" fill="#f47b45" />
        {[[470, 1000, 620, 880], [610, 1040, 730, 900], [1330, 960, 1440, 1050], [1230, 870, 1300, 950]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b}L${c} ${d}`} stroke={i < 2 ? '#e2606a' : '#6d1a48'} strokeWidth={13} strokeLinecap="round" />)}
        {/* keratan perut */}
        <g>
          <path d="M916 440V600C916 660 850 640 790 690C710 760 740 960 890 990C1010 1010 1110 960 1190 930C1230 912 1220 860 1180 850C1110 840 1060 880 1030 840C1000 790 1004 680 1004 600V440Z" fill="#ffe3bd" />
          <path d="M938 440V610C938 690 860 670 812 710C750 770 776 930 896 962C1000 984 1090 940 1176 908C1196 898 1194 876 1172 874C1110 870 1050 910 1010 856C974 800 982 690 982 610V440Z" fill="#7d1c46" />
          <clipPath id="c"><path d="M938 440V610C938 690 860 670 812 710C750 770 776 930 896 962C1000 984 1090 940 1176 908C1196 898 1194 876 1172 874C1110 870 1050 910 1010 856C974 800 982 690 982 610V440Z" /></clipPath>
          <g clipPath="url(#c)">
            <path d={`M740 ${740 - er * 20}Q850 ${716 + wave(t, 3) * 24} 960 ${742 - er * 20}T1220 740V1000H740Z`} fill="#a8d94a" /><path d={`M740 ${800 - er * 10}Q850 ${784 + wave(t, 3, 0.4) * 20} 960 800T1220 806V1000H740Z`} fill="#6fae3b" />
            <path d={`M930 780C920 640 940 560 936 430H986C984 560 990 660 990 780Z`} fill="#ffd23f" /><path d={'M960 780V430'} stroke="#fff0a8" strokeWidth={15} strokeDasharray="60 40" strokeDashoffset={t * 1200} />
            {BUB.map((b, i) => {const u = (t * 3 + b.p) % 1; return <circle key={i} cx={b.x + (960 - b.x) * u * u} cy={960 - u * 260} r={b.s * Math.sin(u * Math.PI)} fill="#e4f7a4" />;})}
          </g>
          {[-1, 1].map((s) => <path key={s} d={`M${960 + s * 58} 588q${-s * (18 - er * 14)} 22 0 44`} stroke="#ffe3bd" strokeWidth={24} fill="none" strokeLinecap="round" />)}
        </g>
        <path d="M0 1010C400 970 700 1050 1000 1030C1300 1010 1600 980 1920 1020V1080H0Z" fill="#2a1244" />
        <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke="#ffe3bd" strokeWidth={10} />
      </svg>
    </AbsoluteFill>
  );
};
