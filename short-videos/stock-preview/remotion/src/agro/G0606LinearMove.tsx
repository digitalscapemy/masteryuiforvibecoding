import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Vektor rata: deretan menara bergerak (latar jalur bergulir satu kala), semburan jatuh. */
const SP = R(5, (i) => ({x: 170 + i * 400, y: 380 + i * 62, s: 0.72 + i * 0.1}));
export const G0606LinearMove: React.FC = () => {
  const t = useT();
  const sl = 62 / 400, at = (x: number, o = 0) => 380 + (x - 170) * sl + o;
  return (
    <Sv bg="#c9ee7c">
      <defs><G id="sk" c={['#eafaf7', '#b6e6e6']} /><G id="ms" c={['#ffffff .95', '#dff6ff .1']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <path d={wl(-10, W + 10, 40, (x) => 300 - 46 * Math.sin(x / 300) - 20 * Math.sin(x / 120)) + 'V600H-10Z'} fill="#8fd0a8" /><path d={wl(-10, W + 10, 40, (x) => 352 - 26 * Math.sin(x / 210 + 2)) + 'V600H-10Z'} fill="#6fbf86" />
      {/* jalur tanaman condong, bergerak sepanjang satu kala */}
      <g><clipPath id="f"><path d={`M-10 352L${W + 10} 408V1090H-10Z`} /></clipPath><g clipPath="url(#f)"><rect y={340} width={W} height={760} fill="#8ed04e" />
        {R(26, (i) => { const o = (i - 12 + fr(t * 2) * 2) * 130; return <path key={i} d={`M${o + 760} 330L${o * 2.6 + 400} 1090H${o * 2.6 + 400 + 190}L${o + 760 + 66} 330Z`} fill={i % 2 ? '#6fbb3a' : '#a8e05c'} />; })}
        {R(26, (i) => { const o = (i - 12 + fr(t * 2) * 2) * 130; return <path key={i} d={`M${o + 792} 330L${o * 2.6 + 495} 1090`} stroke={i % 2 ? '#3f8f2e' : '#6fbb3a'} strokeWidth={9} strokeDasharray="7 20" strokeLinecap="round" />; })}</g></g>
      {/* tirai air */}
      {R(49, (i) => { const x = 20 + i * 39, y = at(x, -26), h = 200 + x * 0.075; return <g key={i}><path d={`M${x} ${y + 26}L${x - 46} ${y + h}H${x + 46}Z`} fill="url(#ms)" opacity={0.5 + 0.12 * wave(t, 3, i * 0.17)} />{R(5, (k) => { const u = fr(t * 8 + k / 5 + i * 0.137), dx = (((k * 37 + i * 11) % 20) / 10 - 1) * 40; return <path key={k} d={`M${x + dx * u} ${y + 30 + (h - 30) * u}v${13 + 6 * u}`} stroke={k % 2 ? '#ffffff' : '#5fc3e8'} strokeWidth={4.5} strokeLinecap="round" opacity={0.95 * hp(Math.min(1, u + 0.02))} />; })}<path d={`M${x} ${y}v24`} stroke="#4d7f93" strokeWidth={4} /><path d={`M${x - 7} ${y + 22}h14l-3 9h-8z`} fill="#f2a33a" /></g>; })}
      {/* kekuda + paip */}
      {SP.slice(0, -1).map((s, i) => { const n = SP[i + 1], top = (k: number) => [mix(s.x, n.x, k), at(mix(s.x, n.x, k), -26 - 92 * hp(k) * (0.8 + i * 0.1))], bot = (k: number) => [mix(s.x, n.x, k), at(mix(s.x, n.x, k), -26)]; return <g key={i} fill="none" stroke="#7fa3b0" strokeLinecap="round"><path d={pa(R(13, (k) => top(k / 12)), '')} strokeWidth={9} stroke="#e9f3f5" /><path d={pa(R(13, (k) => top(k / 12)), '')} strokeWidth={4} />{R(11, (k) => <path key={k} d={`M${bot(k / 11)}L${top((k + 0.5) / 11)}L${bot((k + 1) / 11)}`} strokeWidth={4.5} />)}</g>; })}
      <path d={`M-10 ${at(-10, -26)}L${W + 10} ${at(W + 10, -26)}`} stroke="#3f6c7d" strokeWidth={22} /><path d={`M-10 ${at(-10, -31)}L${W + 10} ${at(W + 10, -31)}`} stroke="#d9ecf1" strokeWidth={8} />
      {SP.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s * 1.25})`}>
        <ellipse cy={262} rx={140} ry={18} fill="#2f6b2a" opacity={0.4} />
        <path d="M0 -40L-84 212M0 -40L84 212M-58 132H58M-34 62L58 132M34 62L-58 132M-96 214H96" stroke="#dfeaee" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M0 -40L-84 212M0 -40L84 212M-96 218H96" stroke="#7fa3b0" strokeWidth={4} fill="none" />
        <rect x={-26} y={-56} width={52} height={40} rx={8} fill="#f2a33a" /><circle cy={-64} r={8} fill={Math.floor(t * 20 + i) % 2 ? '#ff5b45' : '#ffd0c6'} />
        {[-84, 84].map((x) => <g key={x} transform={`translate(${x} 214) rotate(${-t * 720})`}><circle r={47} fill="#26343b" />{R(16, (k) => <rect key={k} x={-5} y={-54} width={10} height={14} rx={3} fill="#26343b" transform={`rotate(${k * 22.5})`} />)}<circle r={25} fill="#f2a33a" /><path d="M0 -25V25M-25 0H25" stroke="#c87818" strokeWidth={6} /><circle r={8} fill="#fff" /></g>)}</g>)}
    </Sv>
  );
};
