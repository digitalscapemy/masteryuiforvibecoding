import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Enjin diesel empat silinder gaya x-ray neon: aci engkol, omboh, injap dan letupan ikut turutan 1-3-4-2. */
const CY = '#4df3ff', MG = '#ff4fd0', OR = '#ffb13d';
const X = [760, 1010, 1260, 1510], PH = [0, Math.PI, Math.PI, 0], FIRE = [0, 3, 1, 2]; // kuarter kitar letupan
const CR = 66, ROD = 230, CKY = 850;

export const F263DieselCutaway: React.FC = () => {
  const t = useT();
  const REV = 6, a = t * TAU * REV; // 2 pusingan = satu kitar
  const L: React.FC<{d: string; c?: string; w?: number; f?: string; o?: number}> = ({d, c = CY, w = 3.5, f = 'none', o = 1}) => <g opacity={o}><path d={d} stroke={c} strokeWidth={w * 4} strokeOpacity={0.13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={w} fill={f} strokeLinejoin="round" strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 55%, #10143a 0%, #070819 55%, #030309 100%)'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="f263"><stop offset="0" stopColor="#fff6d0" /><stop offset=".3" stopColor="#ffb13d" stopOpacity=".85" /><stop offset="1" stopColor="#ff4fd0" stopOpacity="0" /></radialGradient>
          <linearGradient id="p263" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4df3ff" stopOpacity=".45" /><stop offset=".5" stopColor="#4df3ff" stopOpacity=".08" /><stop offset="1" stopColor="#4df3ff" stopOpacity=".35" /></linearGradient>
          <linearGradient id="fl263" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4df3ff" stopOpacity="0" /><stop offset="1" stopColor="#4df3ff" stopOpacity=".14" /></linearGradient>
        </defs>
        <g stroke="#3d4bb5" opacity=".16" strokeWidth="1.5">{Array.from({length: 33}, (_, i) => <path key={i} d={`M${i * 60} 0V${H}`} />)}{Array.from({length: 18}, (_, i) => <path key={i} d={`M0 ${i * 60}H${W}`} />)}</g>
        <ellipse cx={1140} cy={1010} rx={760} ry={44} fill="url(#f263)" opacity={0.12} />
        {/* blok */}
        <path d="M620 300H1650V700L1690 760V960H580V760L620 700Z" fill="url(#fl263)" /><L d="M620 300H1650V700L1690 760V960H580V760L620 700Z" w={4.5} /><L d="M600 960C600 1010 640 1024 700 1024H1570C1630 1024 1670 1010 1670 960" o={0.7} />
        <L d="M604 300V210H1666V300M640 210V150C640 128 660 120 690 120H1580C1610 120 1630 128 1630 150V210" o={0.75} />
        {[640, 800, 960, 1120, 1280, 1440, 1600].map((x) => <circle key={x} cx={x + 14} cy={166} r={7} fill="none" stroke={CY} strokeWidth={3} opacity={0.6} />)}
        {/* aci sesondol */}
        <L d="M650 250H1620" c={MG} w={5} o={0.75} />
        {X.map((x, i) => {
          const th = a + PH[i], px = Math.sin(th) * CR, py = CKY - Math.cos(th) * CR, y = py - Math.sqrt(ROD * ROD - px * px);
          const cyc = ((((a / TAU) * 2 - FIRE[i]) % 4) + 4) % 4; // 0..1 letupan bila omboh turun
          const fire = cyc < 1 ? Math.exp(-cyc * 2.6) * Math.min(1, cyc * 14) : 0, ex = cyc >= 1 && cyc < 2 ? Math.sin((cyc - 1) * Math.PI) : 0, inn = cyc >= 2 && cyc < 3 ? Math.sin((cyc - 2) * Math.PI) : 0;
          const top = 312;
          return (
            <g key={i}>
              <rect x={x - 92} y={top - 8} width={184} height={Math.max(4, y - 60 - top + 8)} fill={fire > 0.02 ? '#ff8a3d' : inn > 0 ? CY : '#6a7bff'} opacity={fire > 0.02 ? 0.14 + fire * 0.4 : 0.07 + ex * 0.07 + inn * 0.09} />
              {fire > 0.01 && <ellipse cx={x} cy={top + 36} rx={120 * (0.5 + cyc * 0.8)} ry={(34 + cyc * 120)} fill="url(#f263)" opacity={fire} />}
              <L d={`M${x - 96} 300V690M${x + 96} 300V690`} w={4} />
              <L d={`M${x - 112} 320V680M${x + 112} 320V680`} w={2} o={0.35} />
              {/* injap */}
              {[-46, 46].map((o, k) => { const v = (k ? ex : inn) * 22; return <g key={o} transform={`translate(${x + o} ${v})`}><L d="M0 268V312M-28 318H28L16 306H-16Z" c={k ? OR : CY} w={3.4} f="#0a0c24" /><path d={`M-8 ${270}h16M-8 ${278}h16M-8 ${286}h16`} stroke={k ? OR : CY} strokeWidth={2.6} /></g>; })}
              {[-46, 46].map((o, k) => <g key={`c${o}`} transform={`translate(${x + o} 250) rotate(${(a / 2) * (180 / Math.PI) + (k ? 200 : 60) - FIRE[i] * 90})`}><path d="M0 -13C10 -13 14 -4 11 5L0 24L-11 5C-14 -4 -10 -13 0 -13Z" fill="#0a0c24" stroke={MG} strokeWidth={3.4} /></g>)}
              <L d={`M${x} 226V300M${x - 7} 300L${x} 318L${x + 7} 300`} c={OR} w={3} />
              {/* omboh */}
              <g transform={`translate(${x} ${y})`}><path d="M-90 -58H90V44H46C40 16 -40 16 -46 44H-90Z" fill="url(#p263)" /><L d="M-90 -58H90V44H46C40 16 -40 16 -46 44H-90Z" w={4} />{[-42, -28, -14].map((d) => <path key={d} d={`M-90 ${d}H90`} stroke={CY} strokeWidth={3} opacity={0.7} />)}<circle r={15} fill="#0a0c24" stroke={MG} strokeWidth={4} /></g>
              {/* rod */}
              <L d={`M${x - 9} ${y + 16}L${x + px - 13} ${py - 22}M${x + 9} ${y + 16}L${x + px + 13} ${py - 22}`} c={MG} w={3.6} /><circle cx={x + px} cy={py} r={25} fill="#0a0c24" stroke={MG} strokeWidth={4.5} /><circle cx={x + px} cy={py} r={11} fill={MG} opacity={0.6} />
              {/* pemberat aci engkol */}
              <g transform={`translate(${x} ${CKY}) rotate(${(th * 180) / Math.PI})`}><path d="M-22 -84C-16 -98 16 -98 22 -84L34 -8C70 6 72 52 44 74C18 90 -18 90 -44 74C-72 52 -70 6 -34 -8Z" fill="#4df3ff" fillOpacity={0.09} stroke={CY} strokeWidth={3.6} /></g>
              <circle cx={x} cy={CKY} r={17} fill="#0a0c24" stroke={CY} strokeWidth={4} />
              {ex > 0.02 && [0, 1, 2, 3, 4].map((k) => <circle key={k} cx={x + 46 + Math.sin(k * 2 + cyc * 9) * 10} cy={210 - k * 24 - (cyc - 1) * 50} r={4 + k} fill={OR} opacity={ex * 0.35 * (1 - k / 6)} />)}
            </g>
          );
        })}
        <L d={`M590 ${CKY}H${X[0] - 20}M${X[3] + 20} ${CKY}H1730`} w={6} />{[0, 1, 2].map((i) => <L key={i} d={`M${X[i] + 20} ${CKY - 7}H${X[i + 1] - 20}M${X[i] + 20} ${CKY + 7}H${X[i + 1] - 20}`} w={2.6} o={0.8} />)}
        {/* roda tenaga + takal */}
        <g transform={`translate(1756 ${CKY})`}><ellipse rx={30} ry={158} fill="#4df3ff" fillOpacity={0.08} stroke={CY} strokeWidth={4.5} />{Array.from({length: 24}, (_, i) => { const q = (((i / 24) * TAU + a) % TAU + TAU) % TAU, c = Math.cos(q); return Math.sin(q) > 0 && <path key={i} d={`M-26 ${c * 156}h22`} stroke={CY} strokeWidth={3} opacity={Math.sin(q)} />; })}</g>
        <g transform={`translate(566 ${CKY})`}><ellipse rx={18} ry={76} fill="#ff4fd0" fillOpacity={0.12} stroke={MG} strokeWidth={4} /><path d="M-10 -72L-10 -470M10 -72L10 -470" stroke={MG} strokeWidth={5} strokeDasharray="16 12" strokeDashoffset={-t * 28 * 40} /><ellipse cy={-480} rx={15} ry={54} fill="#ff4fd0" fillOpacity={0.12} stroke={MG} strokeWidth={4} /></g>
        {/* gelombang denyut di kiri */}
        <g opacity={0.5}>{[0, 1, 2, 3].map((k) => <path key={k} d={Array.from({length: 61}, (_, i) => { const x = 70 + i * 6.6, q = (((i / 60) * 2 - (a / TAU) * 2 * 0.5 + k * 0.25) % 1 + 1) % 1; return `${i ? 'L' : 'M'}${x} ${840 + k * 46 - Math.exp(-(((q - 0.5) / 0.07) ** 2)) * 34}`; }).join('')} stroke={[CY, MG, OR, '#6a7bff'][k]} strokeWidth={3} fill="none" opacity={0.7 + 0.2 * wave(t, 2, k * 0.2)} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
