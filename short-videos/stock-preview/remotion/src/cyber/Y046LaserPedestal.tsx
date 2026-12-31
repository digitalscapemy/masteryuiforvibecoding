import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(39);
const LS = Array.from({length: 11}, (_, i) => ({y0: 130 + r() * 660, y1: 130 + r() * 660, a0: 60 + r() * 120, a1: 60 + r() * 120, k: 1 + Math.floor(r() * 2), p: r(), f: i % 3 !== 0}));
const DU = Array.from({length: 80}, () => [r() * W, 100 + r() * 760, r(), 1 + r() * 2]);
/** Bilik muzium gelap: kunci emas berputar atas pedestal, sinar laser merah menyapu silang di depan dan belakang. */
export const Y046LaserPedestal: React.FC = () => {
  const t = useT(), CX = 1220, c = Math.cos(TAU * t), sq = Math.abs(c) < 0.09 ? 0.09 * (c < 0 ? -1 : 1) : c, thick = Math.sin(TAU * t) * 14;
  const L = LS.map((l) => ({...l, a: l.y0 + wave(t, l.k, l.p) * l.a0, b: l.y1 + wave(t, l.k, l.p + 0.3) * l.a1}));
  const laser = (front: boolean) => L.filter((l) => l.f === front).map((l, i) => <g key={i} strokeLinecap="round"><path d={`M96 ${l.a}L1824 ${l.b}`} stroke="#ff1e2e" strokeWidth={26} opacity={0.1} /><path d={`M96 ${l.a}L1824 ${l.b}`} stroke="#ff2f3e" strokeWidth={9} opacity={0.35} /><path d={`M96 ${l.a}L1824 ${l.b}`} stroke="#ffb0b0" strokeWidth={2.8} />{[[96, l.a], [1824, l.b]].map(([x, y]) => <g key={x}><rect x={x - 17} y={y - 13} width={34} height={26} rx={7} fill="#2c2f38" stroke="#5b606d" strokeWidth={2.5} /><circle cx={x + (x < 900 ? 17 : -17)} cy={y} r={22} fill="url(#hot)" /></g>)}</g>);
  return (
    <AbsoluteFill style={{background: '#0a0b10'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15161f" /><stop offset="1" stopColor="#272836" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f2b36" /><stop offset="1" stopColor="#0c0b10" /></linearGradient>
          <linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1c8" stopOpacity="0.55" /><stop offset="1" stopColor="#ffe6a8" stopOpacity="0.05" /></linearGradient>
          <radialGradient id="hot"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#ff5a5a" stopOpacity="0.8" /><stop offset="1" stopColor="#ff1e2e" stopOpacity="0" /></radialGradient>
          <radialGradient id="pool"><stop offset="0" stopColor="#ffe9b8" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
          <linearGradient id="au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c2" /><stop offset="0.45" stopColor="#e6a92f" /><stop offset="1" stopColor="#8a560f" /></linearGradient>
          <linearGradient id="pd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5d5c66" /><stop offset="0.35" stopColor="#d8d4cc" /><stop offset="1" stopColor="#3b3a44" /></linearGradient>
          <linearGradient id="vl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5e0a18" /><stop offset="0.4" stopColor="#c0243a" /><stop offset="1" stopColor="#4a0612" /></linearGradient>
        </defs>
        <path d="M0 0H1920V1080H0Z" fill="#0a0b10" /><path d="M110 60H1810V800H110Z" fill="url(#bw)" /><path d="M0 0L110 60V800L0 900Z" fill="#101119" /><path d="M1920 0L1810 60V800L1920 900Z" fill="#0c0d14" /><path d="M0 0H1920L1810 60H110Z" fill="#08090d" /><path d="M110 800H1810L1920 900V1080H0V900Z" fill="url(#fl)" />
        {[330, 700, 1530].map((x, i) => <g key={x}><rect x={x} y={210} width={[200, 170, 170][i]} height={[270, 220, 240][i]} fill="#3a3140" stroke="#6b5636" strokeWidth={14} /><path d={[`M${x + 20} 450L${x + 80} 330L${x + 120} 390L${x + 160} 300L${x + 182} 450Z`, `M${x + 24} 400A60 60 0 0 1 ${x + 144} 400Z`, `M${x + 20} 420C${x + 60} 260 ${x + 120} 460 ${x + 150} 250V430H${x + 20}Z`][i]} fill="#5a4c60" /></g>)}
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${110 + i * 212.5} 800L${-360 + i * 330} 1080`} stroke="#0a090d" strokeWidth={4} opacity={0.7} />)}{[836, 888, 966].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#0a090d" strokeWidth={3} opacity={0.6} />)}
        {L.map((l, i) => <path key={i} d={`M200 ${900 + (l.a % 90)}L1720 ${900 + (l.b % 90)}`} stroke="#ff2f3e" strokeWidth={4} opacity={0.07} />)}
        <ellipse cx={CX} cy={905} rx={430} ry={70} fill="url(#pool)" opacity={0.75} />
        {laser(false)}
        <path d={`M${CX - 60} 60H${CX + 60}L${CX + 340} 905A340 52 0 0 1 ${CX - 340} 905Z`} fill="url(#sp)" opacity={0.5 + 0.03 * wave(t, 3)} /><path d={`M${CX - 72} 40H${CX + 72}L${CX + 54} 86H${CX - 54}Z`} fill="#30323c" /><ellipse cx={CX} cy={86} rx={54} ry={9} fill="#fff6dc" />
        {/* pedestal */}
        <ellipse cx={CX} cy={912} rx={190} ry={30} fill="#000" opacity={0.6} /><path d={`M${CX - 128} 660H${CX + 128}V896A128 20 0 0 1 ${CX - 128} 896Z`} fill="url(#pd)" />{[-84, -42, 0, 42, 84].map((x) => <path key={x} d={`M${CX + x} 690V898`} stroke="#2b2a33" strokeWidth={9} opacity={0.35} />)}<path d={`M${CX - 160} 640H${CX + 160}V668A160 22 0 0 1 ${CX - 160} 668Z`} fill="url(#pd)" /><ellipse cx={CX} cy={640} rx={160} ry={24} fill="#efeae0" />
        <path d={`M${CX - 116} 612Q${CX} 588 ${CX + 116} 612Q${CX + 138} 630 ${CX + 116} 644Q${CX} 664 ${CX - 116} 644Q${CX - 138} 630 ${CX - 116} 612Z`} fill="url(#vl)" /><path d={`M${CX - 96} 616Q${CX} 598 ${CX + 90} 616`} stroke="#ff7a8a" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
        {/* kunci */}
        <g transform={`translate(${CX} ${420 + wave(t, 2) * 9})`}><circle r={230} fill="url(#pool)" opacity={0.5} />
          {[1, 0].map((b) => <g key={b} transform={`translate(${b ? thick : 0} 0) scale(${sq} 1)`}><path d="M0 -170A66 66 0 0 1 22 -42V-24H34V-6H14V146H66V118H50V98H66V70H14V-6H-34V-24H-22V-42A66 66 0 0 1 0 -170ZM0 -138A34 34 0 1 0 0.1 -138Z" fillRule="evenodd" fill={b ? '#7a4a0c' : 'url(#au)'} stroke={b ? '#7a4a0c' : '#ffe9a8'} strokeWidth={2.5} /><path d="M-14 -6V146H14V-6Z" fill={b ? '#7a4a0c' : 'url(#au)'} />{!b && <path d="M-7 0V138M-48 -120A50 50 0 0 1 -8 -154" stroke="#fffbe6" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />}</g>)}
          <path transform={`translate(-34 -128) scale(${Math.max(0, wave(t, 2, 0.1)) ** 6})`} d="M0 -60L8 -8L60 0L8 8L0 60L-8 8L-60 0L-8 -8Z" fill="#fff" />
        </g>
        {laser(true)}
        {DU.map(([x, y, p, s], i) => { const n = Math.min(...L.map((l) => Math.abs(y - (l.a + ((l.b - l.a) * (x - 96)) / 1728)))); return <circle key={i} cx={x + wave(t, 1, p) * 22} cy={y + wave(t, 1, p * 3) * 14} r={s} fill={n < 16 ? '#ff9a9a' : '#fff0cc'} opacity={n < 16 ? 0.95 : 0.16} />; })}
      </svg>
    </AbsoluteFill>
  );
};
