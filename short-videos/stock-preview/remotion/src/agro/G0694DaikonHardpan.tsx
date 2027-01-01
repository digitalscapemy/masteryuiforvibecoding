import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Poster konstruktivis: lobak menghentak lapisan keras tiga kali seloop; serpih dan retakan merebak. */
const K = '#1c1716', RD = '#d0331f', CR = '#f2e4c8', r = mulberry32(94), CK = R(12, (i) => { const s = i % 2 ? 1 : -1; let x = 1230 + s * 60, y = 700 + r() * 150, d = `M${x} ${y.toFixed(0)}`; for (let k = 0; k < 6; k++) { x += s * (44 + r() * 50); y += (r() - 0.45) * 60; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; }), SH = R(22, () => ({a: r(), v: 0.5 + r() * 0.7, s: 12 + r() * 26, n: 3 + Math.floor(r() * 2), q: r()}));
export const G0694DaikonHardpan: React.FC = () => {
  const t = useT();
  const f = fr(t * 3 + 0.2), hit = f < 0.12 ? ss(0, 0.12, f) : 1 - ss(0.3, 0.95, f), y = -60 + 74 * hit, shock = f > 0.1 ? (f - 0.1) / 0.9 : 1, sk = f > 0.1 && f < 0.32 ? 7 * Math.sin((f - 0.1) * 120) * (1 - (f - 0.1) / 0.22) : 0;
  return (
    <Sv bg={CR}>
      <rect width={W} height={H} fill={CR} />
      {/* sinar merah dan bentuk condong */}
      {R(15, (i) => <path key={i} d={`M1230 700L${1230 + Math.cos(-Math.PI + (i / 15) * Math.PI) * 2200} ${700 + Math.sin(-Math.PI + (i / 15) * Math.PI) * 2200}L${1230 + Math.cos(-Math.PI + ((i + 0.5) / 15) * Math.PI) * 2200} ${700 + Math.sin(-Math.PI + ((i + 0.5) / 15) * Math.PI) * 2200}Z`} fill={RD} opacity={0.16 + 0.1 * (1 - shock)} />)}
      <circle cx={1230} cy={330} r={290} fill={RD} /><path d="M-20 1080L780 -20H880L80 1080Z" fill={K} /><path d="M150 1080L940 -20H966L176 1080Z" fill={RD} />
      {/* lapisan tanah */}
      <g transform={`translate(0 ${sk})`}><path d="M560 400H1930V660H376Z" fill="#b98a5a" /><path d="M560 400H1930V424H543Z" fill={K} />{R(40, (i) => <rect key={i} x={600 + ((i * 173) % 1300)} y={450 + ((i * 61) % 180)} width={22 + (i % 3) * 14} height={9} fill={i % 2 ? K : CR} opacity={0.7} transform={`rotate(${(i % 2 ? 1 : -1) * 54} ${600 + ((i * 173) % 1300)} ${450 + ((i * 61) % 180)})`} />)}
        <path d="M376 660H1930V880H220Z" fill={K} />{R(64, (i) => <path key={i} d={`M${330 + i * 28} 880l150 -220`} stroke="#4a403c" strokeWidth={6} />)}<path d="M376 660H1930M220 880H1930" stroke={CR} strokeWidth={8} /><path d="M220 880H1930V1090H70Z" fill={RD} />{R(30, (i) => <circle key={i} cx={320 + ((i * 197) % 1580)} cy={920 + ((i * 47) % 140)} r={8 + (i % 3) * 4} fill={i % 3 ? K : CR} />)}</g>
      {CK.map((d, i) => <path key={i} d={d} stroke={i % 3 ? CR : RD} strokeWidth={13 - (i % 3) * 3} fill="none" strokeLinejoin="bevel" pathLength={1} strokeDasharray={`${0.45 + 0.55 * (1 - shock) ** 0.6 * (f > 0.1 ? 1 : 0)} 2`} />)}
      {/* lubang akar */}
      <path d={`M1090 420H1370L1318 ${800 + y * 0.6}L1230 ${1030 + y}L1142 ${800 + y * 0.6}Z`} fill={K} />
      {/* lobak */}
      <g transform={`translate(1230 ${y})`}>
        {[[-58, 320], [-34, 390], [-10, 430], [14, 420], [38, 380], [62, 310]].map(([a, L], i) => <g key={i} transform={`translate(0 356) rotate(${a + 3 * wave(t, 3, i * 0.1) + (1 - shock) * (a > 0 ? -5 : 5)})`}><path d={`M-10 0L-16 ${-L * 0.42}L-54 ${-L * 0.5}L-24 ${-L * 0.6}L-64 ${-L * 0.72}L-26 ${-L * 0.82}L0 ${-L}L26 ${-L * 0.82}L64 ${-L * 0.72}L24 ${-L * 0.6}L54 ${-L * 0.5}L16 ${-L * 0.42}L10 0Z`} fill={i % 2 ? K : '#3f6b3a'} stroke={CR} strokeWidth={6} strokeLinejoin="round" /><path d={`M0 0V${-L * 0.9}`} stroke={CR} strokeWidth={6} /></g>)}
        <path d="M-118 380C-124 330 124 330 118 380C124 560 96 740 58 860L0 1010L-58 860C-96 740 -124 560 -118 380Z" fill="#fffaf0" stroke={K} strokeWidth={11} strokeLinejoin="round" /><path d="M0 344C120 340 124 360 118 380C124 560 96 740 58 860L0 1010Z" fill="#dccbb0" /><path d="M-118 380C-124 330 124 330 118 380L112 450Q0 420 -112 450Z" fill="#9fbf5c" />{R(9, (i) => <path key={i} d={`M${i % 2 ? 24 : -86 + i * 3} ${500 + i * 46}h${60 - i * 4}`} stroke={K} strokeWidth={7} strokeLinecap="round" />)}</g>
      {/* serpih */}
      {SH.map((s, i) => { const a = -Math.PI * (0.08 + 0.84 * s.a), d = 90 + 480 * shock * s.v, x = 1230 + Math.cos(a) * d, yy = 680 + Math.sin(a) * d * 0.62 + 330 * shock * shock; return f > 0.1 ? <path key={i} d={pa(R(s.n, (k) => [Math.cos((k / s.n) * TAU) * s.s, Math.sin((k / s.n) * TAU) * s.s * 0.7]))} fill={i % 3 === 0 ? RD : i % 3 === 1 ? K : '#b98a5a'} stroke={CR} strokeWidth={4} transform={`translate(${x} ${yy}) rotate(${s.q * 360 + shock * 400})`} opacity={1 - ss(0.55, 0.9, shock)} /> : null; })}
      <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={K} strokeWidth={16} />
    </Sv>
  );
};
