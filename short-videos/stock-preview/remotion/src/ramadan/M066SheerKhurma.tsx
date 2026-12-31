import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: sheer khurma berpusar dalam mangkuk porselin biru, pandang atas. */
const CX = 1230, CY = 540;
const wob = (seed: number, R: number, amp: number, n = 90) => { const r = mulberry32(seed), h = Array.from({length: 7}, (_, k) => [(r() - 0.5) * amp / (1 + k * 0.45), r() * TAU]); let d = ''; for (let i = 0; i <= n; i++) { const a = (i / n) * TAU, q = R * (1 + h.reduce((s, [m, p], k) => s + m * Math.sin((k + 2) * a + p), 0)); d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return d + 'Z'; };
const NOOD = (() => { const r = mulberry32(6); return Array.from({length: 62}, () => { const a = r() * TAU, d = 70 + r() * 270, l = 0.7 + r() * 1.5; let s = ''; for (let i = 0; i <= 12; i++) { const f = i / 12, q = a + f * l * (180 / d), R = d + Math.sin(f * 5 + a * 3) * 15; s += `${i ? 'L' : 'M'}${(Math.cos(q) * R).toFixed(1)} ${(Math.sin(q) * R).toFixed(1)}`; } return {s, w: 4 + r() * 4, o: 0.3 + r() * 0.45, c: r() > 0.5 ? '#d9974e' : '#c07a3a'}; }); })();
const TOP = (() => { const r = mulberry32(16); return Array.from({length: 27}, (_, i) => { const a = i * 2.4 + r() * 0.4, d = 40 + Math.sqrt(i / 27) * 280; return {x: Math.cos(a) * d, y: Math.sin(a) * d, a: r() * 360, k: i % 3, s: 0.85 + r() * 0.4}; }); })();
const SPL = (() => { const r = mulberry32(26); return Array.from({length: 40}, () => ({x: r() * W, y: r() * H, s: 4 + r() * 20, c: ['#f2a987', '#8fb3d9', '#f6cf9a'][Math.floor(r() * 3)], o: 0.12 + r() * 0.22, e: Math.floor(r() * 90)})); })();
const WASH = [[260, 230, 330, '#f8c9a8', 0.4], [540, 860, 360, '#f6d7a5', 0.42], [120, 760, 280, '#bcd3ea', 0.34], [760, 160, 260, '#f3b7a4', 0.26], [1780, 180, 340, '#c4d8ec', 0.42], [1760, 960, 330, '#f8cdb0', 0.4]] as const;

export const M066SheerKhurma: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fdf8ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        {WASH.map((w, i) => <g key={i} transform={`translate(${w[0]} ${w[1]}) scale(${1 + wave(t, 1, i * 0.17) * 0.05})`}><path d={wob(100 + i, w[2], 0.2)} fill={w[3]} opacity={w[4]} /><path d={wob(120 + i, w[2] * 0.8, 0.26)} fill={w[3]} opacity={w[4] * 0.55} /><path d={wob(100 + i, w[2], 0.2)} fill="none" stroke={w[3]} strokeWidth={5} opacity={w[4] * 0.9} /></g>)}
        {SPL.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y})`}><path d={wob(200 + s.e, s.s, 0.3, 24)} fill={s.c} opacity={s.o} /></g>)}
        <g transform={`translate(${CX} ${CY})`}>
          <path d={wob(300, 505, 0.03)} transform="translate(26 34)" fill="#7a92b8" opacity={0.28} /><path d={wob(301, 480, 0.04)} transform="translate(40 50)" fill="#7a92b8" opacity={0.2} />
          <path d={wob(302, 486, 0.012)} fill="#fbfdff" /><path d={wob(302, 486, 0.012)} fill="#a9c3e4" opacity={0.34} /><path d={wob(303, 482, 0.014)} fill="none" stroke="#3a64a8" strokeWidth={9} opacity={0.65} />
          {Array.from({length: 24}, (_, i) => <g key={i} transform={`rotate(${i * 15}) translate(0 -436)`}><path d="M0 -26C15 -10 13 12 0 25C-13 12 -15 -10 0 -26Z" fill="#3a64a8" opacity={i % 2 ? 0.75 : 0.5} /><path d="M-29 8Q-14 -20 0 -26Q14 -20 29 8" fill="none" stroke="#3a64a8" strokeWidth={4} opacity={0.5} /><circle cx={29} cy={12} r={5} fill="#3a64a8" opacity={0.6} /></g>)}
          <path d={wob(304, 398, 0.012)} fill="#3a64a8" opacity={0.6} /><path d={wob(305, 390, 0.014)} fill="#fff7e6" />
          <g transform={`rotate(${360 * t})`}>
            <path d={wob(306, 372, 0.05)} fill="#f8dcae" opacity={0.7} /><path d={wob(307, 300, 0.12)} fill="#fff" opacity={0.7} /><path d={wob(308, 240, 0.2)} fill="#f3c288" opacity={0.42} />
            {[0, 1, 2, 3].map((i) => <path key={i} transform={`rotate(${i * 90 + 20})`} d="M20 0C80 -120 210 -160 330 -90C250 -110 150 -70 110 0C80 50 40 40 20 0Z" fill={i % 2 ? '#fff' : '#f0b67c'} opacity={0.55} />)}
            {NOOD.map((n, i) => <path key={i} d={n.s} stroke={n.c} strokeWidth={n.w} opacity={n.o} fill="none" strokeLinecap="round" />)}
            {TOP.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(${p.s})`}>
              {p.k === 0 ? <><path d="M-40 0C-34 -24 34 -26 42 0C34 24 -34 26 -40 0Z" transform="translate(4 7)" fill="#8a5a3a" opacity={0.25} /><path d="M-40 0C-34 -24 34 -26 42 0C34 24 -34 26 -40 0Z" fill="#9c4526" opacity={0.85} /><path d="M-26 -4C-10 -14 14 -14 26 -4" stroke="#e8a47c" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" /></>
                : p.k === 1 ? <><path d="M-30 0Q0 -30 34 0Q0 30 -30 0Z" transform="translate(3 6)" fill="#8a5a3a" opacity={0.2} /><path d="M-30 0Q0 -30 34 0Q0 30 -30 0Z" fill="#f7e3c0" /><path d="M-30 0Q0 -30 34 0Q0 30 -30 0Z" fill="none" stroke="#c98a4e" strokeWidth={4} opacity={0.75} /><path d="M-18 0H20" stroke="#d9a468" strokeWidth={3} opacity={0.6} /></>
                : <><path d="M-22 0Q0 -17 24 0Q0 17 -22 0Z" fill="#6f9c3c" opacity={0.85} /><path d="M-14 -2Q0 -9 14 -2" stroke="#c2dc8a" strokeWidth={4} fill="none" /></>}
            </g>)}
          </g>
          <path d="M-330 -170A372 372 0 0 1 -120 -352" stroke="#fff" strokeWidth={16} opacity={0.8} fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
