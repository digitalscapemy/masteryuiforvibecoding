import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Infografik rata: mesin pengisih optik; kacang elok jatuh terus, kacang rosak ditiup jet udara ke tong merah. */
const NV = '#16294f', YE = '#ffc53d', RD = '#ef4b4b', BL = '#2f7de1', LB = '#8fd0ff', WH = '#fff8e8';
const n = 40, SY = 545;
const LIST = (() => { const r = mulberry32(27); return Array.from({length: n}, (_, i) => ({p: i / n, lane: [0, 2, 1][i % 3], bad: [3, 9, 14, 20, 27, 33, 38].includes(i), rot: r() * 360, k: r()})); })();
const Bean: React.FC<{bad: boolean}> = ({bad}) => <g><path d="M-27 -3C-29 -20 -11 -25 3 -20C16 -16 28 -14 28 1C28 17 12 21 -1 12C-10 6 -25 12 -27 -3Z" fill={bad ? '#5a4252' : YE} /><path d="M-19 -9C-15 -17 -3 -17 6 -13" stroke={bad ? '#8a6f80' : '#fff0b8'} strokeWidth={5} fill="none" strokeLinecap="round" />{bad && <g fill="#2f2030"><circle cx={11} cy={2} r={5} /><circle cx={-12} cy={-1} r={3.4} /></g>}</g>;
const Gear: React.FC<{x: number; y: number; r: number; k: number; t: number; c: string}> = ({x, y, r, k, t, c}) => <g transform={`translate(${x} ${y}) rotate(${t * 360 * k / 10})`}>{Array.from({length: 10}, (_, i) => <rect key={i} x={-r * 0.16} y={-r * 1.18} width={r * 0.32} height={r * 0.5} rx={4} fill={c} transform={`rotate(${i * 36})`} />)}<circle r={r} fill={c} /><circle r={r * 0.5} fill={NV} /><circle r={r * 0.22} fill={c} /></g>;

export const F223BeanSorter: React.FC = () => {
  const t = useT(), lanes = [1190, 1270, 1350];
  const pos = (u: number, b: typeof LIST[0]) => {
    const x = lanes[b.lane]; let y: number, px = x, r = b.rot;
    if (u < 0.4) { const s = u / 0.4; y = 130 + s * (SY - 130); } else { const s = (u - 0.4) / 0.6; if (!b.bad) { y = SY + s * 345; px = x - s * s * 40; r += s * 90; } else { y = SY + s * 345 - Math.sin(Math.PI * Math.min(1, s * 1.5)) * 66; px = x + (1560 + b.k * 90 - x) * (1 - (1 - s) ** 2); r += s * 540; } }
    return [px, y, r];
  };
  const fire = LIST.filter((b) => b.bad).map((b) => ({b, d: (((t * 2 + b.p) % 1) - 0.4) / 0.09})).filter((q) => q.d > -0.15 && q.d < 1);

  return (
    <AbsoluteFill style={{background: '#cdeaf5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="dot" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx={22} cy={22} r={3} fill="#fff" opacity={0.65} /></pattern><clipPath id="win"><path d="M1096 100H1446V640H1760V1000H1096Z" /></clipPath></defs>
        <rect width={W} height={H} fill="#bfe4f2" /><rect width={W} height={H} fill="url(#dot)" />
        <circle cx={330} cy={870} r={430} fill="#d9f1f8" /><rect y={990} width={W} height={90} fill={NV} /><rect y={990} width={W} height={12} fill={BL} />
        {/* bayang keras */}
        <path d="M1066 70H1500L1860 430V990H1100Z" fill={NV} opacity={0.13} transform="translate(26 0)" />
        {/* badan mesin */}
        <path d="M1050 60H1490A24 24 0 0 1 1514 84V600H1790A24 24 0 0 1 1814 624V990H1050Z" fill={WH} /><path d="M1050 60H1096V990H1050Z" fill="#e6dcc4" /><path d="M1050 60H1490A24 24 0 0 1 1514 84V108H1050Z" fill={BL} /><rect x={1514} y={600} width={300} height={24} fill={RD} rx={6} />
        <path d="M1096 130H1446V640H1760V990H1096Z" fill={NV} />
        <g opacity={0.5}>{lanes.map((x) => <path key={x} d={`M${x - 34} 130V${SY - 60}M${x + 34} 130V${SY - 60}`} stroke="#3b5a94" strokeWidth={6} />)}</g>
        {/* corong */}
        <path d="M1130 -20H1410L1390 130H1150Z" fill="#e6dcc4" /><path d="M1130 -20H1168L1180 130H1150Z" fill={WH} /><rect x={1138} y={112} width={264} height={26} rx={8} fill={BL} />
        {Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 66), u = (t * 4 + r()) % 1; return <g key={i} transform={`translate(${1196 + r() * 150} ${-34 + u * 130}) rotate(${r() * 360}) scale(0.8)`}><Bean bad={i % 7 === 3} /></g>; })}
        <path d="M1150 90L1138 138H1402L1390 90Z" fill={BL} />
        {/* kamera optik + sinar imbas */}
        {[[1110, 1], [1432, -1]].map(([x, d], i) => <g key={i}><path d={`M${x + 24 * d} ${SY - 60}L${1270 + d * 150} ${SY - 90 + wave(t, 4, 0) * 8}V${SY - 20 + wave(t, 4, 0) * 8}L${x + 24 * d} ${SY - 40}Z`} fill={LB} opacity={0.3 + 0.12 * wave(t, 8, i * 0.5)} /><rect x={x - 34} y={SY - 96} width={68} height={92} rx={14} fill={BL} /><circle cx={x + 18 * d} cy={SY - 50} r={21} fill={WH} /><circle cx={x + 20 * d} cy={SY - 50} r={12} fill={NV} /><circle cx={x + 24 * d} cy={SY - 55} r={4} fill="#fff" /></g>)}
        <rect x={1144} y={SY - 52} width={252} height={5} fill="#7dffcb" opacity={0.65 + 0.35 * wave(t, 10)} />
        {/* kotak jejak pada kacang */}
        {LIST.map((b, i) => { const u = (t * 2 + b.p) % 1; if (u < 0.26 || u > 0.44) return null; const [x, y] = pos(u, b), o = Math.sin((u - 0.26) / 0.18 * Math.PI), c = b.bad ? RD : '#7dffcb'; return <path key={i} d={`M${x - 40} ${y - 24}V${y - 38}H${x - 24}M${x + 24} ${y - 38}H${x + 40}V${y - 24}M${x + 40} ${y + 24}V${y + 38}H${x + 24}M${x - 24} ${y + 38}H${x - 40}V${y + 24}`} stroke={c} strokeWidth={5} fill="none" opacity={o} strokeLinecap="round" />; })}
        {/* muncung jet udara */}
        <rect x={1096} y={SY + 22} width={46} height={58} rx={8} fill={RD} /><path d={`M1142 ${SY + 34}L1168 ${SY + 44}V${SY + 58}L1142 ${SY + 68}Z`} fill="#ff9c8f" />
        {fire.map((q, i) => { const e = Math.max(0, Math.sin(Math.PI * Math.max(0, q.d))), x = lanes[q.b.lane]; return <g key={i} opacity={e}>{[-16, 0, 16].map((o, j) => <path key={j} d={`M1172 ${SY + 51 + o * 0.3}H${1172 + (x - 1172 + 60) * Math.min(1, q.d * 1.6 + 0.3)}`} stroke={LB} strokeWidth={j === 1 ? 9 : 5} strokeLinecap="round" transform={`translate(0 ${o})`} />)}</g>; })}
        {/* sekat */}
        <path d="M1452 800L1490 990H1414Z" fill="#3b5a94" />
        <g clipPath="url(#win)">{LIST.map((b, i) => { const u = (t * 2 + b.p) % 1, [x, y, r] = pos(u, b); return <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><Bean bad={b.bad} /></g>; })}</g>
        {/* tong */}
        <path d="M1108 880H1426L1410 1000H1124Z" fill={BL} /><path d="M1108 880H1426L1423 902H1111Z" fill={LB} /><path d="M1240 948l20 22l40 -46" stroke={WH} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1484 880H1756L1742 1000H1498Z" fill={RD} /><path d="M1484 880H1756L1753 902H1487Z" fill="#ff9c8f" /><path d="M1598 924l44 44M1642 924l-44 44" stroke={WH} strokeWidth={15} strokeLinecap="round" />
        {/* panel kawalan: carta tanpa angka */}
        <rect x={1546} y={420} width={230} height={150} rx={18} fill={NV} /><rect x={1636} y={566} width={50} height={40} fill="#e6dcc4" />
        {Array.from({length: 7}, (_, i) => { const h = 46 + 34 * wave(t, 2, i * 0.17); return <rect key={i} x={1568 + i * 27} y={546 - h} width={17} height={h} rx={5} fill={i === 4 ? RD : i % 2 ? '#7dffcb' : LB} />; })}
        {[0, 1, 2].map((i) => <circle key={i} cx={1160 + i * 40} cy={84} r={11} fill={[YE, '#7dffcb', WH][i]} opacity={0.55 + 0.45 * Math.sin(TAU * (t * 5 + i / 3))} />)}
        <Gear x={1586} y={720 - 480} r={56} k={2} t={t} c={YE} /><Gear x={1690} y={300} r={56} k={-2} t={t} c={RD} /><path d="M1514 200H1560M1514 260H1552" stroke={NV} strokeWidth={14} />
        {/* bukit kacang siap di kiri, copy space di atas */}
        <ellipse cx={520} cy={996} rx={420} ry={16} fill={NV} opacity={0.4} />
        {Array.from({length: 74}, (_, i) => { const r = mulberry32(i + 200), v = r() ** 1.5, w = 330 * (1 - v) + 20; return {x: 520 + (r() * 2 - 1) * w, y: 978 - v * 190, r: r() * 360}; }).sort((a, b) => b.y - a.y).reverse().map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r}) scale(1.12)`}><path d="M-27 -3C-29 -20 -11 -25 3 -20C16 -16 28 -14 28 1C28 17 12 21 -1 12C-10 6 -25 12 -27 -3Z" fill="none" stroke="#d98f12" strokeWidth={7} /><Bean bad={false} /></g>)}

      </svg>
    </AbsoluteFill>
  );
};
