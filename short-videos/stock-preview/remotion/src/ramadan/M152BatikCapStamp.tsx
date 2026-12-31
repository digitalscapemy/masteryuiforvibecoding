import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Cap batik tembaga menekan motif pada kain panjang, isometrik. 2 tekanan setiap loop, kain maju 2 petak. */
const C = 210, OX = 1050, OY = 560;
const iso = (a: number, b: number, z = 0) => [OX + (a - b) * 0.866 * C, OY + (a + b) * 0.5 * C - z];
const pt = (a: number, b: number, z = 0) => iso(a, b, z).map((v) => v.toFixed(1)).join(' ');
const plane = `matrix(0.866 0.5 -0.866 0.5 0 0)`;
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };

const Motif: React.FC<{c: string; c2: string; w?: number}> = ({c, c2, w = 0}) => (
  <g>
    <rect x={-C / 2 + 5} y={-C / 2 + 5} width={C - 10} height={C - 10} fill="none" stroke={c} strokeWidth={5} />
    {[45, 135, 225, 315].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -20C-34 -46 -34 -96 0 -118C34 -96 34 -46 0 -20Z" fill={c} /><path d="M0 -40C-13 -58 -13 -82 0 -98C13 -82 13 -58 0 -40Z" fill={c2} /></g>)}
    {[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -14L-13 -44L0 -88L13 -44Z" fill={c} /><circle cy={-94} r={6} fill={c} /></g>)}
    <circle r={14 + w} fill={c} /><circle r={6} fill={c2} />
  </g>
);
const Box: React.FC<{a: number; b: number; w: number; d: number; z: number; h: number; top: string; l: string; r: string}> = ({a, b, w, d, z, h, top, l, r}) => (
  <g>
    <path d={`M${pt(a - w, b + d, z)}L${pt(a + w, b + d, z)}L${pt(a + w, b + d, z + h)}L${pt(a - w, b + d, z + h)}Z`} fill={l} />
    <path d={`M${pt(a + w, b + d, z)}L${pt(a + w, b - d, z)}L${pt(a + w, b - d, z + h)}L${pt(a + w, b + d, z + h)}Z`} fill={r} />
    <path d={`M${pt(a - w, b - d, z + h)}L${pt(a + w, b - d, z + h)}L${pt(a + w, b + d, z + h)}L${pt(a - w, b + d, z + h)}Z`} fill={top} />
  </g>
);

export const M152BatikCapStamp: React.FC = () => {
  const t = useT(), u = (t * 2) % 1, k = Math.floor(t * 2 + 1e-9);
  // 0-.22 turun, .22-.38 tekan, .38-.58 naik, .5-.95 kain maju
  const down = sm(u / 0.22) * (1 - sm((u - 0.38) / 0.2)), mv = sm((u - 0.52) / 0.42), z = 6 + (1 - down) * 190;
  const printed = u >= 0.22, fresh = printed ? 1 - Math.min(1, (u - 0.22) / 0.78) : 0;
  const cells: React.ReactNode[] = [];
  for (let b = -2; b <= 1; b++) for (let i = -9; i <= 8; i++) {
    const on = b < 0 || (b === 0 && (i > 0 || (i === 0 && printed)));
    const [x, y] = iso(i + mv, b);
    if (x < -300 || x > W + 300) continue;
    const f = b === 0 ? (i === 0 ? fresh : 0) : 0;
    cells.push(<g key={`${b}_${i}`} transform={`translate(${x} ${y}) ${plane}`}>
      {on ? <><rect x={-C / 2} y={-C / 2} width={C} height={C} fill={b < 0 ? '#c98a48' : '#ead2a4'} opacity={b < 0 ? 0.55 : 0} /><Motif c="#5a2b14" c2={b < 0 ? '#f1ddb4' : '#e6b76a'} />{f > 0 && <rect x={-C / 2} y={-C / 2} width={C} height={C} fill="#ffcf7a" opacity={f * 0.45} />}</>
        : <rect x={-C / 2 + 5} y={-C / 2 + 5} width={C - 10} height={C - 10} fill="none" stroke="#c9ad7c" strokeWidth={1.6} strokeDasharray="6 9" opacity={0.6} />}
    </g>);
  }
  const L = 14;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(155deg,#f3dfbd 0%,#e7c795 45%,#c88f55 100%)'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5a34" /><stop offset="1" stopColor="#5f3a20" /></linearGradient>
          <linearGradient id="cl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf0d8" /><stop offset="1" stopColor="#efd9b0" /></linearGradient>
          <linearGradient id="c1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f0a673" /><stop offset="0.4" stopColor="#c56b3a" /><stop offset="1" stopColor="#8e4220" /></linearGradient>
          <linearGradient id="c2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7c3718" /><stop offset="1" stopColor="#a85a30" /></linearGradient>
          <radialGradient id="vg" cx="0.55" cy="0.5" r="0.75"><stop offset="0.5" stopColor="#4a2408" stopOpacity="0" /><stop offset="1" stopColor="#4a2408" stopOpacity="0.4" /></radialGradient>
        </defs>
        {/* meja */}
        <path d={`M${pt(-L, 2.1, -60)}L${pt(L, 2.1, -60)}L${pt(L, 2.1, -640)}L${pt(-L, 2.1, -640)}Z`} fill="#4a2a16" />
        <path d={`M${pt(-L, 2.1, -20)}L${pt(L, 2.1, -20)}L${pt(L, 2.1, -64)}L${pt(-L, 2.1, -64)}Z`} fill="#6d4326" />
        <path d={`M${pt(-L, -3.1, -20)}L${pt(L, -3.1, -20)}L${pt(L, 2.1, -20)}L${pt(-L, 2.1, -20)}Z`} fill="url(#tb)" />
        {[-2.85, 1.85].map((b) => <path key={b} d={`M${pt(-L, b, -20)}L${pt(L, b, -20)}`} stroke="#3f2411" strokeWidth={3} opacity={0.5} />)}
        <path d={`M${pt(-L, -2.6, -14)}L${pt(L, -2.6, -14)}L${pt(L, 1.6, -14)}L${pt(-L, 1.6, -14)}Z`} fill="#2c1608" opacity={0.35} transform="translate(-10 16)" />
        <path d={`M${pt(-L, -2.6)}L${pt(L, -2.6)}L${pt(L, 1.6)}L${pt(-L, 1.6)}Z`} fill="url(#cl)" />
        {cells}
        {[-2.56, 1.56].map((b) => <path key={b} d={`M${pt(-L, b)}L${pt(L, b)}`} stroke="#8c4a22" strokeWidth={7} />)}
        {/* bayang cap */}
        <path d={`M${pt(-0.5, -0.5)}L${pt(0.5, -0.5)}L${pt(0.5, 0.5)}L${pt(-0.5, 0.5)}Z`} fill="#3b1c0a" opacity={0.2 + down * 0.4} transform={`translate(${-(z * 0.5)} ${z * 0.22})`} />
        {/* cap tembaga: jalur motif bawah + plat + pemegang */}
        <g>
          <path d={`M${pt(-0.5, 0.5, z)}L${pt(0.5, 0.5, z)}L${pt(0.5, 0.5, z + 46)}L${pt(-0.5, 0.5, z + 46)}Z`} fill="#5a2610" />
          <path d={`M${pt(0.5, 0.5, z)}L${pt(0.5, -0.5, z)}L${pt(0.5, -0.5, z + 46)}L${pt(0.5, 0.5, z + 46)}Z`} fill="#6f3317" />
          {Array.from({length: 13}, (_, i) => { const a = -0.5 + i / 12; return <g key={i}><path d={`M${pt(a, 0.5, z)}L${pt(a, 0.5, z + 46)}`} stroke="#eaa271" strokeWidth={6} /><path d={`M${pt(0.5, a, z)}L${pt(0.5, a, z + 46)}`} stroke="#b9693b" strokeWidth={6} /></g>; })}
          <Box a={0} b={0} w={0.52} d={0.52} z={z + 44} h={12} top="#e39a66" l="url(#c1)" r="url(#c2)" />
          {[[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]].map(([a, b], i) => <Box key={i} a={a} b={b} w={0.045} d={0.045} z={z + 56} h={40} top="#e39a66" l="#b75f33" r="#8e4220" />)}
          <Box a={0} b={-0.3} w={0.36} d={0.05} z={z + 92} h={10} top="#eeb083" l="#b75f33" r="#8e4220" />
          <Box a={0} b={0.3} w={0.36} d={0.05} z={z + 92} h={10} top="#eeb083" l="#b75f33" r="#8e4220" />
          <Box a={0} b={0} w={0.06} d={0.36} z={z + 102} h={16} top="#f3bd92" l="#b75f33" r="#8e4220" />
          <Box a={0} b={0.3} w={0.05} d={0.05} z={z + 116} h={86} top="#f3bd92" l="#c56b3a" r="#8e4220" />
          <Box a={0} b={-0.3} w={0.05} d={0.05} z={z + 116} h={86} top="#f3bd92" l="#c56b3a" r="#8e4220" />
          <Box a={0} b={0} w={0.085} d={0.42} z={z + 196} h={34} top="#c58a55" l="#8a5630" r="#6a3e20" />
          <path d={`M${pt(-0.52, 0.52, z + 56)}L${pt(0.52, 0.52, z + 56)}`} stroke="#ffe0c2" strokeWidth={3} /><path d={`M${pt(-0.085, 0.42, z + 230)}L${pt(0.085, 0.42, z + 230)}`} stroke="#f0c493" strokeWidth={3} />
        </g>
        {Array.from({length: 10}, (_, i) => { const p = (u - 0.25 + 1) % 1, a = (i / 10) * TAU, r0 = C * 0.55; return <ellipse key={i} cx={OX + Math.cos(a) * r0 * (1 + p * 0.35)} cy={OY + Math.sin(a) * r0 * 0.5 - p * 170} rx={16 + p * 40} ry={11 + p * 28} fill="#fff7e6" opacity={p < 0.7 ? 0.34 * Math.sin((Math.PI * p) / 0.7) : 0} />; })}
        <rect width={W} height={H} fill="url(#vg)" /><g opacity={0}>{k}</g>
      </svg>
    </AbsoluteFill>
  );
};
