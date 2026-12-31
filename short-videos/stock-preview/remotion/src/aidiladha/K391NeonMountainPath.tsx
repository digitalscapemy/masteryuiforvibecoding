import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(91), st = Array.from({length: 90}, () => [r() * W, r() * 620, r()]), PK: [number, number] = [1210, 210];
const M = 'M180 940L420 640L520 720L760 430L850 540L1010 360L1090 420L1210 210L1330 430L1410 370L1560 600L1650 540L1840 940', IN = ['M760 430L720 560L790 640L740 760', 'M1210 210L1170 380L1250 470L1200 590', 'M1560 600L1530 700L1590 790', 'M420 640L450 760L400 850'], SN = 'M1120 366L1160 400L1196 360L1226 408L1262 364L1300 392';
// jalan berliku ke puncak
const PT: [number, number][] = Array.from({length: 121}, (_, i) => { const u = i / 120, w = (1 - u) ** 0.9 * 360 + 6; return [PK[0] - 150 * (1 - u) + Math.sin(u * 14.2 + 0.4) * w * 0.8, 1010 - (1010 - PK[1] - 6) * (u + 0.035 * Math.sin(u * 28.4))]; });
const CUM = [0]; for (let i = 1; i < PT.length; i++) CUM.push(CUM[i - 1] + Math.hypot(PT[i][0] - PT[i - 1][0], PT[i][1] - PT[i - 1][1])); const TOT = CUM[120], D = 'M' + PT.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const Neon: React.FC<{d: string; c: string; w?: number; o?: number; dash?: string; off?: number}> = ({d, c, w = 8, o = 1, dash, off}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} strokeDashoffset={off} opacity={o}><path d={d} stroke={c} strokeOpacity={0.09} strokeWidth={w * 7} /><path d={d} stroke={c} strokeOpacity={0.2} strokeWidth={w * 3.6} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeOpacity={0.85} strokeWidth={w * 0.36} /></g>;
export const K391NeonMountainPath: React.FC = () => {
  const t = useT(), u = (t + 0.56) % 1, q = Math.min(1, u / 0.58), d = q * TOT, i = Math.max(1, CUM.findIndex((c) => c >= d)), k = (d - CUM[i - 1]) / (CUM[i] - CUM[i - 1]), P = [PT[i - 1][0] + (PT[i][0] - PT[i - 1][0]) * k, PT[i - 1][1] + (PT[i][1] - PT[i - 1][1]) * k], fade = 1 - S((u - 0.88) / 0.1), top = S((u - 0.57) / 0.06) * fade, fl = 0.93 + 0.07 * wave(t, 11);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k391b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#080a22" /><stop offset="0.7" stopColor="#1a1040" /><stop offset="1" stopColor="#0a0618" /></linearGradient><radialGradient id="k391g"><stop offset="0" stopColor="#ff5fb8" stopOpacity="0.55" /><stop offset="1" stopColor="#ff5fb8" stopOpacity="0" /></radialGradient><radialGradient id="k391y"><stop offset="0" stopColor="#fff3b0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffc24a" stopOpacity="0" /></radialGradient><radialGradient id="k391c"><stop offset="0" stopColor="#2f7aff" stopOpacity="0.35" /><stop offset="1" stopColor="#2f7aff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k391b)" /><ellipse cx={1010} cy={760} rx={1100} ry={420} fill="url(#k391c)" />{st.map(([x, y, p], j) => <circle key={j} cx={x} cy={y} r={0.8 + p * 1.8} fill="#cfd9ff" opacity={0.3 + 0.4 * wave(t, 2, p)} />)}
      <path d={M + 'V1080H180Z'} fill="#0e0b2a" />
      <Neon d={M} c="#3f8cff" w={9} o={fl} />{IN.map((e, j) => <Neon key={j} d={e} c="#5fb0ff" w={5} o={0.55 + 0.2 * wave(t, 2, j * 0.25)} />)}<Neon d={SN} c="#9fe0ff" w={5} o={0.9} />
      <path d={D} stroke="#4a2350" strokeWidth={7} fill="none" strokeDasharray="4 20" strokeLinecap="round" />
      <g opacity={fade}><Neon d={'M' + [...PT.slice(0, i), P].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')} c="#ff4fae" w={10} /></g>
      {u < 0.6 && <g transform={`translate(${P[0]} ${P[1]})`}><circle r={130} fill="url(#k391g)" /><circle r={13} fill="#fff" /></g>}
      {/* bintang di puncak */}
      <g transform={`translate(${PK[0]} ${PK[1] - 84})`}><circle r={260} fill="url(#k391y)" opacity={0.12 + top * 0.75} /><g transform={`rotate(${t * 90}) scale(${1 + top * 0.25})`}><Neon d="M0 -58L13 -13L58 0L13 13L0 58L-13 13L-58 0L-13 -13Z" c="#ffd24a" w={7} o={0.4 + top * 0.6} /></g>{Array.from({length: 12}, (_, j) => <path key={j} transform={`rotate(${j * 30})`} d={`M92 0H${92 + top * 60}`} stroke="#ffe48a" strokeWidth={7} strokeLinecap="round" opacity={top} />)}</g>
      {/* pokok neon dan tanah */}
      {[[250, 980, 1], [360, 1000, 0.8], [1700, 985, 1.05], [1800, 1000, 0.8], [1600, 1006, 0.7]].map(([x, y, s], j) => <g key={j} transform={`translate(${x} ${y}) scale(${s})`}><Neon d="M-44 0L0 -62L44 0ZM-34 -44L0 -98L34 -44M-24 -84L0 -128L24 -84M0 0V30" c="#36e0b0" w={6} o={0.75 + 0.2 * wave(t, 3, j * 0.2)} /></g>)}<Neon d="M-20 1040H1940" c="#8a4fff" w={6} o={0.8} />{Array.from({length: 12}, (_, j) => <path key={j} d={`M${960 + (j - 5.5) * 170} 1042L${960 + (j - 5.5) * 260} 1090`} stroke="#8a4fff" strokeOpacity={0.4} strokeWidth={3} />)}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
