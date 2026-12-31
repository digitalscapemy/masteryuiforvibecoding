import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const CX = 720, CY = 580;
/** Rantai mengikut garis p0->p1 dengan lendutan; mata rantai berselang seli muka/tepi. */
const Chain: React.FC<{a: number[]; b: number[]; sag: number; sh?: boolean}> = ({a, b, sag, sh}) => {
  const n = 15; return <g>{Array.from({length: n}, (_, i) => { const u = (i + 0.5) / n, f = (q: number) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + sag * 4 * q * (1 - q)], [x, y] = f(u), [x2, y2] = f(u + 0.01), an = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI; return <g key={i} transform={`translate(${x} ${y}) rotate(${an})`}>{sh ? <rect x={-36} y={-20} width={72} height={40} rx={20} fill="#4a2a6b" opacity={0.28} transform="translate(8 16)" /> : i % 2 ? <><rect x={-34} y={-10} width={68} height={20} rx={10} fill="#8d6b1f" /><rect x={-34} y={-11} width={68} height={17} rx={8.5} fill="#ffc83d" /><rect x={-24} y={-8} width={40} height={5} rx={2.5} fill="#fff3c0" /></> : <><rect x={-33} y={-17} width={66} height={36} rx={18} fill="none" stroke="#8d6b1f" strokeWidth={15} /><rect x={-33} y={-19} width={66} height={36} rx={18} fill="none" stroke="#ffc83d" strokeWidth={13} /><path d="M-20 -23H14" stroke="#fff3c0" strokeWidth={5} strokeLinecap="round" /></>}</g>; })}</g>;
};
/** Folder tanah liat dibelit rantai emas: rantai mengetat dua kali, folder terhimpit dan bergetar, mangga berayun. */
export const Y055ChainedFolder: React.FC = () => {
  const t = useT(), sq = pulse(t, 0.24, 0.05) + pulse(t, 0.74, 0.05), sk = wave(t, 30) * sq * 5, br = wave(t, 2) * 0.012, sag = 44 - 58 * sq, sx = 1 - 0.07 * sq + br, sy = 1 + 0.05 * sq - br;
  return (
    <AbsoluteFill style={{background: '#d9c6ff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8dbff" /><stop offset="1" stopColor="#c3a6f5" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b592ef" /><stop offset="1" stopColor="#9a74dc" /></linearGradient>
          <linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f8ff0" /><stop offset="1" stopColor="#2462bd" /></linearGradient>
          <linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9ccdff" /><stop offset="0.4" stopColor="#5aa6fb" /><stop offset="1" stopColor="#2f75d6" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4a2a6b" stopOpacity="0.55" /><stop offset="1" stopColor="#4a2a6b" stopOpacity="0" /></radialGradient>
          <linearGradient id="lk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9db0" /><stop offset="0.45" stopColor="#f2516f" /><stop offset="1" stopColor="#ad2347" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 850C500 826 1300 830 1920 854V1080H0Z" fill="url(#fl)" />
        {[[1500, 250, 84, '#ffe08a'], [1720, 480, 54, '#9ff0d0'], [1400, 610, 40, '#ffb3c6'], [160, 220, 58, '#ffb3c6']].map(([x, y, q, c], i) => <g key={i} transform={`translate(${x} ${(y as number) + wave(t, 1, i * 0.27) * 18})`}><circle r={q as number} fill={c as string} /><ellipse cx={-(q as number) * 0.3} cy={-(q as number) * 0.4} rx={(q as number) * 0.3} ry={(q as number) * 0.18} fill="#fff" opacity={0.7} transform="rotate(-30)" /></g>)}
        {[1360, 1560, 1740].map((x, i) => <g key={x} transform={`translate(${x} 880) scale(${0.62 - i * 0.07}) rotate(${wave(t, 2, i * 0.2) * 1.5})`}><ellipse cx={0} cy={6} rx={170} ry={20} fill="url(#sh)" /><path d="M-130 -190H-40L-14 -162H120Q140 -162 140 -142V-14Q140 6 120 6H-120Q-140 6 -140 -14V-180Q-140 -190 -130 -190Z" fill="url(#bk)" /><rect x={-140} y={-140} width={280} height={146} rx={22} fill="url(#fr)" /></g>)}
        <ellipse cx={CX} cy={866} rx={520} ry={52} fill="url(#sh)" />
        <g transform={`translate(${CX + sk} 862) scale(${sx} ${sy}) translate(${-CX} -862)`}>
          <path d={`M${CX - 380} 310Q${CX - 380} 270 ${CX - 340} 270H${CX - 130}Q${CX - 104} 270 ${CX - 88} 292L${CX - 60} 330H${CX + 330}Q${CX + 380} 330 ${CX + 380} 380V820Q${CX + 380} 862 ${CX + 338} 862H${CX - 338}Q${CX - 380} 862 ${CX - 380} 820Z`} fill="url(#bk)" />
          <rect x={CX - 330} y={318 - 14 * sq} width={620} height={200} rx={16} fill="#fff" transform={`rotate(-1.5 ${CX} 420)`} /><rect x={CX - 310} y={340 - 8 * sq} width={620} height={200} rx={16} fill="#f0e8ff" />
          <rect x={CX - 400} y={400} width={800} height={462} rx={54} fill="#1e53a6" transform="translate(0 6)" /><rect x={CX - 400} y={398} width={800} height={460} rx={54} fill="url(#fr)" /><path d={`M${CX - 356} 450Q${CX - 350} 428 ${CX - 320} 426H${CX + 180}`} stroke="#e4f3ff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.85} />
          {[[-260, 780, 20], [200, 500, -14], [290, 740, 40], [-300, 560, 70], [60, 800, 10]].map(([x, y, a], i) => <path key={i} d="M-20 0Q0 9 20 0" stroke="#2462bd" strokeWidth={5} fill="none" opacity={0.35} strokeLinecap="round" transform={`translate(${CX + x} ${y}) rotate(${a})`} />)}
        </g>
        {/* rantai: berpangkal di tepi folder */}
        {[true, false].map((sh) => <g key={String(sh)} transform={`translate(${sk} 0)`}><Chain sh={sh} a={[CX - 420 * sx, CY - 150]} b={[CX + 420 * sx, CY + 190]} sag={sag} /><Chain sh={sh} a={[CX - 420 * sx, CY + 190]} b={[CX + 420 * sx, CY - 150]} sag={sag} /></g>)}
        <g transform={`translate(${CX + sk} ${CY + 20 + sag}) rotate(${wave(t, 3) * 4 + wave(t, 30, 0.2) * sq * 5})`}><path d="M-52 40V-14A52 52 0 0 1 52 -14V40" fill="none" stroke="#6f7d95" strokeWidth={38} /><path d="M-54 40V-16A52 52 0 0 1 50 -16V40" fill="none" stroke="#d5deec" strokeWidth={27} /><path d="M-62 10V-20A58 58 0 0 1 0 -74" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><rect x={-104} y={26} width={208} height={172} rx={46} fill="#7d1433" transform="translate(6 14)" /><rect x={-104} y={24} width={208} height={168} rx={46} fill="url(#lk)" /><path d="M-76 62Q-72 44 -50 44H20" stroke="#ffd9e0" strokeWidth={13} strokeLinecap="round" fill="none" /><circle cy={96} r={22} fill="#5e0d28" /><path d="M-9 100L-15 150H15L9 100Z" fill="#5e0d28" stroke="#5e0d28" strokeWidth={8} strokeLinejoin="round" /></g>
        {sq > 0.1 && [-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M${CX + s * (450 + k * 6)} ${480 + k * 90}l${s * 54 * sq} ${(k - 1) * 24}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={sq} />))}
      </svg>
    </AbsoluteFill>
  );
};
