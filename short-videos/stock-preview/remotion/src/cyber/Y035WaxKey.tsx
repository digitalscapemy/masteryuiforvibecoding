import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(19);
const DR = [[-86, 330, 0.0, 1], [-34, 280, 0.34, 1], [22, 350, 0.62, 1], [70, 300, 0.2, 1], [96, 420, 0.8, 1]];
const DUST = Array.from({length: 34}, () => [r() * W, r() * 800, r(), 1 + Math.floor(r() * 2)]);
/** Kunci lilin mencair gaya still life barok: api menari di puncak, titisan mengalir turun, kolam lilin berkilau. */
export const Y035WaxKey: React.FC = () => {
  const t = useT(), f = wave(t, 5) * 0.5 + wave(t, 8, 0.3) * 0.3 + wave(t, 13, 0.1) * 0.2, g = 1 + 0.06 * f, CX = 680, TY = 250;
  const fl = (w: number, h: number, k: number) => `M0 0C${-w} ${-h * 0.12} ${-w * 0.95} ${-h * 0.46} ${-w * 0.28 + f * 12 * k} ${-h * 0.7}Q${f * 20 * k} ${-h * 0.86} ${f * 32 * k} ${-h}Q${w * 0.3 + f * 22 * k} ${-h * 0.76} ${w * 0.52 + f * 8 * k} ${-h * 0.5}C${w * 1.05} ${-h * 0.36} ${w * 0.92} ${-h * 0.08} 0 0Z`;
  return (
    <AbsoluteFill style={{background: '#0d0705'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={CX} cy={260} r={1150}><stop offset="0" stopColor="#7a4a1e" /><stop offset="0.3" stopColor="#3f2411" /><stop offset="0.7" stopColor="#170c07" /><stop offset="1" stopColor="#080403" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.95" /><stop offset="0.2" stopColor="#ffc45c" stopOpacity="0.5" /><stop offset="1" stopColor="#ff8a1e" stopOpacity="0" /></radialGradient>
          <linearGradient id="wx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a8783c" /><stop offset="0.3" stopColor="#fbe6b4" /><stop offset="0.6" stopColor="#e2b86c" /><stop offset="1" stopColor="#7a4d1e" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4d0" stopOpacity="0.95" /><stop offset="0.5" stopColor="#ffdf9a" stopOpacity="0.25" /><stop offset="1" stopColor="#5e3512" stopOpacity="0.5" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b3a1a" /><stop offset="0.3" stopColor="#3a1c0c" /><stop offset="1" stopColor="#120704" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5e3a10" /><stop offset="0.3" stopColor="#f6d486" /><stop offset="0.55" stopColor="#b07a2a" /><stop offset="1" stopColor="#3d2408" /></linearGradient>
          <linearGradient id="fo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a1e" stopOpacity="0.85" /><stop offset="0.6" stopColor="#ffc44d" /><stop offset="1" stopColor="#ffe9b0" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#000" stopOpacity="0.8" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
          <clipPath id="ky"><path d="M560 400A120 120 0 0 1 800 400A120 120 0 0 1 730 508V800H630V508A120 120 0 0 1 560 400Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d="M0 0H420C330 240 300 520 180 860H0Z" fill="#4a1512" opacity={0.75} />{[60, 150, 250, 340].map((x, i) => <path key={x} d={`M${x + 40} 0C${x} 300 ${x - 30} 560 ${x * 0.5} 860`} stroke={i % 2 ? '#8a2f22' : '#260706'} strokeWidth={26} fill="none" opacity={0.5} />)}
        <circle cx={CX} cy={TY - 60} r={640 * g} fill="url(#gl)" opacity={0.55} />
        <rect y={850} width={W} height={230} fill="url(#tb)" /><rect y={850} width={W} height={7} fill="#d08a4a" opacity={0.6} />{[900, 960, 1030].map((y) => <path key={y} d={`M0 ${y}Q700 ${y + 14} ${W} ${y - 6}`} stroke="#1a0a04" strokeWidth={4} fill="none" opacity={0.7} />)}
        <ellipse cx={CX} cy={886} rx={620} ry={46} fill="url(#gl)" opacity={0.4 * g} />
        {/* pinggan loyang */}
        <ellipse cx={CX + 30} cy={920} rx={390} ry={44} fill="url(#sh)" /><path d={`M${CX - 330} 850C${CX - 300} 930 ${CX + 300} 930 ${CX + 330} 850Z`} fill="url(#br)" /><ellipse cx={CX} cy={850} rx={330} ry={48} fill="url(#br)" /><ellipse cx={CX} cy={852} rx={300} ry={38} fill="#5e3a10" />
        <path d={`M${CX + 318} 850C${CX + 420} 820 ${CX + 440} 900 ${CX + 330} 890`} fill="none" stroke="url(#br)" strokeWidth={22} />
        {/* kolam lilin */}
        <path d={`M${CX - 210} 850C${CX - 230} 820 ${CX - 120} 816 ${CX - 60} 824C${CX} 806 ${CX + 90} 812 ${CX + 130} 826C${CX + 220} 822 ${CX + 250} 850 ${CX + 200} 866C${CX + 90} 886 ${CX - 110} 884 ${CX - 210} 850Z`} fill="#e2b86c" /><path d={`M${CX - 180} 846C${CX - 150} 828 ${CX - 90} 830 ${CX - 60} 836C${CX + 20} 822 ${CX + 90} 828 ${CX + 170} 840`} stroke="#fff4d0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />
        {/* kunci lilin */}
        <path d={`M560 400A120 120 0 0 1 612 300C640 272 660 ${268 + 4 * f} 690 274C730 276 760 300 780 330A120 120 0 0 1 730 508V830C716 846 644 846 630 830V508A120 120 0 0 1 560 400ZM${CX} 348A52 52 0 1 0 ${CX + 0.1} 348Z`} fillRule="evenodd" fill="url(#wx)" />
        <path d="M730 640H838Q850 640 850 654V690H800V724H846V764Q846 778 832 778H730Z" fill="url(#wx)" /><path d="M730 646H836" stroke="#fff4d0" strokeWidth={6} opacity={0.7} />
        <path d={`M560 400A120 120 0 0 1 612 300C640 272 660 268 690 274C730 276 760 300 780 330A120 120 0 0 1 730 508V830C716 846 644 846 630 830V508A120 120 0 0 1 560 400ZM${CX} 348A52 52 0 1 0 ${CX + 0.1} 348Z`} fillRule="evenodd" fill="url(#wt)" opacity={0.75 + 0.1 * f} />
        <path d={`M${CX} 344A56 56 0 1 1 ${CX - 0.1} 344Z`} fill="none" stroke="#7a4d1e" strokeWidth={6} opacity={0.6} />
        {/* lelehan tetap */}
        {[[582, 350, 150], [640, 520, 190], [772, 372, 96], [716, 560, 230], [600, 300, 70], [836, 700, 60]].map(([x, y, l], i) => <g key={i}><path d={`M${x - 13} ${y}C${x - 12} ${y + l * 0.5} ${x - 16} ${y + l - 20} ${x - 15} ${y + l}A15 17 0 0 0 ${x + 15} ${y + l}C${x + 15} ${y + l - 20} ${x + 11} ${y + l * 0.5} ${x + 13} ${y}Z`} fill="#edc885" /><path d={`M${x - 5} ${y + 10}V${y + l}`} stroke="#fff6dc" strokeWidth={5} strokeLinecap="round" opacity={0.85} /></g>)}
        {/* titisan bergerak */}
        {DR.map(([dx, y0, p, k], i) => { const u = (p + t * k) % 1, x = CX + dx * (i === 4 ? 0.6 : 0.62), y = y0 + (u ** 1.5) * (842 - y0), s = Math.min(1, u * 9, (1 - u) * 10); return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -44C8 -22 15 -10 15 4A15 16 0 0 1 -15 4C-15 -10 -8 -22 0 -44Z" fill="#ffe5ac" /><ellipse cx={-5} cy={2} rx={4} ry={7} fill="#fff" /></g>; })}
        {DR.map(([dx, , p, k], i) => { const u = ((p + t * k + 0.03) % 1); return u < 0.12 && <ellipse key={i} cx={CX + dx * 0.62} cy={846} rx={20 + u * 420} ry={4 + u * 60} fill="none" stroke="#fff4d0" strokeWidth={4 * (1 - u / 0.12)} opacity={1 - u / 0.12} />; })}
        {/* sumbu + api */}
        <path d={`M${CX} 276Q${CX - 6} 250 ${CX + 4} 226`} stroke="#1a0d06" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={CX + 4} cy={228} r={6} fill="#ff6a2a" />
        <circle cx={CX + 4} cy={170} r={260 * g} fill="url(#gl)" /><g transform={`translate(${CX + 4} 250)`}><path d={fl(48 * g, 190 * g, 1)} fill="url(#fo)" /><path d={fl(28 * g, 118 * g, 0.7)} fill="#fff6d8" /><path d={fl(16, 40, 0.3)} fill="#6fa0ff" opacity={0.55} /></g>
        {/* tengkuk botol dakwat dan bulu pena jauh: siluet */}
        <g transform="translate(1210 850)"><path d="M-70 0V-70Q-70 -96 -40 -98V-122H40V-98Q70 -96 70 -70V0Z" fill="#2a1a24" /><path d="M-62 -4V-68Q-62 -88 -36 -90" stroke="#ffc97a" strokeWidth={6} fill="none" opacity={0.75} strokeLinecap="round" /><rect x={-46} y={-136} width={92} height={18} rx={6} fill="url(#br)" /><g transform={`rotate(${16 + wave(t, 1) * 1.2} 0 -120)`}><path d="M-4 -120C-10 -260 20 -420 70 -520C96 -420 70 -250 6 -120Z" fill="#a89276" /><path d="M-4 -120C-10 -260 20 -420 70 -520C40 -400 20 -260 2 -120Z" fill="#f0d9ae" opacity={0.7} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${8 + i * 9} ${-200 - i * 50}l${30 - i * 2} -34`} stroke="#4a3622" strokeWidth={3} />)}</g></g>
        {DUST.map(([x, y, p, k], i) => <circle key={i} cx={x + wave(t, k, p) * 20} cy={y + wave(t, 1, p * 3) * 16} r={2} fill="#ffd79a" opacity={0.3 + 0.28 * Math.sin(TAU * (k * t + p * 5))} />)}
      </svg>
    </AbsoluteFill>
  );
};
