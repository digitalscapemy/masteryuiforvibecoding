import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Kedai permaidani dari atas: lima gulungan dibentang dan digulung semula bergilir, corak geometri rata. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const CR = 'M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z';
const CW = 284, LEN = 960;
const PAL = [['#a3203a', '#f2dfb8', '#1d3557', '#e0a13c'], ['#1d3f66', '#f5e6c6', '#c8453a', '#6fb0b0'], ['#e0a13c', '#7a1f33', '#fff1d2', '#1f5f5b'], ['#1f5f5b', '#f2dfb8', '#e0703c', '#f0b850'], ['#5a2a55', '#f5dcc0', '#e0a13c', '#c8455f']];
// corak setinggi 240 px, berulang; dilukis pada x -CW/2..CW/2
const Tile: React.FC<{k: number}> = ({k}) => {
  const [, b, c, d] = PAL[k];
  if (k === 0) return <g><path d="M0 14L92 120L0 226L-92 120Z" fill={b} /><path d="M0 44L66 120L0 196L-66 120Z" fill={c} /><path d="M0 74L40 120L0 166L-40 120Z" fill={d} /><path d="M0 98L19 120L0 142L-19 120Z" fill={b} />{[-1, 1].map((s) => <g key={s}><path d={`M${s * 104} -34L${s * 74} 0L${s * 104} 34Z`} fill={d} /><path d={`M0 -20L18 0L0 20L-18 0Z`} fill={d} /><path d={`M${s * 56} 30l14 -16l14 16l-14 16zM${s * 56} 210l14 -16l14 16l-14 16z`} fill={b} /></g>)}</g>;
  if (k === 1) return <g>{[0, 120].map((y, q) => <g key={y} transform={`translate(0 ${y + 60})`}><path d="M-50 -20H-20V-50H20V-20H50V20H20V50H-20V20H-50Z" fill={q ? c : b} /><path d="M-26 -26L26 -26L26 26L-26 26Z" transform="rotate(45)" fill={q ? b : c} /><circle r={15} fill={d} />{[-1, 1].map((s) => <g key={s} fill={d}><path d={`M${s * 100} -44L${s * 74} -18L${s * 100} 8Z`} /><path d={`M${s * 100} 10L${s * 78} 32L${s * 100} 54Z`} fill={b} /></g>)}</g>)}</g>;
  if (k === 2) return <g>{N(6, (i) => <path key={i} d={`M-104 ${i * 40 + 20}L-69 ${i * 40}L-35 ${i * 40 + 20}L0 ${i * 40}L35 ${i * 40 + 20}L69 ${i * 40}L104 ${i * 40 + 20}V${i * 40 + 34}L69 ${i * 40 + 14}L35 ${i * 40 + 34}L0 ${i * 40 + 14}L-35 ${i * 40 + 34}L-69 ${i * 40 + 14}L-104 ${i * 40 + 34}Z`} fill={[b, c, d][i % 3]} />)}<g transform="translate(0 120)"><path d="M0 -54L54 0L0 54L-54 0Z" fill={b} /><g transform="translate(-4 0) scale(0.27) rotate(-20)"><path d={CR} fill={c} /></g></g></g>;
  if (k === 3) return <g>{[0, 120].map((y, q) => <g key={y} transform={`translate(0 ${y + 60})`}>{N(8, (i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 0L13 -26L0 -56L-13 -26Z" fill={i % 2 ? c : b} />)}<circle r={13} fill={d} />{[-1, 1].map((s) => <path key={s} d={`M${s * 82} -40L${s * 104} -20V20L${s * 82} 40L${s * 66} 0Z`} fill={q ? c : d} />)}<path d="M-104 60H104" stroke={b} strokeWidth={5} strokeDasharray="13 9" /></g>)}</g>;
  return <g>{N(3, (row) => N(3, (i) => <g key={row + '-' + i} transform={`translate(${-70 + i * 70} ${40 + row * 80})`}><path d="M-32 0A32 32 0 0 1 32 0Z" fill={(row + i) % 2 ? b : c} /><path d="M-32 0A32 32 0 0 0 32 0Z" fill={(row + i) % 2 ? d : b} /><circle r={11} fill={(row + i) % 2 ? c : d} /></g>))}</g>;
};
const ease = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);
const open = (t: number, i: number) => { const u = (t + 1 - i * 0.09) % 1; return u < 0.34 ? ease(u / 0.34) : u < 0.56 ? 1 : u < 0.9 ? 1 - ease((u - 0.56) / 0.34) : 0; };

export const M382CarpetUnroll: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#d9b98c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.45" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.26" /><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.55" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="1" stopColor="#5a3018" stopOpacity="0.28" /></linearGradient>{N(5, (i) => <clipPath key={i} id={`c${i}`}><rect x={-CW / 2} y={0} width={CW} height={Math.max(1, open(t, i) * LEN)} /></clipPath>)}</defs>
        <rect width={W} height={H} fill="#d9b98c" />
        {/* lantai papan */}
        {N(13, (i) => <g key={i}><rect x={i * 152} width={148} height={H} fill={['#e0c294', '#d6b382', '#dcbb8a'][i % 3]} />{N(4, (q) => <path key={q} d={`M${i * 152 + 20 + q * 32} ${(i * 71 + q * 230) % 900}q${8} 90 0 190`} stroke="#b98f5c" strokeWidth={3} fill="none" opacity={0.45} />)}<path d={`M${i * 152} ${(i * 337) % 900 + 60}h148`} stroke="#a87c4a" strokeWidth={4} /></g>)}<rect width={W} height={H} fill="url(#fl)" />
        {N(5, (i) => {
          const o = open(t, i), y = o * LEN, R = 22 + 44 * Math.sqrt(1 - o * 0.93), x = 474 + i * 312, [a, b, c, d] = PAL[i], turn = -(LEN - y);
          return (
            <g key={i} transform={`translate(${x} 26)`}>
              <rect x={-CW / 2 + 14} y={6} width={CW} height={Math.max(0, y)} fill="#3a1c10" opacity={0.3} />
              <g clipPath={`url(#c${i})`}><rect x={-CW / 2} width={CW} height={LEN + 10} fill={a} /><path d={`M${-CW / 2 + 12} 22V${LEN - 22}H${CW / 2 - 12}V22Z`} fill="none" stroke={b} strokeWidth={6} />{N(33, (q) => <g key={q}>{[-1, 1].map((s) => <path key={s} d={`M${s * (CW / 2 - 24)} ${30 + q * 28}l10 10l-10 10l-10 -10z`} fill={q % 2 ? d : c} />)}</g>)}{N(4, (q) => <g key={q} transform={`translate(0 ${q * 240})`}><Tile k={i} /></g>)}{N(30, (q) => <path key={q} d={`M${-CW / 2} ${q * 32 + 6}H${CW / 2}`} stroke="#000" strokeWidth={1.6} opacity={0.12} />)}<rect x={-CW / 2} y={y - 60} width={CW} height={60} fill="url(#r)" opacity={0.0} /></g>
              {/* rumbai atas */}
              {N(24, (q) => <path key={q} d={`M${-CW / 2 + 6 + q * 11.8} 0v${-15 - (q % 2) * 5}`} stroke={b} strokeWidth={5} strokeLinecap="round" />)}
              {/* gulungan */}
              <g transform={`translate(0 ${y})`}><rect x={-CW / 2 - 6} y={R * 0.5} width={CW + 26} height={R * 1.35} rx={R * 0.5} fill="#3a1c10" opacity={0.34} />
                <clipPath id={`g${i}`}><rect x={-CW / 2 - 4} y={-R * 0.55} width={CW + 8} height={R * 1.75} rx={9} /></clipPath>
                <g clipPath={`url(#g${i})`}><rect x={-CW / 2 - 4} y={-R * 0.55} width={CW + 8} height={R * 1.75} fill={c === '#fff1d2' ? '#b98a4a' : c} />{N(9, (q) => { const v = ((((q / 9) * 240 + turn) % 240) + 240) % 240 / 240, an = v * Math.PI, yy = R * 0.33 - Math.cos(an) * R * 0.88; return <rect key={q} x={-CW / 2 - 4} y={yy} width={CW + 8} height={Math.max(1, Math.sin(an) * R * 0.17)} fill={q % 3 === 0 ? b : q % 3 === 1 ? a : d} opacity={0.85} />; })}</g>
                <rect x={-CW / 2 - 4} y={-R * 0.55} width={CW + 8} height={R * 1.75} rx={9} fill="url(#r)" />
                {[-1, 1].map((s) => <g key={s} transform={`translate(${s * (CW / 2 + 4)} ${R * 0.33})`}><ellipse rx={8} ry={R * 0.87} fill={a} />{N(Math.floor(R / 13), (q) => <ellipse key={q} rx={2 + q * 1.4} ry={R * 0.2 * (q + 1)} fill="none" stroke={b} strokeWidth={2.4} opacity={0.8} />)}</g>)}</g>
            </g>
          );
        })}
        {/* kiri: ruang kosong dengan hiasan kecil */}
        <g transform="translate(150 930)"><ellipse cx={8} cy={10} rx={78} ry={74} fill="#3a1c10" opacity={0.28} /><circle r={72} fill="#c9873c" /><circle r={60} fill="#e8b25a" /><circle r={44} fill="#c9873c" /><circle r={36} fill="#7a2f1c" /><path d={`M-30 -8Q-10 ${-20} 10 -10T32 -6`} stroke="#c9703c" strokeWidth={4} fill="none" opacity={0.7} /><path d="M58 -20C92 -26 92 26 58 20" stroke="#e8b25a" strokeWidth={11} fill="none" />{N(3, (i) => { const u = (t * 2 + i / 3) % 1; return <circle key={i} cx={Math.sin(u * 5 + i * 2) * 14} cy={-u * 60} r={12 + u * 26} fill="#fff" opacity={0.26 * Math.sin(u * Math.PI)} />; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
