import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kedai jahit baju raya, cetakan risograph dua dakwat: jarum menjahit, kain bercorak bulan bintang bergerak, roda dan benang berputar. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const PK = '#ff5c77', BL = '#2a52be', PA = '#f7f0e2', YE = '#ffc93c';
const r = mulberry32(372), SPK = N(520, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.2}));
const CR = 'M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z';
const body = 'M560 300C540 236 590 200 660 200H1330C1400 200 1440 240 1440 310V720H1260V470C1260 430 1240 412 1200 412H800C770 412 750 430 748 460L744 560H610L606 430C600 380 574 350 560 300Z';
export const M372TailorMachine: React.FC = () => {
  const t = useT(), K = 30, ph = TAU * t * K, needle = Math.cos(ph) * 34, foot = Math.max(0, -Math.cos(ph)) * 3, P = 220, adv = (t * 4 * P) % P, jit = wave(t, 30) * 1.2;
  const ink: React.CSSProperties = {mixBlendMode: 'multiply'};
  const cloth = (x: number) => 742 + (x < 470 ? ((470 - x) / 470) ** 2 * 330 : 0) + (x > 1540 ? ((x - 1540) / 380) ** 1.6 * 300 : 0) + (x < 600 || x > 1450 ? Math.sin(x / 90 + TAU * t * 2) * 7 : 0);
  const top = N(65, (i) => `${i * 30} ${cloth(i * 30).toFixed(1)}`).join('L');
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{isolation: 'isolate'}}>
        <defs>
          {[[4, 'a'], [6.4, 'b'], [9, 'c']].map(([q, id]) => <pattern key={id} id={`p${id}`} width={20} height={20} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={10} cy={10} r={q as number} fill={PK} /></pattern>)}
          {[[4, 'a'], [6.4, 'b'], [9, 'c']].map(([q, id]) => <pattern key={id} id={`b${id}`} width={20} height={20} patternUnits="userSpaceOnUse" patternTransform="rotate(-15)"><circle cx={10} cy={10} r={q as number} fill={BL} /></pattern>)}
          <clipPath id="cl"><path d={`M0 1080V${cloth(0)}L${top}V1080Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill={PA} />
        {/* bulatan matahari halftone + bunting */}
        <g style={ink}><circle cx={980} cy={470} r={430} fill="url(#pa)" /><circle cx={980} cy={470} r={330} fill={YE} opacity={0.9} /><path d="M640 470A340 340 0 0 1 980 130V810A340 340 0 0 1 640 470Z" fill="url(#pa)" /></g>
        <g style={ink}>{N(3, (q) => <path key={q} d={`M${-20 + q * 660} 60Q${310 + q * 660} ${150 + wave(t, 1, q * 0.3) * 10} ${640 + q * 660} 60`} stroke={BL} strokeWidth={5} fill="none" />)}{N(21, (i) => { const q = Math.floor(i / 7), u = ((i % 7) + 0.5) / 7, x = -20 + q * 660 + u * 660, y = 60 + Math.sin(u * Math.PI) * (45 + wave(t, 1, q * 0.3) * 5); return <path key={i} transform={`translate(${x} ${y}) rotate(${(0.5 - u) * -16 + wave(t, 2, i * 0.13) * 7})`} d="M-28 0H28L0 58Z" fill={i % 3 === 0 ? PK : i % 3 === 1 ? 'url(#bb)' : BL} />; })}</g>
        {/* meja */}
        <g style={ink}><rect y={792} width={W} height={300} fill="url(#pb)" /><rect y={792} width={W} height={34} fill={BL} /></g>
        {/* gelendong latar kanan dan pita ukur kiri */}
        <g style={ink}>{[[1620, PK, 0], [1740, BL, 1], [1850, PK, 2]].map(([x, c, i]) => <g key={x as number} transform={`translate(${x} 792)`}><rect x={-44} y={-20} width={88} height={20} rx={4} fill={BL} /><rect x={-36} y={-124} width={72} height={104} fill={(i as number) === 2 ? 'url(#pc)' : (c as string)} /><rect x={-44} y={-144} width={88} height={20} rx={4} fill={BL} /><path d={N(8, (k) => `M-36 ${-114 + k * 12}L36 ${-108 + k * 12}`).join('')} stroke={PA} strokeWidth={3} opacity={0.7} /></g>)}</g>
        {/* mesin: dakwat merah jambu sedikit terkeluar daftar */}
        <g transform={`translate(${jit} ${jit * 0.6})`}>
          <g style={ink} transform="translate(9 7)"><path d={body} fill={PK} opacity={0.9} /><rect x={540} y={716} width={1010} height={84} rx={14} fill={PK} opacity={0.9} /></g>
          <g style={ink}><path d={body} fill={BL} /><rect x={530} y={712} width={1010} height={84} rx={14} fill={BL} /><path d={body} fill="url(#bc)" /></g>
          <path d="M640 236H1320C1376 236 1402 262 1402 312V380" stroke={PA} strokeWidth={8} fill="none" opacity={0.85} strokeLinecap="round" /><path d="M810 372H1210C1270 372 1300 400 1300 456V680" stroke={PA} strokeWidth={4} fill="none" opacity={0.6} />
          <g fill={PA}><g transform="translate(1010 304) scale(0.42) rotate(-20)"><path d={CR} /></g>{[-1, 1].map((s) => <g key={s} transform={`translate(${1010 + s * 130} 306) scale(${s} 1)`}><path d="M0 0C30 -40 90 -34 100 0C90 34 30 40 0 0Z" opacity={0.9} /><path d="M18 0C40 -20 74 -18 84 0C74 18 40 20 18 0Z" fill={PK} /></g>)}<path d="M1052 292l6 -14l6 14l14 6l-14 6l-6 14l-6 -14l-14 -6z" /></g>
          <circle cx={650} cy={300} r={38} fill={PA} /><circle cx={650} cy={300} r={26} fill={PK} /><g transform={`rotate(${wave(t, 4) * 26} 650 300)`}><rect x={645} y={274} width={10} height={28} fill={BL} /></g>
          {/* gelendong atas */}
          <g><rect x={1190} y={104} width={9} height={100} fill={BL} /><g style={ink}><rect x={1152} y={186} width={84} height={14} rx={4} fill={BL} /><rect x={1160} y={112} width={68} height={74} fill={PK} /><rect x={1152} y={98} width={84} height={14} rx={4} fill={BL} /></g>{N(6, (k) => { const u = ((k / 6 + t * 12) % 1); return <path key={k} d={`M${1160 + u * 68} 114q8 34 0 70`} stroke={PA} strokeWidth={4} fill="none" opacity={0.75 * Math.sin(u * Math.PI)} />; })}<path d="M1160 140L880 196L700 190L662 236" stroke={PK} strokeWidth={4} fill="none" /></g>
          {/* roda tangan */}
          <g transform="translate(1482 330)"><g style={ink}><ellipse rx={64} ry={122} fill={PK} transform="translate(8 6)" /><ellipse rx={64} ry={122} fill={BL} /></g><ellipse rx={44} ry={92} fill={PA} /><ellipse rx={44} ry={92} fill="url(#pb)" />{N(6, (k) => { const a = (k / 6) * TAU + t * TAU * 5; return <path key={k} d={`M0 0L${Math.cos(a) * 44} ${Math.sin(a) * 92}`} stroke={BL} strokeWidth={11} />; })}<ellipse rx={15} ry={28} fill={BL} /></g>
        </g>
        {/* kepala jarum */}
        <path d={`M676 330L${668 + Math.sin(ph) * 4} ${470 + needle * 0.4}L677 ${600 + needle}`} stroke={PK} strokeWidth={4} fill="none" /><g transform={`translate(0 ${needle})`}><rect x={668} y={540} width={18} height={84} rx={4} fill={BL} /><rect x={660} y={600} width={34} height={22} rx={5} fill={PK} /><path d="M673 622H681L679 738L677 748L675 738Z" fill={BL} /><ellipse cx={677} cy={730} rx={1.6} ry={5} fill={PA} /></g>
        <g transform={`translate(0 ${-foot})`}><rect x={704} y={548} width={14} height={164} fill={BL} /><path d="M640 726Q632 716 650 712H740V730H648Q642 730 640 726Z" fill={BL} /></g>
        {/* kain bercorak */}
        <g style={ink}><path d={`M0 1090V${cloth(0)}L${top}V1090Z`} fill={PA} /></g><path d={`M0 1090V${cloth(0)}L${top}V1090Z`} fill={PA} />
        <g clipPath="url(#cl)"><g style={ink}><path d={`M0 1090V${cloth(0)}L${top}V1090Z`} fill="url(#pb)" /></g>
          {N(11, (i) => N(4, (j) => { const x = i * P - P + adv + (j % 2) * 110 - 110, y = cloth(Math.max(0, Math.min(W, x))) + 76 + j * 112, o = (i + j) % 2 === 0; return <g key={i + '-' + j} transform={`translate(${x} ${y}) rotate(${x < 470 ? -(470 - x) * 0.07 : x > 1540 ? (x - 1540) * 0.06 : 0})`}>{j % 2 ? <path d="M0 -36L9 -11L36 -11L14 5L22 32L0 16L-22 32L-14 5L-36 -11L-9 -11Z" fill={YE} stroke={BL} strokeWidth={4} /> : <g><circle r={44} fill={PK} /><g transform="translate(-3 0) scale(0.28) rotate(-20)"><path d={CR} fill={PA} /></g></g>}{o && null}</g>; }))}
          {/* jahitan siap: hanya di kiri jarum (kain bergerak ke kanan -> siap di kanan) */}
          {N(60, (i) => { const x = 677 + i * 22 + ((t * 4 * P) % 22); return x < W + 20 ? <path key={i} d={`M${x} ${cloth(x) + 22}l13 0`} stroke={BL} strokeWidth={6} strokeLinecap="round" /> : null; })}
          <path d={`M0 ${cloth(0) + 8}L` + N(65, (i) => `${i * 30} ${(cloth(i * 30) + 8).toFixed(1)}`).join('L')} stroke={PK} strokeWidth={9} fill="none" />
        </g><path d={`M${top}`} stroke={BL} strokeWidth={6} fill="none" />
        {/* gunting + butang */}
        <g transform="translate(250 700) rotate(-14)">{[1, -1].map((s) => <g key={s} transform={`rotate(${s * (7 + 6 * wave(t, 2))})`}><path d="M-8 -14L190 -4L186 6L-8 12Z" fill={s > 0 ? BL : PK} /><ellipse cx={-52} cy={s * 26} rx={48} ry={28} fill="none" stroke={s > 0 ? BL : PK} strokeWidth={15} /></g>)}<circle r={8} fill={PA} /></g>
        {SPK.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 3 ? PA : BL} opacity={i % 3 ? 0.65 : 0.16} />)}
      </svg>
    </AbsoluteFill>
  );
};
