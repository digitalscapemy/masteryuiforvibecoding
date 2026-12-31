import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tong kayu data bocor: tiga lubang memancut bit bercahaya ke dalam baldi di bilik bawah tanah. */
const BX = 1380, TOP = 250, BOT = 900;
const half = (y: number) => 215 + 62 * Math.sin((Math.PI * (y - TOP)) / (BOT - TOP));
const HOLES = [{x: -226, y: 470, tx: 860, ty: 838, k: 5}, {x: -252, y: 590, tx: 930, ty: 838, k: 6}, {x: -232, y: 705, tx: 990, ty: 838, k: 7}];
const arc = (h: typeof HOLES[0], u: number) => {
  const x0 = BX + h.x, y0 = h.y;
  return [x0 + (h.tx - x0) * u, y0 + (h.ty - y0) * (0.12 * u + 0.88 * u * u)];
};
const R = mulberry32(4);
const BITS = HOLES.flatMap((h, i) => Array.from({length: 46}, () => ({h, i, p: R(), o: (R() - 0.5) * 2, s: 5 + R() * 9, r: R() * 90, c: R()})));
const STONES = Array.from({length: 9}, (_, r) => Array.from({length: 13}, (_, c) => ({x: c * 165 - 80 + (r % 2) * 82 + R() * 14, y: r * 92 - 10, w: 146 + R() * 12, h: 78 + R() * 6, l: R()}))).flat();
const GRAIN = Array.from({length: 60}, () => ({a: R() * 2 - 1, y: TOP + 40 + R() * 540, l: 40 + R() * 120}));

export const Y201LeakyBarrel: React.FC = () => {
  const t = useT();
  const edge = (s: number) => Array.from({length: 21}, (_, i) => { const y = TOP + ((BOT - TOP) * i) / 20; return `${BX + s * half(y)} ${y}`; });
  const stave = (a: number) => Array.from({length: 13}, (_, i) => { const y = TOP + ((BOT - TOP) * i) / 12; return `${BX + Math.sin(a) * half(y)} ${y + Math.cos(a) * 26}`; }).join('L');
  const body = `M${edge(-1).join('L')}Q${BX} ${BOT + 56} ${edge(1)[20]}L${edge(1).reverse().join('L')}Q${BX} ${TOP + 56} ${edge(-1)[0]}Z`;
  const glow = 0.8 + 0.1 * wave(t, 3) + 0.06 * wave(t, 7);
  return (
    <AbsoluteFill style={{background: '#120e14'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wood" x1="0" x2="1"><stop offset="0" stopColor="#2f170c" /><stop offset="0.22" stopColor="#8a4f27" /><stop offset="0.5" stopColor="#c98243" /><stop offset="0.72" stopColor="#8b4d25" /><stop offset="1" stopColor="#26120a" /></linearGradient>
          <linearGradient id="iron" x1="0" x2="1"><stop offset="0" stopColor="#15161c" /><stop offset="0.3" stopColor="#5d6270" /><stop offset="0.48" stopColor="#b9bfcb" /><stop offset="0.62" stopColor="#565b69" /><stop offset="1" stopColor="#101116" /></linearGradient>
          <linearGradient id="zinc" x1="0" x2="1"><stop offset="0" stopColor="#27333d" /><stop offset="0.3" stopColor="#8fa3af" /><stop offset="0.5" stopColor="#d5e2e6" /><stop offset="0.8" stopColor="#5a6c78" /><stop offset="1" stopColor="#1d272f" /></linearGradient>
          <radialGradient id="lamp" cx="0.86" cy="0.02" r="0.9"><stop offset="0" stopColor="#ffb765" stopOpacity="0.55" /><stop offset="0.5" stopColor="#a3562a" stopOpacity="0.2" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
          <radialGradient id="cy"><stop offset="0" stopColor="#a8fff4" stopOpacity="0.85" /><stop offset="0.25" stopColor="#38e0d8" stopOpacity="0.42" /><stop offset="1" stopColor="#0aa3b5" stopOpacity="0" /></radialGradient>
          <radialGradient id="dark" cx="0.68" cy="0.55" r="0.75"><stop offset="0.3" stopColor="#0b0810" stopOpacity="0" /><stop offset="1" stopColor="#07050a" stopOpacity="0.88" /></radialGradient>
          <linearGradient id="fl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3a2b2b" /><stop offset="1" stopColor="#150f13" /></linearGradient>
          <linearGradient id="pool" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d6fffa" /><stop offset="1" stopColor="#1fb9c0" /></linearGradient>
        </defs>
        {STONES.map((s, i) => <g key={i}><rect x={s.x} y={s.y} width={s.w} height={s.h} rx={16} fill={`rgb(${46 + s.l * 20},${38 + s.l * 16},${45 + s.l * 14})`} /><path d={`M${s.x + 14} ${s.y + 5}H${s.x + s.w - 16}`} stroke="#8b7370" strokeWidth={3} opacity={0.3} strokeLinecap="round" /></g>)}
        <rect y={790} width={W} height={290} fill="url(#fl)" />
        {[826, 878, 950, 1040].map((y, i) => <path key={y} d={`M0 ${y}H1920`} stroke="#0c080b" strokeWidth={4 + i * 2} />)}
        <rect width={W} height={H} fill="url(#lamp)" />
        <ellipse cx={920} cy={930} rx={560} ry={150} fill="url(#cy)" opacity={glow * 0.5} />
        <ellipse cx={BX + 20} cy={952} rx={360} ry={48} fill="#060406" opacity={0.8} />
        {/* alas kayu */}
        <path d={`M${BX - 250} 925h500l26 48h-552z`} fill="#4a2a18" /><path d={`M${BX - 250} 925h500`} stroke="#a26a3e" strokeWidth={5} />
        <path d={body} fill="url(#wood)" />
        {[-1.32, -1.02, -0.74, -0.47, -0.2, 0.06, 0.33, 0.6, 0.88, 1.17].map((a) => <g key={a}><path d={`M${stave(a)}`} stroke="#2a1409" strokeWidth={5} fill="none" /><path d={`M${stave(a + 0.02)}`} stroke="#eaa765" strokeWidth={1.6} fill="none" opacity={0.5} /></g>)}
        {GRAIN.map((g, i) => <path key={i} d={`M${BX + g.a * half(g.y) * 0.95} ${g.y}q${g.a * 7} ${g.l / 2} 0 ${g.l}`} stroke="#3c1d0d" strokeWidth={2} opacity={0.45} fill="none" />)}
        {[285, 385, 765, 862].map((y) => <g key={y}><path d={`M${BX - half(y)} ${y}Q${BX} ${y + 58} ${BX + half(y)} ${y}V${y + 32}Q${BX} ${y + 90} ${BX - half(y + 32)} ${y + 32}Z`} fill="url(#iron)" />{[-0.6, 0.05, 0.7].map((a) => <circle key={a} cx={BX + a * half(y)} cy={y + 16 + 28 * Math.cos(a)} r={7} fill="#d3d8e0" stroke="#1b1d24" strokeWidth={3} />)}</g>)}
        <ellipse cx={BX} cy={TOP} rx={215} ry={30} fill="#6b3b1d" stroke="#2a1409" strokeWidth={6} /><ellipse cx={BX} cy={TOP + 4} rx={190} ry={22} fill="#a8662f" />
        {/* pancutan */}
        {HOLES.map((h, i) => {
          const pts = Array.from({length: 22}, (_, k) => { const u = k / 21, [x, y] = arc(h, u); return [x, y + wave(t, h.k, -u * 2 + i * 0.3) * 5 * u]; });
          return (
            <g key={i}>
              <circle cx={BX + h.x + 6} cy={h.y} r={62} fill="url(#cy)" />
              <path d={`M${pts.map((p) => p.join(' ')).join('L')}`} stroke="#19b9c4" strokeWidth={26} opacity={0.28} fill="none" strokeLinecap="round" />
              <path d={`M${pts.map((p) => p.join(' ')).join('L')}`} stroke="#8ff7ee" strokeWidth={9} opacity={0.6} fill="none" strokeLinecap="round" />
              <ellipse cx={BX + h.x + 4} cy={h.y} rx={13} ry={18} fill="#eafffb" stroke="#2a1409" strokeWidth={5} />
            </g>
          );
        })}
        {BITS.map((b, i) => {
          const u = (b.p + t * b.h.k) % 1, [x, y] = arc(b.h, u), s = b.s * (0.7 + 0.5 * Math.sin(Math.PI * u));
          return <rect key={i} x={-s / 2} y={-s / 2} width={s} height={s} rx={1.5} transform={`translate(${x + b.o * 22 * u} ${y + b.o * 14}) rotate(${b.r + 360 * u})`} fill={b.c > 0.8 ? '#fff' : b.c > 0.3 ? '#7ff5ea' : '#2bd0d6'} />;
        })}
        {/* baldi */}
        <ellipse cx={925} cy={1003} rx={190} ry={26} fill="#050305" opacity={0.75} />
        <path d="M762 836L800 992Q925 1026 1050 992L1088 836Z" fill="url(#zinc)" />
        <path d="M773 880Q925 920 1077 880M790 950Q925 986 1060 950" stroke="#22303a" strokeWidth={5} fill="none" /><path d="M773 886Q925 926 1077 886" stroke="#eef8fa" strokeWidth={2} fill="none" opacity={0.7} />
        <ellipse cx={925} cy={836} rx={165} ry={34} fill="#1d2a33" stroke="#c7d8de" strokeWidth={7} />
        <ellipse cx={925} cy={843} rx={150} ry={25} fill="url(#pool)" />
        {[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 5 + i / 6) % 1; return <ellipse key={i} cx={862 + (i % 3) * 60} cy={843} rx={6 + u * 48} ry={2 + u * 10} fill="none" stroke="#fff" strokeWidth={4 * (1 - u)} opacity={1 - u} />; })}
        {Array.from({length: 26}, (_, i) => { const u = (t * 6 + i * 0.137) % 1, d = ((i * 53) % 100) / 50 - 1; return <rect key={i} x={862 + (i % 3) * 62 + d * 70 * u} y={832 - Math.sin(Math.PI * u) * (40 + (i % 5) * 16)} width={8 * (1 - u) + 1} height={8 * (1 - u) + 1} fill="#c6fffa" opacity={Math.sin(Math.PI * u)} />; })}
        <path d="M762 836Q720 960 925 990" stroke="#90a4b0" strokeWidth={7} fill="none" opacity={0.7} />
        <circle cx={925} cy={760} r={280} fill="url(#cy)" opacity={0.22 * glow} />
        {Array.from({length: 22}, (_, i) => <circle key={i} cx={(i * 331) % 1900 + wave(t, 1, i * 0.21) * 30} cy={120 + ((i * 197) % 700) + wave(t, 1, i * 0.37) * 22} r={1.6 + (i % 3)} fill="#ffcf96" opacity={0.25 + 0.2 * Math.sin(TAU * (t * 2 + i * 0.3))} />)}
        <rect width={W} height={H} fill="url(#dark)" />
      </svg>
    </AbsoluteFill>
  );
};
