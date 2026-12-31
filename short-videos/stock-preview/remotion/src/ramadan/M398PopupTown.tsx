import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buku timbul: bandar kecil Ramadan bangun lapis demi lapis dari halaman, kemudian terlipat rata semula (CSS 3D). */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(398);
const CR = 'M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z';
const ease = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const back = (x: number) => { const u = Math.min(1, Math.max(0, x)); return 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2; };
// 0 rata, 1 tegak
const up = (t: number, d: number) => { const u = (t - 0.03 - d + 1) % 1; return u < 0.66 ? back(u / 0.17) : 1 - ease((u - 0.66) / 0.17); };
const Win: React.FC<{x: number; y: number; s?: number; t: number; p: number}> = ({x, y, s = 1, t, p}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-13 22V-8C-13 -20 -4 -22 0 -30C4 -22 13 -20 13 -8V22Z" fill="#fff3da" /><path d="M-9 19V-7C-9 -16 -3 -17 0 -23C3 -17 9 -16 9 -7V19Z" fill="#ffc65a" opacity={0.75 + 0.25 * wave(t, 2, p)} /></g>;
const LW = 1240;
type LY = {z: number; h: number; d: number; el: (t: number) => React.ReactNode};
const HS = [['#f4a38a', '#e0806a'], ['#f7cf8a', '#e8b05e'], ['#9fd0c0', '#74b3a2'], ['#b9a5dc', '#9a83c4'], ['#f2bccb', '#dc96aa'], ['#a5cbe8', '#7fadd2']];
const LAY: LY[] = [
  {z: -300, h: 430, d: 0.0, el: (t) => <g><path d="M60 430V250C90 200 150 220 190 180C240 130 300 190 350 170C420 120 520 170 560 150C640 100 720 160 780 140C860 110 930 180 990 160C1060 140 1140 200 1180 240V430Z" fill="#c9b8e6" /><path d="M60 430V250C90 200 150 220 190 180C240 130 300 190 350 170C420 120 520 170 560 150C640 100 720 160 780 140C860 110 930 180 990 160C1060 140 1140 200 1180 240" fill="none" stroke="#fff6e6" strokeWidth={8} /><path d="M930 170V60" stroke="#e8c27a" strokeWidth={6} /><g transform={`translate(930 66) rotate(${-20 + wave(t, 2) * 6}) scale(0.66)`}><path d={CR} fill="#ffd66e" stroke="#fff6e6" strokeWidth={14} strokeLinejoin="round" /><path d={CR} fill="#ffd66e" /></g>{[[300, 80], [470, 40], [700, 60], [1090, 110]].map(([x, y], i) => <g key={i}><path d={`M${x} 190V${y}`} stroke="#e8c27a" strokeWidth={4} /><path transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.27) * 16})`} d="M0 -26L7 -8L26 -6L11 6L16 24L0 14L-16 24L-11 6L-26 -6L-7 -8Z" fill="#fff0b8" stroke="#fff6e6" strokeWidth={5} strokeLinejoin="round" /></g>)}</g>},
  {z: -150, h: 400, d: 0.035, el: (t) => <g><path d="M400 400V230H440C420 150 520 130 620 30C720 130 820 150 800 230H840V400Z" fill="#fff6e6" /><path d="M410 400V240H830V400Z" fill="#7fc4b4" /><path d="M448 240C430 160 530 138 620 48C710 138 810 160 792 240Z" fill="#4f9f92" /><path d="M620 48C710 138 810 160 792 240H700C730 150 660 110 620 48Z" fill="#3b8478" /><path d="M620 48V14" stroke="#e8b04a" strokeWidth={7} /><path transform="translate(620 0) scale(0.17) rotate(-20)" d={CR} fill="#ffd66e" />{[330, 910].map((x) => <g key={x}><path d={`M${x - 28} 400V130H${x - 36}V110H${x - 26}L${x} 10L${x + 26} 110H${x + 36}V130H${x + 28}V400Z`} fill="#fff6e6" /><path d={`M${x - 20} 400V134H${x + 20}V400Z`} fill="#8fcfc0" /><path d={`M${x + 4} 400V134H${x + 20}V400Z`} fill="#6fb0a2" /><path d={`M${x - 19} 108L${x} 34L${x + 19} 108Z`} fill="#e8b04a" /><Win x={x} y={190} t={t} p={0.1} /></g>)}{N(7, (i) => <Win key={i} x={462 + i * 53} y={310} s={1.3} t={t} p={i * 0.17} />)}<path d="M410 262H830" stroke="#e8b04a" strokeWidth={9} /></g>},
  {z: 10, h: 290, d: 0.07, el: (t) => <g>{N(8, (i) => { const x = 70 + i * 140, w = 122, h = 130 + ((i * 47) % 90), [a, b] = HS[i % 6]; if (i === 3 || i === 4) return null; return <g key={i} transform={`translate(${x} 0)`}><path d={i % 2 ? `M-8 290V${290 - h - 6}L${w / 2} ${290 - h - 62}L${w + 8} ${290 - h - 6}V290Z` : `M-8 290V${282 - h}H${w + 8}V290Z`} fill="#fff6e6" /><rect y={290 - h} width={w} height={h} fill={a} /><rect x={w * 0.64} y={290 - h} width={w * 0.36} height={h} fill={b} />{i % 2 ? <path d={`M2 ${290 - h}L${w / 2} ${290 - h - 50}L${w - 2} ${290 - h}Z`} fill="#c9604a" /> : <path d={`M0 ${290 - h}H${w}v14H0Z`} fill="#c9604a" />}<Win x={34} y={290 - h + 56} s={1.15} t={t} p={i * 0.2} /><Win x={86} y={290 - h + 56} s={1.15} t={t} p={i * 0.2 + 0.4} /><path d={`M${w / 2 - 15} 290V252a15 15 0 0 1 30 0V290Z`} fill="#8a4a3c" /></g>; })}</g>},
  {z: 160, h: 210, d: 0.105, el: (t) => <g>{[90, 1080].map((x, q) => <g key={x} transform={`translate(${x} 210)`}><path d="M-12 0C-6 -70 0 -110 10 -150L26 -146C14 -106 10 -60 14 0Z" fill="#a8704a" stroke="#fff6e6" strokeWidth={5} />{N(8, (i) => <path key={i} transform={`translate(18 -148) rotate(${i * 45 + 8 + wave(t, 2, i * 0.09 + q * 0.3) * 6})`} d="M0 0C20 -22 58 -20 84 8C54 2 24 6 0 0Z" fill={i % 2 ? '#5fae7c' : '#83c793'} stroke="#fff6e6" strokeWidth={4} />)}</g>)}
    {[250, 860].map((x, q) => <g key={x}><rect x={x - 4} y={106} width={150} height={104} fill="#fff6e6" /><rect x={x + 4} y={140} width={134} height={70} fill="#d99a62" />{N(6, (i) => <path key={i} d={`M${x - 10 + i * 27} 70H${x + 17 + i * 27}V${104 + wave(t, 2, i * 0.1) * 4}a13.5 13 0 0 1 -27 0Z`} fill={i % 2 ? '#fff6e6' : q ? '#4f9f92' : '#e0644e'} stroke="#fff6e6" strokeWidth={2} />)}{N(6, (i) => <circle key={i} cx={x + 20 + i * 20} cy={136} r={11} fill={['#f2a03c', '#7fb85a', '#e0644e'][i % 3]} />)}</g>)}
    <path d="M430 210V120C430 40 810 40 810 120V210" stroke="#fff6e6" strokeWidth={26} fill="none" /><path d="M430 210V120C430 40 810 40 810 120V210" stroke="#c98a4e" strokeWidth={14} fill="none" />{N(11, (i) => { const u = (i + 0.5) / 11, x = 430 + u * 380, y = 120 - Math.sin(u * Math.PI) * 62; return <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.12) * 9})`}><path d="M0 0V10" stroke="#8a4a3c" strokeWidth={3} /><path d="M-9 10H9L15 26L9 42H-9L-15 26Z" fill={i % 2 ? '#ffd66e' : '#ff9a7a'} stroke="#fff6e6" strokeWidth={3} /></g>; })}</g>},
];
const CONF = N(26, () => ({x: (r() - 0.5) * 1300, z: (r() - 0.5) * 700, h: 200 + r() * 340, p: r(), c: Math.floor(r() * 4)}));

export const M398PopupTown: React.FC = () => {
  const t = useT(), PW = 1420, PD = 760, sway = wave(t, 1) * 2.6;
  const pg: React.CSSProperties = {position: 'absolute', left: '50%', top: '50%'};
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg,#dbeaf0 0%,#f6dcd0 62%,#efc3b0 100%)', perspective: 2300, perspectiveOrigin: '50% 6%', overflow: 'hidden'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>{N(7, (i) => <circle key={i} cx={140 + i * 280} cy={150 + (i % 3) * 90} r={70 + (i % 3) * 40} fill="#fff" opacity={0.16 + 0.05 * wave(t, 1, i * 0.2)} />)}<ellipse cx={960} cy={860} rx={940} ry={210} fill="#a8685a" opacity={0.24} /></svg>
      <div style={{...pg, transformStyle: 'preserve-3d', transform: `translate3d(0,190px,-90px) rotateX(-26deg) rotateY(${sway}deg)`}}>
        {/* halaman buku */}
        <div style={{...pg, width: PW, height: PD, marginLeft: -PW / 2, marginTop: -PD / 2, transform: 'rotateX(90deg)', transformStyle: 'preserve-3d'}}>
          <div style={{position: 'absolute', inset: -26, background: '#b8504a', borderRadius: 26, transform: 'translateZ(-22px)', boxShadow: '0 0 0 6px #8f3a38'}} />
          {N(4, (i) => <div key={i} style={{position: 'absolute', inset: -6 + i * 2, background: i % 2 ? '#fffaf0' : '#e9dac0', borderRadius: 12, transform: `translateZ(${-17 + i * 4.4}px)`}} />)}
          <svg viewBox={`0 0 ${PW} ${PD}`} width={PW} height={PD} style={{position: 'absolute', borderRadius: 12}}>
            <rect width={PW} height={PD} rx={12} fill="#f8ead0" /><path d={`M0 ${PD * 0.12}C300 ${PD * 0.02} 500 ${PD * 0.2} ${PW / 2} ${PD * 0.1}S1200 ${PD * 0.18} ${PW} ${PD * 0.08}V${PD}H0Z`} fill="#bfdcae" /><path d={`M560 ${PD}C600 600 520 480 620 380C700 300 650 200 700 90L760 90C740 220 800 300 760 400C710 500 840 600 860 ${PD}Z`} fill="#f3d9a4" /><path d={`M0 ${PD * 0.75}C200 ${PD * 0.66} 340 ${PD * 0.8} 560 ${PD * 0.76}M860 ${PD * 0.78}C1080 ${PD * 0.7} 1240 ${PD * 0.84} ${PW} ${PD * 0.72}`} stroke="#8cc3dc" strokeWidth={46} fill="none" />{N(38, (i) => <circle key={i} cx={(i * 173) % PW} cy={150 + (i * 97) % 580} r={6 + (i % 3) * 3} fill={['#fff6e6', '#f2a0b0', '#ffd66e'][i % 3]} opacity={0.8} />)}
            <path d={`M${PW / 2} 0V${PD}`} stroke="#8a6a50" strokeWidth={5} opacity={0.35} /><rect x={PW / 2 - 50} width={50} height={PD} fill="#8a6a50" opacity={0.1} /><rect width={PW} height={PD} rx={12} fill="none" stroke="#fffaf0" strokeWidth={10} />
            {/* bayang setiap lapisan memanjang bila tegak */}
            {LAY.map((l, i) => { const a = Math.max(0, up(t, l.d)); return <path key={i} d={`M${PW / 2 - LW / 2 + 60} ${PD / 2 + l.z}H${PW / 2 + LW / 2 - 60}L${PW / 2 + LW / 2 - 20} ${PD / 2 + l.z + 96 * a}H${PW / 2 - LW / 2 + 100}Z`} fill="#5a4a3c" opacity={0.2 * a} />; })}
          </svg>
        </div>
        {LAY.map((l, i) => { const a = up(t, l.d); return (
          <div key={i} style={{...pg, width: LW, height: l.h, marginLeft: -LW / 2, marginTop: -l.h, transformOrigin: '50% 100%', transform: `translate3d(0,${-2 - i * 0.6}px,${l.z}px) rotateX(${(90 - 90 * a).toFixed(2)}deg)`, filter: `brightness(${(0.8 + 0.2 * Math.min(1, a)).toFixed(3)})`}}>
            <svg viewBox={`0 0 ${LW} ${l.h}`} width={LW} height={l.h} style={{overflow: 'visible', position: 'absolute'}}>{l.el(t)}</svg></div>); })}
        {/* konfeti kertas */}
        {CONF.map((c, i) => { const u = (t + c.p) % 1, o = Math.min(1, Math.max(0, up(t, 0.1))) * Math.sin(u * Math.PI); return <div key={i} style={{...pg, width: 18, height: 18, background: ['#ffd66e', '#e0644e', '#4f9f92', '#fff6e6'][c.c], opacity: o, transform: `translate3d(${c.x + Math.sin(u * TAU + i) * 40}px,${-c.h - 160 + u * 220}px,${c.z}px) rotateX(${u * 720}deg) rotateZ(${u * 360 + i * 40}deg)`}} />; })}
      </div>
    </AbsoluteFill>
  );
};
