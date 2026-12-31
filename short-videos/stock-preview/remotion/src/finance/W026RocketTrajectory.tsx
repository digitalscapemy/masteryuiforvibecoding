import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Pelan biru: roket melancar, sampai puncak lengkok, kehilangan tujahan dan jatuh berguling mengikut trajektori. */
const at = (u: number): [number, number] => { const x = 210 + 1180 * u; const y = u < 0.45 ? 940 - 760 * Math.sin((u / 0.45) * Math.PI / 2) : 180 + 1040 * ((u - 0.45) / 0.55) ** 2.1; return [x, y]; };
const PTS = Array.from({length: 121}, (_, i) => at(i / 120)), PATH = 'M' + PTS.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const Rk: React.FC<{o?: number; s?: number; fill?: boolean}> = ({o = 1, s = 1, fill}) => (
  <g transform={`scale(${s})`} opacity={o} stroke="#eaf4ff" strokeWidth={5} strokeLinejoin="round" fill={fill ? '#174a8c' : 'none'}>
    <path d="M0 -118C44 -70 46 10 34 72H-34C-46 10 -44 -70 0 -118Z" /><path d="M-36 14L-78 78V104L-34 72M36 14L78 78V104L34 72" /><path d="M-20 72L-28 94H28L20 72" /><path d="M-30 -58H30M-41 -6H41M-38 46H38" strokeWidth={3} /><circle cy={-32} r={15} /><path d="M0 -118V72" strokeWidth={2} strokeDasharray="14 6 3 6" />
  </g>
);
export const W026RocketTrajectory: React.FC = () => {
  const t = useT(), u = t < 0.5 ? 0.45 * (1 - (1 - t / 0.5) ** 1.5) : 0.45 + 0.55 * ((t - 0.5) / 0.5) ** 1.15, [x, y] = at(u), a = at(u + 0.004);
  const dir = Math.atan2(a[1] - y, a[0] - x) * 57.3 + 90, tum = t > 0.48 ? (t - 0.48) * 1000 : 0, th = Math.max(0, 1 - t / 0.46);
  const grow = Math.min(1, t * 14);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 40%, #1f5fae 0%, #164a90 55%, #0e3368 100%)'}}>
      <svg width={W} height={H}>
        {Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 0V1080`} stroke="#cfe4ff" strokeWidth={i % 5 ? 1 : 2.2} opacity={0.16} />)}{Array.from({length: 28}, (_, i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke="#cfe4ff" strokeWidth={i % 5 ? 1 : 2.2} opacity={0.16} />)}
        <rect x={30} y={30} width={1860} height={1020} fill="none" stroke="#cfe4ff" strokeWidth={4} opacity={0.6} /><rect x={42} y={42} width={1836} height={996} fill="none" stroke="#cfe4ff" strokeWidth={1.5} opacity={0.6} />
        <path d="M60 966H1860" stroke="#eaf4ff" strokeWidth={5} />{Array.from({length: 60}, (_, i) => <path key={i} d={`M${70 + i * 30} 966l-16 22`} stroke="#eaf4ff" strokeWidth={2} opacity={0.6} />)}
        <path d={PATH} fill="none" stroke="#9cc6f7" strokeWidth={3} strokeDasharray="16 12" opacity={0.75} />
        <path d={'M' + PTS.slice(0, Math.max(2, Math.floor(u * 120) + 1)).map((p) => p.join(' ')).join('L') + `L${x} ${y}`} fill="none" stroke={'#ffffff'} strokeWidth={7} opacity={0.9 * (1 - Math.max(0, (t - 0.94) / 0.06))} strokeLinejoin="round" />
        {[0.08, 0.2, 0.45, 0.72, 0.88].map((v, i) => { const p = at(v), q = at(v + 0.004), an = Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.3 + 90, tt = v < 0.45 ? 0.5 * (1 - (1 - v / 0.45) ** (1 / 1.5)) : 0.5 + 0.5 * ((v - 0.45) / 0.55) ** (1 / 1.15), k = pulse(t, tt, 0.05); return <g key={i}><g transform={`translate(${p[0]} ${p[1]}) rotate(${an + (v > 0.45 ? (tt - 0.48) * 1000 : 0)})`}><Rk o={0.22 + 0.2 * k} s={0.78} /></g><circle cx={p[0]} cy={p[1]} r={9 + 34 * k} fill="none" stroke="#fff" strokeWidth={3} opacity={0.3 + k * 0.7} /></g>; })}
        <g stroke="#cfe4ff" strokeWidth={2.5} fill="none" opacity={0.8}><path d={`M741 180V966`} strokeDasharray="10 8" /><path d="M120 180H700M140 180V966" /><path d="M132 204L140 180L148 204M132 942L140 966L148 942" /><path d="M210 1012H741M741 1012H1368" /><path d="M234 1004L210 1012L234 1020M717 1004L741 1012L717 1020M765 1004L741 1012L765 1020" />{[0, 1, 2, 3].map((i) => <rect key={i} x={118} y={330 + i * 130} width={12 + i * 6} height={8} fill="#cfe4ff" />)}</g>
        <path d="M150 966V900H176V966M176 916H206M176 940H206" stroke="#eaf4ff" strokeWidth={4} fill="none" />
        <g transform={`translate(${x} ${y}) rotate(${dir + tum}) scale(${grow})`}>
          {th > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${-20 + i * 6} 98Q0 ${(170 + 26 * wave(t, 30, i * 0.3)) * (0.6 + 0.4 * th) + 60 - i * 34} ${20 - i * 6} 98`} fill="none" stroke="#ffffff" strokeWidth={4} opacity={Math.min(1, th * 3)} />)}
          <Rk fill />
          {t > 0.5 && [0, 1, 2, 3].map((i) => { const q = (t * 14 + i / 4) % 1; return <circle key={i} cx={Math.sin(i * 3) * 16} cy={104 + q * 90} r={8 + q * 22} fill="none" stroke="#fff" strokeWidth={3} opacity={(1 - q) * 0.7} />; })}
        </g>
        <g transform="translate(1610 690)" stroke="#cfe4ff" fill="none"><circle r={150} strokeWidth={4} /><circle r={126} strokeWidth={1.5} />{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d={`M0 -150V${i % 6 ? -136 : -120}`} strokeWidth={3} />)}<g transform={`rotate(${120 * Math.cos(TAU * t) - 0})`}><path d="M0 24V-108" stroke="#fff" strokeWidth={6} /><path d="M-9 -84L0 -112L9 -84Z" fill="#fff" stroke="none" /></g><circle r={11} fill="#fff" /></g>
      </svg>
    </AbsoluteFill>
  );
};
