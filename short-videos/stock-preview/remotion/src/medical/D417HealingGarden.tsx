import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Taman terapi hospital gaya cat air: buluh shishi-odoshi berjungkit, kolam batu, wakaf, pokok ceri. Ruang teks kiri atas. */
const blob = (sd: number, rx: number, ry: number, j = 0.16) => { const r = mulberry32(sd), n = 12, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * j * 2; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; }); let d = ''; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += i ? `Q${a.map((v) => v.toFixed(1)).join(' ')} ${m.map((v) => v.toFixed(1)).join(' ')}` : `M${m.map((v) => v.toFixed(1)).join(' ')}`; } const a = p[0], b = p[1]; return d + `Q${a.map((v) => v.toFixed(1)).join(' ')} ${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}Z`; };
/** Sapuan cat air: beberapa lapisan telus + tepi gelap */
const Wash: React.FC<{x: number; y: number; rx: number; ry: number; c: string; sd: number; o?: number; e?: string}> = ({x, y, rx, ry, c, sd, o = 0.34, e}) => <g transform={`translate(${x} ${y})`}>{[1.06, 1, 0.88].map((k, i) => <path key={i} d={blob(sd + i, rx * k, ry * k)} fill={c} opacity={o} transform={`translate(${i * 3} ${i * -2})`} />)}<path d={blob(sd + 1, rx, ry)} fill="none" stroke={e ?? c} strokeWidth={2.6} opacity={0.5} /></g>;
const PET = (() => { const r = mulberry32(8); return Array.from({length: 34}, () => ({x: 900 + r() * 1000, p: r(), k: 1, s: 0.6 + r() * 0.8, d: r()})); })();
const BLOS = (() => { const r = mulberry32(15); return Array.from({length: 34}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: Math.cos(a) * q * 290, y: Math.sin(a) * q * 150, s: 40 + r() * 52, c: r()}; }); })();
const TX = (() => { const r = mulberry32(31); return Array.from({length: 420}, () => [r() * W, r() * H, 1 + r() * 2.4, r()]); })();
export const D417HealingGarden: React.FC = () => {
  const t = useT(), u = (t * 2) % 1, tip = u < 0.72 ? -13 + 4 * (u / 0.72) ** 3 : u < 0.78 ? -9 + 36 * ((u - 0.72) / 0.06) : u < 0.86 ? 27 : u < 0.92 ? 27 - 43 * ((u - 0.86) / 0.06) : -16 + 3 * ((u - 0.92) / 0.08), out = Math.max(0, 1 - Math.abs(u - 0.83) / 0.06), fill = u < 0.74 ? u / 0.74 : 0;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6f1f3" /><stop offset="0.45" stopColor="#fbf8ee" /><stop offset="1" stopColor="#eef0d8" /></linearGradient><linearGradient id="bb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c3cf7a" /><stop offset="0.5" stopColor="#8fa64e" /><stop offset="1" stopColor="#5d7434" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#pp)" />
      <Wash x={420 + wave(t, 1) * 20} y={210} rx={420} ry={110} c="#bcdbe4" sd={3} o={0.2} /><Wash x={1100 + wave(t, 1, 0.3) * 20} y={150} rx={360} ry={80} c="#f6d3cf" sd={9} o={0.2} />
      <Wash x={300} y={700} rx={520} ry={150} c="#a9c6b4" sd={20} o={0.28} /><Wash x={1050} y={690} rx={620} ry={130} c="#b9cfae" sd={25} o={0.28} />
      {/* wakaf */}
      <g transform="translate(700 700)"><path d="M-150 0V-150M150 0V-150M-70 0V-150M70 0V-150" stroke="#8c6248" strokeWidth={13} strokeLinecap="round" opacity={0.85} /><path d="M-160 -40H160M-160 -14H160" stroke="#a87c5c" strokeWidth={8} opacity={0.8} /><path d="M-230 -140C-150 -160 -60 -210 0 -262C60 -210 150 -160 230 -140C150 -132 -150 -132 -230 -140Z" fill="#6f8f8a" opacity={0.85} /><path d="M-230 -140C-150 -160 -60 -210 0 -262C10 -210 10 -160 -20 -136Z" fill="#8fb0a8" opacity={0.7} /><path d="M-190 10H190V26H-190Z" fill="#b89374" opacity={0.8} /></g>
      <Wash x={450} y={730} rx={90} ry={70} c="#7ea777" sd={40} /><Wash x={930} y={738} rx={110} ry={62} c="#86b07c" sd={44} /><Wash x={330} y={750} rx={70} ry={48} c="#e2a4b2" sd={47} o={0.3} />
      <path d="M0 770C300 740 700 770 1000 752C1400 732 1700 760 1920 744V1080H0Z" fill="#cbdba6" opacity={0.75} /><path d="M0 830C400 790 900 830 1920 800V1080H0Z" fill="#b2cb8b" opacity={0.6} />
      {/* laluan batu ke wakaf */}
      {[[690, 752, 60, 12], [650, 784, 72, 15], [590, 824, 86, 19], [500, 876, 104, 25], [370, 946, 128, 33]].map(([x, y, a, b], i) => <Wash key={i} x={x} y={y} rx={a} ry={b} c="#c9bfb0" sd={50 + i} o={0.42} e="#8d8172" />)}
      {/* pokok ceri */}
      <path d="M1730 860C1716 740 1740 640 1690 560C1660 510 1600 480 1550 470M1716 620C1740 560 1800 520 1850 500M1700 580C1690 520 1700 470 1720 430" stroke="#7b5548" strokeWidth={30} strokeLinecap="round" fill="none" opacity={0.85} /><path d="M1718 850C1706 740 1728 640 1682 566" stroke="#a37a68" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.8} />
      <g transform={`translate(1690 390) rotate(${wave(t, 1) * 1.2})`}>{BLOS.map((b, i) => <path key={i} transform={`translate(${b.x + wave(t, 2, b.c) * 4} ${b.y})`} d={blob(100 + i, b.s, b.s * 0.8, 0.2)} fill={['#f3b3c4', '#f8cfd8', '#e994ad', '#fbe2e6'][Math.floor(b.c * 4)]} opacity={0.5} />)}</g>
      {/* kolam */}
      <Wash x={1240} y={930} rx={420} ry={96} c="#8dc4c6" sd={70} o={0.5} e="#4f8a90" /><Wash x={1240} y={950} rx={330} ry={62} c="#5fa7b0" sd={74} o={0.3} />
      {[0, 1, 2, 3].map((i) => { const q = (t * 4 + i / 4) % 1; return <ellipse key={i} cx={1130} cy={930} rx={20 + q * 220} ry={5 + q * 48} fill="none" stroke="#fff" strokeWidth={4} opacity={0.75 * (1 - q)} />; })}
      {[[1420, 962, 0], [1480, 930, 0.3], [1360, 990, 0.6]].map(([x, y, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 6} ${y})`}><path d="M0 0L46 -10A48 16 0 1 1 40 8Z" fill="#6f9f63" opacity={0.85} />{i === 0 && <g>{[-40, -14, 14, 40].map((a) => <path key={a} transform={`translate(-10 -4) rotate(${a})`} d="M0 0C-14 -14 -12 -34 0 -44C12 -34 14 -14 0 0Z" fill="#f3b3c4" stroke="#d9829c" strokeWidth={2} opacity={0.95} />)}</g>}</g>)}
      {[[850, 960, 74, 40], [930, 1010, 90, 44], [1080, 1036, 110, 40], [1290, 1048, 120, 38], [1500, 1030, 100, 42], [1640, 980, 80, 44], [1660, 920, 62, 36], [840, 900, 60, 34]].map(([x, y, a, b], i) => <Wash key={i} x={x} y={y} rx={a} ry={b} c={i % 2 ? '#a7a59d' : '#8f938f'} sd={80 + i * 3} o={0.45} e="#5f635f" />)}
      {/* shishi-odoshi */}
      <path d="M770 900V560" stroke="url(#bb)" strokeWidth={0} /><rect x={862} y={520} width={34} height={410} rx={12} fill="url(#bb)" opacity={0.92} /><path d="M862 640H896M862 780H896" stroke="#5d7434" strokeWidth={6} /><g transform="rotate(9 880 566)"><rect x={858} y={548} width={184} height={30} rx={12} fill="url(#bb)" /><path d="M960 548V578" stroke="#5d7434" strokeWidth={5} /></g>
      <path d={`M${1040 + wave(t, 7) * 1.5} 588C1050 620 1052 660 ${1052 + wave(t, 5) * 2} ${712 - tip * 0.4}`} stroke="#8fcbd6" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.85} /><path d="M1040 590C1048 620 1050 660 1051 700" stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.8} />
      <path d="M1168 930V716M1212 930V716" stroke="#8c6248" strokeWidth={17} strokeLinecap="round" /><Wash x={1330} y={858} rx={62} ry={36} c="#8f938f" sd={120} o={0.5} e="#5f635f" />
      <g transform={`translate(1190 752) rotate(${-tip})`}><path d="M-160 -26L-196 24H176V-26Z" fill="url(#bb)" /><path d="M-160 -26L-196 24L-184 26C-160 20 -148 -10 -150 -26Z" fill="#4c5f2b" /><path d="M-40 -26V24M80 -26V24" stroke="#5d7434" strokeWidth={6} /><path d={`M-176 ${14 - fill * 14}Q-150 ${10 - fill * 14} -130 ${16 - fill * 8}L-140 20H-182Z`} fill="#8fcbd6" opacity={fill * 0.9} /></g><circle cx={1190} cy={752} r={10} fill="#5b3d2e" />
      {out > 0 && <path d={`M1016 ${830}C1006 860 1004 890 ${1008} 930`} stroke="#8fcbd6" strokeWidth={26 * out} strokeLinecap="round" fill="none" opacity={0.9} />}
      {out > 0 && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={1008 + (i - 2.5) * 22 * (1.5 - out)} cy={924 - Math.abs(Math.sin(i * 2)) * 34 * out} r={5} fill="#8fcbd6" opacity={out} />)}
      {[[780, 980], [1590, 1010], [1010, 1070]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`}>{[-34, -18, -4, 10, 26, 40].map((a, i) => <path key={i} transform={`rotate(${a + wave(t, 2, i * 0.1 + k * 0.3) * 4})`} d="M-5 0Q-8 -60 0 -110Q6 -60 5 0Z" fill={i % 2 ? '#6f9f63' : '#8fb86f'} opacity={0.75} />)}</g>)}
      {PET.map((q, i) => { const v = (q.p + t) % 1; return <path key={i} transform={`translate(${q.x - v * 300 + wave(t, 2, q.d) * 40} ${380 + v * 620}) rotate(${v * 360 + q.d * 360}) scale(${q.s * Math.min(1, v * 8, (1 - v) * 8)})`} d="M0 0C-14 -8 -14 -24 0 -30C14 -24 14 -8 0 0Z" fill="#ee9fb5" opacity={0.85} />; })}
      {TX.map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill={o > 0.5 ? '#fff' : '#8d8a6a'} opacity={0.12 + o * 0.12} />)}
    </svg></AbsoluteFill>
  );
};
