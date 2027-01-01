import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, mix, seq, Sv} from './P0601StartCorral';

const r = mulberry32(331), BK = seq(30, () => ({x: r() * W, y: 380 + r() * 520, s: 30 + r() * 80, p: r(), c: ['#ffd7a8', '#ffc2cf', '#c9dcff', '#fff3c9'][Math.floor(r() * 4)]}));
const B = [[700, 330, 1.15, '#ff8fa3'], [1010, 250, 1.3, '#7cc7ff'], [1330, 360, 1.1, '#ffd166'], [460, 480, 0.85, '#9ee6b8'], [1590, 510, 0.85, '#c4a6ff'], [880, 540, 0.72, '#ffb37c'], [1190, 560, 0.72, '#8fe3dc']] as const;
/** Belon pacer bertiang melantun ikut irama langkah. */
export const P0655PacerBalloons: React.FC = () => {
  const t = useT();
  return (
    <Sv>
      <defs>
        <G id="s" s={[[0, '#9fd2f7'], [0.55, '#ffe7ec'], [1, '#ffd9b8']]} /><G id="rd" s={[[0, '#c6b9c8'], [1, '#8f8aa8']]} />
        {B.map((b, i) => <radialGradient key={i} id={`b${i}`} cx={0.36} cy={0.3} r={0.78}><stop offset={0} stopColor={mix(b[3], '#ffffff', 0.72)} /><stop offset={0.35} stopColor={b[3]} /><stop offset={0.8} stopColor={mix(b[3], '#5b3a78', 0.28)} /><stop offset={1} stopColor={mix(b[3], '#ffffff', 0.25)} /></radialGradient>)}
      </defs>
      <rect width={W} height={H} fill="url(#s)" />
      {seq(20, (i) => <rect key={i} x={i * 100 - 20} y={560 - 190 * fr(i * 0.618) - (i < 5 || i > 14 ? 120 : 0)} width={92} height={600} fill={i % 2 ? '#d7c7de' : '#e7d3da'} opacity={0.65} />)}
      <path d="M700 800H1220L1900 1080H20Z" fill="url(#rd)" /><path d="M940 800H980L1040 1080H880Z" fill="#fff" opacity={0.4} />
      {BK.map((b, i) => <circle key={i} cx={b.x + 20 * wave(t, 1, b.p)} cy={b.y} r={b.s} fill={b.c} opacity={0.22 + 0.08 * wave(t, 2, b.p)} />)}
      {[...B.keys()].reverse().map((i) => {
        const [x, y, s, c] = B[i], ph = i * 0.19, bob = -26 * s * Math.abs(Math.sin(TAU * (5 * t + ph))) + 13 * s, sx = 15 * s * Math.sin(TAU * (5 * t + ph)), tilt = 4 * Math.sin(TAU * (5 * t + ph - 0.1)), sq = 1 + 0.025 * Math.cos(TAU * (10 * t + 2 * ph)), yb = 1110;
        return (
          <g key={i}>
            <path d={`M${x + sx * 0.2 - 3} ${yb}Q${x + sx * 0.6} ${(y + yb) / 2} ${x + sx} ${y + 148 * s + bob}`} stroke="#f7f4f8" strokeWidth={9 * s} fill="none" strokeLinecap="round" /><path d={`M${x + sx * 0.2} ${yb}Q${x + sx * 0.6 + 3} ${(y + yb) / 2} ${x + sx + 2} ${y + 148 * s + bob}`} stroke="#a79bb5" strokeWidth={3 * s} fill="none" />
            <g transform={`translate(${x + sx} ${y + bob}) rotate(${tilt} 0 ${150 * s}) scale(${s / sq} ${s * sq})`}>
              <path d="M-9 150L9 150L4 128H-4Z" fill={mix(c, '#5b3a78', 0.35)} /><path d="M0 -140C88 -140 122 -74 116 -10C108 62 44 112 0 130C-44 112 -108 62 -116 -10C-122 -74 -88 -140 0 -140Z" fill={`url(#b${i})`} />
              <ellipse cx={-50} cy={-76} rx={25} ry={40} fill="#fff" opacity={0.75} transform="rotate(28 -50 -76)" /><path d="M86 20C78 60 48 90 22 104" stroke="#fff" strokeWidth={8} opacity={0.45} fill="none" strokeLinecap="round" />
              {/* lambang chevron, tiada angka */}
              {seq(2 + (i % 2), (k) => { const n = 2 + (i % 2); return <path key={k} d={`M-34 ${8 + (k - (n - 1) / 2) * 32}L0 ${-16 + (k - (n - 1) / 2) * 32}L34 ${8 + (k - (n - 1) / 2) * 32}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.92} />; })}
            </g>
            <path d={`M${x + sx} ${y + 152 * s + bob}C${x + sx + 24 * s} ${y + 196 * s + bob} ${x + sx - 10 * s} ${y + 214 * s + bob} ${x + sx + 22 * s + 12 * wave(t, 5, ph)} ${y + 262 * s + bob}`} stroke={c} strokeWidth={6 * s} fill="none" strokeLinecap="round" />
          </g>);
      })}
      {seq(30, (i) => { const u = fr(t + i * 0.2718); return <circle key={i} cx={(i * 211) % W + 30 * Math.sin(TAU * (u + i * 0.1))} cy={1100 - u * 1150} r={2 + (i % 3) * 1.6} fill="#fff" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
    </Sv>
  );
};
