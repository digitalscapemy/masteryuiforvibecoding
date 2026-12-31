import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Isometrik: robot delta memindahkan epal dari sawat ke dalam dulang enam petak, enam kitaran satu loop. */
const P = (x: number, y: number, z = 0): [number, number] => [850 + (x - y) * 0.866, 690 + (x + y) * 0.5 - z];
const pt = (...a: [number, number, number?][]) => a.map(([x, y, z]) => P(x, y, z).map((v) => v.toFixed(1)).join(' ')).join('L');
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => <g><path d={`M${pt([x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h])}Z`} fill={c[0]} /><path d={`M${pt([x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h])}Z`} fill={c[1]} /><path d={`M${pt([x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h])}Z`} fill={c[2]} /></g>;
const sm = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };
const N = 6, D = 150, AY = -150, TY = 150, PK = 0;
const slot = (i: number): [number, number] => [-90 + (i % 3) * 90, TY - 46 + Math.floor(i / 3) * 92];
const Apple: React.FC<{p: [number, number]; g?: boolean}> = ({p, g}) => <g transform={`translate(${p[0]} ${p[1]})`}><path d="M0 -58C24 -74 48 -56 44 -28C40 2 18 12 0 6C-18 12 -40 2 -44 -28C-48 -56 -24 -74 0 -58Z" fill={g ? 'url(#ag)' : 'url(#ap)'} /><path d="M-30 -30C-30 -46 -22 -54 -12 -56" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} /><path d="M0 -54C-2 -64 2 -72 8 -78" stroke="#6b3a24" strokeWidth={5} strokeLinecap="round" fill="none" /><path d="M6 -66C16 -82 32 -80 38 -74C30 -62 16 -58 6 -66Z" fill="#4fae6a" /></g>;
const Tray: React.FC<{dx: number; n: number}> = ({dx, n}) => <g><Box x={-150 + dx} y={TY - 100} z={62} a={300} b={200} h={26} c={['#f3dcb4', '#cfa56c', '#b48750']} />{Array.from({length: 6}, (_, i) => { const [x, y] = slot(i), [a, b] = P(x + dx, y, 88); return <g key={i}><ellipse cx={a} cy={b} rx={46} ry={26} fill="#b48750" /><ellipse cx={a} cy={b + 4} rx={42} ry={22} fill="#dcb985" />{i < n && <Apple p={[a, b + 6]} g={i % 2 === 1} />}</g>; })}</g>;

export const F479DeltaRobot: React.FC = () => {
  const t = useT(), c = t * N, k = Math.floor(c) % N, u = c - Math.floor(c);
  // u: 0-.12 turun, .12-.2 cengkam, .2-.3 naik, .3-.52 pindah, .52-.62 turun, .62-.68 lepas, .68-.78 naik, .78-1 balik
  const go = sm((u - 0.26) / 0.28), back = sm((u - 0.74) / 0.26), s0 = slot(k), nx = k;
  void nx;
  const ex = PK + (s0[0] - PK) * (go - back), ey = AY + (s0[1] - AY) * (go - back), hi = 300, zP = 152, zT = 178;
  const z = u < 0.3 ? hi - (hi - zP) * (sm(u / 0.12) - sm((u - 0.18) / 0.12)) : hi - (hi - zT) * (sm((u - 0.5) / 0.12) - sm((u - 0.67) / 0.12));
  const held = u > 0.15 && u < 0.645, placed = k + (u >= 0.645 ? 1 : 0);
  const belt = sm((u - 0.3) / 0.5) * D;
  const tr = k === N - 1 ? sm((u - 0.72) / 0.28) : 0, TD = 620;
  // IK delta
  const BZ = 560, BX = 0, BY = 0, RB = 86, RE = 34, L1 = 190, L2 = 372;
  const arms = [90, 210, 330].map((deg) => {
    const a = (deg / 180) * Math.PI, ca = Math.cos(a), sa = Math.sin(a), jx = ex + RE * ca - BX, jy = ey + RE * sa - BY, r = jx * ca + jy * sa - RB, l = -jx * sa + jy * ca, dz = z - BZ, l2 = Math.sqrt(Math.max(1, L2 * L2 - l * l)), d = Math.hypot(r, dz), al = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - l2 * l2) / (2 * L1 * d)))), b = Math.atan2(dz, r) + al, er = RB + L1 * Math.cos(b), ez = BZ + L1 * Math.sin(b);
    const w = 17, off = (q: number): [number, number] => [-sa * q, ca * q];
    return {a, dep: ca + sa, b: P(BX + RB * ca, BY + RB * sa, BZ), e: P(BX + er * ca, BY + er * sa, ez), r: [-w, w].map((q) => [P(BX + er * ca + off(q)[0], BY + er * sa + off(q)[1], ez), P(ex + RE * ca + off(q)[0], ey + RE * sa + off(q)[1], z)])};
  }).sort((a, b) => a.dep - b.dep);
  const Arm: React.FC<{m: (typeof arms)[number]}> = ({m}) => <g strokeLinecap="round"><path d={`M${m.b}L${m.e}`} stroke="#c94b2b" strokeWidth={34} /><path d={`M${m.b[0] - 3} ${m.b[1] - 4}L${m.e[0] - 3} ${m.e[1] - 4}`} stroke="#ff8a4d" strokeWidth={22} />{m.r.map(([p, q], i) => <g key={i}><path d={`M${p}L${q}`} stroke="#5f7b86" strokeWidth={11} /><path d={`M${p[0] - 1.5} ${p[1] - 2}L${q[0] - 1.5} ${q[1] - 2}`} stroke="#e6f1f3" strokeWidth={5} /></g>)}<circle cx={m.e[0]} cy={m.e[1]} r={15} fill="#33505c" /><circle cx={m.e[0] - 3} cy={m.e[1] - 4} r={8} fill="#b9d2d8" /></g>;
  const e = P(ex, ey, z), base = P(0, 0, BZ), sh = P(ex, ey, 60 + 28 * (go - back)), ste = ['#ffffff', '#cfe3e2', '#a3c3c4'];
  return (
    <AbsoluteFill style={{background: '#c4eadb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e2f7ec" /><stop offset="1" stopColor="#9fd6c4" /></linearGradient>
          <radialGradient id="ap" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff7a62" /><stop offset="0.6" stopColor="#dc3428" /><stop offset="1" stopColor="#96161e" /></radialGradient><radialGradient id="ag" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#d8f27a" /><stop offset="0.6" stopColor="#8fc93a" /><stop offset="1" stopColor="#4f8a22" /></radialGradient>
          <linearGradient id="st"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#cfe0e2" /><stop offset="1" stopColor="#7d9ea6" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(63 204) scale(0.82)">
        {Array.from({length: 28}, (_, i) => <path key={i} d={`M${pt([-1700 + i * 130, -1500], [-1700 + i * 130, 1500])}M${pt([-1700, -1700 + i * 130], [1900, -1700 + i * 130])}`} stroke="#fff" strokeWidth={2.4} opacity={0.45} />)}
        <path d={`M${pt([-330, -330], [330, -330], [330, 330], [-330, 330])}Z`} fill="#6fb8a2" opacity={0.25} />
        {/* tiang belakang */}
        
        {/* sawat epal */}
        <Box x={-1500} y={AY - 80} a={3600} b={160} h={38} c={['#eafaf4', '#4f8fa0', '#3b7182']} /><Box x={-1500} y={AY - 66} z={38} a={3600} b={132} h={18} c={['#3d5a68', '#2c4552', '#22363f']} />{Array.from({length: 74}, (_, i) => { const x = -1500 + i * 50 + (belt % 50); return <path key={i} d={`M${pt([x, AY - 66, 56], [x, AY + 66, 56])}`} stroke="#6f93a2" strokeWidth={3} />; })}
        {Array.from({length: 11}, (_, i) => -1500 + i * D + belt).filter((x) => x < PK - 1 || (x < PK + 1 && (u <= 0.15 || u > 0.5))).map((x, i) => <g key={i}><ellipse cx={P(x, AY, 56)[0] + 10} cy={P(x, AY, 56)[1] + 2} rx={42} ry={18} fill="#0f2229" opacity={0.4} /><Apple p={P(x, AY, 52)} g={((((Math.round((x - belt + 1500) / D) - Math.floor(c)) % 2) + 2) % 2) === 1} /></g>)}
        <Box x={-330} y={-13} a={30} b={26} h={600} c={ste} /><Box x={300} y={-13} a={30} b={26} h={600} c={ste} />
        {/* sawat dulang */}
        <Box x={-1500} y={TY - 120} a={3600} b={240} h={38} c={['#eafaf4', '#4f8fa0', '#3b7182']} /><Box x={-1500} y={TY - 108} z={38} a={3600} b={216} h={18} c={['#3d5a68', '#2c4552', '#22363f']} />{Array.from({length: 59}, (_, i) => { const x = -1500 + i * 62 + ((tr * TD) % 62); return <path key={i} d={`M${pt([x, TY - 108, 56], [x, TY + 108, 56])}`} stroke="#6f93a2" strokeWidth={3} />; })}
        {[-3, -2, -1].map((q) => <Tray key={q} dx={q * TD + tr * TD} n={0} />)}<Tray dx={tr * TD} n={placed} />{[1, 2, 3].map((q) => <Tray key={q} dx={q * TD + tr * TD} n={6} />)}
        {go - back > 0.12 && <ellipse cx={sh[0]} cy={sh[1]} rx={50} ry={25} fill="#0f2229" opacity={0.25 * Math.min(1, (go - back - 0.12) * 4)} />}
        {/* robot */}
        {arms.slice(0, 1).map((m, i) => <Arm key={i} m={m} />)}
        <Box x={-330} y={-13} z={600} a={660} b={26} h={30} c={ste} />
        <path d={`M${base[0] - 128} ${base[1]}V${base[1] - 40}H${base[0] + 128}V${base[1]}A128 74 0 0 1 ${base[0] - 128} ${base[1]}Z`} fill="url(#st)" /><ellipse cx={base[0]} cy={base[1] - 40} rx={128} ry={74} fill="#f7fdfb" /><ellipse cx={base[0]} cy={base[1] - 40} rx={84} ry={48} fill="#ff8a4d" /><ellipse cx={base[0]} cy={base[1] - 44} rx={60} ry={34} fill="#ffb183" />
        {arms.slice(1).map((m, i) => <Arm key={i} m={m} />)}
        {held && <Apple p={[e[0], e[1] + 72]} g={(((10 - Math.floor(c)) % 2) + 2) % 2 === 1} />}
        <path d={`M${e[0] - 9} ${e[1]}v24h18v-24z`} fill="#5f7b86" /><path d={`M${e[0] - 24} ${e[1] + 34}Q${e[0]} ${e[1] + 12} ${e[0] + 24} ${e[1] + 34}Q${e[0]} ${e[1] + 44} ${e[0] - 24} ${e[1] + 34}Z`} fill="#33505c" /><ellipse cx={e[0]} cy={e[1] + 5} rx={48} ry={28} fill="#c94b2b" /><ellipse cx={e[0]} cy={e[1] - 3} rx={48} ry={28} fill="#ff8a4d" /><circle cx={e[0]} cy={e[1] - 4} r={10} fill={held ? '#7dffb0' : '#fff'} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
