import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan rentas buku cerita: kereta lombong ditinggalkan di terowong bawah tanah, tanglung berayun, air menitis, kristal berkelip. */
const r = mulberry32(348);
const wob = (y0: number, a: number, s: number) => Array.from({length: 33}, (_, i) => `${i * 62 - 20} ${(y0 + a * Math.sin(i * 0.7 + s) + a * 0.6 * Math.sin(i * 1.7 + s * 2)).toFixed(0)}`).join('L');
const ST = Array.from({length: 150}, () => ({x: r() * W, y: 190 + r() * 890, a: 5 + r() * 24, b: 4 + r() * 13, q: r() * 180, c: ['#3a241d', '#5d3d2c', '#7a5438', '#2c1a17'][Math.floor(r() * 4)]}));
const GR = Array.from({length: 520}, () => ({x: r() * W, y: r() * H, s: 0.7 + r() * 1.9, l: r() > 0.5}));
const CRY = [[230, 830, 1.1, -20], [300, 850, 0.8, 14], [1640, 846, 1.2, 12], [1730, 850, 0.8, -16], [560, 372, 0.7, 176], [1390, 366, 0.8, 190], [90, 560, 0.7, 84]];
const TUN = 'M-20 470C180 430 300 380 520 366S1200 350 1420 372S1760 440 1940 460V880C1500 900 400 896 -20 876Z';
export const W348MineCart: React.FC = () => {
  const t = useT(), sw = 13 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#4a2f24'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s348" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb7bd" /><stop offset="1" stopColor="#e9d9b0" /></linearGradient><radialGradient id="l348"><stop offset="0" stopColor="#ffd98a" stopOpacity=".95" /><stop offset=".3" stopColor="#ffb14e" stopOpacity=".5" /><stop offset="1" stopColor="#ff9a3a" stopOpacity="0" /></radialGradient><radialGradient id="c348"><stop offset="0" stopColor="#7ff5f0" stopOpacity=".6" /><stop offset="1" stopColor="#7ff5f0" stopOpacity="0" /></radialGradient><linearGradient id="t348" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#170e12" /><stop offset="1" stopColor="#33201c" /></linearGradient></defs>
      <rect width={W} height={210} fill="url(#s348)" /><path d="M0 150C200 90 420 130 640 96S1100 130 1360 92S1740 130 1920 100V220H0Z" fill="#7d9068" />
      {/* rangka angkut kecil di permukaan */}
      <g transform="translate(1330 120)" stroke="#33231c" strokeWidth={8} fill="none"><path d="M-46 40L-12 -84H12L46 40M-34 0H34M-24 -40H24M-34 0L24 -40M34 0L-24 -40" /><g transform={`translate(0 -92) rotate(${t * 360})`}><circle r={24} /><path d="M-24 0H24M0 -24V24" strokeWidth={5} /></g></g>{[120, 330, 560, 1560, 1780].map((x, i) => <g key={x} transform={`translate(${x} ${122 + (i % 2) * 12})`}><path d="M-5 20V-20H5V20Z" fill="#33231c" /><path d={`M0 -94L${26} -14H-26Z`} fill="#4d6a49" transform={`rotate(${2 * wave(t, 2, i * 0.2)})`} /></g>)}
      <path d={`M${wob(186, 10, 1)}V1100H-20Z`} fill="#6b4630" /><path d={`M${wob(282, 15, 3)}V1100H-20Z`} fill="#573726" /><path d={`M${wob(640, 24, 5)}V1100H-20Z`} fill="#46291f" /><path d={`M${wob(940, 18, 7)}V1100H-20Z`} fill="#341e1a" />
      {ST.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.a} ry={s.b} fill={s.c} opacity={0.65} transform={`rotate(${s.q} ${s.x} ${s.y})`} />)}
      {/* aci tegak ke permukaan */}<path d="M1290 100H1370V400H1290Z" fill="#170e12" /><path d={`M1330 100V${330 + 14 * wave(t, 1)}`} stroke="#a58a62" strokeWidth={6} />
      <path d={TUN} fill="url(#t348)" /><path d={TUN} fill="none" stroke="#8a6242" strokeWidth={16} strokeDasharray="46 9 20 12" opacity={0.6} />
      {/* vena emas nipis dan dinding dalam */}
      <path d="M60 640L190 610L260 650L420 600L520 630M1500 610L1620 650L1700 600L1880 640" stroke="#c98f3a" strokeWidth={7} fill="none" opacity={0.7} strokeLinejoin="round" />
      {CRY.map(([x, y, s, a], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={130 * s} fill="url(#c348)" opacity={0.45 + 0.4 * wave(t, 2, i * 0.27)} /><g transform={`rotate(${a}) scale(${s})`}>{[[-22, 62, -18], [0, 104, 0], [24, 72, 20]].map(([dx, h, q]) => <g key={dx} transform={`translate(${dx} 6) rotate(${q})`}><path d={`M-15 0V${-h + 20}L0 ${-h}L15 ${-h + 20}V0Z`} fill="#3aa9b4" /><path d={`M-15 0V${-h + 20}L0 ${-h}L-2 0Z`} fill="#a8fbf4" /></g>)}</g></g>)}
      {/* sokongan kayu */}
      {[420, 960, 1500].map((x, i) => <g key={x} stroke="#241510" strokeWidth={6} strokeLinejoin="round"><path d={`M${x - 156} 880L${x - 142} 420H${x - 106}L${x - 116} 880Z`} fill="#8a5d3b" /><path d={`M${x + 156} 880L${x + 142} 420H${x + 106}L${x + 116} 880Z`} fill="#75492c" /><path d={`M${x - 180} 388H${x + 180}V430H${x - 180}Z`} fill="#a06f47" transform={i === 1 ? `rotate(3 ${x} 400)` : undefined} /><path d={`M${x - 120} 402H${x + 60}M${x - 40} 416H${x + 140}`} stroke="#6a4128" strokeWidth={4} /></g>)}
      {/* landasan */}
      {Array.from({length: 20}, (_, i) => <rect key={i} x={i * 102 - 30} y={866} width={62} height={18} rx={4} fill="#6a4128" />)}<path d="M-20 858H1940" stroke="#9aa3a4" strokeWidth={10} />
      <circle cx={960 + sw * -4} cy={560} r={520} fill="url(#l348)" opacity={0.72 + 0.06 * wave(t, 7)} />
      {/* kereta */}
      <g transform="translate(1030 856)"><ellipse cy={8} rx={230} ry={14} fill="#0c0709" opacity={0.7} /><path d="M-200 -214H200L156 -44H-156Z" fill="#6d7678" stroke="#1a1213" strokeWidth={8} strokeLinejoin="round" /><path d="M-200 -214H-60L-70 -44H-156Z" fill="#98a3a2" /><path d="M-214 -230H214V-200H-214Z" fill="#b2612f" stroke="#1a1213" strokeWidth={7} /><path d="M-176 -110H176M-100 -196L-84 -50M0 -196V-50M100 -196L84 -50" stroke="#3b4244" strokeWidth={9} />{[[-140, -150], [-40, -80], [60, -150], [134, -84]].map(([x, y]) => <path key={x} d={`M${x} ${y}q14 22 6 46`} stroke="#b2612f" strokeWidth={13} opacity={0.65} strokeLinecap="round" />)}
        <path d="M-180 -230C-150 -268 -110 -248 -90 -270C-60 -290 -30 -252 0 -256C40 -290 80 -250 110 -262C150 -266 160 -240 180 -230Z" fill="#2b2023" stroke="#1a1213" strokeWidth={6} />{[-100, 100].map((x) => <g key={x} transform={`translate(${x} -30)`}><circle r={38} fill="#2f3638" stroke="#1a1213" strokeWidth={7} /><path d="M-26 0H26M0 -26V26" stroke="#7d8787" strokeWidth={8} /><circle r={10} fill="#b2612f" /></g>)}
        {/* sawang */}<path d="M200 -214L300 -300M200 -170L304 -260M200 -120L296 -190M226 -236Q240 -190 224 -142M262 -268Q276 -220 258 -166" stroke="#e8dcc8" strokeWidth={2.6} opacity={0.5} fill="none" /></g>
      {/* beliung bersandar */}<g transform="translate(720 860) rotate(20)" stroke="#1a1213" strokeWidth={6} strokeLinejoin="round"><path d="M-9 0V-240H9V0Z" fill="#a06f47" /><path d="M-96 -206C-50 -262 50 -262 96 -206C50 -236 -50 -236 -96 -206Z" fill="#98a3a2" /></g>
      {/* tanglung */}
      <g transform={`translate(960 430) rotate(${sw})`}><path d="M0 -6V66" stroke="#d8c7a0" strokeWidth={6} /><path d="M-30 74C-30 52 30 52 30 74" stroke="#b2612f" strokeWidth={7} fill="none" /><path d="M-32 74H32L26 92H-26Z" fill="#b2612f" /><rect x={-25} y={92} width={50} height={64} rx={10} fill="#ffe7a8" /><path d={`M0 146C-16 ${132} -8 ${116 + 3 * wave(t, 9)} 0 ${102 + 5 * wave(t, 7)}C8 116 16 132 0 146Z`} fill="#ff9330" /><path d="M-32 156H32V172H-32Z" fill="#b2612f" /><path d="M-25 92V156M25 92V156" stroke="#6a3a1e" strokeWidth={6} /></g>
      {/* titisan air */}
      {[[330, 0], [620, 0.4], [1290, 0.7], [1560, 0.25]].map(([x, p], i) => { const q = (t * 3 + p) % 1, d = Math.min(1, q / 0.55); return <g key={i}>{q < 0.55 ? <path d={`M${x} ${384 + d * d * 470}q-9 18 0 24q9 -6 0 -24Z`} fill="#a8e6ea" /> : <ellipse cx={x} cy={866} rx={(q - 0.55) * 120} ry={(q - 0.55) * 16} fill="none" stroke="#a8e6ea" strokeWidth={4} opacity={(1 - q) * 2} />}</g>; })}
      {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.l ? '#fff3d8' : '#1a0e0c'} opacity={0.17} />)}
    </svg></AbsoluteFill>
  );
};
