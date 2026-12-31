import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gaya ukiyo-e: angin mengangkat bumbung rumah, langsir terkeluar, daun merah dan garis angin berpusar. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const K = '#1f2a44', LF = many(4, 44, (r) => ({p: r(), y: 150 + r() * 800, s: 0.5 + r() * 0.9, q: r(), k: 1 + Math.floor(r() * 2)}));
const WND = [[210, 60, 0], [330, 84, 0.3], [470, 50, 0.6], [620, 70, 0.15], [760, 44, 0.8]];
const maple = 'M0 -30L6 -12L20 -20L15 -4L30 0L14 7L18 20L3 14L0 34L-3 14L-18 20L-14 7L-30 0L-15 -4L-20 -20L-6 -12Z';

export const W285RoofLiftOff: React.FC = () => {
  const t = useT();
  const up = ss(0.12, 0.34, t) - ss(0.66, 0.88, t), fl = up * (1 + 0.1 * wave(t, 6)), rx = up * 90 + wave(t, 5) * 9 * up, ry = -fl * 230 + wave(t, 4) * 12 * up, ra = -fl * 15 + wave(t, 7) * 3 * up - (1 - up) * Math.abs(wave(t, 9)) * 1.6 * ss(0, 0.1, t) * (1 - ss(0.9, 1, t)), g = 0.55 + 0.45 * up;
  return (
    <AbsoluteFill style={{background: '#efe4cc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#27406f', '#6f8fa9 .22', '#e3dcc4 .55', '#efd9b8')}{L('gr', 1, '#7f9a72', '#3f5f5a')}{L('mt', 1, '#2f4a78', '#a9b9bc')}{L('rf', 1, '#a93a2c', '#7a261e')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1380} cy={300} r={120} fill="#d9482f" />{seq(4).map((i) => <path key={i} d={`M${-200 + wave(t, 1, i * 0.25) * 50 + i * 520} ${370 + (i % 2) * 70}q120 -26 220 0q90 -34 200 0q90 -20 160 4q-60 34 -200 26q-120 18 -220 -2q-110 14 -160 -28Z`} fill="#f7efdc" stroke={K} strokeWidth={3} opacity={0.85} />)}
        <path d="M180 760L560 330Q600 300 640 332L1060 760Z" fill="url(#mt)" stroke={K} strokeWidth={4} /><path d="M452 452L560 330Q600 300 640 332L758 454L716 440L690 484L648 446L604 500L566 448L520 490L494 440Z" fill="#f7efdc" stroke={K} strokeWidth={3} />
        <path d="M0 760Q300 690 640 740T1300 710T1920 740V1080H0Z" fill="#9fb09a" stroke={K} strokeWidth={4} /><path d="M0 850Q500 790 1000 840T1920 820V1080H0Z" fill="url(#gr)" stroke={K} strokeWidth={4} />
        {seq(74).map((i) => { const x = i * 27, y = 868 + (i * 41) % 180, b = 26 * g + wave(t, 3, -x / 1400) * 10; return <path key={i} d={`M${x} ${y}q${b * 0.4} -24 ${b * 1.6} -${34 + (i * 13) % 22}M${x + 9} ${y}q${b * 0.3} -16 ${b * 1.5} -${22 + (i * 7) % 16}`} stroke={i % 3 ? '#27464a' : '#dfe3b8'} strokeWidth={3.4} fill="none" strokeLinecap="round" />; })}
        <g transform={`translate(1760 860) rotate(${6 + g * 6 + wave(t, 2) * 2})`}><path d="M-16 0Q-26 -140 10 -240Q30 -320 -10 -420L8 -424Q60 -320 38 -230Q14 -130 26 0Z" fill="#5a4234" stroke={K} strokeWidth={4} />{[[30, -430, 1.1], [-50, -380, 0.9], [90, -340, 1], [10, -300, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 40 * g + wave(t, 3, i * 0.2) * 8} ${y}) scale(${s})`}><path d="M-90 14Q-100 -20 -60 -26Q-40 -60 0 -44Q46 -62 64 -26Q110 -20 100 12Q60 30 30 18Q0 34 -30 18Q-64 32 -90 14Z" fill="#2f5f58" stroke={K} strokeWidth={4} /><path d="M-70 4q20 -14 40 0M-10 -6q22 -16 44 0M40 6q18 -12 36 0" stroke="#8fb8a0" strokeWidth={4} fill="none" /></g>)}</g>
        <g transform="translate(1160 880)" stroke={K} strokeWidth={5} strokeLinejoin="round">
          <path d="M-300 0V-26H300V0Z" fill="#a9977a" /><path d="M-262 -26V-250H262V-26Z" fill="#f3e8d0" /><path d="M-240 -250V-300L240 -300V-250Z" fill={K} opacity={up > 0.05 ? 1 : 0} />{[-262, -90, 90, 248].map((x) => <rect key={x} x={x} y={-256} width={15} height={232} fill="#6b4a36" />)}<path d="M-262 -140H262M-262 -250H262" strokeWidth={9} stroke="#6b4a36" />
          {[[-240, -132, 144, 102], [-240, -240, 144, 92]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill="#fffaf0" strokeWidth={4} />{seq(3).map((q) => <path key={q} d={`M${x + (q + 1) * w / 4} ${y}v${h}`} strokeWidth={3} />)}<path d={`M${x} ${y + h / 2}h${w}`} strokeWidth={3} /></g>)}<rect x={-70} y={-132} width={154} height={106} fill="#27406f" /><path d="M7 -132V-26" strokeWidth={4} /><circle cx={-8} cy={-78} r={5} fill="#f3e8d0" strokeWidth={0} /><rect x={110} y={-236} width={134} height={92} fill="#27406f" />
          <path d={`M110 -236Q${160 + g * 60} ${-250 + wave(t, 5) * 14} ${220 + g * 120} ${-226 + wave(t, 5, 0.2) * 24}T${270 + g * 190} ${-214 + wave(t, 5, 0.4) * 30}L${262 + g * 180} ${-168 + wave(t, 5, 0.45) * 28}Q${200 + g * 90} ${-190 + wave(t, 5, 0.25) * 18} 112 -164Z`} fill="#f7efdc" /><path d={`M118 -200Q${190 + g * 70} ${-216 + wave(t, 5, 0.1) * 16} ${250 + g * 170} ${-196 + wave(t, 5, 0.4) * 26}`} stroke="#d9482f" strokeWidth={7} fill="none" /><rect x={110} y={-132} width={134} height={106} fill="#fffaf0" />
          {up > 0.1 && seq(5).map((i) => <path key={i} d={`M${-200 + i * 100} -256l${rx * 0.5 + 10} ${-30 - ((i * 23) % 40) - up * 20}`} stroke="#6b4a36" strokeWidth={9} opacity={up} />)}
          <g transform={`translate(${rx} ${ry}) rotate(${ra} -200 -250)`}><path d="M-370 -236Q-250 -270 -150 -420L-110 -438H110L150 -420Q250 -270 370 -236L350 -214Q0 -260 -350 -214Z" fill="url(#rf)" /><path d="M-160 -452Q0 -434 160 -452L150 -414Q0 -400 -150 -414Z" fill={K} />{seq(13).map((i) => { const k = (i - 6) / 6; return <path key={i} d={`M${k * 118} -412Q${k * 190} -330 ${k * 330} -232`} stroke="#d9704a" strokeWidth={6} fill="none" opacity={0.8} />; })}<path d="M-350 -214Q0 -260 350 -214" stroke="#f3e8d0" strokeWidth={8} fill="none" /></g>
        </g>
        {WND.map(([y, s, p], i) => { const u = fr(t * 2 + p), x = -700 + u * 2900; return <g key={i} transform={`translate(${x} ${y})`} stroke="#f7efdc" fill="none" strokeLinecap="round" opacity={0.35 + 0.6 * g}><path d={`M-420 14Q-200 -20 0 6T260 0Q${330 + s} -10 ${330 + s} -${s}Q${330 + s} -${s * 1.8} ${280 + s * 0.4} -${s * 1.7}Q${240} -${s * 1.4} ${262 + s * 0.3} -${s * 0.8}`} strokeWidth={9} /><path d="M-300 40Q-120 14 60 34T210 28" strokeWidth={5} /></g>; })}
        {LF.map((l, i) => { const u = fr(l.p + t * l.k * 1), x = -60 + u * 2060; return <path key={i} transform={`translate(${x} ${l.y + Math.sin(u * TAU * 2 + l.q * 6) * 70}) rotate(${u * 720 + l.q * 360}) scale(${l.s} ${l.s * (0.4 + 0.6 * Math.abs(Math.cos(u * TAU * 2 + l.q)))})`} d={maple} fill={i % 3 ? '#d9482f' : '#e8a02e'} stroke={K} strokeWidth={2.4} />; })}
      </svg>
    </AbsoluteFill>
  );
};
