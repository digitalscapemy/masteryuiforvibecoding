import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(43), bk = Array.from({length: 24}, () => [r() * W, 330 + r() * 620, 40 + r() * 86, Math.floor(r() * 4), r()]), dr = Array.from({length: 230}, () => [r() * W, r() * H, 2 + r() * 7]), run = Array.from({length: 9}, (_, i) => [130 + i * 215 + r() * 80, r(), 10 + r() * 7]);
// lukisan jari: setiap lejang ada masa mula
const ST: [string, number, number][] = [
  ['M930 610C860 620 836 540 890 506C856 440 930 380 992 414C1020 336 1130 332 1160 398C1214 344 1310 372 1312 440C1378 450 1390 540 1330 566C1330 630 1260 654 1212 620C1168 668 1076 664 1044 622C1000 654 940 650 930 610Z', 0.02, 0.3],
  ['M1318 452C1330 380 1420 366 1452 420C1484 480 1452 556 1396 560C1366 562 1340 548 1330 520', 0.31, 0.4], ['M1340 430C1300 400 1270 420 1262 456C1290 474 1320 466 1336 452', 0.41, 0.46],
  ['M990 646V752', 0.47, 0.5], ['M1050 654V756', 0.505, 0.535], ['M1210 650V756', 0.54, 0.57], ['M1272 640V750', 0.575, 0.605], ['M1408 446V448', 0.61, 0.615], ['M1420 520Q1440 528 1454 512', 0.62, 0.64],
  ['M1010 500a26 26 0 1 1 34 24M1130 470a26 26 0 1 1 34 24M1100 566a26 26 0 1 1 34 24', 0.645, 0.72], ['M1620 190C1540 200 1530 320 1620 340C1570 300 1572 230 1620 190Z', 0.73, 0.8]];
export const K343FoggyWindow: React.FC = () => {
  const t = useT(), u = (t + 0.84) % 1, fade = 1 - S((u - 0.93) / 0.07);
  const strokes = (w: number, c: string, o: number) => ST.map(([d, a, b], i) => { const p = S((u - a * 0.95) / ((b - a) * 0.95)); return p > 0 ? <path key={i} d={d} pathLength={1} stroke={c} strokeWidth={w} strokeOpacity={o} strokeDasharray="1 1.2" strokeDashoffset={1 - p} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null; });
  const outside = <g><rect width={W} height={H} fill="url(#k343o)" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${i * 290 - 40} 1080V${620 - (i * 137) % 260}H${i * 290 + 190}V1080Z`} fill="#20354f" opacity={0.75} />)}{bk.map(([x, y, R, c, p], i) => <circle key={i} cx={x} cy={y} r={R} fill={`url(#k343c${c})`} opacity={0.7 + 0.3 * wave(t, 2, p)} />)}</g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k343o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38557a" /><stop offset="1" stopColor="#8a7a86" /></linearGradient><linearGradient id="k343f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9d9e6" /><stop offset="1" stopColor="#a3b6c8" /></linearGradient>
        {['#ffc65c', '#ff8a5c', '#fff0c0', '#7fd4c8'].map((c, i) => <radialGradient key={i} id={`k343c${i}`}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.8" stopColor={c} stopOpacity="0.6" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
        <radialGradient id="k343d" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c8dcec" stopOpacity="0.6" /><stop offset="1" stopColor="#3b536e" stopOpacity="0.7" /></radialGradient>
        <mask id="k343m" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><rect width={W} height={H} fill="#fff" /><g opacity={fade}>{strokes(30, '#000', 0.92)}</g>{run.map(([x, p, R], i) => { const q = (t + p) % 1, y = -60 + q * q * 1260; return <path key={i} d={`M${x} ${Math.max(-60, y - 620)}Q${x + 9 * Math.sin(i * 3)} ${y - 300} ${x + 3 * Math.sin(i * 7)} ${y}`} stroke="#000" strokeOpacity={0.62 * Math.min(1, (1 - q) * 7)} strokeWidth={R * 0.9} fill="none" strokeLinecap="round" />; })}</mask>
      </defs>
      {outside}
      <g mask="url(#k343m)"><rect width={W} height={H} fill="url(#k343f)" opacity={0.86} />{dr.map(([x, y, R], i) => <circle key={i} cx={x} cy={y} r={R} fill="#fff" opacity={0.2} />)}</g>
      <g opacity={fade}><g transform="translate(-3 -4)" opacity={0.5}>{strokes(3, '#fff', 0.8)}</g></g>
      {/* titisan dari hujung lejang */}
      {[[930, 640, 0.36], [1044, 648, 0.44], [1212, 646, 0.5], [1396, 562, 0.6], [1160, 640, 0.7]].map(([x, y, a], i) => { const q = Math.max(0, Math.min(1, (u - a) / (0.93 - a))), y2 = y + q * (170 + i * 26); return q > 0 ? <g key={i} opacity={fade}><path d={`M${x} ${y}V${y2}`} stroke="#2f4a68" strokeOpacity={0.5} strokeWidth={8} strokeLinecap="round" /><circle cx={x} cy={y2} r={9} fill="url(#k343d)" /></g> : null; })}
      {run.map(([x, p, R], i) => { const q = (t + p) % 1, y = -60 + q * q * 1260; return <g key={i} transform={`translate(${x + 3 * Math.sin(i * 7)} ${y})`}><path d={`M0 ${-R * 2}Q${R} ${-R * 0.4} ${R} ${R * 0.2}A${R} ${R} 0 0 1 ${-R} ${R * 0.2}Q${-R} ${-R * 0.4} 0 ${-R * 2}Z`} fill="url(#k343d)" /></g>; })}
      {/* bingkai tingkap + ambang */}
      <path d={`M0 0H${W}V${H}H0ZM46 46V962H${W - 46}V46Z`} fillRule="evenodd" fill="#5b3f30" /><path d={`M46 46H${W - 46}V962H46Z`} fill="none" stroke="#2e1d14" strokeWidth={9} /><path d={`M20 20H${W - 20}V990`} fill="none" stroke="#8a6450" strokeWidth={6} />
      <rect y={968} width={W} height={112} fill="#6d4c3a" /><rect y={968} width={W} height={11} fill="#a27a62" />
      <g transform="translate(330 980)"><ellipse cx={6} cy={10} rx={120} ry={14} fill="#2e1d14" opacity={0.5} /><path d="M-74 -150H74L62 6Q0 20 -62 6Z" fill="#d9634a" /><path d="M-74 -150H-30L-34 12Q-50 10 -62 6Z" fill="#fff" opacity={0.16} /><path d="M72 -120q62 -6 56 44q-6 42 -66 36" stroke="#d9634a" strokeWidth={17} fill="none" /><ellipse cy={-150} rx={74} ry={14} fill="#7a3324" />{[0, 1, 2].map((i) => { const p = (t * 2 + i / 3) % 1; return <path key={i} d={`M${-26 + i * 26} ${-160 - p * 130}q16 -24 0 -48t0 -48`} stroke="#fff" strokeOpacity={Math.sin(p * Math.PI) * 0.45} strokeWidth={13} fill="none" strokeLinecap="round" />; })}</g>
      <circle r={TAU} cx={-30} cy={-30} />
    </svg>
  );
};
