import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Isometrik: "sandbox" sebenar berdinding kaca; pepijat merah dijatuhkan, meletup selamat di dalam kubah. */
const OX = 1210, OY = 420, I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const P = (p: number[][]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z, w, d, h, c}) => <g strokeLinejoin="round"><path d={P([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[0]} /><path d={P([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[1]} /><path d={P([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={c[2]} /></g>;
const R = mulberry32(269), S = 420, ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const WD = ['#f2b76b', '#d98f43', '#b56f2e'], GRN = Array.from({length: 90}, () => ({x: -260 + R() * 940, y: -260 + R() * 940, s: 0.6 + R() * 0.7})).filter((g) => !(g.x > -60 && g.x < 490 && g.y > -60 && g.y < 490));
const GRAIN = Array.from({length: 130}, () => ({x: 26 + R() * (S - 52), y: 26 + R() * (S - 52), l: R()}));
const EJ = Array.from({length: 60}, () => ({a: R() * 6.2832, v: 60 + R() * 150, h: 120 + R() * 190, s: 5 + R() * 11, c: R(), d: R() * 0.12}));

export const Y269SandboxTest: React.FC = () => {
  const t = (useT() + 0.3) % 1, c = (t * 2) % 1, C = 200;
  // 0-.2 jatuh, .2-.46 menggelupur, .46 letup, .46-.8 serpihan, .8-1 pasir rata
  const z = c < 0.2 ? 420 * (1 - (c / 0.2) ** 2) : 0, boom = (c - 0.46) / 0.34, sw = c > 0.2 && c < 0.46 ? (c - 0.2) / 0.26 : 0, crater = c > 0.46 ? 1 - ss((c - 0.8) / 0.18) : 0, fl = c > 0.46 ? Math.exp(-(c - 0.46) * 26) : 0;
  const lid = ss((c - 0.17) / 0.06) - ss((c - 0.92) / 0.07);
  const [bx, by] = I(C, C, 24 + z), [gx, gy] = I(C, C, 26);
  return (
    <AbsoluteFill style={{background: '#a7dd83'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#c9f0a0" /><stop offset="1" stopColor="#6fb866" /></linearGradient><linearGradient id="gl" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.5" stopColor="#d6f4ff" stopOpacity="0.14" /><stop offset="1" stopColor="#9fdcf0" stopOpacity="0.36" /></linearGradient><radialGradient id="bm"><stop offset="0" stopColor="#fff" /><stop offset="0.35" stopColor="#ffd76a" stopOpacity="0.9" /><stop offset="1" stopColor="#ff6a3c" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {GRN.map((g, i) => { const [x, y] = I(g.x, g.y); return <path key={i} transform={`translate(${x} ${y}) scale(${g.s})`} d={`M-10 0q${-4 + 3 * wave(t, 2, i * 0.07)} -16 -10 -24M0 0q${3 * wave(t, 2, i * 0.07)} -22 ${2 + 3 * wave(t, 2, i * 0.07)} -34M10 0q4 -14 ${12 + 3 * wave(t, 2, i * 0.07)} -22`} stroke={i % 3 ? '#4f9a50' : '#8fd06a'} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
        <path d={P([I(-30, S + 60), I(S + 60, S + 60), I(S + 60, -30), I(-30, -30)])} fill="#3f7f48" opacity={0.42} transform="translate(-14 22)" />
        {/* bingkai kayu */}
        <Box x={-34} y={-34} z={0} w={S + 68} d={34} h={56} c={WD} /><Box x={-34} y={0} z={0} w={34} d={S} h={56} c={WD} />
        <path d={P([I(0, 0, 24), I(S, 0, 24), I(S, S, 24), I(0, S, 24)])} fill="#f7dc9a" /><path d={P([I(0, 0, 24), I(S, 0, 24), I(S, 60, 24), I(60, 60, 24), I(60, S, 24), I(0, S, 24)])} fill="#d9b468" opacity={0.55} />
        {[0, 1, 2, 3].map((i) => { const q = (y: number) => I(96 + i * 82 + 10 * Math.sin(y / 60 + i), y, 24); return <path key={i} d={'M' + Array.from({length: 14}, (_, k) => q(84 + k * 24)).join('L')} stroke="#dcb868" strokeWidth={5} fill="none" opacity={0.75} />; })}
        {GRAIN.map((g, i) => { const [x, y] = I(g.x, g.y, 24); return <circle key={i} cx={x} cy={y} r={1.8 + g.l * 2.4} fill={g.l > 0.5 ? '#fff0c4' : '#c99a4a'} />; })}
        {/* istana pasir dan baldi */}
        {[[300, 90], [350, 140]].map(([x, y], i) => { const [a, b] = I(x, y, 24); return <g key={i} transform={`translate(${a} ${b}) scale(${1 - i * 0.22})`}><path d="M-46 0L-36 -82H36L46 0Q0 24 -46 0Z" fill="#e3bd6c" /><path d="M10 12L14 -82H36L46 0Q30 8 10 12Z" fill="#c4994a" /><path d="M-38 -82v-18h18v12h12v-12h18v12h12v-12h16v18Q0 -68 -38 -82Z" fill="#f2d288" /><path d="M-9 6v-26a9 9 0 0 1 18 0v26z" fill="#a87a34" /></g>; })}
        {(() => { const [a, b] = I(90, 350, 24); return <g transform={`translate(${a} ${b})`}><ellipse cx={8} cy={6} rx={42} ry={16} fill="#c99a4a" opacity={0.6} /><path d="M-40 -56L-30 4Q0 20 30 4L40 -56Z" fill="#4aa3df" /><path d="M10 14L16 -52L40 -56L30 4Q22 10 10 14Z" fill="#2b7ab8" /><ellipse cy={-56} rx={40} ry={14} fill="#8fd0f5" /><ellipse cy={-55} rx={32} ry={10} fill="#e3bd6c" /><path d="M-40 -56Q0 -112 40 -56" stroke="#fff" strokeWidth={6} fill="none" /></g>; })()}
        {/* kawah */}
        {crater > 0.01 ? <g opacity={crater}><ellipse cx={gx} cy={gy} rx={96} ry={54} fill="#f9e6b0" /><ellipse cx={gx} cy={gy + 4} rx={74} ry={40} fill="#b98a40" /><ellipse cx={gx} cy={gy + 10} rx={54} ry={27} fill="#8a6028" /></g> : null}
        {/* pepijat */}
        {c < 0.47 ? <g><ellipse cx={gx} cy={gy + 8} rx={52 * (1 - z / 620)} ry={26 * (1 - z / 620)} fill="#a87a34" opacity={0.5} /><g transform={`translate(${bx + (sw ? 9 * Math.sin(sw * 70) * sw : 0)} ${by - 14}) scale(${1 + 0.35 * sw * sw}) rotate(${z ? c * 900 : 9 * Math.sin(sw * 50)})`}>{[-1, 1].map((s) => [-22, 0, 22].map((x, i) => <path key={`${s}${i}`} d={`M${x} ${s * 18}l${-7 + 7 * Math.sin(t * 200 + i * 2)} ${s * 24}`} stroke="#5c1420" strokeWidth={7} strokeLinecap="round" />))}<ellipse rx={46} ry={29} fill={sw && Math.sin(sw * sw * 60) > 0 ? '#ff9a8a' : '#e8413c'} /><path d="M-44 0H40" stroke="#5c1420" strokeWidth={5} /><circle cx={-14} cy={-12} r={6} fill="#5c1420" /><circle cx={12} cy={-13} r={6} fill="#5c1420" /><circle cx={-14} cy={12} r={6} fill="#5c1420" /><circle cx={12} cy={13} r={6} fill="#5c1420" /><path d="M38 -16C62 -18 62 18 38 16Z" fill="#5c1420" /><ellipse cx={-10} cy={-15} rx={20} ry={6} fill="#fff" opacity={0.4} /></g></g> : null}
        {fl > 0.02 ? <circle cx={gx} cy={gy - 60} r={260} fill="url(#bm)" opacity={fl} /> : null}
        {boom > 0 ? EJ.map((e, i) => { const u = (boom - e.d) / (1 - e.d); if (u < 0 || u > 1) return null; const lim = Math.min(e.v * u, 172), [x, y] = I(C + Math.cos(e.a) * lim, C + Math.sin(e.a) * lim, 26 + e.h * 4 * u * (1 - u) * 0.85), s = e.s * Math.min(1, (1 - u) * 6); return <rect key={i} x={-s} y={-s} width={s * 2} height={s * 2} rx={e.c > 0.5 ? s : 3} transform={`translate(${x} ${y}) rotate(${u * 500})`} fill={e.c > 0.75 ? '#e8413c' : e.c > 0.6 ? '#5c1420' : e.c > 0.3 ? '#f2d288' : '#d9b468'} />; }) : null}
        {/* dinding kaca */}
        <path d={P([I(0, 0, 40), I(S, 0, 40), I(S, 0, 330), I(0, 0, 330)])} fill="url(#gl)" opacity={0.45} /><path d={P([I(0, 0, 40), I(0, S, 40), I(0, S, 330), I(0, 0, 330)])} fill="url(#gl)" opacity={0.35} />
        <path d={P([I(0, S, 40), I(S, S, 40), I(S, S, 330), I(0, S, 330)])} fill="url(#gl)" opacity={0.75} /><path d={P([I(S, 0, 40), I(S, S, 40), I(S, S, 330), I(S, 0, 330)])} fill="url(#gl)" opacity={0.6} />
        <path d={`M${I(40, S, 300)}L${I(150, S, 90)}M${I(90, S, 306)}L${I(170, S, 150)}M${I(S, 330, 300)}L${I(S, 250, 130)}`} stroke="#fff" strokeWidth={13} opacity={0.65} strokeLinecap="round" />
        {[[0, 0], [S, 0], [S, S], [0, S]].map(([x, y], i) => <path key={i} d={`M${I(x, y, 40)}L${I(x, y, 330)}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}<path d={P([I(0, 0, 330), I(S, 0, 330), I(S, S, 330), I(0, S, 330)])} fill="none" stroke="#fff" strokeWidth={8} strokeLinejoin="round" />
        {fl > 0.02 ? <path d={P([I(0, S, 40), I(S, S, 40), I(S, S, 330), I(0, S, 330)]) + P([I(S, 0, 40), I(S, S, 40), I(S, S, 330), I(S, 0, 330)])} fill="#fff" opacity={fl * 0.45} /> : null}
        {/* penutup gelongsor */}
        <g opacity={0.92}><path d={P([I(0, 0, 334), I(S * lid, 0, 334), I(S * lid, S, 334), I(0, S, 334)])} fill="#e9fbff" opacity={0.42} stroke="#fff" strokeWidth={7} strokeLinejoin="round" /></g>
        <Box x={-34} y={S} z={0} w={S + 68} d={34} h={56} c={WD} /><Box x={S} y={0} z={0} w={34} d={S} h={56} c={WD} />
        {[60, 210, 360].map((x) => { const [a, b] = I(x, S + 34, 28); return <circle key={x} cx={a} cy={b} r={6} fill="#8a5220" />; })}{[60, 210, 360].map((y) => { const [a, b] = I(S + 34, y, 28); return <circle key={y} cx={a} cy={b} r={6} fill="#6e4018" />; })}
        {/* lampu status */}
        {(() => { const [a, b] = I(S + 17, S + 17, 56); return <g><path d={`M${a - 9} ${b}V${b - 40}H${a + 9}V${b}Z`} fill="#51606f" /><circle cx={a} cy={b - 54} r={20} fill={c > 0.46 && c < 0.8 ? '#ff6a4d' : '#6fe08a'} /><circle cx={a - 6} cy={b - 60} r={6} fill="#fff" opacity={0.8} /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
