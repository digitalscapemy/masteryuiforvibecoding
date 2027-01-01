import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const N = 12, SX = 560, SY = 930, DX = 106, DY = 62;
const G = (u: number) => { const x = SX + u * N * DX, y = SY - u * N * DY - 232; return [x, y + Math.abs(Math.sin(u * N * 0.5 * Math.PI)) * 52]; };
const ND = rg(7, 700, (r, i) => { const u = i / 700, p = G(u); return {x: p[0], y: p[1], a: r() * TAU, L: 24 + r() * 26, c: ['#1f5a40', '#2f7656', '#479a72', '#184a35'][Math.floor(r() * 4)], u}; });
export const X0094StairGarland: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#e9ebe6">
      <defs><LG id="w" h c={['#dfe3de', '#f5f6f2 .5', '#d9ddd8']} /><LG id="fl" c={['#c99f72', '#a87c50']} /><RG id="g" c={['#fff2c0 0 1', '#ffd678 .35 .45', '#ffd678 1 0']} /><RG id="am" c={['#ffe2a0 0 .5', '#ffe2a0 1 0']} /><LG id="rl" c={['#b57a48', '#7d4f2b']} /></defs>
      <rect width={W} height={H} fill="url(#w)" />{seq(7).map((i) => <rect key={i} x={40 + i * 270} y={90} width={220} height={420} fill="none" stroke="#cdd3cc" strokeWidth={5} />)}<path d="M0 560H1920" stroke="#cdd3cc" strokeWidth={8} />
      <g transform="translate(250 360)"><circle r={118} fill="#c9a25a" /><circle r={102} fill="#dceaf0" /><path d="M-64 60L50 -74M-34 78L72 -46" stroke="#fff" strokeWidth={11} opacity={0.6} /></g>
      <rect y={930} width={W} height={150} fill="url(#fl)" /><path d="M0 930H1920M0 980H1920M0 1030H1920" stroke="#8a6238" strokeWidth={3} opacity={0.5} />
      <ellipse cx={1240} cy={520} rx={860} ry={460} fill="url(#am)" opacity={0.8 + 0.06 * wave(t, 2)} />
      {seq(N + 2).map((i) => { const x = SX + i * DX, y = SY - i * DY; return <g key={i}><rect x={x} y={y - DY} width={Math.max(1, W - x)} height={DY + 2} fill={i % 2 ? '#fbfbf8' : '#f4f4ef'} /><rect x={x - 14} y={y - DY - 12} width={Math.max(1, W - x + 20)} height={15} fill="#b98556" /><rect x={x - 14} y={y - DY + 3} width={DX + 16} height={7} fill="#9aa39a" opacity={0.35} /></g>; })}
      <path d={`M${SX} ${SY}L${SX + (N + 2) * DX} ${SY - (N + 2) * DY}V${SY}Z`} fill="#dfe3dc" /><path d={`M${SX + 90} ${SY}V${SY - 30}L${SX + 1360} ${SY - 770}`} stroke="#c6ccc4" strokeWidth={5} fill="none" /><path d={`M${SX + 190} ${SY - 20}V${SY - 76}L${SX + 1360} ${SY - 750}V${SY - 20}Z`} fill="none" stroke="#c6ccc4" strokeWidth={4} />
      {seq(N * 2 + 1).map((i) => { const x = SX + 30 + i * DX / 2, y = SY - (i / 2) * DY - 30; return <g key={i}><path d={`M${x} ${y}V${y - 200}`} stroke="#ffffff" strokeWidth={15} /><path d={`M${x + 6} ${y}V${y - 200}`} stroke="#c3cac2" strokeWidth={3} /><circle cx={x} cy={y - 60} r={11} fill="#fff" stroke="#d3d9d2" strokeWidth={2} /><circle cx={x} cy={y - 150} r={11} fill="#fff" stroke="#d3d9d2" strokeWidth={2} /></g>; })}
      <path d={`M${SX - 30} ${SY - 214}L${SX + N * DX + 120} ${SY - N * DY - 302}`} stroke="url(#rl)" strokeWidth={28} strokeLinecap="round" /><rect x={SX - 50} y={SY - 300} width={54} height={300} fill="#fff" stroke="#cdd3cc" strokeWidth={3} /><rect x={SX - 62} y={SY - 322} width={78} height={28} rx={4} fill="#b57a48" /><circle cx={SX - 23} cy={SY - 352} r={34} fill="#9a6438" /><circle cx={SX - 33} cy={SY - 362} r={10} fill="#e0b484" opacity={0.7} />
      {ND.map((n, i) => <path key={i} d={`M${n.x} ${n.y}l${Math.cos(n.a) * n.L + 1.5 * wave(t, 1, n.u * 2)} ${Math.sin(n.a) * n.L * 0.9}`} stroke={n.c} strokeWidth={6.5} strokeLinecap="round" />)}
      {seq(60).map((i) => { const u = (i + 0.5) / 60, p = G(u), k = 0.25 + 0.75 * (0.5 + 0.5 * wave(t, 3, -u * 4)), dy = ((i * 7) % 5 - 2) * 8; return <g key={i}><circle cx={p[0]} cy={p[1] + dy} r={34} fill="url(#g)" opacity={k} /><circle cx={p[0]} cy={p[1] + dy} r={5.5} fill="#fffbe6" opacity={0.5 + 0.5 * k} /></g>; })}
      {seq(7).map((i) => { const u = i / 6, p = [SX + u * N * DX, SY - u * N * DY - 238], s = 1.5 * wave(t, 1, i * 0.14); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${s})`}><path d="M-5 8C-20 50 -24 80 -40 112L-18 108L-8 128C0 90 4 50 6 10ZM5 8C18 46 24 76 38 104L18 104L10 122C2 90 -2 50 -4 10Z" fill="#a8282c" /><path d="M0 0C-30 -42 -82 -38 -78 2C-74 36 -28 26 0 0C28 26 74 36 78 2C82 -38 30 -42 0 0Z" fill="#c9343a" /><path d="M-14 -2C-34 -24 -60 -22 -60 2C-58 16 -30 12 -14 -2ZM14 -2C34 -24 60 -22 60 2C58 16 30 12 14 -2Z" fill="#8a1c22" /><circle r={13} fill="#dd5054" /></g>; })}
      {[[130, 150, 120, '#c9343a', '#fff'], [300, 110, 90, '#2f7656', '#f2cf7a'], [230, 90, 70, '#f2cf7a', '#c9343a']].map(([x, w, h, c, r], i) => { const y = i === 2 ? 910 : 1000; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-+w / 2} y={-+h} width={+w} height={+h} fill={c as string} /><rect x={-8} y={-+h} width={16} height={+h} fill={r as string} /><path d={`M0 ${-+h}C-44 ${-+h - 40} -50 ${-+h + 4} 0 ${-+h}C50 ${-+h + 4} 44 ${-+h - 40} 0 ${-+h}Z`} fill={r as string} /></g>; })}
    </Svg>
  );
};
