import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Produk makmal: kotak kaca condong; akar memanjang, garis pengimbas naik turun menyerlahkan akar. */
const r = mulberry32(55), Q = (u: number, v: number) => [mix(1020, 1560, u) + mix(0, -90, v), mix(300, 330, u) + v * 620 + u * v * 20];
const RT: {p: number[][]; o: number; w: number}[] = [];
R(7, (i) => { let u = 0.5 + (i - 3) * 0.02, v = 0.02, a = Math.PI / 2 + (i - 3) * 0.24; const p = [Q(u, v)], n = 16; for (let j = 0; j < n; j++) { a += (r() - 0.5) * 0.5 + (Math.PI / 2 - a) * 0.12; u += Math.cos(a) * 0.05 * 1; v += Math.sin(a) * (0.046 + 0.004 * (3 - Math.abs(i - 3))); if (v > 0.94 || u < 0.05 || u > 0.95) break; p.push(Q(u, v)); if (j > 1 && j % 2 === 0) { const s = (j + i) % 4 ? 1 : -1, b = [Q(u, v)]; let uu = u, vv = v; for (let k = 0; k < 4; k++) { uu += s * 0.03; vv += 0.014 + r() * 0.014; if (uu < 0.04 || uu > 0.96 || vv > 0.95) break; b.push(Q(uu, vv)); } RT.push({p: b, o: 0.15 + j * 0.05, w: 4}); } } RT.push({p, o: 0, w: 9}); });
export const G0655RhizotronWindow: React.FC = () => {
  const t = useT();
  const g = 0.5 - 0.5 * Math.cos(TAU * t), sc = 0.5 - 0.5 * Math.cos(TAU * 2 * t), q = (a: number[][]) => pa(a.map(([u, v]) => Q(u, v)));
  return (
    <Sv bg="#eaf0f3">
      <defs><G id="b" c={['#f8fbfc', '#e3ebef 1 .68', '#cbd8de']} /><G id="so" c={['#4a3022', '#2e1c14']} /><G id="fr" h c={['#ffffff', '#dfe8ec', '#b3c3cb']} /><G id="sh" r c={['#5f7480 .45', '#5f7480 0']} /><G id="bm" c={['#6fffd0 0', '#6fffd0 .55', '#d9fff0 .95 .5', '#6fffd0 .55 .55', '#6fffd0 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d="M0 800H1920" stroke="#d3dfe4" strokeWidth={4} />{R(5, (i) => <rect key={i} x={120 + i * 170} y={110} width={140} height={360} rx={18} fill="#ffffff" opacity={0.55} />)}
      <ellipse cx={1260} cy={985} rx={560} ry={52} fill="url(#sh)" />
      {/* kotak: sisi kanan + bingkai */}
      <path d={`M${Q(1, 0)}L${Q(1, 0)[0] + 110} ${Q(1, 0)[1] - 34}L${Q(1, 1)[0] + 120} ${Q(1, 1)[1] - 20}L${Q(1, 1)}Z`} fill="#9fb2bb" /><path d={`M${Q(0, 0)}L${Q(0, 0)[0] + 110} ${Q(0, 0)[1] - 34}L${Q(1, 0)[0] + 110} ${Q(1, 0)[1] - 34}L${Q(1, 0)}Z`} fill="#3b2619" /><path d={q([[-0.04, -0.015], [1.04, -0.015], [1.04, 1.03], [-0.04, 1.03]])} fill="url(#fr)" stroke="#a3b6bf" strokeWidth={4} /><path d={q([[0, 0], [1, 0], [1, 1], [0, 1]])} fill="url(#so)" />
      <clipPath id="w"><path d={q([[0, 0], [1, 0], [1, 1], [0, 1]])} /></clipPath><g clipPath="url(#w)">
        {R(150, (i) => { const p = Q(fr(i * 0.618), fr(i * 0.414)); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={4 + (i % 5) * 3} ry={3 + (i % 4) * 2} fill={['#6b4a34', '#1f120c', '#8a6a4c'][i % 3]} opacity={0.7} />; })}
        {RT.map((k, i) => { const vis = Math.min(1, Math.max(0, (0.42 + 0.62 * g - k.o * 0.9) * 1.9)); return vis > 0 ? <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={pa(k.p, '')} stroke="#1a0f0a" strokeWidth={k.w + 5} pathLength={1} strokeDasharray={`${vis} 1.01`} opacity={0.5} /><path d={pa(k.p, '')} stroke="#fff3d9" strokeWidth={k.w} pathLength={1} strokeDasharray={`${vis} 1.01`} /></g> : null; })}
        <clipPath id="sb"><path d={q([[0, sc * 0.94 - 0.05], [1, sc * 0.94 - 0.05], [1, sc * 0.94 + 0.09], [0, sc * 0.94 + 0.09]])} /></clipPath><g clipPath="url(#sb)">{RT.map((k, i) => <path key={i} d={pa(k.p, '')} stroke="#3fffc0" strokeWidth={k.w + 4} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.min(1, Math.max(0, (0.42 + 0.62 * g - k.o * 0.9) * 1.9))} 1.01`} />)}</g>
        <path d={q([[0, sc * 0.94 - 0.06], [1, sc * 0.94 - 0.06], [1, sc * 0.94 + 0.1], [0, sc * 0.94 + 0.1]])} fill="url(#bm)" opacity={0.65} />
        <path d={q([[0.08, 0], [0.34, 0], [0.16, 1], [-0.1, 1]])} fill="#fff" opacity={0.1} /><path d={q([[0.42, 0], [0.48, 0], [0.3, 1], [0.24, 1]])} fill="#fff" opacity={0.1} />
        {R(9, (i) => <path key={i} d={`M${Q(0, (i + 1) / 10)}L${Q(1, (i + 1) / 10)}`} stroke="#fff" strokeWidth={1.8} opacity={0.22} />)}{R(6, (i) => <path key={i} d={`M${Q((i + 1) / 7, 0)}L${Q((i + 1) / 7, 1)}`} stroke="#fff" strokeWidth={1.8} opacity={0.22} />)}</g>
      {/* palang pengimbas */}
      {(() => { const a = Q(-0.1, sc * 0.94 + 0.02), b = Q(1.1, sc * 0.94 + 0.02); return <g><path d={`M${a}L${b}`} stroke="#3fe0ac" strokeWidth={6} /><rect x={a[0] - 46} y={a[1] - 34} width={56} height={68} rx={14} fill="#ffffff" stroke="#a3b6bf" strokeWidth={4} /><circle cx={a[0] - 18} cy={a[1]} r={11} fill="#3fe0ac" /><rect x={b[0] - 10} y={b[1] - 34} width={56} height={68} rx={14} fill="#ffffff" stroke="#a3b6bf" strokeWidth={4} /></g>; })()}
      {/* anak jagung */}
      {(() => { const p = Q(0.5, 0), x = p[0] + 54, y = p[1] - 16; return <g transform={`translate(${x} ${y}) rotate(${1.5 * wave(t, 1)})`}><path d="M-11 0C-8 -60 -7 -110 -3 -160H5C8 -110 9 -60 11 0Z" fill="#7fb84a" />{[[-1, -50, 190, -60], [1, -84, 210, -90], [-1, -120, 150, -130], [1, -150, 110, -120]].map(([s, yy, L, up], i) => <path key={i} d={`M0 ${yy}C${s * L * 0.4} ${yy + up} ${s * L * 0.85} ${yy + up * 0.7} ${s * L} ${yy + 30 + 8 * wave(t, 1, i * 0.2)}C${s * L * 0.8} ${yy + up * 0.35} ${s * L * 0.4} ${yy + up * 0.5} 0 ${yy + 30}Z`} fill={i % 2 ? '#5fa63a' : '#93cc58'} />)}</g>; })()}
      <path d="M980 960H1560L1600 990H940Z" fill="#ffffff" stroke="#a3b6bf" strokeWidth={4} />
    </Sv>
  );
};
