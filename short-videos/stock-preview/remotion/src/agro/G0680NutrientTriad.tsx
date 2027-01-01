import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** 3D glossy: anak pokok di atas podium; tiga bola mengorbit dengan jejak, denyut menghantar zarah. */
const CX = 960, CY = 520, C3 = [['#dff1ff', '#3f9df0', '#0f4fa8'], ['#fff0d6', '#ff9a2e', '#b35206'], ['#f0e2ff', '#9a5fe8', '#4f1fa0']];
export const G0680NutrientTriad: React.FC = () => {
  const t = useT();
  const ob = R(3, (i) => { const a = TAU * (t + i / 3), x = Math.cos(a) * 470, z = Math.sin(a); return {i, x: CX + x, y: CY + z * 110 - x * 0.16, z, s: 92 * (1 + 0.24 * z), a}; });
  const Ball = (o: typeof ob[0]) => <g key={o.i}>{R(16, (k) => { const a = o.a - k * 0.052 - 0.1, x = Math.cos(a) * 470, z = Math.sin(a); return Math.sign(z) === Math.sign(o.z) || k < 4 ? <circle key={k} cx={CX + x} cy={CY + z * 110 - x * 0.16} r={o.s * 0.34 * (1 - k / 16)} fill={C3[o.i][1]} opacity={0.3 * (1 - k / 16)} /> : null; })}<circle cx={o.x} cy={o.y} r={o.s} fill={`url(#s${o.i})`} /><ellipse cx={o.x - o.s * 0.34} cy={o.y - o.s * 0.44} rx={o.s * 0.3} ry={o.s * 0.17} fill="#fff" opacity={0.85} transform={`rotate(-32 ${o.x - o.s * 0.34} ${o.y - o.s * 0.44})`} /><path d={`M${o.x - o.s * 0.6} ${o.y + o.s * 0.56}A${o.s * 0.84} ${o.s * 0.84} 0 0 0 ${o.x + o.s * 0.66} ${o.y + o.s * 0.5}`} stroke="#fff" strokeWidth={o.s * 0.06} fill="none" opacity={0.4} strokeLinecap="round" /></g>;
  const ring = (f: boolean) => pa(R(41, (k) => { const a = (f ? 0 : Math.PI) + (k / 40) * Math.PI, x = Math.cos(a) * 470; return [CX + x, CY + Math.sin(a) * 110 - x * 0.16]; }), '');
  const dust = (f: boolean) => R(30, (i) => { const o = ob[i % 3]; if ((o.z > 0) !== f) return null; const u = fr(t * 3 + i * 0.381), x = mix(o.x, CX, u), y = mix(o.y, 640, u) - 80 * hp(u); return <circle key={`${f}${i}`} cx={x} cy={y} r={9 * hp(u) + 2} fill={C3[i % 3][1]} opacity={hp(u)} />; });
  return (
    <Sv bg="#eef3ec">
      <defs><G id="b" r c={['#ffffff', '#edf3ea', '#c9d8c9']} u="0.5 0.42 0.75" />{C3.map((c, i) => <G key={i} id={`s${i}`} r c={[c[0], c[1] + ' 1 .45', c[2]]} u="0.36 0.3 0.78" />)}<G id="pd" h c={['#dfe8de', '#ffffff 1 .35', '#b9cbb9']} /><G id="lf" c={['#b9f078', '#3fa845']} /><G id="ld" c={['#7fd65a', '#1f7f3c']} /><G id="sh" r c={['#4f6b55 .4', '#4f6b55 0']} /><G id="so" r c={['#8a5f3c', '#4a2f1c']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={CX} cy={430} r={330} fill="none" stroke="#dbe7da" strokeWidth={40} />
      <ellipse cx={CX} cy={990} rx={560} ry={70} fill="url(#sh)" />
      <path d={ring(false)} stroke="#a9bfae" strokeWidth={6} fill="none" strokeDasharray="2 18" strokeLinecap="round" />{ob.filter((o) => o.z <= 0).map(Ball)}{dust(false)}
      {/* podium */}
      <path d={`M${CX - 300} 830V950A300 62 0 0 0 ${CX + 300} 950V830Z`} fill="url(#pd)" /><ellipse cx={CX} cy={830} rx={300} ry={62} fill="#ffffff" /><path d={`M${CX - 200} 740V806A200 42 0 0 0 ${CX + 200} 806V740Z`} fill="url(#pd)" /><ellipse cx={CX} cy={740} rx={200} ry={42} fill="#f6faf5" /><ellipse cx={CX} cy={738} rx={168} ry={33} fill="url(#so)" />{R(26, (i) => <ellipse key={i} cx={CX + Math.cos(i * 2.4) * Math.sqrt(i / 26) * 150} cy={734 + Math.sin(i * 2.4) * Math.sqrt(i / 26) * 26} rx={12} ry={7} fill={i % 2 ? '#6b4429' : '#a87a50'} />)}
      {/* anak pokok */}
      <g transform={`translate(${CX} 732) rotate(${1.6 * wave(t, 1)}) scale(${1 + 0.025 * wave(t, 3)})`}><path d="M-11 0C-6 -90 -14 -170 -3 -270H7C0 -170 12 -90 11 0Z" fill="#6fbf4a" />{[[-1, -96, 170, 0.9], [1, -120, 176, 0.95], [-1, -196, 150, 0.8], [1, -218, 140, 0.78]].map(([s, y, L, k], i) => <g key={i} transform={`translate(0 ${y}) scale(${s} 1) rotate(${4 * wave(t, 1, i * 0.2)})`}><path d={`M0 0C${L * 0.24} ${-96 * k} ${L * 0.8} ${-110 * k} ${L} ${-66 * k}C${L * 0.9} ${6} ${L * 0.36} ${34} 0 0Z`} fill={i % 2 ? 'url(#ld)' : 'url(#lf)'} /><path d={`M4 -2Q${L * 0.5} ${-54 * k} ${L * 0.92} ${-62 * k}`} stroke="#e6fbc4" strokeWidth={5} fill="none" opacity={0.8} /></g>)}<path d="M2 -262C-34 -290 -34 -346 -4 -376C24 -346 30 -292 2 -262Z" fill="url(#lf)" /><path d="M6 -262C24 -300 54 -314 76 -308C74 -276 44 -256 6 -262Z" fill="url(#ld)" /></g>
      {dust(true)}<path d={ring(true)} stroke="#8fae97" strokeWidth={7} fill="none" strokeDasharray="2 18" strokeLinecap="round" />{ob.filter((o) => o.z > 0).sort((a, b) => a.z - b.z).map(Ball)}
    </Sv>
  );
};
