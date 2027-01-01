import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Infografik kaca: kiri ketul kekal dengan gelembung kecil; kanan hancur, air keruh, kemudian berkumpul semula. */
const r = mulberry32(25), CD = R(120, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: Math.cos(a) * q * 104, y: Math.sin(a) * q * 84, s: 11 + r() * 17, c: Math.floor(r() * 4), d: r(), f: (r() - 0.5) * 330, z: r()}; }).sort((a, b) => a.z - b.z);
export const G0675SlakeTest: React.FC = () => {
  const t = useT();
  const br = ss(0.08, 0.5, t) * (1 - ss(0.82, 0.99, t)), mk = ss(0.12, 0.55, t) * (1 - ss(0.8, 0.98, t));
  const Jar = ({x, bad}: {x: number; bad: boolean}) => { const d = `M${x - 250} 330V850Q${x - 250} 920 ${x - 180} 920H${x + 180}Q${x + 250} 920 ${x + 250} 850V330Z`, C = bad ? ['#c9a06a', '#a87c46', '#dcb987', '#8f6636'] : ['#5a3a24', '#3f2716', '#76502f', '#2c1b10']; return <g>
    <ellipse cx={x} cy={930} rx={330} ry={26} fill="#3f6a78" opacity={0.22} /><path d={d} fill="#ffffff" opacity={0.5} /><clipPath id={bad ? 'q1' : 'q0'}><path d={d} /></clipPath><g clipPath={`url(#${bad ? 'q1' : 'q0'})`}>
      <path d={wl(x - 250, x + 250, 30, (v) => 410 + 4 * Math.sin(TAU * (v / 125 + 2 * t))) + `V930H${x - 250}Z`} fill="url(#wa)" />{bad && <g><rect x={x - 250} y={410} width={500} height={520} fill="#c49a62" opacity={0.62 * mk} />{R(12, (i) => { const u = fr(t * 2 + i * 0.381); return <circle key={i} cx={x - 170 + ((i * 71) % 340) + 30 * Math.sin(u * 6 + i)} cy={620 + 250 * u} r={60 + 40 * hp(u)} fill="#a87c46" opacity={0.2 * mk * hp(u)} />; })}</g>}
      {/* jaring */}
      <path d={`M${x - 250} 650H${x + 250}`} stroke="#6f8a94" strokeWidth={9} />{R(25, (i) => <path key={i} d={`M${x - 240 + i * 20} 642v18`} stroke="#6f8a94" strokeWidth={4} />)}
      {/* ketul */}
      {CD.map((c, i) => { const k = bad ? ss(0, 0.5, br * 1.5 - c.d) : 0, y0 = 566 + c.y, y1 = 896 - (1 - Math.abs(c.f) / 180) * 50 * c.z, X = x + mix(c.x, c.f * 1.2, ss(0, 1, k)), Y = mix(y0, y1, k * k); return <ellipse key={i} cx={X + (k > 0 && k < 1 ? 10 * Math.sin(k * 9 + i) : 0)} cy={Y} rx={c.s * (1 - 0.35 * k)} ry={c.s * 0.84 * (1 - 0.35 * k)} fill={C[c.c]} />; })}
      {!bad && <g><path d={`M${x - 60} 530q30 -30 70 -14m-90 60q50 26 110 4m-30 -70q26 20 20 56`} stroke="#f0e0c0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} /><circle cx={x - 46} cy={566} r={9} fill="#1c100a" /><circle cx={x + 36} cy={600} r={7} fill="#1c100a" /></g>}
      {R(bad ? 22 : 9, (i) => { const u = fr(t * (bad ? 3 : 2) + i * 0.381); return <circle key={i} cx={x - 90 + ((i * 47) % 180) + 7 * Math.sin(u * 14 + i)} cy={500 - 86 * u + (i % 3) * 20} r={(4 + (i % 3) * 3) * hp(u)} fill="#ffffff" opacity={bad ? 0.9 * hp(Math.min(1, br * 1.0 + 0.05)) + 0.15 : 0.85} />; })}</g>
    <path d={d} fill="none" stroke="#8fb5c2" strokeWidth={8} /><path d={`M${x - 262} 330H${x + 262}`} stroke="#b9d5de" strokeWidth={15} strokeLinecap="round" /><path d={`M${x - 216} 370V800`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.85} /><path d={`M${x + 216} 380V620`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />{R(9, (i) => <path key={i} d={`M${x + 250} ${470 + i * 46}h${i % 2 ? -26 : -44}`} stroke="#8fb5c2" strokeWidth={5} />)}</g>; };
  const pop = (k: number) => 1 + 0.05 * wave(t, 2, k);
  return (
    <Sv bg="#e3f1f4">
      <defs><G id="b" c={['#f4fafb', '#dcedf1']} /><G id="wa" c={['#bfe8f4 .75', '#7cc6e0 .8']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect y={924} width={W} height={170} fill="#b9d8de" /><rect y={924} width={W} height={10} fill="#8fbac4" /><path d="M960 260V880" stroke="#a9ccd6" strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" />
      <Jar x={560} bad={false} /><Jar x={1360} bad />
      <g transform={`translate(560 1010) scale(${pop(0)})`}><circle r={44} fill="#3fa85c" /><path d="M-20 2L-6 17L22 -15" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><g transform={`translate(1360 1010) scale(${pop(0.5)})`}><circle r={44} fill="#e0603f" /><path d="M-16 -16L16 16M16 -16L-16 16" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>
      {/* ikon daun lawan kering */}
      <g transform={`translate(560 290) rotate(${3 * wave(t, 1)})`}><path d="M0 0V-60" stroke="#3a8a44" strokeWidth={9} strokeLinecap="round" /><path d="M0 -28C-54 -26 -70 -64 -66 -94C-26 -94 0 -68 0 -28ZM0 -44C48 -46 64 -80 60 -108C24 -106 0 -82 0 -44Z" fill="#5fb84f" /></g><g transform={`translate(1360 290) rotate(${3 * wave(t, 1, 0.4)})`}><path d="M0 0V-50" stroke="#a87c46" strokeWidth={9} strokeLinecap="round" /><path d="M0 -40C-30 -60 -64 -44 -76 -8C-44 -4 -14 -10 0 -40ZM0 -44C26 -64 60 -52 70 -18C42 -10 14 -16 0 -44Z" fill="#c9a06a" /></g>
    </Sv>
  );
};
