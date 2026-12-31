import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kaki palsu bilah larian: komponen terpisah menegak kemudian bercantum, bilah karbon mampat dan melantun. Ruang teks kanan. */
const S = (a: number, b: number, t: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * u * (u * (6 * u - 15) + 10); };
export const D422RunningBlade: React.FC = () => {
  const t = useT(), ex = S(0.02, 0.16, t) * (1 - S(0.44, 0.58, t)), bo = S(0.58, 0.64, t) * (1 - S(0.94, 1, t)), ph = (t - 0.6) * 5, jump = bo * Math.max(0, Math.sin(TAU * ph)) * 62, sq = bo * Math.max(0, -Math.sin(TAU * ph)), e = ex * 50, c = sq * 34, OX = 690, B = 966;
  const blade = (o: number, w: number) => { const y0 = -470 + c, p = [[0, y0], [4, y0 + 110 - c * 0.2], [92 + c * 0.7, y0 + 200], [70 + c * 0.9, -150 + c * 0.3], [20 + c * 0.5, -64], [-70, -14], [-190 - c * 0.3, -16 - c * 0.1], [-236 - c * 0.4, -44]]; return `M${p[0][0] + o} ${p[0][1]}C${p[1][0] + o} ${p[1][1]} ${p[2][0] + o} ${p[2][1]} ${p[3][0] + o} ${p[3][1]}C${p[4][0] + o} ${p[4][1]} ${p[5][0] + o * 0.4} ${p[5][1] + w} ${p[6][0]} ${p[6][1] + w}Q${p[6][0] - 26} ${p[6][1] + w - 4} ${p[7][0]} ${p[7][1] + w}`; };
  const part = (y: number, k: number, n: React.ReactNode) => <g transform={`translate(0 ${y + c - k * e})`}>{n}</g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.36" cy="0.42" r="0.85"><stop offset="0" stopColor="#ff9f4f" /><stop offset="0.5" stopColor="#f3762c" /><stop offset="1" stopColor="#b94312" /></radialGradient>
        <pattern id="cf" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="16" height="16" fill="#1a1d24" /><rect width="8" height="8" fill="#323844" /><rect x="8" y="8" width="8" height="8" fill="#323844" /></pattern>
        <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d8796" /><stop offset="0.3" stopColor="#f7f9fc" /><stop offset="0.6" stopColor="#aab4c2" /><stop offset="1" stopColor="#5b6575" /></linearGradient><linearGradient id="sk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#12151b" /><stop offset="0.3" stopColor="#596273" stopOpacity="0.7" /><stop offset="0.6" stopColor="#12151b" stopOpacity="0.2" /><stop offset="1" stopColor="#05070a" stopOpacity="0.8" /></linearGradient><linearGradient id="ln" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9efe9" /><stop offset="0.3" stopColor="#fff" /><stop offset="1" stopColor="#8fc4b8" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#5a1d05" stopOpacity="0.7" /><stop offset="1" stopColor="#5a1d05" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-40 ${880 + i * 44}C500 ${850 + i * 46} 1300 ${846 + i * 48} 1960 ${800 + i * 58}`} stroke="#fff" strokeWidth={i === 0 ? 5 : 7} opacity={0.35} fill="none" />)}
      {Array.from({length: 7}, (_, i) => { const u = (t * 3 + i / 7) % 1; return <rect key={i} x={W - u * (W + 700)} y={210 + (i * 97) % 560} width={260 + (i % 3) * 130} height={7} rx={3.5} fill="#fff" opacity={0.3 * bo * Math.sin(Math.PI * u)} />; })}
      <g transform={`translate(${OX * 0.3} ${B * 0.3}) scale(0.7)`}>
      <ellipse cx={OX - 80} cy={B + 12} rx={250 - jump} ry={26 - jump * 0.1} fill="url(#sh)" />
      {ex > 0.01 && <path d={`M${OX} ${B - 1010 - e * 0.6}V${B - 470}`} stroke="#fff" strokeWidth={3} strokeDasharray="12 12" opacity={ex * 0.8} />}
      <g transform={`translate(${OX} ${B - jump}) rotate(${bo * wave(ph, 1, 0.25) * -2})`}>
        <path d={blade(0, 14)} stroke="#07090d" strokeWidth={46} fill="none" strokeLinecap="round" /><path d={blade(0, 6)} stroke="url(#cf)" strokeWidth={42} fill="none" strokeLinecap="round" /><path d={blade(-13, 4)} stroke="#8b96a8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} /><path d={blade(12, 8)} stroke="#ff8a3a" strokeWidth={5} fill="none" opacity={0.9} />
        <path d={`M-234 ${-26}Q-206 6 -140 8H-56`} stroke="#20252f" strokeWidth={17} fill="none" strokeLinecap="round" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M${-196 + i * 18} ${6 + (i ? 4 : 0)}v9`} stroke="#ff8a3a" strokeWidth={6} />)}
        {part(-470, 1, <g><rect x={-38} y={-6} width={76} height={86} rx={12} fill="url(#mt)" />{[14, 54].map((y) => <g key={y}><circle cy={y} r={12} fill="#4a5362" /><path d={`M-7 ${y}H7M0 ${y - 7}V${y + 7}`} stroke="#c9d2de" strokeWidth={4} transform={`rotate(${ex * 360} 0 ${y})`} /></g>)}</g>)}
        {part(-476, 2, <g><path d="M-30 -58L-44 0H44L30 -58Z" fill="url(#mt)" /><ellipse cy={-58} rx={30} ry={8} fill="#e6ebf2" /><path d="M-40 -14H40" stroke="#5b6575" strokeWidth={4} /></g>)}
        {part(-534, 3, <g><rect x={-23} y={-84} width={46} height={88} rx={6} fill="url(#mt)" /><path d="M-23 -60H23M-23 -44H23M-23 -28H23" stroke="#5b6575" strokeWidth={3} opacity={0.6} /><ellipse cy={-84} rx={23} ry={6} fill="#f7f9fc" /></g>)}
        {part(-618, 4, <g><path d="M-58 -30H58L40 0H-40Z" fill="#ff8a3a" stroke="#fff" strokeWidth={0} /><path d="M-58 -30H58L52 -20H-52Z" fill="#ffc08f" /><ellipse cy={-30} rx={58} ry={12} fill="#c9540f" />{[-32, 0, 32].map((x) => <circle key={x} cx={x} cy={-30} r={5} fill="#fff" />)}</g>)}
        {part(-646, 5, <g><path d="M-120 -270C-112 -150 -92 -40 -56 0H56C92 -40 112 -150 120 -270C60 -240 -60 -240 -120 -270Z" fill="url(#cf)" /><path d="M-120 -270C-112 -150 -92 -40 -56 0H56C92 -40 112 -150 120 -270C60 -240 -60 -240 -120 -270Z" fill="url(#sk)" /><path d="M-88 -210C-80 -130 -66 -60 -44 -20" stroke="#fff" strokeWidth={13} opacity={0.4} fill="none" strokeLinecap="round" /><path d="M-107 -160H107M-100 -122H100" stroke="#ff8a3a" strokeWidth={10} /></g>)}
        {part(-690, 6.4, <g><path d={`M-128 -250C-116 -150 -100 -70 -60 -40H60C100 -70 116 -150 128 -250C100 -330 -100 -330 -128 -250Z`} fill="url(#ln)" opacity={ex > 0.03 ? 1 : 0} /><path d="M-128 -250C-100 -320 100 -320 128 -250C100 -206 -100 -206 -128 -250Z" fill="#7fb8ab" /><path d="M-128 -250C-100 -320 100 -320 128 -250C122 -240 114 -232 104 -228C70 -280 -70 -280 -104 -228C-114 -232 -122 -240 -128 -250Z" fill="#e9f8f4" /></g>)}
      </g>
      {[1, 2, 3, 4, 5].map((k) => { const y = B + [0, -440, -510, -580, -640, -790][k] - k * e; return <g key={k} opacity={ex}><path d={`M${OX + 90 + (k > 4 ? 40 : 0)} ${y}H${OX + 90 + ex * 150}`} stroke="#fff" strokeWidth={4} /><circle cx={OX + 90 + ex * 150} cy={y} r={9} fill="#fff" /><rect x={OX + 262} y={y - 6} width={[0, 90, 60, 110, 74, 130][k]} height={12} rx={6} fill="#fff" opacity={0.75} /></g>; })}</g>
    </svg></AbsoluteFill>
  );
};
