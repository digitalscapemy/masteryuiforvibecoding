import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(199), CX = 1180, CY = 545;
const EDGE = 'M690 560C680 380 800 210 1010 172C1200 140 1450 180 1580 330C1690 460 1690 640 1590 770C1470 920 1240 960 1030 926C830 896 700 750 690 560Z';
const BB = Array.from({length: 46}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: CX + Math.cos(a) * q * 430, y: CY + 10 + Math.sin(a) * q * 320, s: 3 + r() ** 2 * 19, p: r()}; });
const FK = Array.from({length: 70}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: CX + Math.cos(a) * q * 440, y: CY + Math.sin(a) * q * 330, s: 2 + r() * 7, a: r() * 180, o: 0.15 + r() * 0.35}; });
const DU = Array.from({length: 46}, () => [r() * W, r() * H, r(), 1.4 + r() * 2.6]);
/** Pepijat litar purba terperangkap dalam batu ambar: cahaya melintas dari belakang, gelembung berkilau, jejak litar masih berdenyut. */
export const Y099AmberBug: React.FC = () => {
  const t = useT(), lx = CX + 420 * Math.sin(TAU * t), g = 0.5 + 0.5 * wave(t, 3), px = -Math.sin(TAU * t) * 10;
  const leg = (s: number, d: string, w: number, i: number) => <g key={`${s}${i}`} transform={`scale(1 ${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#1f0c04" strokeWidth={w + 7} /><path d={d} stroke="#5e2c10" strokeWidth={w} /><path d={d} stroke="#c9813a" strokeWidth={w * 0.3} opacity={0.8} /></g>;
  return (
    <AbsoluteFill style={{background: '#1c0f08'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={1250}><stop offset="0" stopColor="#7a431a" /><stop offset="0.4" stopColor="#3f220f" /><stop offset="1" stopColor="#120905" /></radialGradient>
          <radialGradient id="am" gradientUnits="userSpaceOnUse" cx={lx} cy={CY - 60} r={640}><stop offset="0" stopColor="#fff0a8" /><stop offset="0.22" stopColor="#ffcf4a" /><stop offset="0.55" stopColor="#f0931e" /><stop offset="1" stopColor="#8a3a0a" /></radialGradient>
          <radialGradient id="ed" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={510}><stop offset="0.66" stopColor="#5e2206" stopOpacity="0" /><stop offset="1" stopColor="#4a1804" stopOpacity="0.88" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffb83a" stopOpacity="0.6" /><stop offset="1" stopColor="#ff9a1e" stopOpacity="0" /></radialGradient>
          <linearGradient id="bo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f4a1c" /><stop offset="0.4" stopColor="#4a200c" /><stop offset="1" stopColor="#1f0c04" /></linearGradient>
          <linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f220f" /><stop offset="1" stopColor="#120905" /></linearGradient>
          <linearGradient id="hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <clipPath id="c"><path d={EDGE} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={lx} cy={CY - 40} r={760} fill="url(#gl)" opacity={0.7} />
        {[[180, 200, 90], [420, 120, 46], [330, 420, 60], [90, 560, 40], [1810, 160, 80]].map(([x, y, q], i) => <circle key={i} cx={x + wave(t, 1, i * 0.2) * 16} cy={y} r={q} fill="#ffb84a" opacity={0.07 + 0.03 * wave(t, 1, i * 0.3)} />)}
        <path d="M0 880C500 850 1400 850 1920 884V1080H0Z" fill="url(#sf)" /><path d="M0 880C500 850 1400 850 1920 884" stroke="#c98a4a" strokeWidth={4} fill="none" opacity={0.6} /><ellipse cx={CX + (CX - lx) * 0.3} cy={962} rx={470} ry={46} fill="#0a0402" opacity={0.6} /><ellipse cx={CX + (CX - lx) * 0.5} cy={976} rx={350} ry={28} fill="#ffb02e" opacity={0.42} />
        <path d={EDGE} fill="url(#am)" />
        <g clipPath="url(#c)">
          {/* aliran resin */}
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M640 ${270 + i * 118}C860 ${210 + i * 112 + 14 * wave(t, 1, i * 0.17)} 1060 ${370 + i * 96} 1290 ${270 + i * 118}S1620 ${230 + i * 126} 1740 ${300 + i * 118}`} stroke={i % 2 ? '#fff2b0' : '#b8560e'} strokeWidth={24 + (i % 3) * 14} fill="none" opacity={0.15} />)}
          {FK.map((f, i) => <path key={i} d={`M${-f.s} 0L0 ${-f.s * 0.6}L${f.s} 0L0 ${f.s * 0.7}Z`} fill="#4a1804" opacity={f.o} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} />)}
          <path d="M790 720C880 660 930 700 1010 640M1470 330C1420 390 1450 430 1380 480" stroke="#fff0b0" strokeWidth={5} fill="none" opacity={0.4} /><path d="M1500 760C1420 700 1400 760 1330 720L1360 800Z" fill="#fff0b0" opacity={0.14} />
          {/* pepijat */}
          <g transform={`translate(${CX - 10 + px} ${CY + 26}) rotate(-17)`} >
            <ellipse cx={14} cy={26} rx={250} ry={120} fill="#5e2206" opacity={0.35} />
            {[-1, 1].map((s) => [['M-70 60C-110 120 -170 130 -196 196L-240 216', 15], ['M0 66C-4 130 -30 160 -26 226L-50 262', 15], ['M74 58C110 110 150 120 164 186L206 212', 15]].map(([d, w], i) => leg(s, d as string, w as number, i)))}
            {[-1, 1].map((s) => <path key={s} d={`M206 ${s * 20}C260 ${s * 40} 290 ${s * 96} 350 ${s * 104}`} stroke="#1f0c04" strokeWidth={9} fill="none" strokeLinecap="round" />)}
            {[-1, 1].map((s) => <path key={`w${s}`} d={`M60 ${s * 20}C-40 ${s * 150} -230 ${s * 160} -270 ${s * 70}C-200 ${s * 30} -80 ${s * 14} 60 ${s * 20}Z`} fill="#fff0b0" opacity={0.3} stroke="#5e2c10" strokeWidth={4} />)}
            <path d="M120 -62C40 -104 -130 -96 -190 -40C-216 -14 -216 14 -190 40C-130 96 40 104 120 62Z" fill="url(#bo)" stroke="#1f0c04" strokeWidth={7} /><path d="M-206 0H120" stroke="#1f0c04" strokeWidth={7} /><path d="M118 -60C160 -56 176 -30 176 0S160 56 118 60C100 30 100 -30 118 -60Z" fill="#6b3212" stroke="#1f0c04" strokeWidth={7} /><path d="M176 -36C214 -36 234 -18 234 0S214 36 176 36C166 14 166 -14 176 -36Z" fill="#4a200c" stroke="#1f0c04" strokeWidth={7} />{[-1, 1].map((s) => <g key={s}><circle cx={208} cy={s * 22} r={12} fill="#1f0c04" /><circle cx={211} cy={s * 22 - 3} r={4.5} fill="#ffe9a8" /></g>)}
            {[-1, 1].map((s) => <g key={s} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={`M90 ${s * 30}H40L16 ${s * 54}H-40M10 ${s * 22}H-50L-76 ${s * 46}H-130M-90 ${s * 20}H-150M60 ${s * 30}V${s * 62}`} stroke="#ffcf5a" strokeWidth={17} opacity={0.22 * g} /><path d={`M90 ${s * 30}H40L16 ${s * 54}H-40M10 ${s * 22}H-50L-76 ${s * 46}H-130M-90 ${s * 20}H-150M60 ${s * 30}V${s * 62}`} stroke={`rgb(255,${Math.round(150 + 90 * g)},${Math.round(50 + 110 * g)})`} strokeWidth={6} />{[[-40, 54], [-130, 46], [-150, 20], [60, 64], [90, 30], [10, 22]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={s * y} r={8} fill="#2a1006" stroke="#ffd27a" strokeWidth={4.5} />)}</g>)}
            <path d="M-170 -44C-110 -84 20 -90 100 -58" stroke="#ffcf8a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.55} />
          </g>
          {BB.map((b, i) => { const k = Math.max(0, 1 - Math.abs(b.x - lx) / 300); return <g key={i} transform={`translate(${b.x + px * 1.6} ${b.y})`}><circle r={b.s} fill="#fff2b8" fillOpacity={0.14 + 0.25 * k} stroke="#7a3208" strokeWidth={2.4} strokeOpacity={0.6} /><path d={`M${-b.s * 0.6} ${-b.s * 0.3}A${b.s * 0.66} ${b.s * 0.66} 0 0 1 ${b.s * 0.1} ${-b.s * 0.66}`} stroke="#fff" strokeWidth={Math.max(1.6, b.s * 0.18)} fill="none" opacity={0.4 + 0.6 * k} strokeLinecap="round" /></g>; })}
          <path d={EDGE} fill="url(#ed)" />
          <path d={`M${lx - 200} 100L${lx - 90} 100L${lx + 60} 980L${lx - 130} 980Z`} fill="#fff6c8" opacity={0.17} /><path d={`M${lx + 10} 100L${lx + 40} 100L${lx + 190} 980L${lx + 140} 980Z`} fill="#fff6c8" opacity={0.15} />
        </g>
        {/* permukaan */}
        <path d="M770 450C810 320 900 236 1030 214C1110 200 1180 200 1240 208C1100 232 960 280 880 400C846 452 830 510 822 560C780 540 762 490 770 450Z" fill="url(#hi)" opacity={0.65} /><path d="M1420 262C1500 300 1560 370 1584 440" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.42} /><path d="M1100 902C1260 916 1420 872 1500 790" stroke="#ffd98a" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} /><path d={EDGE} fill="none" stroke="#ffd98a" strokeWidth={5} opacity={0.6} />
        {DU.map(([x, y, p, s], i) => <circle key={i} cx={x + wave(t, 1, p) * 22} cy={y + wave(t, 1, p * 3) * 18} r={s} fill="#ffdf9a" opacity={0.22 + 0.2 * wave(t, 2, p * 5)} />)}
      </svg>
    </AbsoluteFill>
  );
};
