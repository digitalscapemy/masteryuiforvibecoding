import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro: kumbang kura-kura berjalan atas tangkai mawar (tangkai bergerak satu period), kutu daun hijau bergoyang. */
const P = 960;
const sy = (x: number) => 740 + 24 * Math.sin((TAU * x) / P) + 8 * Math.sin((TAU * 2 * x) / P + 1);
const slope = (x: number) => (Math.atan2(sy(x + 4) - sy(x - 4), 8) * 180) / Math.PI;
const line = (d: number) => { let s = ''; for (let x = -200; x <= P * 4; x += 20) s += `${s ? 'L' : 'M'}${x} ${(sy(x) + d).toFixed(1)}`; return s; };
const TOP = line(0), MID = line(26), LOW = line(52), HI = line(12);
const r = mulberry32(402);
const bokeh = Array.from({length: 26}, () => ({x: r() * W, y: r() * 900, s: 40 + r() * 130, o: 0.12 + r() * 0.3, p: r(), c: r() > 0.72 ? 'p' : 'g'}));
const aph = Array.from({length: 9}, (_, i) => ({x: 40 + i * 100 + r() * 40, s: 0.65 + r() * 0.5, p: r(), f: r() > 0.5 ? 1 : -1}));
const hairs = Array.from({length: 70}, (_, i) => ({x: (i + r()) * P / 70, h: 9 + r() * 14, l: (r() - 0.5) * 8}));

const Leaf: React.FC<{x: number; s: number; rot: number; t: number; ph: number}> = ({x, s, rot, t, ph}) => (
  <g transform={`translate(${x} ${sy(x) + 40}) rotate(${rot + wave(t, 2, ph) * 3}) scale(${s})`}>
    <path d="M0 0C20 -10 40 -8 60 0" stroke="#6d9a3c" strokeWidth={12} fill="none" />
    <path d="M50 0C80 -90 190 -120 330 -40C300 40 160 90 50 0Z" fill="url(#lf)" />
    <path d="M50 0C150 -20 240 -30 330 -40" stroke="#c9e58a" strokeWidth={5} fill="none" />
    {[90, 135, 180, 220].map((q, i) => <path key={q} d={`M${q} ${-6 - i * 6}q26 -34 50 -44M${q} ${-6 - i * 6}q30 20 52 22`} stroke="#b8d977" strokeOpacity={0.7} strokeWidth={2.6} fill="none" />)}
  </g>
);

const Ladybug: React.FC<{t: number}> = ({t}) => {
  const leg = (i: number, far: boolean) => {
    const ph = i * 0.33 + (far ? 0.5 : 0), s = wave(t, 16, ph), lift = Math.max(0, wave(t, 16, ph + 0.25)) * 26, bx = -110 + i * 110, fx = bx + (i - 1) * 62 + s * 34, fy = (far ? -12 : 4) - lift;
    return <g key={`${i}${far}`}><path d={`M${bx} -74Q${bx + (i - 1) * 46 + s * 12} ${-104 - lift * 0.4} ${fx - 6} ${fy - 30}L${fx + 12} ${fy}`} stroke={far ? '#1a0f10' : '#2c191a'} strokeWidth={far ? 13 : 16} fill="none" strokeLinecap="round" strokeLinejoin="round" />{!far && <path d={`M${bx} -80Q${bx + (i - 1) * 46 + s * 12} ${-110 - lift * 0.4} ${fx - 8} ${fy - 34}`} stroke="#8a5d58" strokeWidth={3.5} fill="none" strokeLinecap="round" />}</g>;
  };
  const bob = wave(t, 32) * 3;
  return (
    <g>
      {[0, 1, 2].map((i) => leg(i, true))}
      <g transform={`translate(0 ${bob})`}>
        <g transform={`rotate(${wave(t, 8) * 3} 190 -120)`}>
          {[0, 1].map((k) => <path key={k} d={`M${262} -168C${300} ${-205 - k * 14} ${330 + wave(t, 8, k * 0.3) * 14} ${-206 - k * 26} ${356 + wave(t, 8, k * 0.3) * 18} ${-184 - k * 34}`} stroke="#22100f" strokeWidth={8} fill="none" strokeLinecap="round" />)}
          <path d="M190 -186C246 -206 292 -176 296 -136C296 -96 250 -74 190 -76Z" fill="url(#hd)" />
          <ellipse cx={252} cy={-152} rx={24} ry={17} fill="#fbf3df" transform="rotate(20 252 -152)" /><circle cx={274} cy={-124} r={15} fill="#0c0505" /><circle cx={279} cy={-130} r={5} fill="#fff" />
        </g>
        <path d="M120 -222C190 -218 226 -160 222 -74L110 -66Z" fill="url(#hd)" /><path d="M166 -196C196 -176 208 -140 206 -104C182 -120 168 -156 166 -196Z" fill="#fbf3df" />
        <path d="M-236 -66C-250 -200 -140 -306 -4 -300C110 -294 184 -196 176 -66C60 -50 -120 -50 -236 -66Z" fill="url(#shell)" />
        <path d="M-236 -66C-120 -50 60 -50 176 -66C174 -56 170 -50 160 -46C40 -34 -130 -34 -222 -48Z" fill="#4c0b0a" />
        {[[-128, -176, 44, 50, -24], [6, -236, 42, 26, 4], [-14, -132, 50, 46, 0], [104, -176, 32, 44, 22], [-184, -100, 24, 34, -20], [104, -92, 30, 26, 0]].map(([x, y, a, b, q], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} transform={`rotate(${q} ${x} ${y})`} fill="url(#spot)" />)}
        <path d="M-196 -170C-164 -250 -90 -286 -10 -284C-70 -262 -130 -226 -160 -164C-172 -146 -190 -150 -196 -170Z" fill="#fff" opacity={0.45} />
        <path d="M168 -110C170 -84 120 -72 40 -66" stroke="#ff9a72" strokeWidth={6} opacity={0.5} fill="none" strokeLinecap="round" />
      </g>
      {[0, 1, 2].map((i) => leg(i, false))}
    </g>
  );
};

export const F402LadybugAphids: React.FC = () => {
  const t = useT(), X = 1190, off = t * P, wx = X + off;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stopColor="#dcecb4" /><stop offset="0.45" stopColor="#9cc37a" /><stop offset="1" stopColor="#2f5f3c" /></linearGradient>
          <radialGradient id="g"><stop offset="0" stopColor="#f6ffd0" stopOpacity="0.9" /><stop offset="0.75" stopColor="#e6f7b0" stopOpacity="0.55" /><stop offset="1" stopColor="#e6f7b0" stopOpacity="0" /></radialGradient>
          <radialGradient id="p"><stop offset="0" stopColor="#ffb7bd" /><stop offset="0.7" stopColor="#f78e9d" stopOpacity="0.55" /><stop offset="1" stopColor="#f78e9d" stopOpacity="0" /></radialGradient>
          <radialGradient id="shell" cx="0.36" cy="0.22" r="0.9"><stop offset="0" stopColor="#ff8a5e" /><stop offset="0.3" stopColor="#ee3322" /><stop offset="0.7" stopColor="#b8130f" /><stop offset="1" stopColor="#5f0608" /></radialGradient>
          <radialGradient id="spot" cx="0.35" cy="0.25"><stop offset="0" stopColor="#4d3434" /><stop offset="0.5" stopColor="#1c0d0e" /><stop offset="1" stopColor="#0c0405" /></radialGradient>
          <radialGradient id="hd" cx="0.4" cy="0.2"><stop offset="0" stopColor="#6a4b4a" /><stop offset="0.5" stopColor="#241314" /><stop offset="1" stopColor="#0d0506" /></radialGradient>
          <linearGradient id="lf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5cf55" /><stop offset="1" stopColor="#3f7a30" /></linearGradient>
          <radialGradient id="ap" cx="0.4" cy="0.25"><stop offset="0" stopColor="#efffb0" /><stop offset="0.6" stopColor="#b5dd5c" /><stop offset="1" stopColor="#6f9c30" /></radialGradient>
          <radialGradient id="ds"><stop offset="0" stopColor="#1c3412" stopOpacity="0.75" /><stop offset="1" stopColor="#1c3412" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {bokeh.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 26} cy={b.y + wave(t, 1, b.p + 0.25) * 16} r={b.s} fill={`url(#${b.c})`} opacity={b.o + 0.08 * wave(t, 2, b.p)} />)}
        <path d="M-50 1090C300 900 560 980 900 1010C1300 1040 1600 930 1980 980V1100H-50Z" fill="#1f4a30" opacity={0.6} />
        <g transform={`translate(${-off} 0)`}>
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${k * P} 0)`}><Leaf x={250} s={1.05} rot={42} t={t} ph={0.2} /><Leaf x={690} s={0.8} rot={118} t={t} ph={0.6} /></g>)}
          <path d={MID} stroke="#355e25" strokeWidth={62} fill="none" /><path d={MID} stroke="#6fa03e" strokeWidth={50} fill="none" /><path d={HI} stroke="#b3d86d" strokeWidth={13} fill="none" /><path d={LOW} stroke="#2a4c20" strokeWidth={7} fill="none" opacity={0.7} />
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${k * P} 0)`}>
            {hairs.map((h, i) => <path key={i} d={`M${h.x} ${sy(h.x) - 3}l${h.l} ${-h.h}`} stroke="#d9f0a0" strokeOpacity={0.7} strokeWidth={2} />)}
            {[120, 560, 860].map((x, i) => <path key={i} transform={`translate(${x} ${sy(x) + 52}) rotate(${slope(x)})`} d="M-26 0C-14 14 2 40 26 58C22 34 22 12 26 0Z" fill="#c4605a" stroke="#7d2f33" strokeWidth={2.5} />)}
            {aph.map((a, i) => (
              <g key={i} transform={`translate(${a.x} ${sy(a.x) + 54}) rotate(${slope(a.x) + 180 + wave(t, 5, a.p) * 7}) scale(${a.s * a.f} ${a.s})`}>
                <path d="M-14 0l-10 -16M2 0l0 -14M16 0l12 -16M34 -26q26 -8 44 -22M34 -24q30 0 52 -8" stroke="#6b8d2f" strokeWidth={3.4} fill="none" strokeLinecap="round" />
                <path d="M-46 -22C-44 -52 -6 -58 20 -42C36 -40 42 -28 38 -18C20 -6 -30 -4 -46 -22Z" fill="url(#ap)" stroke="#76a035" strokeWidth={2} /><circle cx={30} cy={-30} r={4.5} fill="#3a1512" /><path d="M-34 -44l-14 -12" stroke="#58792a" strokeWidth={4} strokeLinecap="round" />
              </g>
            ))}
          </g>)}
        </g>
        <g transform={`translate(${X} ${sy(wx) + 14}) rotate(${slope(wx)})`}>
          <ellipse cx={-10} cy={10} rx={250} ry={26} fill="url(#ds)" />
          <Ladybug t={t} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
