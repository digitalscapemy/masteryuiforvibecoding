import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Seni trak Asia Selatan: muka trak simetri penuh hiasan, rantai jumbai berayun, roset berpusing, lampu berlari. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RED = '#c9222f', GRN = '#0f7a5c', YEL = '#ffc52e', PNK = '#ef4f8a', BLU = '#1c4fa3', ORG = '#f47a20', WHT = '#fff6e4', INK = '#2a1020';
const Ros: React.FC<{x: number; y: number; s: number; a: number; c?: string[]}> = ({x, y, s, a, c = [YEL, RED, WHT, BLU]}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`rotate(${a})`}>{N(12, (i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0C-17 -24 -13 -46 0 -56C13 -46 17 -24 0 0Z" fill={i % 2 ? c[0] : c[1]} stroke={INK} strokeWidth={1.5} />)}{N(12, (i) => <circle key={i} transform={`rotate(${i * 30 + 15})`} cy={-46} r={5} fill={c[2]} />)}</g><g transform={`rotate(${-a * 1.5})`}>{N(8, (i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 0C-10 -12 -8 -24 0 -30C8 -24 10 -12 0 0Z" fill={i % 2 ? c[3] : c[2]} />)}</g><circle r={9} fill={c[1]} /><circle r={4} fill={c[0]} /></g>
);
const Leaf: React.FC<{d: string; f: string; s?: string}> = ({d, f, s = YEL}) => <path d={d} fill={f} stroke={s} strokeWidth={4} />;
const Side: React.FC<{t: number}> = ({t}) => (
  <g>
    {/* papan mahkota */}
    <path d="M0 40C110 34 160 78 250 72C330 66 380 100 400 176L392 316H0Z" fill={RED} stroke={YEL} strokeWidth={8} /><path d="M0 74C100 70 160 110 240 106C310 102 350 130 364 190L358 300H0Z" fill={GRN} stroke={WHT} strokeWidth={4} />
    <Ros x={270} y={206} s={1.1} a={t * 60} /><path d="M60 270C90 210 150 220 170 160C196 214 170 268 118 282C96 288 74 284 60 270Z" fill={PNK} stroke={YEL} strokeWidth={4} /><path d="M80 262C108 232 140 228 158 192" stroke={WHT} strokeWidth={4} fill="none" />{N(5, (i) => <circle key={i} cx={92 + i * 15} cy={252 - i * 13} r={4} fill={YEL} />)}
    {/* merak ringkas */}
    <g transform={`translate(112 166) rotate(${wave(t, 1) * 5})`}><path d="M0 26C-24 22 -26 -6 -6 -14C-10 -30 -2 -44 12 -44L26 -36L12 -32C14 -14 30 0 22 18C16 28 8 28 0 26Z" fill={BLU} stroke={WHT} strokeWidth={3} /><circle cx={9} cy={-36} r={2.5} fill={WHT} /></g>
    {/* bumper mahkota atas: jambul */}
    {N(7, (i) => <g key={i} transform={`translate(${28 + i * 56} ${[34, 44, 62, 66, 64, 78, 120][i]}) rotate(${i * 5 + wave(t, 2, i * 0.1) * 5})`}><path d="M-22 6C-22 -20 -10 -30 0 -58C10 -30 22 -20 22 6Z" fill={[ORG, PNK, YEL, BLU][i % 4]} stroke={INK} strokeWidth={3} /><circle cy={-10} r={8} fill={WHT} /><circle cy={-10} r={4} fill={RED} /><circle cy={-64} r={7} fill={YEL} /></g>)}
    {/* cermin depan */}
    <path d="M0 316H392V330L372 528H0Z" fill={YEL} stroke={INK} strokeWidth={4} /><path d="M14 336H366L348 512H14Z" fill="#1d3550" /><path d="M14 336H366L362 372H14Z" fill={RED} />
    <path d="M150 372L96 512H40L110 372ZM230 372L196 512H172L206 372Z" fill="#fff" opacity={0.13} />
    {N(12, (i) => <path key={i} transform={`translate(${30 + i * 29} 372) rotate(${wave(t, 4, i * 0.09) * 9})`} d="M-14 0H14L0 28Z" fill={[YEL, PNK, WHT, ORG][i % 4]} />)}
    <g transform={`translate(250 372) rotate(${wave(t, 3, 0.2) * 11})`}><path d="M0 0V46" stroke={YEL} strokeWidth={4} /><path transform="translate(0 74) scale(0.28) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={YEL} /></g>
    <path d="M356 330C392 330 410 344 412 372L404 470C396 480 384 480 378 472Z" fill={BLU} stroke={YEL} strokeWidth={4} />{N(5, (i) => <circle key={i} cx={392 - i * 1.6} cy={364 + i * 22} r={7} fill={i % 2 ? PNK : WHT} />)}
    {/* bonet */}
    <path d="M0 528H372L400 600V790H0Z" fill={BLU} stroke={YEL} strokeWidth={6} /><path d="M0 548H358L380 606V640H0Z" fill={ORG} stroke={WHT} strokeWidth={4} />{N(9, (i) => <g key={i} transform={`translate(${22 + i * 41} 596)`}><path d="M0 -30L17 0L0 30L-17 0Z" fill={i % 2 ? GRN : RED} stroke={WHT} strokeWidth={3} /><circle r={6} fill={YEL} /></g>)}
    <path d="M0 656H150V772H0Z" fill={INK} stroke={YEL} strokeWidth={6} />{N(7, (i) => <rect key={i} x={6 + i * 20} y={664} width={10} height={100} rx={4} fill={i % 2 ? '#e8edf2' : '#b7c2cf'} />)}
    <circle cx={268} cy={712} r={62} fill={YEL} stroke={INK} strokeWidth={5} /><circle cx={268} cy={712} r={48} fill="#fffdf0" /><circle cx={268} cy={712} r={48 * 0.7} fill="#fff1a8" /><circle cx={268} cy={712} r={150} fill="url(#hl)" opacity={0.6 + 0.2 * wave(t, 2)} />{N(16, (i) => <circle key={i} cx={268 + Math.cos(i / 16 * TAU) * 55} cy={712 + Math.sin(i / 16 * TAU) * 55} r={4.5} fill={i % 2 ? RED : GRN} />)}
    <Ros x={366} y={690} s={0.44} a={-t * 120} c={[PNK, WHT, YEL, GRN]} />
    {/* bumper */}
    <path d="M0 790H418L430 852H0Z" fill={RED} stroke={YEL} strokeWidth={6} />{N(10, (i) => <path key={i} d={`M${8 + i * 42} 846L${28 + i * 42} 798L${48 + i * 42} 846Z`} fill={[YEL, WHT, GRN][i % 3]} stroke={INK} strokeWidth={2} />)}
    {/* rantai jumbai berayun */}
    {N(14, (i) => { const x = 14 + i * 30, a = wave(t, 3, i * 0.07) * 13, L = 70 + 14 * Math.sin(i * 0.9); return <g key={i} transform={`translate(${x} 852) rotate(${a})`}>{N(4, (k) => <ellipse key={k} cy={7 + k * 12} rx={3.6} ry={7} fill="none" stroke="#d6dde4" strokeWidth={3} />)}<g transform={`translate(0 52) rotate(${wave(t, 3, i * 0.07 - 0.1) * 12})`}><circle r={7} fill={YEL} /><path d={`M-10 4H10L13 ${L - 30}L6 ${L - 36}L0 ${L - 28}L-6 ${L - 36}L-13 ${L - 30}Z`} fill={[RED, GRN, PNK, ORG][i % 4]} /><path d="M-10 9H10" stroke={WHT} strokeWidth={4} /></g></g>; })}
    <path d="M258 852H368V960H258Z" fill="#171320" /><rect x={262} y={870} width={102} height={104} rx={18} fill="#242030" />{N(5, (i) => <path key={i} d={`M266 ${884 + i * 18}h94`} stroke="#100d18" strokeWidth={6} />)}
    {/* sisi badan: papan berlukis */}
    <path d="M400 180L470 206V812L404 800L412 372Z" fill={GRN} stroke={YEL} strokeWidth={6} />{N(6, (i) => <Ros key={i} x={438} y={262 + i * 92} s={0.42} a={t * 60 * (i % 2 ? 1 : -1)} c={i % 2 ? [YEL, PNK, WHT, RED] : [ORG, WHT, YEL, BLU]} />)}
    <g transform={`translate(470 420) rotate(${wave(t, 2) * 3})`}><path d="M0 0H44" stroke={INK} strokeWidth={8} /><rect x={36} y={-54} width={42} height={110} rx={12} fill={RED} stroke={YEL} strokeWidth={5} /><rect x={44} y={-44} width={26} height={88} rx={7} fill="#a8d5e8" />{N(3, (i) => <path key={i} transform={`translate(${44 + i * 13} 58) rotate(${wave(t, 3, i * 0.12) * 14})`} d="M-5 0H5L7 40H-7Z" fill={[YEL, PNK, GRN][i]} />)}</g>
    {N(15, (i) => { const u = i / 14, x = 20 + u * 366, y = 316, o = 0.35 + 0.65 * Math.max(0, wave(t, 4, -i / 5)); return <g key={i}><circle cx={x} cy={y} r={16} fill="#ffe58a" opacity={0.45 * o} /><circle cx={x} cy={y} r={7} fill={['#fffbe0', '#ff9ac0', '#a8ffd8'][i % 3]} stroke={INK} strokeWidth={2} opacity={0.5 + 0.5 * o} /></g>; })}
  </g>
);
const r = mulberry32(6); const DUST = N(26, () => ({x: r() * W, y: 980 + r() * 70, s: 0.5 + r(), p: r()}));
export const M363TruckArt: React.FC = () => {
  const t = useT(), b = wave(t, 6) * 2.2;
  return (
    <AbsoluteFill style={{background: '#f7a83c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.55" r="0.75"><stop offset="0" stopColor="#ffd978" /><stop offset="1" stopColor="#ef7f3a" /></radialGradient><radialGradient id="hl"><stop offset="0.2" stopColor="#fff6c0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe68a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(960 560)">{N(32, (i) => <path key={i} transform={`rotate(${i * 11.25 + t * 22.5})`} d="M0 0L-66 -1300H66Z" fill="#fff3c0" opacity={i % 2 ? 0.17 : 0} />)}</g>
        <path d="M0 900C260 850 480 880 960 880C1440 880 1660 850 1920 900V1080H0Z" fill="#8a4a3c" /><path d="M0 930C400 900 1500 900 1920 930V1080H0Z" fill="#6d3638" />
        {[1, -1].map((s) => <g key={s} transform={`translate(${s > 0 ? 0 : W} 0) scale(${s} 1)`} opacity={0.9}><path d="M60 890V700H96C92 660 130 646 150 606C170 646 208 660 204 700H240V890Z" fill="#d9603c" /><path d="M20 890V560H46V890ZM18 560L33 500L48 560Z" fill="#c4502f" /><path d="M250 890V770Q290 720 330 770V890Z" fill="#c4502f" /></g>)}
        <ellipse cx={960} cy={1006} rx={620} ry={36} fill="#2a1020" opacity={0.5} />
        <g transform={`translate(960 ${34 + b})`}><g><Side t={t} /></g><g transform="scale(-1 1)"><Side t={t} /></g>
          <Ros x={0} y={196} s={1.55} a={t * 60} c={[PNK, YEL, WHT, RED]} /><path d="M0 -44L16 -8L54 -4L25 20L34 56L0 36L-34 56L-25 20L-54 -4L-16 -8Z" fill={YEL} stroke={RED} strokeWidth={5} transform={`translate(0 6) scale(${0.9 + 0.06 * wave(t, 2)})`} /><path d="M0 336V512" stroke={YEL} strokeWidth={10} /><g transform="translate(0 712)"><circle r={44} fill={RED} stroke={YEL} strokeWidth={6} /><path transform="translate(-3 0) scale(0.26) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={WHT} /></g></g>
        {DUST.map((d, i) => <ellipse key={i} cx={d.x + wave(t, 1, d.p) * 40} cy={d.y} rx={50 * d.s} ry={12 * d.s} fill="#f7b05a" opacity={0.16 + 0.1 * wave(t, 2, d.p)} />)}
      </svg>
    </AbsoluteFill>
  );
};
