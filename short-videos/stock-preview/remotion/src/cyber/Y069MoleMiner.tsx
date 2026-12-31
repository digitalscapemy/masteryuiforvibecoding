import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(169), IN = '#22103f', FY = 850;
const CR = Array.from({length: 16}, () => ({x: r(), s: 0.6 + r() * 0.7, p: r(), a: (r() - 0.5) * 40}));
const COL = [['#ffb347', '#ff7a3c', '#ffe3a0'], ['#ff7ac8', '#c93f9a', '#ffc9ea'], ['#7adfff', '#3a93e0', '#d6f6ff']];
const Cry: React.FC<{x: number; y: number; s: number; a: number; c: number; g: number}> = ({x, y, s, a, c, g}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round"><circle cy={-60} r={110} fill={COL[c][0]} opacity={0.12 + 0.14 * g} /><path d="M-30 10L-36 -80L0 -130L36 -80L30 10Z" fill={COL[c][0]} stroke={IN} strokeWidth={8} /><path d="M0 -130L36 -80L30 10H4Z" fill={COL[c][1]} /><path d="M-36 -80L0 -130L4 -70L-14 -40Z" fill={COL[c][2]} /></g>;
/** Tikus tanah melombong kuasa komputer: beliung menghentam hablur dalam gua litar, troli penuh bergerak di landasan. */
export const Y069MoleMiner: React.FC = () => {
  const t = useT(), K = 6, u = (t * K) % 1, sw = u < 0.55 ? -78 * Math.sin((u / 0.55) * Math.PI * 0.5) ** 1.2 : u < 0.68 ? -78 + 118 * ((u - 0.55) / 0.13) ** 2 : 40 * (1 - (u - 0.68) / 0.32), hit = u > 0.68 ? Math.exp(-(u - 0.68) * 16) : 0, lean = sw * 0.12;
  const cart = (((t * 2) % 1) * 2700 - 400);
  return (
    <AbsoluteFill style={{background: '#2b1552'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.55" r="0.75"><stop offset="0" stopColor="#7a4ac0" /><stop offset="0.6" stopColor="#4a2688" /><stop offset="1" stopColor="#22103f" /></radialGradient><radialGradient id="lp"><stop offset="0" stopColor="#fff2b0" stopOpacity="0.85" /><stop offset="1" stopColor="#ffc24a" stopOpacity="0" /></radialGradient><linearGradient id="bm" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="420" y2="0"><stop offset="0" stopColor="#fff6c0" stopOpacity="0.75" /><stop offset="1" stopColor="#fff6c0" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* dinding litar */}
        {Array.from({length: 12}, (_, i) => { const y = 190 + i * 54, x = (i * 397) % 1300; return <g key={i} fill="none" stroke="#a884e8" strokeWidth={7} opacity={0.32}><path d={`M${x} ${y}h180l40 ${i % 2 ? 40 : -40}h220`} strokeLinejoin="round" /><circle cx={x + 452} cy={y + (i % 2 ? 40 : -40)} r={11} /><path d={`M${x} ${y}h180l40 ${i % 2 ? 40 : -40}h220`} stroke="#ffd27a" strokeDasharray="40 440" strokeDashoffset={-t * 480 * (1 + (i % 2)) - i * 60} strokeLinecap="round" /></g>; })}
        <path d="M0 0H1920V210C1840 250 1780 180 1690 220C1600 270 1540 170 1440 190C1330 220 1290 120 1180 140C1060 170 1010 100 900 130C790 160 720 90 610 150C520 200 440 150 350 210C250 270 180 190 90 250C50 270 20 250 0 270Z" fill={IN} /><path d="M0 270C20 250 50 270 90 250C180 190 250 270 350 210C440 150 520 200 610 150C720 90 790 160 900 130C1010 100 1060 170 1180 140C1290 120 1330 220 1440 190C1540 170 1600 270 1690 220C1780 180 1840 250 1920 210" fill="none" stroke="#8a5fd0" strokeWidth={9} />
        {/* tiang kayu */}
        {[250, 1660].map((x) => <g key={x} stroke={IN} strokeWidth={9} strokeLinejoin="round"><rect x={x - 26} y={200} width={52} height={660} fill="#a8683a" /><rect x={x - 26} y={200} width={18} height={660} fill="#d9965a" stroke="none" /><path d={x < 900 ? `M${x + 20} 360l100 -130h42l-124 160Z` : `M${x - 20} 360l-100 -130h-42l124 160Z`} fill="#a8683a" /></g>)}<rect x={190} y={180} width={1540} height={50} rx={8} fill="#c98048" stroke={IN} strokeWidth={9} />
        {[620, 1300].map((x, i) => <g key={x} transform={`rotate(${wave(t, 2, i * 0.3) * 5} ${x} 230)`}><path d={`M${x} 230V300`} stroke={IN} strokeWidth={8} /><circle cx={x} cy={340} r={210} fill="url(#lp)" opacity={0.55 + 0.05 * wave(t, 7, i * 0.4)} /><rect x={x - 26} y={300} width={52} height={64} rx={12} fill="#ffe08a" stroke={IN} strokeWidth={8} /><rect x={x - 32} y={292} width={64} height={16} rx={6} fill="#8a5fd0" stroke={IN} strokeWidth={6} /></g>)}
        {/* longgok hablur belakang */}
        {CR.map((c, i) => <Cry key={i} x={i < 8 ? 330 + c.x * 420 : 1370 + c.x * 250} y={FY + 6} s={c.s * 0.8} a={c.a} c={i % 3} g={wave(t, 2, c.p)} />)}
        {/* hablur sasaran */}
        <g transform={`translate(${hit * 6 * wave(t, 60)} 0)`}><Cry x={1180} y={FY + 10} s={2} a={8} c={0} g={hit * 3} /><Cry x={1290} y={FY + 14} s={1.3} a={26} c={1} g={hit} /><path d="M1150 720l26 34l-10 40l24 30" stroke="#fff6d6" strokeWidth={7} fill="none" opacity={0.4 + 0.6 * hit} strokeLinejoin="round" /></g>
        <path d={`M0 ${FY}C300 ${FY - 16} 700 ${FY + 10} 1000 ${FY}S1700 ${FY - 10} 1920 ${FY}V1080H0Z`} fill="#3a1f6b" stroke={IN} strokeWidth={9} />
        {/* tikus tanah */}
        <g transform={`translate(900 ${FY + 4}) rotate(${lean} 0 0)`} strokeLinejoin="round">
          <path d="M214 -250L640 -150L640 -420Z" fill="url(#bm)" opacity={0.55} transform="translate(-60 -60)" />
          <path d="M-150 -30Q-196 -60 -216 -30" stroke={IN} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-150 -30Q-196 -60 -216 -30" stroke="#ff9fb0" strokeWidth={11} fill="none" strokeLinecap="round" />
          <path d="M-150 0C-176 -140 -110 -280 10 -284C120 -286 176 -190 160 -96C154 -40 140 0 130 0Z" fill="#6b5a86" stroke={IN} strokeWidth={12} /><path d="M-60 0C-80 -90 -30 -160 40 -160C100 -150 110 -60 96 0Z" fill="#b9a8d6" />
          <ellipse cx={-70} cy={-4} rx={56} ry={22} fill="#ff9fb0" stroke={IN} strokeWidth={10} /><ellipse cx={80} cy={-4} rx={56} ry={22} fill="#ff9fb0" stroke={IN} strokeWidth={10} />
          <path d="M90 -230C150 -240 210 -214 222 -186C200 -160 130 -160 90 -176Z" fill="#8a78a8" stroke={IN} strokeWidth={10} /><ellipse cx={224} cy={-190} rx={20} ry={17} fill="#ff7a96" stroke={IN} strokeWidth={8} /><path d="M150 -166V-140H178V-164" fill="#fff" stroke={IN} strokeWidth={7} />
          <circle cx={84} cy={-218} r={27} fill="#1a0c2e" stroke={IN} strokeWidth={8} /><circle cx={84} cy={-218} r={18} fill="#ff4a5a" opacity={0.85} /><circle cx={77} cy={-226} r={6} fill="#fff" /><path d="M-40 -230H60" stroke={IN} strokeWidth={11} />
          <path d="M-76 -262C-70 -350 110 -360 126 -258Z" fill="#ffc83d" stroke={IN} strokeWidth={12} /><path d="M-96 -262H158" stroke={IN} strokeWidth={26} strokeLinecap="round" /><path d="M-94 -262H156" stroke="#ffdf7a" strokeWidth={12} strokeLinecap="round" /><circle cx={104} cy={-296} r={23} fill="#fff6c0" stroke={IN} strokeWidth={8} />
          {/* beliung */}
          <g transform={`translate(60 -130) rotate(${sw})`}><rect x={-10} y={-20} width={250} height={24} rx={11} fill="#c98048" stroke={IN} strokeWidth={9} /><path d="M206 -110C250 -60 256 40 214 96C240 40 234 -50 200 -84Z" fill="#d6deee" stroke={IN} strokeWidth={11} transform="translate(4 -4)" /><circle cx={40} cy={-8} r={30} fill="#ff9fb0" stroke={IN} strokeWidth={10} /><path d="M-60 6Q-10 36 34 4" stroke={IN} strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M-60 6Q-10 36 26 6" stroke="#6b5a86" strokeWidth={26} fill="none" strokeLinecap="round" /></g>
        </g>
        {hit > 0.03 && Array.from({length: 12}, (_, i) => { const v = Math.min(1, (u - 0.68) / 0.32), a = -Math.PI * (0.1 + (i / 11) * 0.95), q = 90 + 190 * v; return <path key={i} d="M0 -13L9 0L0 13L-9 0Z" fill={COL[0][i % 3]} stroke={IN} strokeWidth={3} transform={`translate(${1140 + Math.cos(a) * q} ${690 + Math.sin(a) * q + 190 * v * v}) rotate(${v * 300}) scale(${1.5 * (1 - v)})`} />; })}
        {/* landasan + troli */}
        <path d="M0 1010H1920" stroke={IN} strokeWidth={26} /><path d="M0 1006H1920" stroke="#b9c3da" strokeWidth={12} />{Array.from({length: 20}, (_, i) => <rect key={i} x={i * 100 + 10} y={1020} width={52} height={26} rx={5} fill="#a8683a" stroke={IN} strokeWidth={7} />)}
        <g transform={`translate(${cart} ${1000 + Math.abs(wave(t, 24)) * -5})`} strokeLinejoin="round">{[-90, -34, 26, 84].map((x, i) => <Cry key={x} x={x} y={-150} s={0.72} a={(i - 1.5) * 14} c={(i + 1) % 3} g={wave(t, 3, i * 0.2)} />)}<path d="M-150 -170H150L116 -46H-116Z" fill="#8494b8" stroke={IN} strokeWidth={12} /><path d="M70 -166H144L112 -50H52Z" fill="#5e6c90" /><path d="M-156 -170H156" stroke={IN} strokeWidth={26} strokeLinecap="round" /><path d="M-154 -170H154" stroke="#c6d0e6" strokeWidth={11} strokeLinecap="round" />{[-70, 70].map((x) => <g key={x} transform={`translate(${x} -28) rotate(${t * 360 * 24})`}><circle r={31} fill="#3a4666" stroke={IN} strokeWidth={10} /><path d="M-20 0H20M0 -20V20" stroke="#c6d0e6" strokeWidth={7} /></g>)}</g>
        {Array.from({length: 22}, (_, i) => { const v = (i * 0.083 + t) % 1; return <circle key={i} cx={(i * 211) % 1920} cy={820 - v * 560} r={3 + (i % 3)} fill="#ffd9a0" opacity={0.6 * Math.sin(Math.PI * v)} />; })}<circle r={0} strokeWidth={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
