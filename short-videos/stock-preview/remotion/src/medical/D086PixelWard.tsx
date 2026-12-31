import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;

/** Stesen jururawat 8-bit waktu malam: skrin, kipas, jam tanpa angka dan titisan infusi bergerak. */
const U = 12, q12 = (v: number) => Math.round(v / U) * U;
const Px: React.FC<{x: number; y: number; w: number; h: number; c: string}> = ({x, y, w, h, c}) => <rect x={x * U} y={y * U} width={w * U + 0.5} height={h * U + 0.5} fill={c} />;
export const D086PixelWard: React.FC = () => {
  const t = useT(), f = Math.floor(mod(t) * 100 + 1e-6), bl = (n: number, o = 0) => Math.floor((f + o) / n) % 2 === 0;
  const ecg = [0, 0, 0, 0, -1, 0, 0, 1, -5, 3, 0, 0, 0, -1, -1, 0, 0, 0, 0, 0], drip = f % 20;
  return (
    <Sv bg="#283878">
      <Px x={0} y={0} w={160} h={58} c="#30408c" />{N(20).map((i) => N(8).map((j) => (i + j) % 2 ? <Px key={`${i}${j}`} x={i * 8} y={j * 8} w={8} h={8} c="#2c3a84" /> : null))}<Px x={0} y={58} w={160} h={2} c="#80a8e8" /><Px x={0} y={60} w={160} h={14} c="#4068b8" /><Px x={0} y={74} w={160} h={16} c="#203060" />{N(14).map((i) => <Px key={i} x={i * 12} y={76 + (i % 2) * 7} w={12} h={7} c="#283c74" />)}
      {/* tingkap */}
      <Px x={96} y={8} w={46} h={32} c="#e8f0f8" /><Px x={98} y={10} w={42} h={28} c="#101850" />{[[102, 14], [110, 20], [118, 13], [127, 24], [134, 15], [106, 27], [122, 19]].map(([x, y], i) => <Px key={i} x={x} y={y} w={1} h={1} c={bl(10, i * 7) ? '#fff8c0' : '#6878c8'} />)}<Px x={128} y={12} w={6} h={6} c="#fff0b0" /><Px x={127} y={13} w={8} h={4} c="#fff0b0" /><Px x={126} y={12} w={4} h={4} c="#101850" />{[[98, 9], [104, 13], [110, 7], [116, 15], [124, 10], [131, 12], [136, 6]].map(([x, h], i) => <g key={i}><Px x={x} y={38 - h} w={6} h={h} c="#2c4490" />{N(Math.floor(h / 3)).map((j) => <Px key={j} x={x + 1 + ((i + j) % 2) * 2} y={39 - h + j * 3} w={1} h={1} c={bl(25, i * 13 + j * 9) ? '#ffd060' : '#4868b8'} />)}</g>)}<Px x={118} y={10} w={2} h={28} c="#e8f0f8" /><Px x={94} y={40} w={50} h={2} c="#b8c8e0" />
      {/* jam */}
      <Px x={72} y={9} w={14} h={14} c="#e8f0f8" /><Px x={71} y={11} w={16} h={10} c="#e8f0f8" /><Px x={73} y={11} w={12} h={10} c="#fff" />{[[79, 10], [84, 15], [79, 21], [73, 15]].map(([x, y], i) => <Px key={i} x={x} y={y} w={1} h={1} c="#4068b8" />)}{[[0, -4], [3, -3], [4, 0], [3, 3], [0, 4], [-3, 3], [-4, 0], [-3, -3]].filter((_, i) => i === Math.floor(f / 12.5) % 8).map(([a, b], i) => <g key={i}><Px x={79 + a} y={15.500 + b - 0.5} w={1} h={1} c="#e84868" /><Px x={79 + Math.round(a / 2)} y={15 + Math.round(b / 2)} w={1} h={1} c="#e84868" /></g>)}<Px x={79} y={12} w={1} h={4} c="#203060" /><Px x={79} y={15} w={1} h={1} c="#203060" />
      {/* lampu siling + kipas */}
      <Px x={40} y={0} w={20} h={3} c="#e8f0f8" /><Px x={42} y={3} w={16} h={1} c="#fffcd0" /><path d={`M${42 * U} ${4 * U}h${16 * U}L${70 * U} ${58 * U}H${30 * U}Z`} fill="#fff8c0" opacity={0.09} />
      {/* meja */}
      <Px x={14} y={52} w={96} h={4} c="#f8f8f0" /><Px x={14} y={56} w={96} h={2} c="#b8c8d8" /><Px x={16} y={58} w={92} h={20} c="#30b090" /><Px x={16} y={74} w={92} h={4} c="#208070" /><Px x={57} y={62} w={4} h={12} c="#fff" /><Px x={53} y={66} w={12} h={4} c="#fff" />
      {/* monitor besar */}
      <Px x={22} y={28} w={36} h={22} c="#182048" /><Px x={24} y={30} w={32} h={18} c="#081028" /><Px x={36} y={50} w={8} h={2} c="#182048" />{N(32).map((i) => { const s = (i + f * 0) % 20, y = ecg[s], cur = Math.floor(f / 2) % 25 * 32 / 25; return Math.abs(i - cur) < 2 && i > cur ? null : <Px key={i} x={24 + i} y={37 + Math.min(y, i ? ecg[(i - 1) % 20] : 0)} w={1} h={1 + Math.abs(y - (i ? ecg[(i - 1) % 20] : 0))} c="#50f8a0" />; })}{N(16).map((i) => <Px key={i} x={24 + i * 2} y={44 + Math.round(1.500 * Math.sin(TAU * (i / 8 - Math.floor(f / 5) / 10)))} w={2} h={1} c="#50c8f8" />)}
      <Px x={64} y={34} w={24} h={16} c="#182048" /><Px x={66} y={36} w={20} h={12} c="#10305c" /><Px x={74} y={50} w={4} h={2} c="#182048" />{N(6).map((i) => { const h = 2 + Math.floor((1 + Math.sin(TAU * (Math.floor(f / 5) / 20 * 2 + i / 6))) * 3.500); return <Px key={i} x={67 + i * 3} y={47 - h} w={2} h={h} c={['#f8c040', '#50f8a0', '#f86880'][i % 3]} />; })}
      {/* papan kekunci, cawan, pokok */}
      <Px x={30} y={51} w={18} h={1} c="#c0d0e8" /><Px x={94} y={46} w={6} h={6} c="#f86880" /><Px x={100} y={47} w={2} h={3} c="#f86880" />{[0, 1].map((i) => { const p = Math.floor(f / 5 + i * 5) % 10; return p < 8 ? <Px key={i} x={96 + i * 2 + (p % 4 < 2 ? 0 : 1)} y={44 - p} w={1} h={1} c="#c8d8f0" /> : null; })}<Px x={17} y={46} w={7} h={6} c="#c87848" />{[[18, 40, 2], [20, 37, 2], [22, 41, 2], [16, 42, 2]].map(([x, y, w], i) => <Px key={i} x={x} y={y + (bl(25, i * 12) ? 0 : 1)} w={w} h={6} c={i % 2 ? '#48c868' : '#30a050'} />)}
      {/* infusi */}
      <Px x={122} y={44} w={1} h={36} c="#c0d0e8" /><Px x={118} y={44} w={9} h={1} c="#c0d0e8" /><Px x={117} y={80} w={11} h={2} c="#8098c0" /><Px x={117} y={46} w={6} h={12} c="#a8e8f8" /><Px x={117} y={51} w={6} h={7} c="#50b8e8" /><Px x={118} y={58} w={4} h={2} c="#a8e8f8" /><Px x={119} y={60} w={2} h={6} c="#d8f4ff" />{drip < 14 && <Px x={119.500} y={60 + Math.floor(drip / 3)} w={1} h={1} c="#3098e0" />}<Px x={119.500} y={66} w={1} h={10} c="#50b8e8" /><Px x={120} y={76} w={14} h={1} c="#50b8e8" />
      {/* katil */}
      <Px x={132} y={62} w={2} h={18} c="#c0d0e8" /><Px x={134} y={70} w={26} h={4} c="#f8f8f0" /><Px x={134} y={74} w={26} h={2} c="#8098c0" /><Px x={135} y={66} w={8} h={4} c="#fff" /><Px x={143} y={67} w={17} h={5} c="#50a8e0" /><Px x={143} y={67} w={2} h={5} c="#fff" /><Px x={138} y={76} w={2} h={5} c="#8098c0" /><Px x={152} y={76} w={2} h={5} c="#8098c0" />
      {/* lampu panggilan */}
      <Px x={4} y={20} w={10} h={38} c="#486cc0" /><Px x={5} y={21} w={8} h={37} c="#5880d0" /><Px x={7} y={25} w={4} h={8} c="#a8d8f8" /><Px x={7} y={16} w={4} h={3} c={bl(10) ? '#ff7058' : '#883848'} />{bl(10) && <><Px x={5} y={16} w={1} h={1} c="#ff7058" /><Px x={12} y={16} w={1} h={1} c="#ff7058" /><Px x={8} y={13} w={2} h={1} c="#ff7058" /></>}
      {N(5).map((i) => { const p = mod(i / 5 + t * 2), x = 60 + i * 9; return <g key={i} opacity={p < 0.85 ? 1 : 0}><Px x={Math.round(x + 2 * wave(t, 2, i / 5))} y={Math.round(27 - p * 18)} w={2} h={1} c="#ff88a8" /><Px x={Math.round(x + 2 * wave(t, 2, i / 5))} y={Math.round(27 - p * 18) - 1} w={1} h={1} c="#ff88a8" /></g>; }).slice(0, 0)}
    </Sv>
  );
};
