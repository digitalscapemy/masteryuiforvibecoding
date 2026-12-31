import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Voxel: telefon beku jadi tasik ais; ada lubang memancing dan ikan data berenang di bawahnya. */
const S = 34, P = (x: number, y: number, z: number): [number, number] => [1060 + (x - y) * S * 0.866, 250 + (x + y) * S * 0.5 - z * S];
const V: React.FC<{x: number; y: number; z: number; c: [string, string, string]; w?: number; d?: number; h?: number}> = ({x, y, z, c, w = 1, d = 1, h = 1}) => { const q = (a: number, b: number, e: number) => P(a, b, e).map((v) => v.toFixed(1)).join(','); return <g strokeLinejoin="round"><polygon points={`${q(x, y, z + h)} ${q(x + w, y, z + h)} ${q(x + w, y + d, z + h)} ${q(x, y + d, z + h)}`} fill={c[0]} stroke={c[0]} strokeWidth={0.8} /><polygon points={`${q(x, y + d, z)} ${q(x + w, y + d, z)} ${q(x + w, y + d, z + h)} ${q(x, y + d, z + h)}`} fill={c[1]} stroke={c[1]} strokeWidth={0.8} /><polygon points={`${q(x + w, y, z)} ${q(x + w, y + d, z)} ${q(x + w, y + d, z + h)} ${q(x + w, y, z + h)}`} fill={c[2]} stroke={c[2]} strokeWidth={0.8} /></g>; };
const r0 = mulberry32(140);
const PW = 14, PD = 24;
const CELL = Array.from({length: PW * PD}, (_, i) => ({x: i % PW, y: Math.floor(i / PW), r: r0()}));
const hole = (x: number, y: number) => Math.hypot(x - 6.5, (y - 11.5)) < 3.1;
const ICE: [string, string, string][] = [['#bfeaf7', '#7fc4dd', '#5aa9c8'], ['#d6f4fb', '#93d1e5', '#6cb7d2'], ['#a9def2', '#74bcd8', '#519fc0']];
const SNOW: [string, string, string] = ['#ffffff', '#d5e4f3', '#b7cde4'], CASE: [string, string, string] = ['#3a4670', '#27305a', '#1b2246'];
const FALL = Array.from({length: 70}, () => ({x: r0() * W, p: r0(), k: 1 + Math.floor(r0() * 2), s: 5 + r0() * 9, d: r0()}));

export const Y140IceHolePhone: React.FC = () => {
  const t = useT();
  const tug = Math.max(0, wave(t, 2, 0.1)) ** 4, bz = 0.15 + wave(t, 3) * 0.12 - tug * 0.9;
  const RED: [string, string, string] = ['#ff6a55', '#d63a34', '#a82630'], WD: [string, string, string] = ['#d99a5a', '#a86a34', '#84501f'];
  const tip = P(6.9, 11.9, 7.6 - tug * 1.1), bt = P(6.9, 11.9, bz + 1.4);
  return (
    <AbsoluteFill style={{background: '#8fc3e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9e6f7" /><stop offset="1" stopColor="#6fa6d3" /></linearGradient><clipPath id="hw"><polygon points={Array.from({length: 20}, (_, i) => { const a = (i / 20) * TAU; return P(7 + Math.cos(a) * 3.7, 12 + Math.sin(a) * 3.7, 0).join(','); }).join(' ')} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <polygon points={[P(-3, -2, -1.2), P(PW + 4, -2, -1.2), P(PW + 4, PD + 4, -1.2), P(-3, PD + 4, -1.2)].map((p) => p.join(',')).join(' ')} fill="#4d86b8" opacity={0.35} />
        <V x={-1} y={-1} z={-1.4} w={PW + 2} d={PD + 2} h={1.4} c={CASE} />
        {/* air dalam lubang */}
        <polygon points={[P(2, 7, 0), P(12, 7, 0), P(12, 17, 0), P(2, 17, 0)].map((p) => p.join(',')).join(' ')} fill="#0f4a7e" />
        <g clipPath="url(#hw)">{[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1, c = P(7, 12, 0); return <ellipse key={i} cx={c[0]} cy={c[1]} rx={10 + u * 130} ry={6 + u * 75} fill="none" stroke="#7fd6f5" strokeWidth={5 * (1 - u)} />; })}
          {[0, 1].map((i) => { const a = TAU * (t + i / 2), x = 7 + Math.cos(a) * 2.1, y = 12 + Math.sin(a) * 2.1; return <g key={i} opacity={0.8}><V x={x - 0.5} y={y - 0.3} z={-0.7} w={1} d={0.6} h={0.5} c={['#ffb84d', '#e08a2a', '#c06f1a']} /></g>; })}</g>
        {/* ais + salji */}
        {CELL.map((c, i) => { if (hole(c.x, c.y)) return null; const edge = c.x < 1 || c.y < 1 || c.x > PW - 2 || c.y > PD - 2, near = Math.hypot(c.x - 6.5, c.y - 11.5) < 4.4, h = edge ? 0.35 + c.r * 0.4 : near ? 0.5 + c.r * 0.35 : 0.3 + 0.06 * wave(t, 1, (c.x + c.y) * 0.05); return <V key={i} x={c.x} y={c.y} z={0} h={h} c={edge || (near && c.r > 0.35) || c.r > 0.93 ? SNOW : ICE[Math.floor(c.r * 9) % 3]} />; })}
        {/* ikon beku */}
        {[[2, 2, '#ff9db4'], [6, 2, '#ffd166'], [10, 2, '#8fe3b4'], [2, 19, '#b9a4ff'], [10, 19, '#ffb27a']].map(([x, y, c], i) => <g key={i}><V x={+x} y={+y} z={0.35} w={2.4} d={2.4} h={0.55 + 0.2 * Math.max(0, wave(t, 2, i * 0.2))} c={[String(c), '#8fa9c9', '#6f8db3']} /></g>)}
        <V x={5} y={22.1} z={0.3} w={4} d={0.6} h={0.4} c={SNOW} />
        {/* pancang joran */}
        <V x={11.4} y={9.2} z={0.5} w={0.7} d={0.7} h={3.4} c={WD} /><V x={11.1} y={8.9} z={0.4} w={1.3} d={1.3} h={0.6} c={SNOW} />
        <path d={`M${P(13.6, 8.2, 2.2).join(' ')}L${P(11.7, 9.5, 4).join(' ')}Q${P(9, 11, 7.4).join(' ')} ${tip.join(' ')}`} fill="none" stroke="#5a2b14" strokeWidth={17} strokeLinecap="round" /><path d={`M${P(13.6, 8.2, 2.2).join(' ')}L${P(11.7, 9.5, 4).join(' ')}Q${P(9, 11, 7.4).join(' ')} ${tip.join(' ')}`} fill="none" stroke="#e0a060" strokeWidth={8} strokeLinecap="round" /><V x={11.9} y={9} z={3.2} w={0.9} d={0.9} h={0.9} c={RED} />
        <path d={`M${tip.join(' ')}L${bt.join(' ')}`} stroke="#fff" strokeWidth={3.5} />
        <V x={6.4} y={11.4} z={bz} h={0.6} c={['#fff', '#dfe8f2', '#c3d2e2']} /><V x={6.4} y={11.4} z={bz + 0.6} h={0.6} c={RED} />
        {/* baldi */}
        <V x={14.8} y={15} z={-1.2} w={2.4} d={2.4} h={2.2} c={['#2a6fb0', '#3f8fd6', '#2a6fb0']} /><V x={15.2} y={15.4} z={0.95} w={1.6} d={1.6} h={0.3} c={['#ffb84d', '#e08a2a', '#c06f1a']} />
        {FALL.map((f, i) => { const u = (t * f.k + f.p) % 1; return <rect key={i} x={f.x + Math.sin(TAU * (u + f.d)) * 30} y={u * (H + 40) - 20} width={f.s} height={f.s} fill="#fff" opacity={0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
