import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Blueprint keratan rentas lubang mandi Yaman: bara, haba beredar, periuk nasi. */
const CX = 960, G = 430, LN = '#e6f4ff', C2 = '#7fc4ff', HOT = '#ffb35c';
const EARTH = (() => { const r = mulberry32(9); return Array.from({length: 190}, () => ({x: r() * W, y: G + 30 + r() * 620, s: 5 + r() * 15, a: r() * 180, k: Math.floor(r() * 3)})).filter((e) => Math.abs(e.x - CX) > 400 - (e.y - G) * 0.08); })();
const COAL = (() => { const r = mulberry32(19); return Array.from({length: 40}, (_, i) => ({x: -250 + (i % 14) * 38 + r() * 14, y: -(Math.floor(i / 14)) * 30 - 14 - r() * 8, s: 17 + r() * 9, a: r() * 90, ph: r(), k: 1 + Math.floor(r() * 3)})); })();
const EMB = (() => { const r = mulberry32(29); return Array.from({length: 40}, () => ({x: (r() - 0.5) * 520, ph: r(), k: 1 + Math.floor(r() * 2), s: 2.5 + r() * 4})); })();
const l = {fill: 'none', stroke: LN, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

export const M069MandiPit: React.FC = () => {
  const t = useT(), sway = wave(t, 1) * 1.2;
  return (
    <AbsoluteFill style={{background: '#0d3f86'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><radialGradient id="b" cx="0.5" cy="0.65" r="0.75"><stop offset="0" stopColor="#1f66bd" /><stop offset="1" stopColor="#0a3270" /></radialGradient>
          <radialGradient id="h"><stop offset="0" stopColor="#ff9a3a" stopOpacity="0.55" /><stop offset="1" stopColor="#ff9a3a" stopOpacity="0" /></radialGradient>
          <pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#fff" strokeWidth="1" opacity="0.1" /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#fff" strokeWidth="2" opacity="0.14" /></pattern>
          <pattern id="hat" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V16" stroke={C2} strokeWidth="3" opacity="0.6" /></pattern></defs>
        <rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        {/* permukaan gurun */}
        <path d={`M0 ${G}H${CX - 330}M${CX + 330} ${G}H${W}`} {...l} strokeWidth={8} />
        <path d={`M0 ${G - 8}C140 ${G - 90} 260 ${G - 70} 430 ${G - 8}M1500 ${G - 8}C1640 ${G - 110} 1790 ${G - 90} 1920 ${G - 40}`} {...l} stroke={C2} strokeWidth={3} />
        {[[210, 1], [1740, 0.86]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${G}) scale(${s})`}><path d="M-9 0Q-2 -90 6 -190M11 0Q12 -90 20 -190" {...l} strokeWidth={4} />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M-6 ${-22 - k * 28}L16 ${-28 - k * 28}`} {...l} strokeWidth={3} />)}{[-168, -140, -105, -70, -35, -8].map((a, k) => <path key={k} transform={`translate(13 -190) rotate(${a + wave(t, 2, k * 0.12 + i * 0.4) * 3.5})`} d="M0 0Q48 -36 112 12Q52 -8 0 0M30 -14L36 6M54 -17L62 6M78 -10L86 10" {...l} strokeWidth={4} />)}</g>)}
        <g transform={`translate(1460 ${G})`}><path d="M-120 0L-90 -120H90L120 0M-90 -120L0 -176L90 -120M0 -176V-206M-30 0L0 -120L30 0" {...l} /><path d={`M0 -206Q${22} ${-214 + wave(t, 3) * 7} 46 ${-200 + wave(t, 3, 0.2) * 7}L46 ${-184 + wave(t, 3, 0.2) * 7}Q22 ${-196 + wave(t, 3) * 7} 0 -190`} {...l} strokeWidth={4} /></g>
        {/* tanah */}
        {EARTH.map((e, i) => <g key={i} transform={`translate(${e.x} ${e.y}) rotate(${e.a})`} opacity={0.55}>{e.k === 0 ? <path d={`M${-e.s} 0H${e.s}`} stroke={C2} strokeWidth={3} strokeLinecap="round" /> : e.k === 1 ? <path d={`M${-e.s} ${e.s * 0.5}L${-e.s * 0.4} ${-e.s * 0.7}L${e.s * 0.7} ${-e.s * 0.5}L${e.s} ${e.s * 0.5}Z`} fill="none" stroke={C2} strokeWidth={3} /> : <circle r={3.4} fill={C2} />}</g>)}
        {[560, 720, 890].map((y, i) => <path key={y} d={`M0 ${y}C200 ${y - 20} 380 ${y + 24} ${CX - 420 + i * 12} ${y}M${CX + 420 - i * 12} ${y}C1500 ${y + 26} 1700 ${y - 22} 1920 ${y + 6}`} stroke={C2} strokeWidth={3} fill="none" strokeDasharray="22 14" opacity={0.6} />)}
        {/* dinding lubang */}
        <path d={`M${CX - 390} ${G}L${CX - 350} 985Q${CX - 345} 1026 ${CX - 300} 1026H${CX + 300}Q${CX + 345} 1026 ${CX + 350} 985L${CX + 390} ${G}H${CX + 330}L${CX + 294} 966H${CX - 294}L${CX - 330} ${G}Z`} fill="url(#hat)" /><path d={`M${CX - 390} ${G}L${CX - 350} 985Q${CX - 345} 1026 ${CX - 300} 1026H${CX + 300}Q${CX + 345} 1026 ${CX + 350} 985L${CX + 390} ${G}`} {...l} /><path d={`M${CX - 330} ${G}L${CX - 294} 966H${CX + 294}L${CX + 330} ${G}`} {...l} strokeWidth={7} />
        <ellipse cx={CX} cy={930} rx={330} ry={210} fill="url(#h)" opacity={0.85 + 0.15 * wave(t, 3)} />
        {/* haba beredar */}
        {[-1, 1].map((s) => [0, 1].map((k) => <path key={`${s}${k}`} transform={`translate(${CX} 0) scale(${s} 1)`} d={k ? 'M34 880C34 700 120 600 170 560C230 520 268 560 262 660C256 760 230 850 150 890' : 'M16 866C20 690 60 540 150 500C260 460 306 540 292 700C284 800 262 880 200 912'} fill="none" stroke={HOT} strokeWidth={k ? 5 : 6} strokeLinecap="round" strokeDasharray="34 26" strokeDashoffset={-t * 60 * (k ? 9 : 7)} opacity={0.8} />))}
        {EMB.map((e, i) => { const p = (t * e.k + e.ph) % 1; return <circle key={i} cx={CX + e.x + wave(t, 2, e.ph) * 12} cy={920 - p * 420} r={e.s * Math.sin(p * Math.PI)} fill={HOT} />; })}
        {/* bara */}
        <g transform={`translate(${CX} 966)`}>{COAL.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a})`}><rect x={-c.s} y={-c.s * 0.7} width={c.s * 2} height={c.s * 1.4} rx={6} fill="#0d3f86" stroke={LN} strokeWidth={4} /><rect x={-c.s} y={-c.s * 0.7} width={c.s * 2} height={c.s * 1.4} rx={6} fill="#ff8a2a" opacity={0.45 + 0.4 * wave(t, c.k, c.ph)} /></g>)}</g>
        {/* tudung + rantai */}
        <path d={`M${CX - 410} ${G - 16}H${CX + 410}V${G - 40}H${CX - 410}Z`} fill="#0d3f86" stroke={LN} strokeWidth={6} /><path d={`M${CX - 410} ${G - 16}H${CX + 410}V${G - 40}H${CX - 410}Z`} fill="url(#hat)" /><path d={`M${CX - 60} ${G - 40}Q${CX - 60} ${G - 84} ${CX} ${G - 84}Q${CX + 60} ${G - 84} ${CX + 60} ${G - 40}`} {...l} strokeWidth={8} />
        <g transform={`rotate(${sway} ${CX} ${G})`}>
          {[-150, 150].map((x) => <g key={x}>{Array.from({length: 7}, (_, i) => <ellipse key={i} cx={CX + x} cy={G + 4 + i * 20} rx={i % 2 ? 3 : 8} ry={13} {...l} strokeWidth={4} />)}</g>)}
          <path d={`M${CX - 210} ${G + 150}H${CX + 210}`} {...l} strokeWidth={8} />
          {/* ayam panggang */}
          {[-20].map((x, i) => <g key={i} transform={`translate(${CX + x} ${G + 144}) scale(${1.5 + 0 * i})`}><path d="M-88 0C-104 -58 -46 -98 12 -84C54 -74 84 -40 78 0Z" fill="#0d3f86" stroke={LN} strokeWidth={5} /><path d="M-20 -8C-40 -44 6 -70 34 -44C54 -26 40 -4 12 -4M54 -58L94 -82M94 -82C104 -98 120 -84 108 -76C122 -68 106 -56 94 -72" {...l} strokeWidth={4} /><path d="M-66 -34Q-54 -62 -24 -70M-70 -16Q-66 -26 -60 -30" {...l} strokeWidth={3} stroke={C2} /></g>)}
          {/* titisan ke periuk */}
          {[-90, -30, 40, 100].map((x, i) => { const p = (2 * t + i * 0.27) % 1; return <path key={i} transform={`translate(${CX + x} ${G + 160 + p * p * 88}) scale(${Math.min(1, p * 6)})`} d="M0 -14C5 -4 8 0 8 5A8 8 0 0 1 -8 5C-8 0 -5 -4 0 -14Z" fill={HOT} opacity={1 - p ** 6} />; })}
          {/* periuk nasi */}
          <g transform={`translate(${CX} ${G + 262})`}><path d="M-200 0H200L176 116Q170 138 140 138H-140Q-170 138 -176 116Z" fill="#0d3f86" stroke={LN} strokeWidth={6} /><path d="M-186 0Q-90 -44 0 -34Q100 -46 186 0" fill="#0d3f86" stroke={LN} strokeWidth={5} />{Array.from({length: 54}, (_, i) => { const x = -166 + ((i * 53) % 332), y = 16 + ((i * 29) % 104); return Math.abs(x) < 180 - y * 0.24 ? <path key={i} transform={`translate(${x} ${y}) rotate(${(i * 47) % 180})`} d="M-9 0H9" stroke={i % 4 ? LN : HOT} strokeWidth={5} strokeLinecap="round" /> : null; })}<path d="M-204 0V-26M204 0V-26" {...l} /><path d={`M-204 -26L-150 -112M204 -26L150 -112`} {...l} strokeWidth={4} /></g>
        </g>
        {/* wap keluar */}
        {[-1, 1].map((s) => [0, 1].map((i) => { let d = ''; for (let k = 0; k <= 20; k++) { const f = k / 20; d += `${k ? 'L' : 'M'}${(CX + s * (430 + i * 44) + Math.sin(f * 7 - TAU * 2 * t + i) * (6 + 22 * f)).toFixed(1)} ${(G - 30 - f * 190).toFixed(1)}`; } return <path key={`${s}${i}`} d={d} {...l} strokeWidth={4} stroke={C2} opacity={0.8} />; }))}
        <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={LN} strokeWidth={3} opacity={0.6} />{[[34, 34], [W - 34, 34], [34, H - 34], [W - 34, H - 34]].map((c, i) => <path key={i} d={`M${c[0] - 14} ${c[1]}H${c[0] + 14}M${c[0]} ${c[1] - 14}V${c[1] + 14}`} stroke={LN} strokeWidth={4} />)}
      </svg>
    </AbsoluteFill>
  );
};
