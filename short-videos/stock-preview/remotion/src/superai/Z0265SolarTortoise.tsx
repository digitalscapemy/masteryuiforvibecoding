// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const iso = (x, y, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: tiga muka nampak. */
const Ib = ({x, y, z = 0, w, d, h, c}) => { const p = (...a) => iso(...a).map((v) => v.toFixed(1)).join(' '); return <g strokeLinejoin="round" strokeWidth={0.8}><path d={`M${p(x, y, z + h)}L${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x, y + d, z + h)}Z`} fill={c[0]} stroke={c[0]} /><path d={`M${p(x, y + d, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x, y + d, z)}Z`} fill={c[1]} stroke={c[1]} /><path d={`M${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x + w, y, z)}Z`} fill={c[2]} stroke={c[2]} /></g>; };
const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const SP = [['#e9c48c', '#b98a52', '#d3a669'], ['#f2d6a4', '#c79a60', '#debb80']], GR = [['#8f9c63', '#596438', '#737f4b'], ['#3f8f5c', '#1f5636', '#2f7247']];
const Tile = ({x, y, z, w, d, k}) => { const p = (...a) => iso(...a).map((v) => v.toFixed(1)).join(' '); return <g><path d={`M${p(x, y, z)}L${p(x + w, y, z)}L${p(x + w, y + d, z)}L${p(x, y + d, z)}Z`} fill={k} stroke="#dfe9f2" strokeWidth={3} /><path d={`M${p(x + w / 3, y, z)}L${p(x + w / 3, y + d, z)}M${p(x + (2 * w) / 3, y, z)}L${p(x + (2 * w) / 3, y + d, z)}M${p(x, y + d / 2, z)}L${p(x + w, y + d / 2, z)}`} stroke="#8fb9e6" strokeWidth={1.6} /></g>; };
/** Kura-kura robot bertempurung panel suria berjalan di gurun berbatu, isometrik. */
export const Z0265SolarTortoise: React.FC = () => {
  const t = useT();
  const P0 = 1440, sc = t * P0, hb = 5 * wave(t, 12), leg = (p) => { const u = (t * 6 + p) % 1; return u < 0.6 ? [34 - (u / 0.6) * 68, 0] : [-34 + ((u - 0.6) / 0.4) * 68, Math.sin(((u - 0.6) / 0.4) * Math.PI) * 30]; };
  const Leg = ({x, y, p}) => { const [dx, dz] = leg(p); return <g><Ib x={x + dx} y={y} z={dz} w={52} d={52} h={20} c={['#56635a', '#2d3830', '#414d45']} /><Ib x={x + dx * 0.6 + 8} y={y + 8} z={20 + dz} w={36} d={36} h={56} c={['#7fb56c', '#47753b', '#629553']} /></g>; };
  const gl = (i, j) => pulse(t * 3 % 1, ((i + j) / 7) % 1, 0.1), OBJ = [[-80, 330, 0], [300, 420, 1], [760, 360, 2], [1160, 470, 0], [60, -430, 1], [520, -380, 2], [900, -460, 0], [1300, -400, 1]];
  const Ob = ({x, y, k}) => k === 0 ? <g><Ib x={x} y={y} z={0} w={90} d={80} h={50} c={SP[0]} /><Ib x={x + 16} y={y + 10} z={50} w={50} d={44} h={34} c={SP[1]} /></g> : k === 1 ? <g><Ib x={x} y={y} z={0} w={34} d={34} h={130} c={GR[1]} /><Ib x={x + 34} y={y + 4} z={44} w={30} d={24} h={22} c={GR[1]} /><Ib x={x + 46} y={y + 4} z={66} w={20} d={24} h={42} c={GR[1]} /><Ib x={x + 6} y={y + 6} z={130} w={22} d={22} h={12} c={['#ff9fb0', '#c9596f', '#e87a90']} /></g> : <g><Ib x={x} y={y} z={0} w={60} d={60} h={28} c={GR[0]} /><Ib x={x + 70} y={y + 20} z={0} w={34} d={34} h={18} c={SP[1]} /></g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfeaf0" /><stop offset="1" stopColor="#f7e6c4" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={320} cy={210} r={100} fill="#ffd257" /><circle cx={320} cy={210} r={150} fill="#ffd257" opacity={0.25 + 0.1 * wave(t, 3)} />
<g transform="translate(1000 640) scale(1.1)"><path d={`M${iso(-900, -560).join(' ')}L${iso(1400, -560).join(' ')}L${iso(1400, 620).join(' ')}L${iso(-900, 620).join(' ')}Z`} fill="#ecca90" /><path d={`M${iso(-900, 620).join(' ')}L${iso(1400, 620).join(' ')}L${iso(1400, 620, -300).join(' ')}L${iso(-900, 620, -300).join(' ')}Z`} fill="#b98a52" /><path d={`M${iso(-900, 620, -40).join(' ')}L${iso(1400, 620, -40).join(' ')}L${iso(1400, 620, -80).join(' ')}L${iso(-900, 620, -80).join(' ')}Z`} fill="#a5763f" />
{Array.from({length: 20}, (_, i) => { const x = ((i * 180 - sc) % 3600 + 3600) % 3600 - 1100; return <path key={i} d={`M${iso(x, -540 + ((i % 4) * 260)).join(' ')}l90 52`} stroke="#d6ae70" strokeWidth={10} strokeLinecap="round" />; })}
{OBJ.flatMap(([x, y, k], i) => [-1, 0, 1].map((q) => ({x: x + q * P0 - sc - 500, y, k, i: i + q * 20}))).filter((o) => o.y < 0 && o.x > -1000 && o.x < 1300).sort((a, b) => a.x + a.y - b.x - b.y).map((o) => <Ob key={o.i} {...o} />)}
<path d={`M${iso(-250, -160).join(' ')}L${iso(260, -160).join(' ')}L${iso(260, 190).join(' ')}L${iso(-250, 190).join(' ')}Z`} fill="#a5763f" opacity={0.4} transform="translate(20 22)" />
<Leg x={-190} y={-170} p={0} /><Leg x={120} y={-170} p={0.5} />
<g transform={`translate(0 ${hb})`}><Ib x={-280} y={-20} z={60} w={50} d={30} h={20} c={['#7fb56c', '#47753b', '#629553']} /><Ib x={-230} y={-150} z={56} w={440} d={300} h={46} c={['#9bcf86', '#47753b', '#629553']} /><Ib x={-210} y={-132} z={102} w={400} d={264} h={52} c={['#3a4a63', '#1d283b', '#2b384f']} /><Ib x={-160} y={-100} z={154} w={300} d={200} h={44} c={['#3a4a63', '#1d283b', '#2b384f']} />
{[0, 1, 2, 3].map((i) => [0, 1].map((j) => (j === 1 || i === 3) && <Tile key={i + '-' + j} x={-204 + i * 99} y={j ? 104 : -128} z={155} w={92} d={j ? 26 : 226} k="#1f5fae" />))}{[0, 1, 2].map((i) => [0, 1].map((j) => <g key={i + '-' + j}><Tile x={-154 + i * 98} y={-94 + j * 96} z={199} w={92} d={90} k={sh('#1f5fae', gl(i, j) * 0.6)} /></g>))}
{[0, 1].map((i) => { const [a, b] = iso(200 - 410 * i * 0, -60 + i * 90, 128); return <circle key={i} cx={a - 4} cy={b + 6} r={8} fill={pulse(t * 4 % 1, i / 2, 0.2) > 0.4 ? '#ffe26b' : '#8a7a3a'} />; })}</g>
<Leg x={-190} y={110} p={0.5} /><Leg x={120} y={110} p={0} />
<g transform={`translate(0 ${hb * 0.6 + 4 * wave(t, 3)})`}><Ib x={200} y={-34} z={74} w={70} d={60} h={40} c={['#9bcf86', '#47753b', '#629553']} /><Ib x={258} y={-64} z={80} w={120} d={118} h={92} c={['#b3e09d', '#548547', '#74a863']} />{(() => { const [a, b] = iso(378, -24, 134), [c, d] = iso(378, 26, 134); const bl = pulse(t, 0.4, 0.012) > 0.5; return <g>{[[a, b], [c, d]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={14} ry={bl ? 2 : 19} fill="#1d283b" />{!bl && <circle cx={x + 3} cy={y - 6} r={5} fill="#fff" />}</g>)}</g>; })()}{(() => { const [a, b] = iso(310, -10, 172); return <g><path d={`M${a} ${b}v-46`} stroke="#3a4a63" strokeWidth={7} /><circle cx={a} cy={b - 52} r={11} fill="#ffd257" /></g>; })()}</g>
{OBJ.flatMap(([x, y, k], i) => [-1, 0, 1].map((q) => ({x: x + q * P0 - sc - 500, y, k, i: i + q * 20}))).filter((o) => o.y > 0 && o.x > -1000 && o.x < 1300).sort((a, b) => a.x + a.y - b.x - b.y).map((o) => <Ob key={o.i} {...o} />)}</g>
    </svg></AbsoluteFill>
  );
};
