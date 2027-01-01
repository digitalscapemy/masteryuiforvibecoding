import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(141), RP = seq(64, () => { const y = 640 + r() ** 0.7 * 430; return {x: r() * W, y, s: 20 + ((y - 600) / 480) * 90, p: r(), k: 2 + Math.floor(r() * 3)}; }), RN = seq(150, () => ({x: r() * 2100 - 90, p: r(), l: 40 + r() * 90, k: 5 + Math.floor(r() * 4), o: 0.15 + r() * 0.35}));
const LIT = seq(13, (i) => ({x: 80 + i * 150 + r() * 40, y: 250 + r() * 260, s: 16 + r() * 34, c: ['#ffb765', '#ff6a5c', '#7fc4ff', '#ffd89a'][i % 4]}));
/** Garisan mula basah waktu hujan malam; gerbang memantul pada jalan. */
export const P0629RainyStartLine: React.FC = () => {
  const t = useT(), HZ = 610;
  const arch = (k: string) => (
    <g key={k}>
      <path d={`M560 ${HZ}V300Q560 210 650 210H1270Q1360 210 1360 300V${HZ}H1262V330Q1262 306 1238 306H682Q658 306 658 330V${HZ}Z`} fill="url(#ar)" />
      <rect x={690} y={228} width={540} height={58} rx={8} fill="#0b1630" />{seq(18, (i) => <rect key={i} x={704 + i * 29} y={240} width={20} height={34} rx={3} fill={fr(t * 2 - i / 18) < 0.5 ? '#ff7a4a' : '#4a2b36'} />)}
      {[574, 1276].map((x) => seq(5, (i) => <rect key={`${x}${i}`} x={x} y={350 + i * 50} width={70} height={9} rx={4} fill="#bfe2ff" opacity={0.6 + 0.35 * wave(t, 2, i / 5)} />))}
    </g>);
  const lights = (o: number) => LIT.map((l, i) => <g key={i}><circle cx={l.x} cy={l.y} r={l.s} fill={l.c} opacity={o * (0.75 + 0.25 * wave(t, 2, i * 0.21))} /><circle cx={l.x} cy={l.y} r={l.s} fill="none" stroke="#fff" strokeWidth={2} opacity={o * 0.3} /></g>);
  return (
    <Sv bg="#0a1226">
      <defs><G id="s" s={[[0, '#0a1226'], [1, '#22355c']]} /><G id="ar" a={[0, 0, 1, 0]} s={[[0, '#1e6fd0'], [0.5, '#56a9f2'], [1, '#1a55a8']]} /><G id="rd" s={[[0, '#26375a', 0.55], [0.5, '#101b35', 0.5], [1, '#050a16', 0.72]]} /><G id="hl" r s={[[0, '#9fd0ff', 0.6], [1, '#4a8fe0', 0]]} />
        <clipPath id="c"><rect y={HZ} width={W} height={H - HZ} /></clipPath></defs>
      <rect width={W} height={HZ} fill="url(#s)" />
      {seq(16, (i) => <rect key={i} x={i * 128 - 20} y={HZ - 130 - 150 * fr(i * 0.618)} width={116} height={300} fill={i % 2 ? '#131f3d' : '#182749'} />)}
      {lights(0.5)}<ellipse cx={960} cy={400} rx={760} ry={360} fill="url(#hl)" />
      {[430, 1490].map((x, i) => <g key={i}><path d={`M${x} ${HZ}V210`} stroke="#3c4c70" strokeWidth={9} />{seq(10, (k) => { const a = k / 10, b = (k + 1.1) / 10, dy = (u: number) => 12 * u * Math.sin(TAU * (u * 1.1 - 2 * t + i * 0.3)); return <path key={k} d={pl([[x + a * 76, 216 + dy(a)], [x + b * 76, 216 + dy(b)], [x + b * 76, 420 + dy(b)], [x + a * 76, 420 + dy(a)]])} fill={k % 3 ? '#e5484d' : '#c9353f'} />; })}</g>)}
      {arch('a')}
      {/* pantulan: jalur mendatar beranjak */}
      <g clipPath="url(#c)">
        <rect y={HZ} width={W} height={H - HZ} fill="#101c38" />
        {seq(47, (i) => { const y = HZ + i * 10, a = 2 + i * 0.34; return <g key={i}><clipPath id={`k${i}`}><rect x={-40} y={y} width={W + 80} height={10.5} /></clipPath><g clipPath={`url(#k${i})`}><g transform={`translate(${a * Math.sin(TAU * (3 * t + i * 0.11)) + a * 0.5 * Math.sin(TAU * (5 * t + i * 0.27))} ${2 * HZ}) scale(1 -1)`} opacity={0.85}>{<path d={`M560 ${HZ}V300Q560 210 650 210H1270Q1360 210 1360 300V${HZ}H1262V330Q1262 306 1238 306H682Q658 306 658 330V${HZ}Z`} fill="url(#ar)" />}{seq(6, (k) => <rect key={k} x={704 + k * 87} y={238} width={78} height={40} fill="#ff7a4a" opacity={0.8} />)}<rect x={430} y={216} width={76} height={204} fill="#e5484d" /><rect x={1490} y={216} width={76} height={204} fill="#e5484d" />{LIT.filter((l) => (l.y > 2 * HZ - y - 70 && l.y < 2 * HZ - y + 50)).map((l, k) => <ellipse key={k} cx={l.x} cy={l.y} rx={l.s * 0.9} ry={l.s * 1.6} fill={l.c} opacity={0.5} />)}</g></g></g>; })}
        <rect y={HZ} width={W} height={H - HZ} fill="url(#rd)" />
        {[0, 1].map((k) => seq(18, (i) => { const z = k ? 1.16 : 1, y0 = 800 + k * 30, x = (i - 9) * 84 * z + 960; return (i + k) % 2 ? null : <path key={`${k}${i}`} d={pl([[x, y0], [x + 84 * z, y0], [960 + (x + 84 * z - 960) * 1.1, y0 + 30 + k * 4], [960 + (x - 960) * 1.1, y0 + 30 + k * 4]])} fill="#dfe9ff" opacity={0.42} />; }))}
        {RP.map((p, i) => { const u = fr(t * p.k + p.p); return <g key={i} fill="none" stroke="#d3e8ff"><ellipse cx={p.x} cy={p.y} rx={p.s * u} ry={p.s * u * 0.3} strokeWidth={3} opacity={(1 - u) * 0.8} /><ellipse cx={p.x} cy={p.y} rx={p.s * u * 0.55} ry={p.s * u * 0.165} strokeWidth={2} opacity={(1 - u) * 0.55} />{u < 0.18 && <path d={`M${p.x} ${p.y}v${-p.s * 0.35 * Math.sin((u / 0.18) * Math.PI)}`} strokeWidth={4} strokeLinecap="round" />}</g>; })}
      </g>
      {RN.map((q, i) => { const y = fr(q.p + t * q.k) * 1260 - 120; return <path key={i} d={`M${q.x - y * 0.08} ${y}l${-q.l * 0.08} ${q.l}`} stroke="#cfe3ff" strokeWidth={2} opacity={q.o} />; })}
    </Sv>
  );
};
