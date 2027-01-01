import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Makro: daun bergerigi dari bawah; manik di setiap gigi membesar, memantul cahaya, jatuh. */
const CX = 960, CY = 1330, N = 23, r = mulberry32(25);
const TE = R(N, (i) => { const a = Math.PI * (1.07 + (0.86 * i) / (N - 1)), q = 1; return {a, x: CX + Math.cos(a) * 1010 * q, y: CY + Math.sin(a) * 860 * q, k: 1 + (i % 2), p: r(), s: 25 + r() * 15}; });
const LF = (() => { let d = `M${CX - 1100} 1400`; for (let i = 0; i < N; i++) { const p = TE[i], da = (0.43 * Math.PI) / (N - 1), a0 = p.a - da * 0.9, a1 = p.a + da * 0.9; d += `L${CX + Math.cos(a0) * 940} ${CY + Math.sin(a0) * 796}Q${CX + Math.cos(a0) * 1000} ${CY + Math.sin(a0) * 852} ${p.x} ${p.y}Q${CX + Math.cos(a1) * 990} ${CY + Math.sin(a1) * 842} ${CX + Math.cos(a1) * 940} ${CY + Math.sin(a1) * 796}`; } return d + `L${CX + 1100} 1400Z`; })();
const BK = R(26, () => ({x: r() * W, y: r() * 700, s: 50 + r() * 150, c: ['#8fe0a0', '#d9f5a8', '#3fae7a', '#fff3c0'][Math.floor(r() * 4)], o: 0.08 + r() * 0.14}));
export const G0642GuttationBeads: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#0c4a3a">
      <defs><G id="b" c={['#e9f3c4', '#7fcf9a 1 .35', '#1f7f60 1 .7', '#0b4636']} /><G id="lf" r c={['#9fe06a', '#3fae4f 1 .5', '#157a45 1 .85', '#0d5c3a']} u="0.5 0.9 0.75" /><G id="dr" r c={['#ffffff .95', '#d6f7e6 .8 .3', '#4fb98a .75 .7', '#0f5f46 .9']} u="0.42 0.3 0.75" /><G id="hl" r c={['#fffbe0 .9', '#fffbe0 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{BK.map((b, i) => <circle key={i} cx={b.x + 16 * wave(t, 1, i * 0.11)} cy={b.y} r={b.s} fill={b.c} opacity={b.o} />)}<ellipse cx={1440} cy={120} rx={620} ry={420} fill="url(#hl)" opacity={0.7} />
      <path d={LF} fill="#06382b" opacity={0.45} transform="translate(0 -16)" /><path d={LF} fill="url(#lf)" /><path d={LF} fill="none" stroke="#d3f59a" strokeWidth={6} opacity={0.75} />
      {/* urat */}
      {TE.map((p, i) => { const d = `M${CX + (p.x - CX) * 0.05} ${CY - 40}Q${CX + (p.x - CX) * 0.42} ${CY + (p.y - CY) * 0.62} ${CX + (p.x - CX) * 0.985} ${CY + (p.y - CY) * 0.985}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#0f6a3f" strokeWidth={17} opacity={0.4} transform="translate(5 6)" /><path d={d} stroke="#c4ee8a" strokeWidth={i === 11 ? 17 : 8} opacity={0.85} /><path d={d} stroke="#ffffff" strokeWidth={4} strokeDasharray="18 102" strokeDashoffset={-t * 120 * 4 - i * 37} opacity={0.8} /></g>; })}
      {R(60, (i) => { const a = Math.PI * (1.1 + 0.8 * fr(i * 0.618)), q = 0.45 + 0.48 * ((i % 13) / 13), x = CX + Math.cos(a) * 1000 * q, y = CY + Math.sin(a) * 850 * q; return <path key={i} d={`M${x} ${y}q${26} ${-10 + (i % 5) * 5} ${46} ${(i % 2) * 20 - 8}`} stroke="#aee07a" strokeWidth={4} fill="none" opacity={0.35} />; })}
      {/* manik */}
      {TE.map((p, i) => { const u = fr(t * p.k + p.p), g = ss(0, 0.72, u), f = ss(0.78, 1, u), s = p.s * (0.18 + 0.82 * g) * (1 - ss(0.95, 1, u)), y = p.y - s * 0.55 + 10, sg = Math.cos(p.a), x = p.x + sg * f * f * 90, yy = y + f * f * 620 * Math.abs(sg) + (Math.abs(sg) < 0.3 ? f * 130 : 0); return <g key={i} opacity={1 - ss(0.9, 1, u)}><ellipse cx={p.x} cy={p.y + 22} rx={s * 0.9} ry={s * 0.3} fill="#06382b" opacity={0.35 * (1 - f)} /><circle cx={x} cy={yy} r={s} fill="url(#dr)" stroke="#eafff2" strokeWidth={2} /><path d={`M${x - s * 0.6} ${yy + s * 0.35}Q${x} ${yy + s * 0.95} ${x + s * 0.6} ${yy + s * 0.35}`} stroke="#e9ffcf" strokeWidth={s * 0.14} fill="none" strokeLinecap="round" opacity={0.9} /><ellipse cx={x - s * 0.34} cy={yy - s * 0.42} rx={s * 0.24} ry={s * 0.16} fill="#fff" transform={`rotate(-35 ${x - s * 0.34} ${yy - s * 0.42})`} /><circle cx={x + s * 0.34} cy={yy + s * 0.1} r={s * 0.08} fill="#fff" /></g>; })}
      {R(30, (i) => { const k = 0.5 + 0.5 * wave(t, 3, i * 0.19); return <path key={i} d={`M${(i * 293) % W} ${120 + ((i * 173) % 520)}m0 ${-12 * k}l${3 * k} ${9 * k}l${9 * k} ${3 * k}l${-9 * k} ${3 * k}l${-3 * k} ${9 * k}l${-3 * k} ${-9 * k}l${-9 * k} ${-3 * k}l${9 * k} ${-3 * k}z`} fill="#fffbe0" opacity={0.7 * k} />; })}
    </Sv>
  );
};
