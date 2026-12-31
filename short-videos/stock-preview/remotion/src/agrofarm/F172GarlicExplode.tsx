import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pandangan terurai bawang putih: kulit, ulas, batang dan akar terpisah sepanjang garis panduan lalu bercantum. */
const CX = 1230, CY = 580;
const CLOVE = 'M0 -210C26 -150 104 -86 104 32C104 120 60 176 0 184C-60 176 -104 120 -104 32C-104 -86 -26 -150 0 -210Z';
const Clove: React.FC<{f?: string; peel?: number}> = ({f = 'url(#cl)', peel = 0}) => (
  <g>
    <path d={CLOVE} fill={f} /><path d="M26 -146C70 -90 92 -40 88 40C84 110 56 156 14 176C66 176 104 120 104 32C104 -60 60 -110 26 -146Z" fill="#c79bc9" opacity={0.5} />
    <path d="M-62 -40C-84 10 -82 70 -54 122" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.95} /><path d="M-8 -170C-30 -90 -34 60 -6 170M22 -140C44 -60 50 60 26 160" stroke="#d9b3d6" strokeWidth={3.4} fill="none" opacity={0.8} />
    <path d="M-40 168C-20 150 20 150 40 168C30 186 -30 186 -40 168Z" fill="#d8bd8e" />
    {peel ? <g transform={`rotate(${peel * 34} 0 180)`} opacity={0.92}><path d="M0 -226C34 -150 118 -90 118 36C118 130 66 190 4 196C44 120 52 -60 0 -226Z" fill="url(#sk)" /><path d="M20 -150C70 -60 84 60 40 176M12 -180C96 -80 112 50 70 160" stroke="#b27fb6" strokeWidth={3} fill="none" opacity={0.7} /></g> : null}
  </g>
);
const HALF = 'M0 -330C-10 -262 -20 -214 -60 -178C-190 -118 -262 -30 -258 80C-252 190 -130 250 0 252C-60 160 -70 -80 0 -330Z';

export const F172GarlicExplode: React.FC = () => {
  const t = useT(), c = 0.5 + 0.5 * Math.cos(TAU * t), e = c * c * (3 - 2 * c), fl = wave(t, 2) * 8 * e;
  const P: [number, number, number, number][] = [[-300, -40, -26, 0.94], [300, -40, 26, 0.94], [-158, 30, -13, 1.02], [158, 30, 13, 1.02], [0, 60, 0, 1.08]];
  const base: [number, number][] = [[-128, 40], [128, 40], [-76, 52], [76, 52], [0, 62]];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.64" cy="0.46" r="0.85"><stop offset="0" stopColor="#f5effb" /><stop offset="0.5" stopColor="#dccfec" /><stop offset="1" stopColor="#b3a0d0" /></radialGradient>
          <radialGradient id="cl" gradientUnits="userSpaceOnUse" cx="-36" cy="-10" r="230"><stop offset="0" stopColor="#fffdf6" /><stop offset="0.55" stopColor="#fbefe0" /><stop offset="1" stopColor="#dcbdd2" /></radialGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#fdf6fb" /><stop offset="0.5" stopColor="#e6c9e2" /><stop offset="1" stopColor="#b888bd" /></linearGradient>
          <linearGradient id="st" x1="0" x2="1"><stop offset="0" stopColor="#f3e7cb" /><stop offset="0.6" stopColor="#d6bd8f" /><stop offset="1" stopColor="#a5875a" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4c3570" stopOpacity="0.55" /><stop offset="1" stopColor="#4c3570" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g fill="none" stroke="#fff" opacity={0.75}>{[250, 360, 470, 580].map((r, i) => <circle key={r} cx={CX} cy={CY - 20} r={r + e * 26 + wave(t, 1, i * 0.2) * 5} strokeWidth={i % 2 ? 2 : 3.4} strokeDasharray={i % 2 ? '4 14' : ''} opacity={0.7 - i * 0.12} />)}</g>
        <ellipse cx={CX} cy={1010} rx={330 + e * 190} ry={40} fill="url(#sh)" />
        <g transform={`translate(${CX} ${CY}) scale(0.95)`}>
          <g stroke="#6b4d92" strokeWidth={3} strokeDasharray="10 11" opacity={e * 0.85} strokeDashoffset={-t * 84}>
            <path d={`M0 -470V420M${-560 * e - 60} 10H${560 * e + 60}`} />{[-1, 1].map((d) => <path key={d} d={`M0 100L${d * 470 * e} ${-40 * e}M0 -60L${d * 330 * e} ${-330 * e}`} />)}
          </g>
          {/* batang tengah */}
          <g transform={`translate(0 ${-150 * e + fl})`}><path d="M-26 -120C-30 -240 -44 -300 -36 -352L-10 -338L10 -360L34 -340C40 -300 30 -240 26 -120C24 -20 40 60 30 120H-30C-40 60 -24 -20 -26 -120Z" fill="url(#st)" /><path d="M-8 -330C-14 -220 -6 -60 -10 110M14 -330C10 -220 16 -60 12 110" stroke="#9d8154" strokeWidth={3.5} fill="none" opacity={0.7} /></g>
          {/* kulit belakang */}
          {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) translate(${-e * 330} ${-e * 66 - fl}) rotate(${-e * 24})`}><path d={HALF} fill="url(#sk)" /><path d="M-8 -290C-60 -150 -200 -90 -214 70C-206 150 -120 206 -40 230M-6 -250C-60 -120 -140 -60 -150 80C-144 150 -90 190 -36 214M-10 -200C-50 -90 -84 -20 -88 90C-84 140 -60 170 -30 196" stroke="#a877ae" strokeWidth={3.6} fill="none" opacity={0.65} /><path d="M-216 10C-228 60 -218 110 -186 146" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.8} /></g>)}
          {/* ulas */}
          {P.map(([x, y, r, s], i) => { const [bx, by] = base[i], k = e; return (
            <g key={i} transform={`translate(${bx + (x - bx) * k + x * 0.34 * k} ${by + (y - by) * k + wave(t, 2, i * 0.19) * 9 * k + (i === 4 ? 40 * k : 0)}) rotate(${(r * 0.8) * (0.55 + 0.6 * k)}) scale(${s * 0.9})`}>
              <path d={CLOVE} fill="#5a3f80" opacity={0.2 + 0.1 * k} transform="translate(14 18)" /><Clove peel={i === 1 || i === 2 ? k : 0} />
            </g>
          ); })}
          {/* plat akar */}
          <g transform={`translate(0 ${238 + 150 * e - fl})`}>
            {Array.from({length: 19}, (_, i) => { const x = (i - 9) * 8; return <path key={i} d={`M${x * 0.8} 6C${x * 1.1} 30 ${x * 1.6 + wave(t, 2, i * 0.11) * 5} 44 ${x * 1.9 + wave(t, 2, i * 0.11) * 8} ${66 - Math.abs(i - 9) * 2.6}`} stroke={i % 2 ? '#b79a68' : '#dcc79c'} strokeWidth={5} strokeLinecap="round" fill="none" />; })}
            <ellipse rx={84} ry={20} fill="#cdb181" /><ellipse cy={-5} rx={74} ry={13} fill="#efe0be" />
          </g>
          {/* kulit depan nipis */}
          <g opacity={1 - e * 0.15} transform={`translate(${-e * 150} ${250 * e}) rotate(${-e * 58}) scale(${1 - 0.38 * e})`}><path d="M0 -300C-20 -190 -70 -160 -104 -90C-140 20 -120 170 0 250C60 200 40 40 0 -300Z" fill="url(#sk)" opacity={0.75} /><path d="M-6 -260C-40 -120 -80 -60 -76 60C-70 140 -40 200 0 236" stroke="#a877ae" strokeWidth={3} fill="none" opacity={0.6} /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
