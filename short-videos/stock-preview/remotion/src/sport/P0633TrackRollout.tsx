import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {cam, ease, fr, G, hold, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

const C = cam({x: -7, y: 7.4, z: -11, yaw: 0.5, pitch: 0.4, f: 1230, cy: 520}), r = mulberry32(301), GR = seq(380, () => [-26 + r() * 64, r() * 52 - 6, r()]);
/** Gulungan getah balapan membuka lorong demi lorong di tapak stadium. */
export const P0633TrackRollout: React.FC = () => {
  const t = fr(useT() + 0.45), k = 0.06 + 0.94 * hold(t, 0.04, 0.42, 0.6, 0.97), L = 27, hw = 4.9, z1 = lerp(-4, L, k), R = lerp(1.9, 0.42, k), rot = -(z1 + 4) / 1.1;
  const X = seq(9, (i) => -hw + (i * 2 * hw) / 8), Z0 = -7;
  const strip = (a: number, b: number, c: string) => <path d={pl([C(a, 0.03, z1), C(b, 0.03, z1), C(b, 0.03, Z0), C(a, 0.03, Z0)])} fill={c} />;
  const n = 26, cy = (q: number, x: number, rr = R) => C(x, 0.03 + R + Math.cos(q) * rr, z1 + Math.sin(q) * rr);
  const vis = seq(n, (i) => ({q0: (i / n) * TAU, q1: ((i + 1.05) / n) * TAU})).filter(({q0}) => { const m = q0 + TAU / n / 2; const ny = Math.cos(m), nz = Math.sin(m); return ny * (7.4 - R) + nz * (-11 - z1) > 0; });
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#a9dfe6'], [0.45, '#f2f7e6']]} /><G id="g" s={[[0, '#bfe3b0'], [1, '#7cc294']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      <path d={pl([C(-90, 0, 90), C(120, 0, 90), C(120, 0, -8), C(-90, 0, -8)])} fill="url(#g)" />
      <rect y={300} width={W} height={780} fill="url(#g)" />
      {/* tribun berjalur */}
      {seq(6, (i) => { const a = C(-50, i * 1.3, 44 + i * 2), b = C(90, i * 1.3, 44 + i * 2), c = C(90, i * 1.3 + 1.3, 44 + i * 2), d = C(-50, i * 1.3 + 1.3, 44 + i * 2); return <path key={i} d={pl([a, b, c, d])} fill={i % 2 ? '#ffffff' : '#57a7a0'} />; }).reverse()}
      {seq(9, (i) => { const a = C(-34 + i * 13, 8.6, 56), s = a[2], w = s * 0.5 * wave(t, 3, i * 0.15); return <g key={i}><path d={`M${a[0]} ${a[1] + s * 3}V${a[1] - s * 3.4}`} stroke="#2f5d62" strokeWidth={s * 0.18} /><path d={`M${a[0]} ${a[1] - s * 3.4}L${a[0] + s * 3} ${a[1] - s * 2.5 + w}L${a[0]} ${a[1] - s * 1.5}Z`} fill={i % 2 ? '#e0573c' : '#ffc64f'} /></g>; })}
      {seq(8, (i) => <path key={i} d={pl([C(-40 + i * 10, 0.01, 42), C(-35 + i * 10, 0.01, 42), C(-35 + i * 10, 0.01, -8), C(-40 + i * 10, 0.01, -8)])} fill="#fff" opacity={0.09} />)}
      {GR.map(([x, z, a], i) => { const q = C(x, 0, z), s = q[2]; return Math.abs(x) < hw + 0.3 ? null : <path key={i} d={`M${q[0]} ${q[1]}l${s * 0.05} ${-s * 0.2}l${s * 0.05} ${s * 0.2}`} stroke={a > 0.5 ? '#4f9f74' : '#d5efc6'} strokeWidth={Math.max(1, s * 0.03)} fill="none" />; })}
      {/* kerangka lorong kapur menunggu */}
      {X.map((x, i) => <path key={i} d={pl([C(x - 0.04, 0.01, L + 3), C(x + 0.04, 0.01, L + 3), C(x + 0.04, 0.01, Z0), C(x - 0.04, 0.01, Z0)])} fill="#fff" opacity={0.45} />)}
      <path d={pl([C(-hw, 0, z1), C(hw + 0.5, 0, z1), C(hw + 0.5, 0, Z0), C(-hw, 0, Z0)])} fill="#2f6b55" opacity={0.3} />
      {seq(8, (i) => <React.Fragment key={i}>{strip(X[i], X[i + 1], i % 2 ? '#d9603f' : '#cf5436')}</React.Fragment>)}{X.map((x, i) => <React.Fragment key={i}>{strip(x - 0.05, x + 0.05, '#fff8ee')}</React.Fragment>)}
      {seq(4, (j) => { const z = 2 + j * 7; return z1 > z + 1.6 ? seq(8, (i) => <path key={`${j}${i}`} d={pl([C((X[i] + X[i + 1]) / 2 - 0.3, 0.04, z), C((X[i] + X[i + 1]) / 2, 0.04, z + 1.2), C((X[i] + X[i + 1]) / 2 + 0.3, 0.04, z)])} fill="#fff8ee" opacity={0.75 * ease((z1 - z - 1.6) / 1.5)} />) : null; })}
      {/* gulungan */}
      <path d={pl([C(-hw - 0.1, 0.02, z1 + R * 1.5), C(hw + 1.4, 0.02, z1 + R * 1.5), C(hw + 1.4, 0.02, z1 - R * 0.3), C(-hw - 0.1, 0.02, z1 - R * 0.3)])} fill="#2f6b55" opacity={0.35} />
      {vis.map(({q0, q1}, i) => { const li = 0.5 + 0.5 * Math.cos((q0 + q1) / 2 + 0.7), c = mix('#3b3f46', '#8a9098', li); return <g key={i}><path d={pl([cy(q0, -hw), cy(q0, hw), cy(q1, hw), cy(q1, -hw)])} fill={c} />{fr((q0 - rot) / TAU * 6) < 0.16 && <path d={pl([cy(q0, -hw), cy(q0, hw), cy(q1, hw), cy(q1, -hw)])} fill="#5a6068" />}</g>; })}
      <path d={pl(seq(40, (i) => cy((i / 40) * TAU, -hw)))} fill="#4a4e56" />
      {seq(Math.max(2, Math.round(R * 4)), (j) => <path key={j} d={pl(seq(36, (i) => cy((i / 35) * TAU + rot, -hw, R * (1 - (j + i / 35) / (R * 4 + 0.6)))), false)} fill="none" stroke={j % 2 ? '#e88a66' : '#cf5436'} strokeWidth={9} />)}
    </Sv>
  );
};
