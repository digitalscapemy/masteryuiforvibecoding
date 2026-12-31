import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Roda rempah dari atas: dua gelang bakul berputar lawan arah mengelilingi papan kayu kosong. */
const CX = W / 2, CY = H / 2;
const COL = [['#f2b01e', '#c77a06', '#ffe07a'], ['#c62f1c', '#7e1410', '#f5714a'], ['#7a9a3a', '#4a641c', '#b8cf6c'], ['#a5622c', '#5f3212', '#d99a5a']];
const COL2 = [['#e8742a', '#a03c0c', '#ffb066'], ['#6b2a4a', '#3c1028', '#a85a80'], ['#f0dfb0', '#bfa062', '#fffbe6'], ['#3f3a38', '#1c1817', '#807672']];
const SPK = (() => { const r = mulberry32(4); return Array.from({length: 150}, () => { const d = Math.sqrt(r()), a = r() * TAU; return {x: Math.cos(a) * d, y: Math.sin(a) * d, s: 1.4 + r() * 3.4, k: r()}; }); })();
const TREE = (() => { const r = mulberry32(14); return Array.from({length: 13}, (_, i) => ({r: 22 + i * 19 + r() * 7, a: r() * TAU, e: 1 + r() * 0.03})); })();
const DUST = (() => { const r = mulberry32(24); return Array.from({length: 70}, () => ({a: r() * TAU, d: 330 + r() * 700, s: 1.5 + r() * 3.5, c: Math.floor(r() * 4), p: r()})); })();

const Basket: React.FC<{c: string[]; R: number; kind: number; un: number; t: number}> = ({c, R, kind, un, t}) => (
  <g>
    <circle cx={0} cy={0} r={R * 1.14} fill="#2a140a" opacity={0.42} transform={`rotate(${-un}) translate(${R * 0.11} ${R * 0.16}) `} />
    <circle r={R * 1.08} fill="#8a5a2e" />
    {Array.from({length: 40}, (_, i) => <path key={i} transform={`rotate(${i * 9})`} d={`M${R * 0.9} -4L${R * 1.09} 5`} stroke={i % 2 ? '#e2b476' : '#5b3516'} strokeWidth={R * 0.062} strokeLinecap="round" />)}
    <circle r={R * 0.93} fill="#4a2a12" />
    <circle r={R * 0.89} fill={c[1]} />
    {/* bukit rempah: gelang makin cerah ke puncak + alur pusar */}
    {[0.86, 0.72, 0.58, 0.44, 0.3, 0.17].map((k, i) => <circle key={k} r={R * k} cx={0} cy={0} fill={i > 3 ? c[2] : c[0]} opacity={0.22 + i * 0.06} />)}
    {kind === 0 && Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36 + t * 72})`} d={`M0 0C${R * 0.3} ${-R * 0.1} ${R * 0.55} ${-R * 0.02} ${R * 0.72} ${R * 0.36}`} stroke={i % 2 ? c[2] : c[1]} strokeWidth={R * 0.055} fill="none" opacity={0.55} strokeLinecap="round" />)}
    {kind === 1 && Array.from({length: 5}, (_, i) => <circle key={i} r={R * (0.16 + i * 0.15)} fill="none" stroke={i % 2 ? c[2] : c[1]} strokeWidth={R * 0.045} opacity={0.5} />)}
    {SPK.slice(0, kind === 2 ? 150 : 90).map((s, i) => kind === 2 ? <ellipse key={i} cx={s.x * R * 0.82} cy={s.y * R * 0.82} rx={R * 0.075} ry={R * 0.034} transform={`rotate(${s.k * 360} ${s.x * R * 0.82} ${s.y * R * 0.82})`} fill={s.k > 0.6 ? c[2] : s.k > 0.3 ? c[0] : c[1]} /> : kind === 3 ? <circle key={i} cx={s.x * R * 0.82} cy={s.y * R * 0.82} r={R * 0.052} fill={s.k > 0.5 ? c[0] : c[2]} stroke={c[1]} strokeWidth={1.4} /> : <circle key={i} cx={s.x * R * 0.84} cy={s.y * R * 0.84} r={s.s} fill={s.k > 0.5 ? c[2] : c[1]} opacity={0.7} />)}
    <g transform={`rotate(${-un})`}><circle r={R * 0.87} fill="url(#lit)" /></g>
  </g>
);

export const M021BazaarSpices: React.FC = () => {
  const t = useT(), a1 = t * 120, a2 = -t * 90;
  return (
    <AbsoluteFill style={{background: '#1d5a63'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="lit" cx="0.32" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.6" /><stop offset="0.4" stopColor="#fff6d8" stopOpacity="0.06" /><stop offset="0.6" stopColor="#1d0a02" stopOpacity="0" /><stop offset="1" stopColor="#1d0a02" stopOpacity="0.6" /></radialGradient>
          <radialGradient id="wood" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#f3d3a0" /><stop offset="1" stopColor="#c48a4e" /></radialGradient>
          <pattern id="cl" width={96} height={96} patternUnits="userSpaceOnUse"><rect width={96} height={96} fill="#1d5a63" /><path d="M48 6L60 36L90 48L60 60L48 90L36 60L6 48L36 36Z" fill="#26707a" /><path d="M0 -14L6 -6L14 0L6 6L0 14ZM96 -14L90 -6L82 0L90 6L96 14ZM0 82L6 90L14 96L6 102L0 110ZM96 82L90 90L82 96L90 102L96 110Z" fill="#e0b25a" opacity={0.7} /></pattern>
          <radialGradient id="vg"><stop offset="0.55" stopColor="#04191d" stopOpacity="0" /><stop offset="1" stopColor="#04191d" stopOpacity="0.6" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#cl)" />
        {DUST.map((d, i) => <circle key={i} cx={CX + Math.cos(d.a) * d.d} cy={CY + Math.sin(d.a) * d.d} r={d.s} fill={COL[d.c][0]} opacity={0.7} />)}
        <g transform={`translate(${CX} ${CY})`}>
          <g transform={`rotate(${a2})`}>{Array.from({length: 16}, (_, i) => <g key={i} transform={`rotate(${i * 22.5 + 11}) translate(785 0)`}><Basket c={COL2[i % 4]} R={118} kind={[0, 2, 1, 3][i % 4]} un={a2 + i * 22.5 + 11} t={t} /></g>)}</g>
          {/* daun salam & kayu manis di celah */}
          <g transform={`rotate(${a1 * 1})`}>{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30 + 15}) translate(618 0) rotate(${i % 2 ? 60 : -20})`}>{i % 2 ? <g><rect x={-46} y={-9} width={92} height={18} rx={6} fill="#8a4a22" /><path d="M-44 -3H44" stroke="#d99a5a" strokeWidth={4} /></g> : <g><path d="M-40 0C-16 -20 18 -20 42 0C18 20 -16 20 -40 0Z" fill="#5f8a3c" /><path d="M-40 0H40" stroke="#c9dd94" strokeWidth={2.4} /></g>}</g>)}</g>
          <g transform={`rotate(${a1})`}>{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30}) translate(474 0)`}><Basket c={COL[i % 4]} R={102} kind={[1, 0, 3, 2][i % 4]} un={a1 + i * 30} t={t} /></g>)}</g>
          {/* papan tengah lapang */}
          <circle cx={14} cy={20} r={340} fill="#2a140a" opacity={0.42} /><circle r={334} fill="#6b3f1c" /><circle r={322} fill="url(#wood)" />
          {TREE.map((r, i) => <ellipse key={i} rx={r.r * r.e} ry={r.r} transform={`rotate(${r.a * 57})`} fill="none" stroke="#a86d34" strokeWidth={2 + (i % 3)} opacity={0.16} />)}
          <g transform={`rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => <g key={i} transform={`rotate(${i * 15}) translate(296 0)`}><path d="M-13 0L0 -9L13 0L0 9Z" fill={i % 2 ? '#8a4a22' : '#1d6b74'} /></g>)}</g><circle r={274} fill="none" stroke="#8a4a22" strokeWidth={3} opacity={0.6} /><circle r={318} fill="none" stroke="#8a4a22" strokeWidth={3} opacity={0.6} />
        </g>
        <path transform={`translate(${wave(t, 1) * 40} 0)`} d="M-100 0H420L-100 620ZM620 0H900L-60 1150H-340Z" fill="#fff3cf" opacity={0.1} />
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
