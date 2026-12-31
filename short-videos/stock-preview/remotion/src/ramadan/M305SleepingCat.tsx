import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kucing oren tidur melingkar atas kusyen di ambang tingkap, gaya tanah liat. */
export const M305SleepingCat: React.FC = () => {
  const t = useT(), b = wave(t, 2), br = 1 + b * 0.022, tail = wave(t, 1) * 26, tip = wave(t, 2, 0.1) * 22, ear = Math.max(0, wave(t, 1, 0.1)) ** 14 * 16, r = mulberry32(6);
  const dents = Array.from({length: 46}, () => [r(), r(), 6 + r() * 16]);
  return (
    <AbsoluteFill style={{background: '#f1dcc0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbeed6" /><stop offset="1" stopColor="#e3bf9b" /></linearGradient>
          <radialGradient id="o" cx="0.35" cy="0.25" r="0.85"><stop offset="0" stopColor="#ffbe74" /><stop offset="0.55" stopColor="#f08f3e" /><stop offset="1" stopColor="#b9551f" /></radialGradient>
          <radialGradient id="o2" cx="0.4" cy="0.25" r="0.8"><stop offset="0" stopColor="#ffc885" /><stop offset="0.6" stopColor="#f39a4a" /><stop offset="1" stopColor="#c8642a" /></radialGradient>
          <radialGradient id="cr" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#ecccaa" /></radialGradient>
          <radialGradient id="cu" cx="0.4" cy="0.1" r="1"><stop offset="0" stopColor="#4fb3a6" /><stop offset="0.7" stopColor="#2a8682" /><stop offset="1" stopColor="#175a5e" /></radialGradient>
          <linearGradient id="sill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf3e0" /><stop offset="0.3" stopColor="#e9cfae" /><stop offset="1" stopColor="#c79b74" /></linearGradient>
          <linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b3a78" /><stop offset="1" stopColor="#8f7ab5" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4a2414" stopOpacity="0.55" /><stop offset="1" stopColor="#4a2414" stopOpacity="0" /></radialGradient>
          <radialGradient id="lg"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
          <clipPath id="win"><path d="M1090 780V330C1090 190 1190 110 1330 50C1470 110 1570 190 1570 330V780Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wall)" />
        {dents.map(([x, y, s], i) => <g key={i}><ellipse cx={x * W} cy={y * 780} rx={s * 2.2} ry={s} fill="#c99f78" opacity={0.18} /><ellipse cx={x * W + 3} cy={y * 780 + 4} rx={s * 2} ry={s * 0.8} fill="#fff8ea" opacity={0.35} /></g>)}
        {/* tingkap lengkung */}
        <path d="M1050 800V330C1050 160 1170 80 1330 8C1490 80 1610 160 1610 330V800Z" fill="#d79a68" /><path d="M1056 796V330C1056 166 1174 88 1330 18" stroke="#f9d3a4" strokeWidth={10} fill="none" />
        <g clipPath="url(#win)">
          <rect x={1080} y={40} width={500} height={760} fill="url(#nt)" />
          <g transform="translate(1470 210) scale(0.8)"><path d="M26 -66A72 72 0 1 0 66 30A58 58 0 1 1 26 -66Z" fill="#fff0c4" /></g>
          {Array.from({length: 16}, (_, i) => <circle key={i} cx={1110 + ((i * 137) % 440)} cy={110 + ((i * 83) % 380)} r={3 + (i % 3)} fill="#fff2cf" opacity={0.6 + 0.4 * wave(t, 1 + (i % 3), i * 0.3)} />)}
          <path d="M1080 700Q1200 590 1330 660T1580 620V800H1080Z" fill="#5b4f92" /><path d="M1080 760Q1240 670 1400 740T1580 710V800H1080Z" fill="#443a78" />
        </g>
        {/* tanglung */}
        <g transform={`translate(1330 60) rotate(${wave(t, 1, 0.2) * 4})`}><path d="M0 0V150" stroke="#7d4a2c" strokeWidth={7} /><circle cy={215} r={170 + wave(t, 3) * 6} fill="url(#lg)" /><path d="M-26 150H26L44 184L32 258H-32L-44 184Z" fill="#c8842f" /><path d="M-22 176H-4V248H-16L-28 190ZM22 176H4V248H16L28 190Z" fill="#fff0b0" /><circle cy={146} r={12} fill="#e6a64a" /></g>
        {/* ambang */}
        <rect y={786} width={W} height={300} fill="url(#sill)" /><rect y={786} width={W} height={14} fill="#fffaf0" />
        <path d="M1090 800H1570L1470 1080H760Z" fill="#fff4cf" opacity={0.35} />
        {/* kusyen */}
        <ellipse cx={1210} cy={985} rx={640} ry={60} fill="url(#sh)" />
        <path d="M640 900C600 830 700 796 1210 796C1720 796 1820 830 1780 900C1800 980 1700 1000 1210 1000C720 1000 620 980 640 900Z" fill="url(#cu)" />
        <path d="M648 902C900 940 1520 940 1772 902" stroke="#f4c66a" strokeWidth={11} strokeDasharray="3 20" strokeLinecap="round" fill="none" />
        {[[636, 892], [1784, 892]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={17} fill="#f4c66a" />{[-20, 0, 20].map((a) => <path key={a} d="M-6 8H6L9 74H-9Z" transform={`rotate(${a + wave(t, 2, a) * 4})`} fill="#e2a43f" />)}</g>)}
        {/* badan */}
        <ellipse cx={1230} cy={850} rx={500} ry={44} fill="url(#sh)" />
        <g transform={`translate(1290 850) scale(${1 + b * 0.008} ${br}) translate(-1290 -850)`}>
          <path d="M860 850C850 680 1000 560 1240 552C1500 544 1690 660 1690 800C1690 860 1640 880 1560 880H920C880 880 862 870 860 850Z" fill="url(#o)" />
          {[[1190, 560, 0], [1290, 552, 5], [1390, 562, 12], [1485, 592, 22]].map(([x, y, a], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${a})`} d="M-22 0C-30 60 -20 120 6 160C22 116 26 60 22 2Z" fill="#c8611f" opacity={0.75} />)}
          <path d="M1410 876C1390 760 1480 690 1580 700C1670 712 1700 800 1650 876Z" fill="url(#o2)" /><path d="M1420 800C1430 740 1480 706 1540 702" stroke="#ffdca8" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
          <path d="M1070 604C1130 584 1190 576 1250 574" stroke="#ffe0b0" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} />
        </g>
        {/* ekor tergantung menyapu */}
        <path d={`M1640 846C1740 850 1790 880 1760 940C${1730 + tail * 0.4} 985 ${1640 + tail} 960 ${1590 + tail + tip} ${986 - Math.abs(tip) * 0.5}`} stroke="#b9551f" strokeWidth={62} fill="none" strokeLinecap="round" />
        <path d={`M1640 840C1740 844 1786 876 1756 934C${1726 + tail * 0.4} 978 ${1640 + tail} 953 ${1590 + tail + tip} ${979 - Math.abs(tip) * 0.5}`} stroke="#f39a4a" strokeWidth={46} fill="none" strokeLinecap="round" />
        <path d={`M${1610 + tail + tip * 0.8} ${976 - Math.abs(tip) * 0.4}L${1590 + tail + tip} ${979 - Math.abs(tip) * 0.5}`} stroke="#fff3e0" strokeWidth={46} strokeLinecap="round" />
        {/* kaki depan */}
        <path d="M830 846C830 812 900 800 1080 810L1100 880H870C844 880 830 868 830 846Z" fill="url(#o2)" /><path d="M828 850C826 818 866 810 900 814V882H862C840 882 830 870 828 850Z" fill="url(#cr)" />{[846, 866].map((x) => <path key={x} d={`M${x} 850v22`} stroke="#c69a72" strokeWidth={5} strokeLinecap="round" />)}
        {/* kepala */}
        <g transform={`translate(0 ${-b * 5}) rotate(${b * 0.7} 1000 860)`}>
          <ellipse cx={1010} cy={862} rx={176} ry={26} fill="url(#sh)" />
          <g transform={`rotate(${-ear} 880 660)`}><path d="M846 706C838 640 846 590 866 566C910 580 950 620 962 656Z" fill="url(#o)" /><path d="M868 680C864 640 868 610 878 594C904 606 926 630 934 652Z" fill="#f5a9a0" /></g>
          <path d="M1076 648C1096 604 1132 574 1172 566C1186 600 1184 660 1164 710Z" fill="url(#o)" /><path d="M1098 650C1112 622 1136 602 1158 596C1164 620 1162 656 1152 686Z" fill="#f5a9a0" />
          <path d="M826 768C824 680 900 630 1006 630C1112 630 1190 684 1188 770C1186 846 1110 880 1006 880C902 880 828 846 826 768Z" fill="url(#o2)" />
          <path d="M1006 632L990 700L1006 716L1022 700ZM950 640L948 690L962 700L972 640ZM1062 640L1064 690L1050 700L1040 640Z" fill="#c8611f" opacity={0.8} />
          <path d="M922 822C922 780 960 766 1006 774C1052 766 1092 780 1092 822C1092 862 1050 876 1006 876C962 876 922 862 922 822Z" fill="url(#cr)" />
          <path d="M888 764q34 26 68 2M1058 766q34 24 68 -2" stroke="#6b2d12" strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M986 790Q1006 782 1026 790Q1020 810 1006 814Q992 810 986 790Z" fill="#e8776e" /><path d={`M1006 814V826M1006 826q-20 ${16 + b * 3} -38 2M1006 826q20 ${16 + b * 3} 38 2`} stroke="#6b2d12" strokeWidth={6} fill="none" strokeLinecap="round" />
          {[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${1006 + s * 70} ${812 + i * 13}q${s * 60} ${-14 + i * 12} ${s * 128} ${-10 + i * 20 + b * 3}`} stroke="#fff8ec" strokeWidth={4} fill="none" strokeLinecap="round" />))}
          <circle cx={886} cy={810} r={26} fill="#f2744f" opacity={0.28} /><circle cx={1128} cy={810} r={26} fill="#f2744f" opacity={0.28} />
        </g>
        {/* hembusan nafas */}
        {[0, 0.5].map((q) => { const u = (2 * t + q * 1 + 0.4) % 1; return <circle key={q} cx={800 - u * 130} cy={800 - u * 110} r={10 + u * 20} fill="none" stroke="#fff" strokeWidth={5} opacity={0.7 * Math.sin(u * Math.PI)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
