import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Poster retro: penutup bakul rotan terbuka dan merpati pulang terbang keluar berlingkar. */
const N = 18;
export const G0066PigeonRelease: React.FC = () => {
  const t = useT(), lid = gate(t, 0.0, 0.1, 0.72, 0.9), K = '#22304a';
  const bird = (i: number) => { const s0 = 0.06 + i * 0.03, u = (((t - s0) % 1) + 1) % 1 / 0.46; if (u > 1) return null; const sd = i % 2 ? 1 : -1, an = -Math.PI / 2 + sd * (0.12 + (i % 5) * 0.17), e = Math.pow(u, 0.8), R0 = e * (880 + (i % 4) * 90), x = 620 + Math.cos(an + sd * u * 0.35) * R0 * 1.15 + u * 260, y = 800 + Math.sin(an + sd * u * 0.35) * R0, s = 0.35 + u * 0.95, f = Math.sin((t * 26 + i * 0.3) * TAU), dir = Math.cos(an) * 1.15 + 0.3 > 0 ? 1 : -1, c = i % 3 === 0 ? ['#fff8ea', '#dcd3c0'] : i % 3 === 1 ? ['#7f93ab', '#4f6480'] : ['#b9c4cf', '#7f93ab'];
    return <g key={i} transform={`translate(${x} ${y}) scale(${dir * s} ${s}) rotate(-24)`} opacity={Math.min(1, u * 8, (1 - u) * 6)}><path d={`M10 -6C0 ${-50 * f - 20} -30 ${-110 * f - 20} -70 ${-130 * f - 10}C-76 ${-80 * f} -50 ${-20 * f} -24 6Z`} fill={c[1]} stroke={K} strokeWidth={4} /><path d="M-60 6L-120 -6L-126 16L-116 30L-60 20Z" fill={c[1]} stroke={K} strokeWidth={4} /><path d={sm([-70, 12, -20, -18, 40, -20, 70, -36, 96, -24, 100, -6, 70, 10, 20, 30, -30, 30])} fill={c[0]} stroke={K} strokeWidth={4} /><path d="M96 -20L122 -12L98 -6Z" fill="#e9973a" /><circle cx={82} cy={-20} r={4} fill={K} /><path d={`M20 -4C16 ${-60 * f - 16} -6 ${-130 * f - 20} -40 ${-156 * f - 6}C-56 ${-90 * f} -40 ${-10 * f} -18 14Z`} fill={c[0]} stroke={K} strokeWidth={4} />{i % 3 && <path d={`M4 ${-50 * f - 4}l-34 ${-10 * f + 8}M-8 ${-80 * f - 6}l-30 ${-12 * f + 8}`} stroke={K} strokeWidth={7} />}</g>; };
  const wk = (x: number, y: number, w0: number, h: number) => <g>{Array.from({length: Math.round(h / 22)}, (_, j) => Array.from({length: Math.round(w0 / 44)}, (_, i) => <path key={j + '-' + i} d={`M${x + i * 44 + (j % 2) * 22 - 4} ${y + j * 22 + 11}q22 -15 48 0`} stroke={(i + j) % 2 ? '#c98a45' : '#e2ac63'} strokeWidth={15} fill="none" strokeLinecap="round" />))}</g>;
  return (
    <AbsoluteFill style={{background: '#f6e7c6'}}><Svg>
      <defs>{lg('s', [[0, '#2f7fb8'], [0.55, '#9fd0d6'], [1, '#f9e7b9']])}<clipPath id="bk"><path d="M300 800H940L900 1010H340Z" /></clipPath><clipPath id="ld"><path d="M0 0H660V70H0Z" /></clipPath></defs><rect width={W} height={H} fill="url(#s)" />
      {Array.from({length: 18}, (_, i) => <path key={i} transform={`translate(620 820) rotate(${i * 20 + t * 40})`} d="M-50 0L-150 -1900H150L50 0Z" fill="#fff6da" opacity={i % 2 ? 0.16 : 0.04} />)}
      <path d="M0 800C300 660 520 700 800 730S1400 620 1920 720V1080H0Z" fill="#5f9a6b" /><path d="M0 880C400 800 900 860 1300 820S1740 800 1920 820V1080H0Z" fill="#3f7a55" />
      {[[1480, 720], [1620, 706], [1560, 730]].map(([x, y], i) => <g key={i}><path d={`M${x - 46} ${y + 60}V${y}L${x} ${y - 46}L${x + 46} ${y}V${y + 60}Z`} fill="#fbf1da" stroke={K} strokeWidth={5} /><path d={`M${x - 60} ${y + 4}L${x} ${y - 54}L${x + 60} ${y + 4}`} stroke="#c93f2c" strokeWidth={17} fill="none" strokeLinejoin="round" /><path d={`M${x - 10} ${y + 60}v-30h20v30z`} fill={K} /></g>)}
      <ellipse cx={620} cy={1012} rx={420} ry={34} fill="#1f4a38" opacity={0.5} /><path d="M310 796H930L900 830H340Z" fill="#3a2214" />
      {Array.from({length: N}, (_, i) => N - 1 - i).map(bird)}
      <g clipPath="url(#bk)"><path d="M300 800H940L900 1010H340Z" fill="#a5682f" />{wk(290, 796, 680, 230)}</g><path d="M300 800H940L900 1010H340Z" fill="none" stroke="#5f3818" strokeWidth={9} /><path d="M288 800H952" stroke="#8a5526" strokeWidth={28} strokeLinecap="round" /><path d="M296 795H944" stroke="#e9bd7a" strokeWidth={8} strokeDasharray="26 12" strokeLinecap="round" />
      {[430, 810].map((x) => <g key={x}><path d={`M${x - 20} 800H${x + 20}V1006H${x - 20}Z`} fill="#c93f2c" stroke="#7a1f14" strokeWidth={4} /><rect x={x - 28} y={866} width={56} height={44} rx={6} fill="#f2c14e" stroke="#8a5a10" strokeWidth={5} /></g>)}
      <g transform={`translate(292 790) rotate(${-lid * 112})`}><path d="M0 -58H660V0H0Z" fill="#a5682f" /><g transform="translate(0 -58)" clipPath="url(#ld)">{wk(-6, 0, 690, 66)}</g><path d="M0 -58H660V0H0Z" fill="none" stroke="#5f3818" strokeWidth={9} /><path d="M270 -58Q330 -110 390 -58" stroke="#7a1f14" strokeWidth={17} fill="none" /></g>
      {R(9, 22, (r, i) => { const u = (((t - 0.1 - r() * 0.5) % 1) + 1) % 1, v = u * 2; return v > 1 ? null : <path key={i} transform={`translate(${620 + (r() - 0.5) * 700 * v + wave(t, 3, r()) * 20} ${760 - Math.sin(v * 2.4) * 380}) rotate(${r() * 360 + v * 240})`} d="M-26 0Q0 -13 28 0Q0 11 -26 0Z" fill="#fff8ea" stroke={K} strokeWidth={2} opacity={1 - v} />; })}
    </Svg></AbsoluteFill>
  );
};
