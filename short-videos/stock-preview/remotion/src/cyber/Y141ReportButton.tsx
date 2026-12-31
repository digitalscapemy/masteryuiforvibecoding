import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Butang besar ditekan; gelombang kejut menghancurkan sampul merah di sekelilingnya. */
const r0 = mulberry32(141);
const M = [[1010, 330, 0.9], [1330, 190, 1.05], [1660, 330, 0.95], [1770, 640, 0.8], [900, 610, 0.75]];
const SH = M.map(() => Array.from({length: 14}, () => ({a: r0() * TAU, d: 90 + r0() * 190, r: r0() * 720 - 360, s: 14 + r0() * 26})));
const CX = 1330, CY = 720;
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

export const Y141ReportButton: React.FC = () => {
  const t = (useT() + 0.2) % 1;
  const T0 = 0.42, press = ss(T0 - 0.05, T0, t) - ss(T0 + 0.08, T0 + 0.2, t), w = (t - T0) / 0.3, dy = press * 62;
  return (
    <AbsoluteFill style={{background: '#e9eef6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".68" cy=".45" r=".85"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#dfe7f3" /><stop offset="1" stopColor="#a9b9d4" /></radialGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfdaea" /><stop offset="1" stopColor="#9fb1cf" /></linearGradient>
          <linearGradient id="bs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b3c1d8" /><stop offset=".3" stopColor="#ffffff" /><stop offset=".65" stopColor="#d5dfed" /><stop offset="1" stopColor="#8497b8" /></linearGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1240a8" /><stop offset=".3" stopColor="#4f8dff" /><stop offset=".65" stopColor="#1f5fe0" /><stop offset="1" stopColor="#0b2c80" /></linearGradient><radialGradient id="bt" cx=".38" cy=".25" r=".8"><stop offset="0" stopColor="#a9c9ff" /><stop offset=".5" stopColor="#3b7bff" /><stop offset="1" stopColor="#1a4fd0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#2a3c62" stopOpacity=".55" /><stop offset="1" stopColor="#2a3c62" stopOpacity="0" /></radialGradient><linearGradient id="rd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff8274" /><stop offset="1" stopColor="#cf2036" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 800C600 770 1300 770 1920 800V1080H0Z" fill="url(#fl)" />
        <ellipse cx={CX + 30} cy={950} rx={560} ry={86} fill="url(#sh)" />
        {/* gelombang */}
        {[0, 0.12, 0.24].map((o, i) => { const u = w - o; return u > 0 && u < 1 ? <g key={i}><ellipse cx={CX} cy={CY} rx={230 + u * 1100} ry={(230 + u * 1100) * 0.62} fill="none" stroke="#3b7bff" strokeWidth={34 * (1 - u)} opacity={(1 - u) * 0.6} /></g> : null; })}
        {/* sampul */}
        {M.map(([x, y, s], i) => {
          const hit = T0 + 0.05 + Math.hypot(x - CX, (y - CY) * 1.5) / 6200, b = ss(hit, hit + 0.18, t), inn = ss(0.0, 0.14, (t - 0.02 - i * 0.025)), fl = wave(t, 2, i * 0.23) * 16;
          const jx = t < hit ? wave(t, 24, i * 0.2) * 5 * ss(hit - 0.16, hit, t) : 0;
          return <g key={i} transform={`translate(${x + jx} ${y + fl})`}>
            {t < hit ? <g transform={`scale(${s * inn}) rotate(${wave(t, 1, i * 0.3) * 8 - 6})`}><rect x={-104} y={-68} width={208} height={136} rx={14} fill="#6d86b4" opacity={0.25} transform="translate(16 26)" /><rect x={-104} y={-68} width={208} height={136} rx={14} fill="url(#rd)" /><path d="M-98 62L-18 0M98 62L18 0" stroke="#a5152c" strokeWidth={5} /><path d="M-103 -60L-12 12Q0 22 12 12L103 -60Q100 -68 90 -68H-90Q-100 -68 -103 -60Z" fill="#ff9486" stroke="#c22539" strokeWidth={5} /><path d="M-20 26l40 34M20 26l-40 34" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>
              : b < 1 && SH[i].map((q, k) => { const e = 1 - (1 - b) ** 2.6; return <path key={k} transform={`translate(${Math.cos(q.a) * q.d * e} ${Math.sin(q.a) * q.d * e + b * b * 130}) rotate(${q.r * e}) scale(${(1 - b) * s * 1.1})`} d={`M${-q.s} ${-q.s * 0.5}L${q.s * 0.7} ${-q.s}L${q.s} ${q.s * 0.5}L${-q.s * 0.3} ${q.s}Z`} fill={k % 3 ? '#e8364a' : '#ff9486'} />; })}</g>;
        })}
        {/* tapak */}
        <path d={`M${CX - 330} 800C${CX - 330} 700 ${CX + 330} 700 ${CX + 330} 800V880C${CX + 330} 990 ${CX - 330} 990 ${CX - 330} 880Z`} fill="url(#bs)" /><ellipse cx={CX} cy={796} rx={330} ry={112} fill="#f7faff" /><ellipse cx={CX} cy={796} rx={270} ry={88} fill="#8da0c2" /><ellipse cx={CX} cy={802} rx={262} ry={82} fill="#4b5f86" />
        <path d={`M${CX - 250} ${690 + dy}C${CX - 250} 640 ${CX + 250} 640 ${CX + 250} ${690 + dy}V${800}C${CX + 250} 880 ${CX - 250} 880 ${CX - 250} 800Z`} fill="url(#bl)" />
        <ellipse cx={CX} cy={690 + dy} rx={250} ry={86} fill="url(#bt)" /><ellipse cx={CX} cy={690 + dy} rx={210} ry={69} fill="none" stroke="#bcd4ff" strokeWidth={5} opacity={0.7} /><path d={`M${CX - 196} ${668 + dy}C${CX - 150} ${626 + dy} ${CX - 60} ${618 + dy} ${CX + 10} ${618 + dy}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.75} />
        {/* ikon perisai mendatar */}
        <g transform={`translate(${CX} ${690 + dy}) scale(1 .36)`}><path d="M0 -118C40 -88 70 -80 104 -78C108 20 66 88 0 122C-66 88 -108 20 -104 -78C-70 -80 -40 -88 0 -118Z" fill="#fff" /><path d="M-46 6L-10 44L52 -34" stroke="#1f5fe0" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        <path d={`M${CX - 270} ${806}A270 84 0 0 0 ${CX + 270} 806`} fill="none" stroke="#f7faff" strokeWidth={13} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={CX - 210 + i * 70} cy={914 - Math.abs(i - 3) ** 2 * 3.4} r={10} fill={w > i * 0.05 && w < 1.2 ? '#35d39a' : '#7f93b8'} />)}
      </svg>
    </AbsoluteFill>
  );
};
