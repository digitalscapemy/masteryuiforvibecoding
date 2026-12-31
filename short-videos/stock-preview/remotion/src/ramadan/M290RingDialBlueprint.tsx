import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint: jam cincin universal 3D berputar pada paksinya, garis tersembunyi putus, unjuran dan garis dimensi tanpa angka. */
type V = [number, number, number];
const CX = 620, CY = 545, LN = '#e8f3ff';
const rY = ([x, y, z]: V, a: number): V => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rX = ([x, y, z]: V, a: number): V => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const split = (pts: V[]) => { let f = '', b = '', fo = false, bo = false; for (const p of pts) { const s = `${(CX + p[0]).toFixed(1)} ${(CY + p[1]).toFixed(1)}`; if (p[2] >= 0) { f += `${fo ? 'L' : 'M'}${s}`; fo = true; if (bo) b += `L${s}`; bo = false; } else { b += `${bo ? 'L' : 'M'}${s}`; bo = true; if (fo) f += `L${s}`; fo = false; } } return {f, b}; };
const ring = (r: number, h: number, m: (v: V) => V, n = 96) => Array.from({length: n + 1}, (_, i) => m([r * Math.cos((i / n) * TAU), r * Math.sin((i / n) * TAU), h]));

export const M290RingDialBlueprint: React.FC = () => {
  const t = useT();
  const sp = TAU * t, tilt = -0.34;
  const outer = (v: V) => rX(rY(v, sp), tilt), inner = (v: V) => outer(rX(v, Math.PI / 2 + 0.62)), brg = (v: V) => outer(rY(v, 0));
  const E: {p: V[]; w: number}[] = [];
  for (const h of [-17, 17]) { E.push({p: ring(350, h, outer), w: 4}, {p: ring(314, h, outer), w: 2.6}, {p: ring(300, h * 0.7, inner), w: 3.4}, {p: ring(268, h * 0.7, inner), w: 2.4}); }
  E.push({p: ring(332, 17, outer), w: 1.4});
  for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU, c = Math.cos(a), s = Math.sin(a), big = i % 4 === 0; E.push({p: [outer([332 * c, 332 * s, 17]), outer([(big ? 316 : 323) * c, (big ? 316 : 323) * s, 17])], w: 2}); if (big) E.push({p: [inner([298 * c, 298 * s, 0]), inner([270 * c, 270 * s, 0])], w: 2}); }
  // jambatan tengah dengan gelongsor lubang
  const sl = 70 * wave(t, 1, 0.2);
  for (const x of [-24, 24]) E.push({p: [brg([x, -314, 0]), brg([x, 314, 0])], w: 3});
  for (const x of [-9, 9]) E.push({p: [brg([x, -220, 0]), brg([x, 220, 0])], w: 1.8});
  E.push({p: ([[-34, sl - 30, 5], [34, sl - 30, 5], [34, sl + 30, 5], [-34, sl + 30, 5], [-34, sl - 30, 5]] as V[]).map(brg), w: 3.4}, {p: ring(8, 5, (v) => brg([v[0], v[1] + sl, v[2]]), 20), w: 2.6});
  const seg = E.map((e) => ({...split(e.p), w: e.w}));
  // sinar: dari lubang ke titik gelang dalam
  const hole = brg([0, sl, 5]), hit = inner([268 * Math.cos(sp * 0 + 1.57 + 0.5 * wave(t, 1)), 268 * Math.sin(1.57 + 0.5 * wave(t, 1)), 0]);
  const dim = (d: string, k: number) => <path key={k} d={d} stroke={LN} strokeWidth={2} fill="none" opacity={0.85} />;
  const arrow = (x: number, y: number, a: number) => <path key={`${x}${y}${a}`} transform={`translate(${x} ${y}) rotate(${a})`} d="M0 0L-16 -5V5Z" fill={LN} />;
  return (
    <AbsoluteFill style={{background: '#0d4a9c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.4" cy="0.45" r="0.85"><stop offset="0" stopColor="#1f6bc8" /><stop offset="1" stopColor="#0a3677" /></radialGradient>
          <pattern id="g1" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#8fc0ff" strokeWidth="1" fill="none" opacity="0.22" /></pattern><pattern id="g2" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M120 0H0V120" stroke="#b9d9ff" strokeWidth="1.8" fill="none" opacity="0.32" /></pattern>
          <pattern id="ha" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="1.8" fill={LN} opacity="0.7" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke={LN} strokeWidth={4} /><rect x={54} y={54} width={W - 108} height={H - 108} fill="none" stroke={LN} strokeWidth={1.6} />
        {/* garis tengah dan bulatan pembinaan */}
        <path d={`M${CX - 470} ${CY}H${CX + 470}M${CX} 80V1000`} stroke={LN} strokeWidth={1.8} strokeDasharray="34 8 6 8" opacity={0.6} /><circle cx={CX} cy={CY} r={350} fill="none" stroke={LN} strokeWidth={1.4} strokeDasharray="3 9" opacity={0.65} /><circle cx={CX} cy={CY} r={410} fill="none" stroke={LN} strokeWidth={1.4} opacity={0.35} />
        <g transform={`rotate(${t * 60} ${CX} ${CY})`}>{Array.from({length: 72}, (_, i) => <path key={i} transform={`rotate(${i * 5} ${CX} ${CY})`} d={`M${CX} ${CY - 410}v${i % 6 ? -9 : -20}`} stroke={LN} strokeWidth={i % 6 ? 1.6 : 3} opacity={0.7} />)}</g>
        {/* objek */}
        {seg.map((s, i) => s.b && <path key={i} d={s.b} fill="none" stroke={LN} strokeWidth={s.w * 0.6} strokeDasharray="9 7" opacity={0.5} />)}
        <path d={`M${CX + hole[0] - 420} ${CY + hole[1] - 420}L${CX + hole[0]} ${CY + hole[1]}`} stroke="#ffd34e" strokeWidth={3.4} strokeDasharray="20 10" strokeDashoffset={-t * 30 * 8} /><path d={`M${CX + hole[0]} ${CY + hole[1]}L${CX + hit[0]} ${CY + hit[1]}`} stroke="#ffd34e" strokeWidth={3.4} strokeDasharray="20 10" strokeDashoffset={-t * 30 * 8} /><circle cx={CX + hit[0]} cy={CY + hit[1]} r={11 + 3 * wave(t, 3)} fill="#ffd34e" opacity={0.9} /><circle cx={CX + hit[0]} cy={CY + hit[1]} r={24} fill="none" stroke="#ffd34e" strokeWidth={2} opacity={0.7} />
        {seg.map((s, i) => s.f && <path key={i} d={s.f} fill="none" stroke={LN} strokeWidth={s.w} strokeLinejoin="round" strokeLinecap="round" />)}
        {/* gantungan atas */}
        <path d={`M${CX - 13} ${CY - 350 * Math.cos(tilt) - 6}V${CY - 372}H${CX + 13}V${CY - 350 * Math.cos(tilt) - 6}`} fill="none" stroke={LN} strokeWidth={3} /><circle cx={CX} cy={CY - 396} r={25} fill="none" stroke={LN} strokeWidth={4} /><circle cx={CX} cy={CY - 396} r={16} fill="none" stroke={LN} strokeWidth={2.4} />
        {/* dimensi */}
        {[`M${CX - 350} ${CY + 20}V${CY + 452}M${CX + 350} ${CY + 20}V${CY + 452}M${CX - 350} ${CY + 434}H${CX + 350}`, `M${CX + 20} ${CY - 330}H${CX + 486}M${CX + 20} ${CY + 330}H${CX + 486}M${CX + 468} ${CY - 330}V${CY + 330}`].map(dim)}
        {arrow(CX + 350, CY + 434, 0)}{arrow(CX - 350, CY + 434, 180)}{arrow(CX + 468, CY + 330, 90)}{arrow(CX + 468, CY - 330, -90)}<circle cx={CX} cy={CY + 434} r={15} fill="#1656ad" stroke={LN} strokeWidth={2.4} /><circle cx={CX + 468} cy={CY} r={15} fill="#1656ad" stroke={LN} strokeWidth={2.4} />
        {/* unjuran kecil di kanan bawah */}
        <g transform="translate(1390 850)" fill="none" stroke={LN} strokeWidth={3}><circle r={96} /><circle r={80} strokeWidth={2} /><path d="M-7 -80V80M7 -80V80" /><path d="M-120 0H120M0 -120V120" strokeWidth={1.4} strokeDasharray="16 5 4 5" /><path d="M-96 0A96 96 0 0 1 96 0L80 0A80 80 0 0 0 -80 0Z" fill="url(#ha)" stroke="none" /></g>
        <g transform="translate(1690 850)" fill="none" stroke={LN} strokeWidth={3}><rect x={-15} y={-96} width={30} height={192} /><path d="M-15 -80H15M-15 80H15" strokeWidth={2} /><rect x={-15} y={-96} width={30} height={16} fill="url(#ha)" /><rect x={-15} y={80} width={30} height={16} fill="url(#ha)" /><path d="M-60 0H60M0 -120V120" strokeWidth={1.4} strokeDasharray="16 5 4 5" /><g transform={`rotate(${wave(t, 1) * 34})`}><ellipse rx={9} ry={78} /></g></g>
        <path d="M1486 754H1675M1486 946H1675" stroke={LN} strokeWidth={1.4} strokeDasharray="6 8" opacity={0.6} />
        <path d="M1290 990H1866V1026" stroke={LN} strokeWidth={2} fill="none" opacity={0.6} />
        <path transform="translate(1790 130)" d="M14 -42A44 44 0 1 0 14 42A35 35 0 1 1 14 -42Z" fill="none" stroke={LN} strokeWidth={3} /><path transform="translate(1790 130)" d="M-70 0H70M0 -70V70" stroke={LN} strokeWidth={1.2} strokeDasharray="10 5 3 5" opacity={0.7} />
      </svg>
    </AbsoluteFill>
  );
};
