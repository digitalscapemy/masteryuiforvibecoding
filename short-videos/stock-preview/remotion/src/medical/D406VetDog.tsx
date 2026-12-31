import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Klinik haiwan gaya gouache: anjing duduk atas meja periksa, ekor mengibas, telinga gerak. Ruang teks kiri. */
const STR = (() => { const r = mulberry32(21); return Array.from({length: 150}, () => ({x: r() * W, y: r() * 800, l: 120 + r() * 300, w: 14 + r() * 34, a: -8 + r() * 10, c: ['#2f8c8a', '#237573', '#3f9f99', '#2a7f7e'][Math.floor(r() * 4)], o: 0.2 + r() * 0.3})); })();
const FUR = (() => { const r = mulberry32(6); return Array.from({length: 70}, () => ({x: (r() - 0.5) * 230, y: 40 + r() * 330, l: 20 + r() * 30, k: r()})); })();
export const D406VetDog: React.FC = () => {
  const t = useT(), tail = wave(t, 10) * 15, tilt = wave(t, 1) * 6 + wave(t, 2, 0.1) * 2, ear = wave(t, 4, 0.1) * 5, bl = 1 - Math.min(1, pulse(t, 0.35, 0.011) + pulse(t, 0.85, 0.011)), br = wave(t, 5) * 0.012, ton = 8 + 6 * wave(t, 10);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="lg" cx="0.5" cy="0"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.75" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="#2b807e" />
      {STR.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} d={`M${-s.l / 2} 0Q0 ${-s.w * 0.5} ${s.l / 2} ${s.w * 0.2}`} stroke={s.c} strokeWidth={s.w} strokeLinecap="round" fill="none" opacity={s.o} />)}
      {/* rak */}
      <path d="M1540 330L1900 326V350L1542 352Z" fill="#c78b54" /><path d="M1542 350L1900 348V358L1544 360Z" fill="#8a5735" />
      <g><path d="M1590 326V226Q1590 210 1606 210H1676Q1692 210 1692 226V326Z" fill="#cfe9e2" opacity={0.8} />{[[1612, 300], [1650, 306], [1632, 276], [1668, 280], [1614, 254], [1654, 250]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50})`}><path d="M-14 -4C-22 -14 -8 -18 -8 -5H8C8 -18 22 -14 14 -4C22 10 8 14 8 5H-8C-8 14 -22 10 -14 -4Z" fill="#e2a45e" /></g>)}<path d="M1582 196H1700V216H1582Z" fill="#e2674a" /></g>
      {['#f2c14e', '#e2674a', '#f4ead5', '#7bb274'].map((c, i) => <path key={i} d={`M${1730 + i * 40} 326L${1732 + i * 40} ${210 + (i % 3) * 22}L${1764 + i * 40} ${208 + (i % 3) * 22}L${1766 + i * 40} 326Z`} fill={c} />)}
      {/* lampu bersambung ke siling */}
      <g transform={`rotate(${wave(t, 1, 0.2) * 1.2} 1270 0)`}><path d="M1262 0H1278V96H1262Z" fill="#1c4c50" /><path d="M1150 168C1160 80 1380 80 1390 168Z" fill="#f2c14e" /><path d="M1176 128C1200 96 1250 90 1280 92C1230 104 1200 128 1190 160L1156 166Z" fill="#ffe08a" /><ellipse cx={1270} cy={168} rx={120} ry={15} fill="#fff7d6" /><path d="M1150 168L880 860H1660L1390 168Z" fill="url(#lg)" /></g>
      {/* meja */}
      <path d="M0 960H1920V1080H0Z" fill="#1d5b5d" /><path d="M0 958Q900 944 1920 962V976Q900 960 0 974Z" fill="#174b4e" />
      <path d="M1210 890H1350V1080H1210Z" fill="#8fa9a8" /><path d="M1210 890H1250V1080H1210Z" fill="#b9cbc8" />
      <path d="M800 838L1790 832L1770 900L822 904Z" fill="#c9d8d4" /><path d="M800 838L1790 832L1784 852L806 858Z" fill="#f3f7f1" />
      <path d="M940 846Q1250 830 1620 842L1590 852Q1260 858 960 854Z" fill="#7fa7a2" opacity={0.7} />
      {/* ekor */}
      <g transform={`translate(1455 800) rotate(${tail - 6})`}><path d="M-24 16C40 10 90 -40 104 -120C108 -148 140 -142 142 -114C144 -30 90 50 -10 46Z" fill="#a9632f" /><path d="M108 -108C110 -136 138 -134 140 -110C140 -84 132 -62 124 -46C116 -60 108 -84 108 -108Z" fill="#fbeed6" /></g>
      {/* badan */}
      <g transform={`translate(1280 460) scale(${1 + br} 1)`}>
        <path d="M-110 60C-150 180 -170 300 -150 384H190C230 300 190 160 110 60Z" fill="#b56c34" /><path d="M96 60C190 150 236 300 192 384H110C160 280 130 140 60 60Z" fill="#96562a" />
        <path d="M-84 90C-110 200 -100 300 -70 380H70C94 280 84 180 60 96Z" fill="#fbeed6" /><path d="M40 110C80 200 82 300 60 380H78C104 280 94 170 60 96Z" fill="#e0c7a2" />
        {FUR.map((f, i) => <path key={i} d={`M${f.x} ${f.y}q${3 + f.k * 5} ${f.l * 0.5} 0 ${f.l}`} stroke={Math.abs(f.x) < 70 ? '#e4cda9' : f.k > 0.5 ? '#c98245' : '#9d5b2c'} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.8} />)}
        <path d="M110 384C100 290 250 280 246 384Z" fill="#a9632f" /><path d="M126 340C150 300 200 300 220 330" stroke="#c98245" strokeWidth={10} strokeLinecap="round" fill="none" />
        {[-66, 34].map((x) => <g key={x}><path d={`M${x - 34} 230C${x - 44} 300 ${x - 36} 350 ${x - 42} 382C${x - 40} 402 ${x + 38} 402 ${x + 38} 380C${x + 30} 340 ${x + 38} 290 ${x + 30} 230Z`} fill="#fbeed6" /><path d={`M${x + 16} 240C${x + 26} 300 ${x + 18} 350 ${x + 26} 388Q${x + 40} 390 ${x + 38} 380C${x + 30} 340 ${x + 38} 290 ${x + 30} 230Z`} fill="#e0c7a2" /><path d={`M${x - 14} 382v14M${x + 8} 382v14`} stroke="#a98862" strokeWidth={5} strokeLinecap="round" /></g>)}
        <path d="M-96 92C-40 130 40 130 92 88L98 116C44 160 -50 160 -104 120Z" fill="#e2674a" /><path d="M-96 92C-40 130 40 130 92 88L93 96C40 140 -46 140 -99 102Z" fill="#f28c6b" />
        <g transform={`translate(-4 146) rotate(${wave(t, 5, 0.1) * 6})`}><circle cy={26} r={25} fill="#f2c14e" /><path d="M-5 10H5V21H16V31H5V42H-5V31H-16V21H-5Z" fill="#fff8e3" /></g>
      </g>
      {/* kepala */}
      <g transform={`translate(1276 470) rotate(${tilt} 0 60)`}>
        <path d="M-150 -110C-160 -230 -60 -276 0 -276C60 -276 160 -230 150 -110C140 30 70 84 0 84C-70 84 -140 30 -150 -110Z" fill="#c1773a" />
        <path d="M60 -266C140 -236 160 -170 150 -110C140 30 70 84 10 84C90 40 120 -90 60 -266Z" fill="#a3602e" />
        <path d="M-26 -274C-34 -190 -50 -120 -92 -40C-90 50 -50 84 0 84C50 84 90 50 92 -40C50 -120 34 -190 26 -274Z" fill="#fdf2dc" />
        <g transform={`rotate(${-ear} -128 -210)`}><path d="M-104 -238C-190 -260 -240 -160 -226 -60C-220 -10 -170 -6 -156 -50C-146 -110 -120 -160 -104 -238Z" fill="#8a4c24" /><path d="M-130 -232C-190 -230 -220 -150 -214 -80" stroke="#a9632f" strokeWidth={14} strokeLinecap="round" fill="none" /></g>
        <g transform={`rotate(${ear} 128 -210)`}><path d="M104 -238C190 -260 240 -160 226 -60C220 -10 170 -6 156 -50C146 -110 120 -160 104 -238Z" fill="#7a421f" /><path d="M150 -226C196 -210 216 -140 210 -84" stroke="#96562a" strokeWidth={12} strokeLinecap="round" fill="none" /></g>
        {[-72, 72].map((x) => <g key={x} transform={`translate(${x} -104)`}><g transform={`scale(1 ${Math.max(0.08, bl)})`}><ellipse rx={23} ry={27} fill="#33201a" /><circle cx={7} cy={-9} r={8} fill="#fff" /><circle cx={-7} cy={9} r={4} fill="#a5714a" /></g><path d="M-22 -48Q0 -62 22 -50" stroke="#8a4c24" strokeWidth={11} strokeLinecap="round" fill="none" /></g>)}
        <path d={`M-28 26C-34 ${70 + ton} 34 ${70 + ton} 28 26Z`} fill="#e8786f" /><path d={`M0 34V${52 + ton * 0.6}`} stroke="#c4574f" strokeWidth={5} strokeLinecap="round" />
        <path d="M-74 6C-50 44 -10 40 0 12C10 40 50 44 74 6" stroke="#5a3526" strokeWidth={9} strokeLinecap="round" fill="none" /><path d="M0 12V-18" stroke="#5a3526" strokeWidth={9} />
        <path d="M-38 -44C-38 -64 38 -64 38 -44C38 -22 14 -6 0 -6C-14 -6 -38 -22 -38 -44Z" fill="#33201a" /><path d="M-20 -48Q-4 -58 10 -52" stroke="#8d766b" strokeWidth={7} strokeLinecap="round" fill="none" />
      </g>
      {/* stetoskop + pembalut di atas meja */}
      <path d="M850 836C890 790 960 800 960 836C960 868 1040 860 1050 828" stroke="#e2674a" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M850 838L826 822M852 838L838 812" stroke="#d9e4df" strokeWidth={8} strokeLinecap="round" /><circle cx={1054} cy={822} r={22} fill="#d9e4df" /><circle cx={1054} cy={819} r={13} fill="#9db3ae" />
      <g transform="translate(1660 806)"><ellipse cx={0} cy={30} rx={58} ry={9} fill="#7fa7a2" /><path d="M-46 -20H40V32H-46Z" fill="#fdf2dc" /><ellipse cx={40} cy={6} rx={14} ry={26} fill="#e4cda9" /><ellipse cx={40} cy={6} rx={5} ry={10} fill="#a98862" /><path d="M-46 32H-90" stroke="#fdf2dc" strokeWidth={10} strokeLinecap="round" /></g>
      {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} transform={`translate(${1000 - u * 60 + wave(t, 2, i / 3) * 12} ${440 - u * 200}) scale(${0.9 * Math.sin(Math.PI * u)})`} d="M0 26C-40 -4 -22 -36 0 -16C22 -36 40 -4 0 26Z" fill="#f28c6b" />; })}
    </svg></AbsoluteFill>
  );
};
