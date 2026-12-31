import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Panel jubin Iznik: tulip, karnasi dan gondok berombak seperti ladang ditiup angin. */
const CO = '#143f8f', TQ = '#1c9aa8', RD = '#d2362c', WH = '#f7f9f5';
const bend = (t: number, x: number, u: number) => (wave(t, 1, -x / 1900) * 62 + wave(t, 2, -x / 900) * 20) * u * u;
const Stem: React.FC<{x: number; h: number; t: number; w?: number; lean?: number; children: (a: number) => React.ReactNode; lv?: boolean}> = ({x, h, t, w = 8, lean = 0, children, lv}) => {
  const pt = (u: number): [number, number] => [x + lean * u * u + bend(t, x, u), 1010 - h * u], [ex, ey] = pt(1), a = (Math.atan2(ex - pt(0.9)[0], h * 0.1) * 180) / Math.PI;
  return (
    <g><path d={`M${Array.from({length: 13}, (_, i) => pt(i / 12).map((q) => q.toFixed(1)).join(' ')).join('L')}`} stroke={CO} strokeWidth={w} fill="none" strokeLinecap="round" />
      {lv && [-1, 1].map((s) => { const [bx, by] = pt(0.06), [mx, my] = pt(0.42), [tx, ty] = pt(s > 0 ? 0.74 : 0.62); return <g key={s}><path d={`M${bx} ${by}C${mx + s * 96} ${my + 90} ${mx + s * 100} ${my - 40} ${tx + s * 52} ${ty}C${mx + s * 50} ${my} ${mx + s * 34} ${my + 100} ${bx} ${by}Z`} fill={TQ} stroke={CO} strokeWidth={5} /><path d={`M${bx + s * 14} ${by - 40}C${mx + s * 70} ${my + 80} ${mx + s * 78} ${my} ${tx + s * 50} ${ty + 16}`} stroke={WH} strokeWidth={3.5} fill="none" /></g>; })}
      <g transform={`translate(${ex} ${ey}) rotate(${a})`}>{children(a)}</g></g>
  );
};
const Tulip = ({s = 1, c = RD}: {s?: number; c?: string}) => <g transform={`scale(${s})`} stroke={CO} strokeWidth={5} strokeLinejoin="round"><path d="M0 14C-74 0 -76 -90 -34 -166C-26 -120 -14 -100 0 -80C14 -100 26 -120 34 -166C76 -90 74 0 0 14Z" fill={c} /><path d="M0 14C-34 -20 -30 -110 0 -188C30 -110 34 -20 0 14Z" fill={WH} /><path d="M0 -2C-18 -30 -16 -90 0 -140C16 -90 18 -30 0 -2Z" fill={c} />{[-46, 46].map((x) => [-40, -72, -102].map((y) => <ellipse key={`${x}${y}`} cx={x * (1 - (y + 40) / 260)} cy={y} rx={6} ry={9} fill={WH} strokeWidth={3} />))}</g>;
const Carn = ({s = 1}: {s?: number}) => <g transform={`scale(${s})`} stroke={CO} strokeWidth={4.5} strokeLinejoin="round">{[-66, -44, -22, 0, 22, 44, 66].map((a, i) => <path key={a} transform={`rotate(${a})`} d="M0 0L-22 -92L-13 -104L-7 -94L0 -112L7 -94L13 -104L22 -92Z" fill={i % 2 ? WH : RD} />)}<path d="M-22 6C-20 -30 20 -30 22 6L8 34H-8Z" fill={TQ} /></g>;
const Hya = ({t, x}: {t: number; x: number}) => <g stroke={CO} strokeWidth={3.5}>{Array.from({length: 15}, (_, i) => { const r = Math.floor(i / 3), c = i % 3; return <g key={i} transform={`translate(${(c - 1) * (30 - r * 4)} ${-6 - r * 34 - (c === 1 ? 14 : 0)}) rotate(${(c - 1) * 34 + wave(t, 2, i * 0.07 + x) * 4})`}><path d="M0 0L-13 -20L-9 -30L-4 -22L0 -34L4 -22L9 -30L13 -20Z" fill={r % 2 ? '#5b8fd6' : '#2f62b8'} /></g>; })}<path d="M0 -176L-9 -196L0 -212L9 -196Z" fill="#5b8fd6" /></g>;
export const M320IznikTulips: React.FC = () => {
  const t = useT(), T = 270;
  return (
    <AbsoluteFill style={{background: WH}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#6f9fb4" stopOpacity="0.22" /></linearGradient>
          <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.4" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <pattern id="bd" width="120" height="90" patternUnits="userSpaceOnUse" y="990"><rect width="120" height="90" fill={CO} /><path d="M0 45C20 10 40 10 60 45S100 80 120 45" stroke={WH} strokeWidth="5" fill="none" /><path d="M30 30C16 8 44 8 30 30M90 60C76 84 104 84 90 60" fill={RD} stroke={WH} strokeWidth="3" /><g fill={TQ} stroke={WH} strokeWidth="2.5"><path d="M8 34q12 -22 6 -28q-18 6 -6 28M68 56q12 22 6 28q-18 -6 -6 -28" /></g></pattern>
        </defs>
        <rect width={W} height={H} fill="#eef4f1" />
        {Array.from({length: 40}, (_, i) => { const x = (i % 8) * T - 120, y = Math.floor(i / 8) * T - 90; return <rect key={i} x={x} y={y} width={T} height={T} fill={['#f7f9f5', '#eff5f2', '#f4f8f8', '#eaf2ee'][(i * 7) % 4]} />; })}
        {/* awan cina khas Iznik */}
        {[[300, 170], [900, 110], [1500, 190], [620, 330], [1780, 380]].map(([x, y], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.23) * 30} ${y}) scale(${0.9 - (i % 3) * 0.16})`} stroke={CO} strokeWidth={5} fill="#cfe6e8"><path d="M-120 12C-96 -14 -66 -6 -56 6C-54 -40 4 -46 14 -10C34 -38 78 -22 66 8C86 -8 116 0 126 14C86 10 74 30 44 24C30 42 -4 40 -16 24C-40 40 -70 34 -76 16C-92 10 -106 10 -120 12Z" /><circle cx={-14} cy={-10} r={8} fill={RD} /><circle cx={40} cy={0} r={6} fill={RD} /></g>)}
        {/* barisan belakang */}
        {Array.from({length: 13}, (_, i) => { const x = 40 + i * 155; return <Stem key={i} x={x} h={350 + ((i * 53) % 90) + (x > 1100 ? 120 : 0)} t={t} w={6} lean={(i % 3 - 1) * 26}>{() => (i % 2 ? <Carn s={0.8} /> : <Hya t={t} x={i * 0.1} />)}</Stem>; })}
        {/* barisan depan */}
        {[[110, 300, RD], [330, 380, '#2f62b8'], [560, 290, RD], [790, 340, RD], [1010, 470, '#2f62b8'], [1240, 600, RD], [1500, 700, RD], [1740, 560, '#2f62b8']].map(([x, h, c], i) => <Stem key={i} x={x as number} h={h as number} t={t} w={9} lv>{() => <Tulip s={0.86 + (h as number) / 1700} c={c as string} />}</Stem>)}
        {Array.from({length: 17}, (_, i) => <Stem key={i} x={20 + i * 118} h={120 + ((i * 37) % 60)} t={t} w={5}>{() => <g stroke={CO} strokeWidth={4}>{Array.from({length: 6}, (_, k) => <circle key={k} cx={20 * Math.cos((k / 6) * TAU)} cy={20 * Math.sin((k / 6) * TAU)} r={12} fill={i % 2 ? RD : WH} />)}<circle r={10} fill={i % 2 ? WH : TQ} /></g>}</Stem>)}
        <path d={`M0 1010Q60 968 120 1010T240 1010T360 1010T480 1010T600 1010T720 1010T840 1010T960 1010T1080 1010T1200 1010T1320 1010T1440 1010T1560 1010T1680 1010T1800 1010T1920 1010V1080H0Z`} fill={TQ} stroke={CO} strokeWidth={5} />
        <rect y={1000} width={W} height={80} fill="url(#bd)" /><path d={`M0 1000H${W}`} stroke={RD} strokeWidth={9} />
        {/* sambungan jubin + kilat sadur */}
        {Array.from({length: 40}, (_, i) => { const x = (i % 8) * T - 120, y = Math.floor(i / 8) * T - 90; return <g key={i}><rect x={x + 4} y={y + 4} width={T - 8} height={T - 8} rx={5} fill="url(#gl)" /><rect x={x} y={y} width={T} height={T} fill="none" stroke="#9db4b4" strokeWidth={5} /><path d={`M${x + 5} ${y + T - 5}V${y + 5}H${x + T - 5}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.9} /></g>; })}
        <path transform={`translate(${-900 + ((t * 1) % 1) * 3400} 0)`} d="M200 0H520L120 1080H-200Z" fill="url(#sw)" />
      </svg>
    </AbsoluteFill>
  );
};
