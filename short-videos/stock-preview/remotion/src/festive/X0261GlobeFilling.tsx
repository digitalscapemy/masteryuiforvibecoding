import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** mesin mengisi salji ke kubah kaca | corong menabur, kubah bergerak dan ditutup | makmal globe | sisi | line art berwarna | mint, navy | atas */
export const X0261GlobeFilling: React.FC = () => {
  const t = useT();
  const n = 4, st = 360, u = fr(t * n), mv = seg(u, 0.55, 1), pour = win(u, 0.04, 0.12, 0.42, 0.5), press = win(u, 0.1, 0.26, 0.3, 0.46), c0 = '#17324d', by = 800;
  const Gl = ({f, base, i}: {f: number; base: number; i: number}) => <g stroke={c0} strokeWidth={7} strokeLinejoin="round"><clipPath id={`g${i}`}><path d="M-96 0A112 112 0 1 1 96 0Z" /></clipPath><path d="M-96 0A112 112 0 1 1 96 0Z" fill="#dff6f3" /><g clipPath={`url(#g${i})`} stroke="none"><path d="M0 -130L40 -80H22L52 -36H30L60 10H-60L-30 -36H-52L-22 -80H-40Z" fill="#3aa583" /><rect x={-120} y={-12 - f * 40} width={240} height={90} fill="#fff" />{f > 0 && N(18).map((k) => { const a = k * 2.4 + TAU * t, r = 20 + ((k * 29) % 80); return <circle key={k} cx={r * Math.cos(a)} cy={-66 + r * 0.7 * Math.sin(a)} r={4.5} fill="#fff" opacity={f} />; })}</g><path d="M-96 0A112 112 0 1 1 96 0Z" fill="none" /><path d="M-82 -86A96 96 0 0 1 -44 -130" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />{base > 0 && <g transform={`translate(0 ${-250 * (1 - base)})`} opacity={base < 1 ? 0 : 1}><path d="M-104 -6H104L122 46H-122Z" fill="#ef6f5e" /><path d="M-104 20H104" stroke="#fff" strokeWidth={6} /></g>}</g>;
  const arm = 330 - 200 * press;
  return <Sv bg="#d9f2ec"><defs><R id="b" y={0.45} r={0.8} s="0 #f6fffc, .6 #d8f2eb, 1 #a5d8cd" /></defs><rect width={W} height={H} fill="url(#b)" />{N(20).map((i) => N(12).map((j) => <circle key={`${i}${j}`} cx={i * 100 + 20} cy={j * 100 + 20} r={4} fill="#8cc7ba" opacity={0.6} />))}
    <g stroke={c0} strokeWidth={7} strokeLinejoin="round"><path d="M-20 858H1940V910H-20Z" fill="#fff" />{N(14).map((i) => <g key={i} transform={`translate(${30 + i * 145} 884) ${rot(-360 * (Math.floor(t * n) + mv) * 0.5 * 4)}`}><circle r={20} fill="#f7c65a" /><path d="M-12 0H12" /></g>)}<path d="M160 910V1080M240 910V1080M1680 910V1080M1760 910V1080M920 910V1080M1000 910V1080" />
      <path d="M470 60H790L760 210H680V290H580V210H500Z" fill="#f7c65a" /><path d="M580 290H680L660 350H600Z" fill="#fff" /><path d="M486 120H776" /><circle cx={630} cy={168} r={22} fill="#fff" /><path d="M630 168V152" transform={rot(360 * t * 4, 630, 168)} /><path d="M790 100H900V40H1120V100" fill="none" strokeWidth={26} /><path d="M790 100H900V40H1120V100" fill="none" stroke="#7fd0c0" strokeWidth={12} />
      <path d="M1180 60H1520V180H1180Z" fill="#3aa583" />{N(4).map((i) => <circle key={i} cx={1236 + i * 76} cy={120} r={17} fill={Math.floor(t * 16) % 4 === i ? '#fff' : '#f7c65a'} />)}<path d={`M1320 180V${arm}H1380V180Z`} fill="#fff" />{N(3).map((i) => <path key={i} d={`M1320 ${200 + (i * (arm - 190)) / 3}h60`} />)}<path d={`M1240 ${arm}H1460V${arm + 34}H1240Z`} fill="#ef6f5e" /></g>
    {N(10).map((i) => { const x = 630 + (i - 3 + mv) * st - st * 1, lvl = i - 1 - 3; const atP = i === 4; const f = atP ? seg(u, 0.1, 0.5) : i > 4 ? 1 : 0; const b = i > 6 || (i === 6 && u > 0.26) ? 1 : 0; const sink = i === 6 ? 0 : 0; return <g key={i} transform={`translate(${x} ${by + 8 + (b ? 4 : 50) - (b ? 0 : 0)})`}>{!b && <path d="M-110 2H110V-8H-110Z" fill="#17324d" opacity={0.9} />}<Gl f={f} base={b} i={i} /></g>; })}
    {pour > 0.01 && N(26).map((i) => { const k = fr(i / 26 + t * 12); return <circle key={i} cx={630 + 34 * Math.sin(i * 5.1) * (0.5 + 0.5 * k)} cy={356 + k * 330} r={5 + (i % 3) * 2} fill="#fff" stroke={c0} strokeWidth={2.5} opacity={pour * cl((1 - k) * 8)} />; })}
  </Sv>;
};
