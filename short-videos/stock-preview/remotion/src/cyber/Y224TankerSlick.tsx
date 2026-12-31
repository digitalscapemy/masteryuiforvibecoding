import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan tegak: kapal tangki "data" bocor meninggalkan tompok iridesen dan petak data di laut biru. */
const R = mulberry32(224);
const SH = [620, 520]; // pusat kapal
const smooth = (p: number[][]) => { let d = `M${(p[0][0] + p[p.length - 1][0]) / 2} ${(p[0][1] + p[p.length - 1][1]) / 2}`; p.forEach((q, i) => { const m = p[(i + 1) % p.length]; d += `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${((q[0] + m[0]) / 2).toFixed(1)} ${((q[1] + m[1]) / 2).toFixed(1)}`; }); return d + 'Z'; };
const BLOB = Array.from({length: 30}, () => 0.82 + R() * 0.36);
const WV = Array.from({length: 190}, () => ({x: R() * (W + 200), y: R() * H, l: 24 + R() * 80, o: 0.08 + R() * 0.2, w: 2 + R() * 4}));
const BITS = Array.from({length: 88}, () => ({p: R(), a: (R() - 0.5) * 0.95, s: 9 + R() * 18, r: R() * 90, c: R()}));
const FOAM = Array.from({length: 70}, () => ({p: R(), s: R() > 0.5 ? 1 : -1, r: 5 + R() * 15, o: R()}));

export const Y224TankerSlick: React.FC = () => {
  const t = useT();
  // kapal kekal di skrin, laut bergerak ke kanan (kapal ke kiri), kapal dicondongkan -14 deg
  const slick = (k: number, sh: number) => smooth(BLOB.map((q, i) => { const a = (i / BLOB.length) * TAU, x = Math.cos(a), y = Math.sin(a), ex = x > 0 ? 760 : 230; return [230 + x * ex * k * (q * 0.35 + 0.65) + 14 * wave(t, 2, i / 15), 96 + y * (190 + 110 * Math.max(0, x)) * k * q + 12 * wave(t, 1, i / 10) + sh]; }));
  return (
    <AbsoluteFill style={{background: '#0f6f9a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sea" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#2aa3bd" /><stop offset="0.5" stopColor="#127aa3" /><stop offset="1" stopColor="#0a4f7c" /></linearGradient>
          <linearGradient id="ir" x1="0" x2="1" y1="0" y2="0.5"><stop offset="0" stopColor="#1a1433" /><stop offset="0.3" stopColor="#2c1650" /><stop offset="0.5" stopColor="#7a2a86" /><stop offset="0.64" stopColor="#d1587e" /><stop offset="0.76" stopColor="#e8b44e" /><stop offset="0.88" stopColor="#45b59a" /><stop offset="1" stopColor="#2a6fb5" stopOpacity="0.4" /></linearGradient>
          <linearGradient id="dk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e2584a" /><stop offset="0.5" stopColor="#c43d36" /><stop offset="1" stopColor="#8f2529" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sea)" />
        <g transform={`translate(${SH[0]} ${SH[1]}) rotate(-14)`}>
          <g transform={`translate(${-SH[0]} ${-SH[1]})`}>
            {WV.map((w, i) => { const x = ((w.x + t * (W + 200) * 1) % (W + 200)) - 100; return <path key={i} d={`M${x} ${w.y * 1.5 - 260}q${w.l / 4} ${-8 - 3 * wave(t, 2, i * 0.1)} ${w.l / 2} 0t${w.l / 2} 0`} stroke="#c9f4f4" strokeWidth={w.w} opacity={w.o * Math.min(1, (x + 100) / 90, (W + 100 - x) / 90)} fill="none" strokeLinecap="round" />; })}
          </g>
          {/* tompok */}
          <path d={slick(1.16, 6)} fill="#0b3f66" opacity={0.42} /><path d={slick(1, 0)} fill="url(#ir)" opacity={0.95} /><path d={slick(0.8, -4)} fill="none" stroke="#f7d98a" strokeWidth={9} opacity={0.42} /><path d={slick(0.62, -8)} fill="none" stroke="#7ff0dc" strokeWidth={13} opacity={0.32} /><path d={slick(0.46, -10)} fill="#120c26" opacity={0.7} /><path d={slick(0.3, -14)} fill="none" stroke="#c77ae0" strokeWidth={8} opacity={0.5} />
          {BITS.map((b, i) => { const u = (b.p + t) % 1, x = 90 + u * 960, y = 60 + b.a * (120 + 460 * u) * 0.55 + 40 * u + 10 * wave(t, 2, b.p), s = b.s * Math.min(1, u * 9, (1 - u) * 6); return <rect key={i} x={-s / 2} y={-s / 2} width={s} height={s} rx={2} transform={`translate(${x} ${y}) rotate(${b.r + 90 * u})`} fill={b.c > 0.7 ? '#fff3c9' : b.c > 0.35 ? '#7ff0dc' : '#ff9ec2'} opacity={0.92} />; })}
          {/* bayang kapal + buih */}
          <path d="M-560 10C-520 -76 -420 -92 -300 -92H330Q372 -92 372 -50V70Q372 112 330 112H-300C-420 112 -520 96 -560 10Z" fill="#062f4d" opacity={0.5} transform="translate(26 44)" />
          {FOAM.map((f, i) => { const u = (f.p + t * 2) % 1; return <circle key={i} cx={-560 + u * 1150} cy={f.s * (30 + Math.min(1, u * 6) * 74 + u * 40 + f.o * 16)} r={f.r * Math.sin(Math.PI * u) * (0.6 + u)} fill="#fff" opacity={0.75 * (1 - u * 0.7)} />; })}
          {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} d={`M${-590 + u * 500} ${-30 - u * 190}Q${-650 + u * 330} 0 ${-590 + u * 500} ${30 + u * 190}`} stroke="#fff" strokeWidth={9 * (1 - u)} fill="none" opacity={(1 - u) * 0.6} strokeLinecap="round" />; })}
          {/* badan */}
          <path d="M-570 0C-530 -84 -430 -100 -300 -100H330Q372 -100 372 -58V58Q372 100 330 100H-300C-430 100 -530 84 -570 0Z" fill="#233447" /><path d="M-546 0C-510 -70 -420 -84 -300 -84H322Q354 -84 354 -52V52Q354 84 322 84H-300C-420 84 -510 70 -546 0Z" fill="url(#dk)" />
          <path d="M-520 -12C-480 -58 -410 -70 -300 -70H320" stroke="#ff9d86" strokeWidth={5} fill="none" opacity={0.7} />
          {/* paip geladak dan petak tangki */}
          {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-360 + i * 108} 0)`}><rect x={-46} y={-64} width={92} height={54} rx={7} fill="#a8302e" /><rect x={-46} y={10} width={92} height={54} rx={7} fill="#a8302e" /><rect x={-46} y={-64} width={92} height={9} rx={4} fill="#f07a68" /><rect x={-46} y={10} width={92} height={9} rx={4} fill="#f07a68" /><g stroke="#ffe0d2" strokeWidth={4} fill="none" opacity={0.9}><ellipse cx={0} cy={-46} rx={17} ry={6} /><path d="M-17 -46v24q17 10 34 0v-24" /><ellipse cx={0} cy={28} rx={17} ry={6} /><path d="M-17 28v24q17 10 34 0v-24" /></g></g>)}
          <path d="M-430 0H210" stroke="#5b1a1d" strokeWidth={17} /><path d="M-430 -3H210" stroke="#ffd2b8" strokeWidth={7} />
          <circle cx={-455} cy={0} r={28} fill="#7d2324" /><circle cx={-455} cy={0} r={18} fill="none" stroke="#ffe9da" strokeWidth={5} />
          {/* anjung */}
          <path d="M228 -76H340V76H228Z" fill="#dfe8ec" /><path d="M228 -76H246V76H228Z" fill="#fff" /><path d="M262 -90H290V90H262Z" fill="#f7fbfc" /><path d="M264 -80V80" stroke="#2b5068" strokeWidth={9} /><circle cx={318} cy={0} r={20} fill="#f2a63c" /><circle cx={318} cy={0} r={10} fill="#33454f" />
          <path d={`M300 -40l${34 * Math.cos(TAU * t * 5)} ${34 * Math.sin(TAU * t * 5) * 0.5}`} stroke="#2b5068" strokeWidth={8} strokeLinecap="round" /><circle cx={300} cy={-40} r={6} fill="#2b5068" />
          {/* rekahan */}
          <path d="M40 101L52 66L78 78L96 52L124 74L150 58L158 101Z" fill="#120c26" /><path d="M52 66L40 30M96 52L108 14M150 58L176 28" stroke="#120c26" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M66 90Q${100 + 6 * wave(t, 3)} 76 144 92L${230 + 10 * wave(t, 2)} 170Q120 ${190 + 8 * wave(t, 2, 0.3)} 40 150Z`} fill="#2c1650" /><path d={`M88 96Q110 90 130 98L${180 + 8 * wave(t, 2)} 160Q120 170 80 146Z`} fill="#8a3aa0" />
        </g>
        {/* awan nipis */}
        {[[1500, 160, 1.4, 0], [300, 960, 1.1, 0.5]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 70 * wave(t, 1, p)} ${y}) scale(${s})`} fill="#fff" opacity={0.3}><ellipse rx={190} ry={46} /><ellipse cx={80} cy={-30} rx={110} ry={42} /><ellipse cx={-90} cy={20} rx={130} ry={38} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
