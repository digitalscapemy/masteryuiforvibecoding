import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kinetik: wang kertas generik dipotong kepada enam belas jalur tegak; jalur meluncur naik turun keluar fasa, gambar pecah kemudian sejajar semula. */
const N = 16, X0 = 230, NW = 1460, SW = NW / N, Y0 = 380, NH = 520, r = mulberry32(197);
const TX = Array.from({length: 300}, () => ({x: r() * W, y: r() * H, l: 10 + r() * 60, a: r() * 180, o: 0.05 + r() * 0.1}));
const SCR = Array.from({length: 26}, () => ({x: r() * W, y: 940 + r() * 130, w: 30 + r() * 80, h: 12 + r() * 26, a: r() * 180, c: ['#7a5fb5', '#3f8f6a', '#e9b8c9', '#c9dcae'][Math.floor(r() * 4)]}));
const Note: React.FC = () => (
  <g id="w97n">
    <rect width={NW} height={NH} fill="#cfe2c0" /><rect width={NW} height={NH} fill="url(#w97g)" />
    <rect x={26} y={26} width={NW - 52} height={NH - 52} fill="none" stroke="#2c6e55" strokeWidth={13} /><rect x={50} y={50} width={NW - 100} height={NH - 100} fill="none" stroke="#7a5fb5" strokeWidth={5} />
    {Array.from({length: 24}, (_, i) => <path key={i} d={`M60 ${74 + i * 16.4}q${(NW - 120) / 4} ${26 * Math.sin(i * 0.7)} ${(NW - 120) / 2} 0t${(NW - 120) / 2} 0`} stroke="#8fbf9a" strokeWidth={3} fill="none" />)}
    <ellipse cx={NW / 2} cy={NH / 2} rx={250} ry={206} fill="#efe9d2" stroke="#2c6e55" strokeWidth={11} />{Array.from({length: 18}, (_, i) => <ellipse key={i} cx={NW / 2} cy={NH / 2} rx={206} ry={62} fill="none" stroke={i % 2 ? '#7a5fb5' : '#3f8f6a'} strokeWidth={4} transform={`rotate(${i * 10} ${NW / 2} ${NH / 2})`} />)}<circle cx={NW / 2} cy={NH / 2} r={56} fill="#7a5fb5" /><path d={`M${NW / 2 - 30} ${NH / 2 - 16}l20 26l14 -14l28 34`} stroke="#efe9d2" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {[190, NW - 190].map((x) => <g key={x}><circle cx={x} cy={NH / 2} r={98} fill="#3f8f6a" /><circle cx={x} cy={NH / 2} r={78} fill="none" stroke="#efe9d2" strokeWidth={5} strokeDasharray="13 9" /><path d={`M${x} ${NH / 2 - 54}l54 54l-54 54l-54 -54Z`} fill="#efe9d2" /></g>)}
    {[[330, 104], [NW - 500, 104], [330, NH - 126], [NW - 500, NH - 126]].map(([x, y], i) => <g key={i} fill="#2c6e55"><rect x={x} y={y} width={170} height={13} rx={6} /><rect x={x} y={y + 23} width={112} height={13} rx={6} /></g>)}
  </g>
);
export const W097NoteStripsShift: React.FC = () => {
  const t = useT(), amp = 0.5 - 0.5 * Math.cos(TAU * t);
  return (
    <AbsoluteFill style={{background: '#f4ead6'}}>
      <svg width={W} height={H}>
        <defs><linearGradient id="w97g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#5f9f7d" stopOpacity=".35" /></linearGradient><linearGradient id="w97s" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".34" /><stop offset=".2" stopColor="#fff" stopOpacity="0" /><stop offset=".78" stopColor="#1c3a2e" stopOpacity="0" /><stop offset="1" stopColor="#1c3a2e" stopOpacity=".34" /></linearGradient><Note />
          {Array.from({length: N}, (_, i) => <clipPath key={i} id={'w97c' + i}><rect x={i * SW} y={-4} width={SW} height={NH + 8} /></clipPath>)}</defs>
        {TX.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`} d={`M0 0q${q.l / 2} 4 ${q.l} 0`} stroke="#a8936a" strokeWidth={2} fill="none" opacity={q.o * 1.7} />)}
        <path d="M-20 640L260 600L620 660L1060 610L1500 668L1940 616V860L1520 900L1000 850L560 900L-20 846Z" fill="#e9b8c9" opacity={0.6} /><path d="M-20 740L420 700L980 752L1480 706L1940 742V800L1440 782L960 822L400 776L-20 812Z" fill="#7a5fb5" opacity={0.25} />
        {SCR.map((s, i) => <rect key={i} x={-s.w / 2} y={-s.h / 2} width={s.w} height={s.h} fill={s.c} transform={`translate(${s.x} ${s.y}) rotate(${s.a + 6 * wave(t, 1, i * 0.1)})`} opacity={0.85} />)}
        {Array.from({length: N}, (_, i) => {
          const ph = i / N, d = i % 2 ? 1 : -1, dy = amp * (d * 88 + 74 * Math.sin(TAU * (t * 2 + ph * 1.5))) + 5 * wave(t, 2, ph), dx = (i - (N - 1) / 2) * 15 * amp, a = amp * 3.2 * Math.sin(TAU * (t + ph)) * d, cx = i * SW + SW / 2;
          return (
            <g key={i} transform={`translate(${X0 + dx} ${Y0 + dy}) rotate(${a} ${cx} ${NH / 2})`}>
              <rect x={i * SW + 9 + 9 * amp} y={14 + 12 * amp} width={SW} height={NH} fill="#5a4630" opacity={0.3} /><g clipPath={`url(#w97c${i})`}><use href="#w97n" /></g><rect x={i * SW} width={SW} height={NH} fill="url(#w97s)" opacity={0.25 + 0.75 * amp} /><path d={`M${i * SW + 1.5} 0V${NH}`} stroke="#fff" strokeWidth={3} opacity={0.75 * amp} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
