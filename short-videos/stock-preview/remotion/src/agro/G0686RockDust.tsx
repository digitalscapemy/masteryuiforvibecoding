import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** 3D bersegi: batu jatuh ke rahang, mengecil setiap aras, keluar jadi debu berkilau membentuk bukit. */
const r = mulberry32(86), RK = R(26, (i) => ({p: i / 26 + (r() - 0.5) * 0.02, o: (r() - 0.5) * 2, a: r() * 360, v: R(7, () => 0.78 + r() * 0.3), l: r(), k: 1})), DS = R(260, () => ({p: r(), o: r() - 0.5, k: 3 + Math.floor(r() * 3), s: 2 + r() * 5, g: r()})), CX = 1260;
export const G0686RockDust: React.FC = () => {
  const t = useT();
  const jw = 0.5 - 0.5 * Math.cos(TAU * t * 6), jx = 26 * jw;
  return (
    <Sv bg="#2b2f3a">
      <defs><G id="b" r c={['#5b6478', '#353b49', '#1a1d26']} u="0.66 0.4 0.85" /><G id="ye" c={['#ffd454', '#f0a41e']} /><G id="st" h c={['#d9dfe6', '#8a95a3', '#4b5563']} /><G id="sl" c={['#5a3a24', '#33200f']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(9, (i) => <path key={i} d={pa([[i * 260 - 120, 900], [i * 260 + 40, 560 + (i % 3) * 90], [i * 260 + 220, 900]])} fill={i % 2 ? '#3f4657' : '#474f62'} opacity={0.7} />)}
      <path d={wl(-10, W + 10, 40, (x) => 900 + 8 * Math.sin(x / 70)) + 'V1090H-10Z'} fill="url(#sl)" />{R(50, (i) => <circle key={i} cx={(i * 211) % W} cy={930 + ((i * 67) % 150)} r={4 + (i % 4) * 3} fill={i % 2 ? '#7a5234' : '#1f120a'} opacity={0.7} />)}
      {/* corong belakang */}
      <path d={`M${CX - 330} 150H${CX + 330}L${CX + 200} 400H${CX - 200}Z`} fill="#8f6412" /><path d={`M${CX - 200} 400H${CX + 200}V770H${CX - 200}Z`} fill="#1c2029" />
      {/* batu */}
      {[...RK].sort((a, b) => a.p - b.p).map((k, i) => { const u = fr(t * 1 + k.p), y = -90 + 840 * (u < 0.3 ? (u / 0.3) ** 1.5 * 0.42 : 0.42 + 0.58 * ((u - 0.3) / 0.7)), th = y < 400 ? 1 : mix(1, 0.14, (y - 400) / 350), wd = y < 400 ? 190 : mix(150, 26, (y - 400) / 350), s = 66 * Math.max(0.16, th) * (1 - 0.06 * jw), x = CX + k.o * wd * 0.72 + (y > 400 ? jx * 0.3 : 0), P = k.v.map((v, n) => [Math.cos((n / 7) * TAU) * s * v, Math.sin((n / 7) * TAU) * s * v]), m = [-s * 0.14, -s * 0.2]; return <g key={i} transform={`translate(${x} ${y}) rotate(${k.a + u * 420})`} opacity={1 - ss(0.94, 1, u)}>{P.map((p, n) => { const q = P[(n + 1) % 7]; return <path key={n} d={pa([p, q, m])} fill={`hsl(${218 + k.l * 14} 12% ${26 + k.l * 9 + 15 * Math.sin((n / 7) * TAU + ((k.a + u * 420) * Math.PI) / 180 - 2)}%)`} stroke="#1a1d26" strokeWidth={1.4} />; })}<path d={`M${m}L${P[1]}`} stroke="#aebbd0" strokeWidth={2} opacity={0.4} /></g>; })}
      {/* rahang */}
      <path d={`M${CX - 200} 396L${CX - 38} 770H${CX - 260}V396Z`} fill="url(#st)" stroke="#2b2f3a" strokeWidth={6} />{R(9, (i) => { const k = i / 9, x = mix(CX - 200, CX - 38, k), y = mix(396, 770, k); return <path key={i} d={pa([[x, y], [x + 30, y + 14], [x + 17, y + 40]])} fill="#c3ccd6" stroke="#2b2f3a" strokeWidth={3} />; })}
      <g transform={`translate(${-jx} 0)`}><path d={`M${CX + 226} 396L${CX + 56} 770H${CX + 270}V396Z`} fill="url(#st)" stroke="#2b2f3a" strokeWidth={6} />{R(9, (i) => { const k = i / 9, x = mix(CX + 226, CX + 56, k), y = mix(396, 770, k); return <path key={i} d={pa([[x, y], [x - 30, y + 14], [x - 17, y + 40]])} fill="#c3ccd6" stroke="#2b2f3a" strokeWidth={3} />; })}</g>
      {/* badan kuning */}
      <path d={`M${CX - 330} 150L${CX - 200} 400V790H${CX - 300}V430L${CX - 420} 170Z`} fill="url(#ye)" stroke="#6b4a08" strokeWidth={6} strokeLinejoin="round" /><path d={`M${CX + 330} 150L${CX + 250} 300V400V790H${CX + 340}V430L${CX + 420} 170Z`} fill="url(#ye)" stroke="#6b4a08" strokeWidth={6} strokeLinejoin="round" /><path d={`M${CX - 420} 150H${CX + 420}V182H${CX - 420}Z`} fill="#ffe28a" stroke="#6b4a08" strokeWidth={6} />{R(8, (i) => <path key={i} d={`M${CX - 292 + (i % 2) * 0} ${470 + i * 40}l70 -30v18l-70 30z`} fill="#2b2f3a" opacity={0.85} />)}
      <g transform={`translate(${CX + 420} 560) rotate(${t * 360 * 6})`}><circle r={116} fill="#39404f" stroke="#1a1d26" strokeWidth={7} /><circle r={88} fill="none" stroke="#f0a41e" strokeWidth={15} />{R(6, (i) => <path key={i} d="M-9 -22L-14 -84H14L9 -22Z" fill="#aeb8c5" transform={`rotate(${i * 60})`} />)}<circle r={27} fill="#f0a41e" stroke="#1a1d26" strokeWidth={6} /></g><path d={`M${CX + 420} 560L${CX + 250 - jx} 480`} stroke="#d9dfe6" strokeWidth={17} strokeLinecap="round" />
      <path d={`M${CX - 300} 790H${CX + 340}V826H${CX + 90}L${CX + 60} 850H${CX - 44}L${CX - 70} 826H${CX - 300}Z`} fill="#39404f" stroke="#1a1d26" strokeWidth={6} />{[-280, 300].map((x) => <path key={x} d={`M${CX + x} 826V930`} stroke="#39404f" strokeWidth={30} />)}
      {/* debu */}
      <path d={`M${CX - 250} 960Q${CX - 60} 920 ${CX + 8} ${868 + 3 * wave(t, 3)}Q${CX + 80} 920 ${CX + 270} 960Q${CX} 1000 ${CX - 250} 960Z`} fill="#8f9bb0" /><path d={`M${CX - 250} 960Q${CX - 60} 920 ${CX + 8} ${868 + 3 * wave(t, 3)}L${CX + 20} 970Q${CX - 120} 986 ${CX - 250} 960Z`} fill="#6b7690" />
      {DS.map((d, i) => { const u = fr(t * d.k + d.p), fall = d.p < 0.55; if (fall) { const v = u; return <rect key={i} x={CX + 8 + d.o * 86 * (0.5 + v)} y={850 + 90 * v} width={d.s} height={d.s} fill={d.g > 0.7 ? '#ffe9a8' : '#c9d3e4'} transform={`rotate(45 ${CX + 8 + d.o * 86} ${850 + 90 * v})`} opacity={1 - v * 0.5} />; } const a = d.o * 6, v = u; return <circle key={i} cx={CX + 8 + Math.sin(a) * 300 * v} cy={930 - 150 * v * Math.abs(Math.cos(a))} r={d.s * 0.9} fill={d.g > 0.5 ? '#ffe9a8' : '#e6ecf6'} opacity={hp(v) * 0.75} />; })}
      {R(16, (i) => { const k = Math.max(0, wave(t, 3, i * 0.21)) ** 2, x = CX - 200 + ((i * 97) % 410), y = 930 + ((i * 41) % 40) - 50 * (1 - Math.abs(x - CX - 8) / 250); return <path key={i} d={`M${x} ${y - 20 * k}L${x + 3 * k} ${y - 3 * k}L${x + 20 * k} ${y}L${x + 3 * k} ${y + 3 * k}L${x} ${y + 20 * k}L${x - 3 * k} ${y + 3 * k}L${x - 20 * k} ${y}L${x - 3 * k} ${y - 3 * k}Z`} fill="#fff8dc" />; })}
      {R(5, (i) => <g key={i} transform={`translate(${190 + i * 150} ${912 + (i % 2) * 14}) rotate(${4 * wave(t, 1, i * 0.2)})`}><path d="M0 0V-46" stroke="#6fbf4a" strokeWidth={8} /><path d="M0 -24Q-44 -30 -48 -66Q-8 -62 0 -24ZM0 -34Q40 -44 42 -80Q4 -72 0 -34Z" fill={i % 2 ? '#8fd85f' : '#6fbf4a'} /></g>)}
    </Sv>
  );
};
