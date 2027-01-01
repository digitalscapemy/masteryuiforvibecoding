// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';


const GK: any[] = []; (() => { const rec = (x, y, a, l, d, id) => { const b = 0.5 * Math.pow(0.56, d) * 1.05, L = l * (d ? 1 : 1); if (d > 5) { GK.push({x, y, a, end: 1, id, d}); return; } for (const s of [-1, 1]) { const A = a + s * b * (d === 0 ? 1.25 : 1), X = x + Math.cos(A) * L, Y = y + Math.sin(A) * L; GK.push({x0: x, y0: y, x: X, y: Y, a0: a, a: A, d, s, id: id * 2 + (s > 0 ? 1 : 0)}); rec(X, Y, A, l * 0.87, d + 1, id * 2 + (s > 0 ? 1 : 0)); } }; rec(1290, 760, -Math.PI / 2 - 0.1, 138, 0, 0); })();
const SEG = GK.filter((g) => !g.end), EN = GK.filter((g) => g.end), cu = (g, u) => { const L = Math.hypot(g.x - g.x0, g.y - g.y0), c1 = [g.x0 + Math.cos(g.a0) * L * 0.45, g.y0 + Math.sin(g.a0) * L * 0.45], m = 1 - u; return [m * m * g.x0 + 2 * m * u * c1[0] + u * u * g.x, m * m * g.y0 + 2 * m * u * c1[1] + u * u * g.y]; }, PA = Array.from({length: 22}, (_, k) => { const id = (k * 37) % 64, p: any[] = []; for (let d = 0; d < 6; d++) { const pre = id >> (5 - d); p.push(SEG.find((g) => g.d === d && g.id === pre)); } return p; });
/** Daun ginkgo sebagai penghala bercabang dua; paket cahaya memilih laluan, line art. */
export const Z0357GinkgoRouter: React.FC = () => {
  const t = useT();
  const ed = EN.map((g, i) => [g.x + Math.cos(g.a) * 34, g.y + Math.sin(g.a) * 34]), out = `M1290 772C1230 700 1120 690 1010 640C${ed[0][0] - 20} ${ed[0][1] + 50} ${ed[0][0] - 30} ${ed[0][1] + 20} ${ed[0]}` + ed.slice(1).map((p, i) => i === 31 ? `L1262 470L${p}` : `Q${(p[0] + ed[i][0]) / 2 + Math.cos(EN[i].a) * 15} ${(p[1] + ed[i][1]) / 2 + Math.sin(EN[i].a) * 15} ${p}`).join('');
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#fdfcf6" /><g fill="#dfe8d4">{Array.from({length: 48 * 27}, (_, i) => i % 2 ? null : <circle key={i} cx={20 + (i % 48) * 40} cy={20 + Math.floor(i / 48) * 40} r={2} />)}</g><g transform={`rotate(${1.6 * wave(t, 1)} 1290 1000)`}><path d={`${out}C${ed[63][0] + 30} ${ed[63][1] + 30} ${ed[63][0] + 10} ${ed[63][1] + 70} 1540 660C1440 700 1350 700 1290 772Z`} fill="#ffd94a" opacity={0.34} /><path d={`${out}C${ed[63][0] + 30} ${ed[63][1] + 30} ${ed[63][0] + 10} ${ed[63][1] + 70} 1540 660C1440 700 1350 700 1290 772Z`} fill="none" stroke="#d99a12" strokeWidth={6} strokeLinejoin="round" />
<path d="M1290 766C1280 880 1230 960 1130 1100" stroke="#5f9a4a" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M1290 766C1280 880 1230 960 1130 1100" stroke="#a8d88a" strokeWidth={5} fill="none" />{[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 4 + i / 6) % 1, m = 1 - u, B = (a, b, c, d) => m * m * m * a + 3 * m * m * u * b + 3 * m * u * u * c + u * u * u * d; return <circle key={i} cx={B(1130, 1230, 1280, 1290)} cy={B(1100, 960, 880, 766)} r={10} fill="#3f8a3a" stroke="#fff" strokeWidth={3} />; })}
<g fill="none" strokeLinecap="round">{SEG.map((g, i) => <path key={i} d={`M${g.x0} ${g.y0}Q${cu(g, 0.5).map((v, k) => 2 * v - (k ? g.y0 + g.y : g.x0 + g.x) / 2)} ${g.x} ${g.y}`} stroke={g.d < 2 ? '#7a9a2e' : '#c8951a'} strokeWidth={8 - g.d * 1.05} />)}</g>{SEG.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={Math.max(3, 8.5 - g.d * 1.1)} fill="#fdfcf6" stroke="#c8951a" strokeWidth={3} />)}
{PA.map((p, k) => { const u = (t * 2 + k / 22) % 1, f = u * 6, d = Math.min(5, Math.floor(f)), g = p[d]; const c = cu(g, f - d); return <g key={k} opacity={Math.min(1, u * 14, (1 - u) * 14)}><circle cx={c[0]} cy={c[1]} r={19} fill="#ffb81c" opacity={0.3} /><circle cx={c[0]} cy={c[1]} r={9.5} fill="#f08a12" stroke="#fff" strokeWidth={3} /></g>; })}{EN.map((g, i) => { const w = PA.reduce((m, p, k) => p[5].id === g.id ? Math.max(m, pulse((t * 2 + k / 22) % 1, 0, 0.08)) : m, 0); return <circle key={i} cx={g.x + Math.cos(g.a) * 15} cy={g.y + Math.sin(g.a) * 15} r={4 + 9 * w} fill={w > 0.1 ? '#f08a12' : '#d99a12'} />; })}<circle cx={1290} cy={766} r={22 + 3 * wave(t, 4)} fill="#fdfcf6" stroke="#5f9a4a" strokeWidth={7} /><circle cx={1290} cy={766} r={9} fill="#3f8a3a" /></g>
    </svg></AbsoluteFill>
  );
};
