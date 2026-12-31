import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const r = mulberry32(163), N = 32;
const P = Array.from({length: N}, (_, i) => ({x: 520 + r() * 1010, y: 50 + r() * 700, w: 330 + r() * 170, h: 210 + r() * 80, p: i / N, k: i % 5, c: Math.floor(r() * 4)}));
const AC = [['#ff8a5c', '#ff4f7d'], ['#ffc85a', '#ff8f3f'], ['#8f7bff', '#5a4fe8'], ['#5fd8ff', '#3f8cff']];
const ln = {fill: 'none', stroke: '#fff', strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
const icon = (k: number) => [
  <g key={0} {...ln}><circle r={22} /><path d="M0 -10V2M0 11V11.5" /></g>,
  <g key={1} {...ln}><path d="M-20 -6H20V22H-20ZM-24 -18H24V-6H-24ZM0 -18V22" /><path d="M0 -18C-18 -36 -20 -14 0 -18C18 -36 20 -14 0 -18" /></g>,
  <g key={2} {...ln}><ellipse cy={4} rx={13} ry={17} /><path d="M-13 -2L-25 -9M13 -2L25 -9M-13 7H-26M13 7H26M-10 16L-21 24M10 16L21 24M-6 -13L-12 -23M6 -13L12 -23" /></g>,
  <g key={3} {...ln}><path d="M0 -24V8M-13 -4L0 9L13 -4M-22 22H22" /></g>,
  <g key={4} {...ln}><path d="M-16 12C-12 6 -14 -18 0 -18C14 -18 12 6 16 12ZM-5 22H5" /></g>][k];

/** Tetingkap kaca bulat moden membiak bertindan di atas latar gradien senja, setiap satu melantun masuk dan mengecut hilang; penunjuk cincin melarikan diri. */
export const Y063PopupSwarm: React.FC = () => {
  const t = useT(), LIFE = 0.66;
  const L = P.map((p) => ({...p, u: (((t - p.p) % 1) + 1) % 1})).filter((p) => p.u < LIFE).sort((a, b) => b.u - a.u);
  const at = (s: number): [number, number] => [860 + 430 * wave(s, 1) + 110 * wave(s, 3, 0.2), 530 + 280 * wave(s, 2, 0.1)];
  const [cx, cy] = at(t);
  return (
    <AbsoluteFill style={{background: '#2a1750'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1d1147" /><stop offset="0.5" stopColor="#6a2a7c" /><stop offset="1" stopColor="#f0785f" /></linearGradient>
          {[['b0', '#ff9a6a'], ['b1', '#5a3fe0'], ['b2', '#ff4f8f']].map(([i, c]) => <radialGradient key={i} id={i}><stop offset="0" stopColor={c} stopOpacity={0.75} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>)}
          <linearGradient id="gl" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.93} /><stop offset="1" stopColor="#f3dcf2" stopOpacity={0.76} /></linearGradient>
          <radialGradient id="sh"><stop offset="0.55" stopColor="#1a0838" stopOpacity={0.42} /><stop offset="1" stopColor="#1a0838" stopOpacity={0} /></radialGradient>
          {AC.map((c, i) => <linearGradient key={i} id={`a${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={1500 + 120 * wave(t, 1)} cy={900 + 70 * wave(t, 1, 0.25)} r={760} fill="url(#b0)" /><circle cx={420 + 90 * wave(t, 1, 0.5)} cy={260 + 80 * wave(t, 1, 0.1)} r={700} fill="url(#b1)" /><circle cx={980 + 130 * wave(t, 1, 0.3)} cy={620 + 90 * wave(t, 2)} r={560} fill="url(#b2)" />
        {[0, 1, 2].map((i) => <circle key={i} cx={210} cy={860} r={190 + i * 120 + 14 * wave(t, 1, i * 0.2)} fill="none" stroke="#fff" strokeOpacity={0.09 - i * 0.02} strokeWidth={3} />)}
        {L.map((p) => {
          const o = p.u / 0.04, k = o < 1 ? 1 + 2.7 * (o - 1) ** 3 + 1.7 * (o - 1) ** 2 : p.u > LIFE - 0.035 ? Math.max(0.01, (LIFE - p.u) / 0.035) : 1, fy = 7 * wave(t, 2, p.p);
          return (
            <g key={p.p} transform={`translate(${p.x + p.w / 2} ${p.y + p.h / 2 + fy}) scale(${Math.max(0.01, k)}) translate(${-p.w / 2} ${-p.h / 2})`} opacity={Math.min(1, k * 1.6)}>
              <ellipse cx={p.w / 2} cy={p.h / 2 + 26} rx={p.w * 0.66} ry={p.h * 0.72} fill="url(#sh)" />
              <rect width={p.w} height={p.h} rx={42} fill="url(#gl)" stroke="#fff" strokeWidth={3} />
              <rect x={30} y={34} width={84} height={84} rx={28} fill={`url(#a${p.c})`} /><g transform={`translate(72 76) rotate(${wave(t, 5, p.p) * 7})`}>{icon(p.k)}</g>
              <rect x={136} y={48} width={(p.w - 220)} height={16} rx={8} fill="#4a2c6a" opacity={0.75} /><rect x={136} y={82} width={(p.w - 180) * 0.7} height={12} rx={6} fill="#4a2c6a" opacity={0.35} />
              <circle cx={p.w - 40} cy={42} r={15} fill="#4a2c6a" opacity={0.16} /><path d={`M${p.w - 45} 37l10 10M${p.w - 35} 37l-10 10`} stroke="#4a2c6a" strokeWidth={4} strokeLinecap="round" />
              <rect x={30} y={p.h - 72} width={p.w - 60} height={46} rx={23} fill={`url(#a${p.c})`} opacity={0.82 + 0.18 * wave(t, 6, p.p)} /><rect x={p.w / 2 - 45} y={p.h - 55} width={90} height={12} rx={6} fill="#fff" />
            </g>
          );
        })}
        {[6, 5, 4, 3, 2, 1].map((i) => { const [x, y] = at(t - i * 0.006); return <circle key={i} cx={x} cy={y} r={24 - i * 2.6} fill="#fff" opacity={0.34 - i * 0.045} />; })}
        <circle cx={cx} cy={cy} r={42} fill="#2a1750" fillOpacity={0.25} stroke="#fff" strokeWidth={7} /><circle cx={cx} cy={cy} r={15} fill="#fff" stroke="#2a1750" strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};
