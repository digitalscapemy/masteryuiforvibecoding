import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Peta kontur topografi teres padi: air turun dari teres atas ke bawah sebagai denyut cahaya, aliran bergerak sepanjang garisan. */
const N = 17;
const nz = (th: number, l: number) => 0.13 * Math.sin(2 * th + l * 0.16 + 0.6) + 0.1 * Math.sin(3 * th - l * 0.21 + 2) + 0.055 * Math.sin(5 * th + l * 0.3) + 0.03 * Math.sin(8 * th - l * 0.36 + 1);
const curve = (l: number, cx: number, cy: number, r0: number, dr: number, ex: number, sd: number) => { const o: [number, number][] = []; for (let i = 0; i < 220; i++) { const th = (i / 220) * TAU, r = (r0 + l * dr) * (1 + nz(th + sd, l) * (0.55 + l * 0.03)); o.push([cx + l * 7 + r * ex * Math.cos(th), cy + l * 5 + r * Math.sin(th)]); } return o; };
const str = (p: [number, number][]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const A = Array.from({length: N}, (_, i) => curve(i, 560, 480, 46, 52, 1.35, 0));
const Bq = Array.from({length: 7}, (_, i) => curve(i, 1660, 900, 22, 38, 1.25, 2.2));
const PADI = (() => { const r = mulberry32(52), o: {x: number; y: number; s: number; l: number; p: number}[] = []; for (let l = 1; l < N - 1; l++) { if (l % 3 === 0) continue; const n = 14 + l * 8; for (let i = 0; i < n; i++) { const k = Math.floor((i / n) * 220 + r() * 4) % 220, a = A[l][k], b = A[l + 1][k], q = 0.3 + r() * 0.4; const x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q; if (x > -20 && x < W + 20 && y > -20 && y < H + 20) o.push({x, y, s: 0.75 + r() * 0.4, l, p: r()}); } } return o; })();
const TREE = [[1330, 250, 1], [1400, 300, 0.8], [1290, 320, 0.7], [1500, 620, 0.9], [1440, 660, 0.7], [170, 930, 1], [250, 970, 0.8], [1700, 560, 0.8], [1780, 600, 1], [1240, 1000, 0.9]];
const G = ['#3f7d54', '#5a9a5f', '#79b26c', '#9cc67e', '#b9d692'];

export const F016PaddyTerrace: React.FC = () => {
  const t = useT();
  const flow = (l: number) => pulse(t * 2 % 1, (l / N) % 1, 0.11) + 0;
  return (
    <AbsoluteFill style={{background: '#f4efdc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="f16h" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 7H14" stroke="#2c5b43" strokeWidth={1.600} opacity={0.3} /></pattern>
          <radialGradient id="f16v" cx="0.4" cy="0.45" r="0.85"><stop offset="0.5" stopColor="#f4efdc" stopOpacity="0" /><stop offset="1" stopColor="#e4d8b4" stopOpacity="0.85" /></radialGradient>
          <linearGradient id="f16wa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f1ee" /><stop offset="0.5" stopColor="#7cc3cb" /><stop offset="1" stopColor="#4c9fb0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#f4efdc" />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 0V${H}`} stroke="#c9bd95" strokeWidth={1.500} opacity={0.5} />)}{Array.from({length: 8}, (_, i) => <path key={i} d={`M0 ${i * 160 - 20}H${W}`} stroke="#c9bd95" strokeWidth={1.500} opacity={0.5} />)}
        {/* bukit utama: jalur besar ke kecil */}
        {A.map((_, i) => N - 1 - i).map((l) => {
          const wet = l % 3 === 0, d = str(A[l]), f = flow(l), faint = l > 12 ? 1 - (l - 12) * 0.2 : 1;
          return <g key={l} opacity={faint}>
            <path d={d} fill="#1f4433" opacity={0.16} transform="translate(7 11)" />
            <path d={d} fill={wet ? 'url(#f16wa)' : G[(l * 2) % 5]} />
            {wet ? <path d={d} fill="#fffbe2" opacity={0.6 * f} /> : <path d={d} fill="url(#f16h)" />}
            <path d={d} fill="none" stroke="#234a38" strokeWidth={wet ? 5 : 3} />
            <path d={d} fill="none" stroke="#fdf8e4" strokeWidth={2} opacity={0.7} transform="translate(-2.500 -3)" />
            <path d={d} fill="none" stroke={wet ? '#ffffff' : '#d8f1ee'} strokeWidth={wet ? 7 : 4.500} pathLength={120} strokeDasharray={wet ? '5 5' : '2 8'} strokeDashoffset={(l % 2 ? -1 : 1) * 40 * t} strokeLinecap="round" opacity={0.55 + 0.45 * f} />
          </g>; })}
        {/* rumpun padi */}
        {PADI.map((p, i) => { const s = 5 * wave(t, 3, p.x / 900 + p.p * 0.1); return <path key={i} d={`M0 0Q${-6 + s * 0.4} -9 ${-10 + s} -17M0 0Q${s * 0.4} -12 ${s} -23M0 0Q${6 + s * 0.4} -9 ${10 + s} -17`} transform={`translate(${p.x} ${p.y}) scale(${p.s})`} stroke={p.l % 2 ? '#1f5a3c' : '#e8f2b8'} strokeWidth={3.200} fill="none" strokeLinecap="round" />; })}
        {/* puncak: pondok */}
        <g transform="translate(566 470)"><ellipse cx={8} cy={26} rx={52} ry={12} fill="#1f4433" opacity={0.3} /><path d="M-28 24V-6H30V24Z" fill="#f4e3bb" stroke="#234a38" strokeWidth={4} /><path d="M-46 -2L0 -44L48 -2Z" fill="#d9713f" stroke="#234a38" strokeWidth={4} strokeLinejoin="round" /><rect x={-8} y={4} width={17} height={20} fill="#234a38" /></g>
        {/* anak bukit kering */}
        {Bq.map((_, i) => 6 - i).map((l) => <g key={l}><path d={str(Bq[l])} fill={l % 2 ? '#e7dcae' : '#d9d79c'} opacity={0.9} /><path d={str(Bq[l])} fill="none" stroke="#6b7a45" strokeWidth={l % 2 ? 2 : 3.500} /></g>)}
        {/* sungai */}
        {(() => { const d = 'M1230 -30C1300 120 1180 210 1290 380C1400 540 1330 640 1380 780C1420 900 1330 960 1360 1110'; return <g fill="none" strokeLinecap="round"><path d={d} stroke="#234a38" strokeWidth={58} opacity={0.85} /><path d={d} stroke="#62b2c0" strokeWidth={49} /><path d={d} stroke="#a7dfe2" strokeWidth={30} strokeDasharray="70 50" strokeDashoffset={-120 * 5 * t} opacity={0.7} /><path d={d} stroke="#fff" strokeWidth={6} strokeDasharray="26 94" strokeDashoffset={-120 * 7 * t} /></g>; })()}
        {TREE.map(([x, y, s], i) => <g key={i} transform={`translate(${x + (i < 3 ? 80 : 60)} ${y}) scale(${s})`}><ellipse cx={8} cy={6} rx={24} ry={7} fill="#1f4433" opacity={0.25} /><path d="M0 4V-20" stroke="#234a38" strokeWidth={5} /><g transform={`rotate(${3 * wave(t, 2, i * 0.19)} 0 -10)`}><circle cy={-38} r={25} fill="#4f8d58" stroke="#234a38" strokeWidth={3.500} /><path d="M-10 -44q8 -10 18 -8M-4 -30q8 6 16 -2" stroke="#d8efb0" strokeWidth={3.500} fill="none" strokeLinecap="round" /></g></g>)}
        {/* bangau melintasi peta */}
        {[0, 1, 2].map((i) => { const fl2 = 15 * wave(t, 9, i * 0.27), a = TAU * (t + i * 0.035), x = 860 + 640 * Math.cos(a), y = 470 + 300 * Math.sin(a) + i * 22; const an = (Math.atan2(300 * Math.cos(a), -640 * Math.sin(a)) * 180) / Math.PI; return <g key={i}><path d={`M-30 ${-fl2}L0 -5L30 ${fl2}`} transform="translate(0 0)" fill="none" /><ellipse cx={x + 26} cy={y + 44} rx={24} ry={7} fill="#1f4433" opacity={0.2} /><g transform={`translate(${x} ${y}) rotate(${an})`}><path d={`M-2 -4C6 ${-24 - fl2} -8 ${-42 - fl2} -20 ${-50 - fl2}C-18 -30 -20 -14 -14 -3Z`} fill="#fff" stroke="#234a38" strokeWidth={2.500} /><path d={`M-2 4C6 ${24 + fl2} -8 ${42 + fl2} -20 ${50 + fl2}C-18 30 -20 14 -14 3Z`} fill="#fff" stroke="#234a38" strokeWidth={2.500} /><path d="M-30 0C-16 -8 10 -8 28 0C10 8 -16 8 -30 0Z" fill="#fff" stroke="#234a38" strokeWidth={2.500} /><path d="M28 0H44" stroke="#e08a2c" strokeWidth={5} strokeLinecap="round" /></g></g>; })}
        <rect width={W} height={H} fill="url(#f16v)" />
      </svg>
    </AbsoluteFill>
  );
};
