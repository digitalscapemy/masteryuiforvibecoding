import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tanah liat pandangan atas: biskut besar dengan serpih penderia berkelip; remah bersambung garis putus mengelilinginya seperti jejak. */
const CX = 700, CY = 540, r0 = mulberry32(35), CH: {x: number; y: number; r: number; a: number; s: number; p: number}[] = [];
for (let k = 0; k < 900 && CH.length < 15; k++) { const a = r0() * TAU, q = Math.sqrt(r0()) * 268, x = q * Math.cos(a), y = q * Math.sin(a); if (CH.every((c) => Math.hypot(c.x - x, c.y - y) > 104) && !(x > 150 && y < -120)) CH.push({x, y, r: 34 + r0() * 14, a: r0() * 360, s: CH.length % 3 === 0 ? 1 : 0, p: r0()}); }
const EDGE = 'M' + Array.from({length: 60}, (_, i) => { const a = (i / 60) * TAU, r = 352 + 9 * Math.sin(a * 5 + 1) + 7 * Math.sin(a * 9) ; return [r * Math.cos(a), r * Math.sin(a)]; }).map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const PORE = Array.from({length: 70}, () => { const a = r0() * TAU, q = Math.sqrt(r0()) * 330; return {x: q * Math.cos(a), y: q * Math.sin(a), s: 3 + r0() * 8}; });
const DENT = Array.from({length: 40}, () => ({x: r0() * W, y: r0() * H, a: r0() * 180, s: 26 + r0() * 44}));
/** laluan remah: dari biskut ke kanan, gelung */
const TP = (u: number): [number, number] => [1090 + 640 * u + 40 * Math.sin(u * 9), 560 + 300 * Math.sin(u * 5.2 + 0.4) * (0.35 + u * 0.75)];
export const Y489TrackingCookie: React.FC = () => {
  const t = useT();
  const R = 12 * wave(t, 1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#ffc9d3'}}>
      <defs>
        <radialGradient id="bg" cx="0.35" cy="0.35" r="1"><stop offset="0" stopColor="#ffe6ea" /><stop offset="0.6" stopColor="#ffc6d0" /><stop offset="1" stopColor="#ee94a8" /></radialGradient><radialGradient id="ck" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#f8d49a" /><stop offset="0.55" stopColor="#e0a35c" /><stop offset="1" stopColor="#a8672e" /></radialGradient>
        <radialGradient id="cc" cx="0.35" cy="0.28" r="0.9"><stop offset="0" stopColor="#a86a48" /><stop offset="0.5" stopColor="#5f3220" /><stop offset="1" stopColor="#2f150b" /></radialGradient><radialGradient id="sh"><stop offset="0.6" stopColor="#8a2f48" stopOpacity="0.5" /><stop offset="1" stopColor="#8a2f48" stopOpacity="0" /></radialGradient>
        <radialGradient id="ey" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#b8fff4" /><stop offset="0.5" stopColor="#3fd0c4" /><stop offset="1" stopColor="#0f6a6a" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#8ffff0" stopOpacity="0.85" /><stop offset="1" stopColor="#3fd0c4" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />{DENT.map((d, i) => <g key={i} transform={`translate(${d.x} ${d.y}) rotate(${d.a})`}><ellipse rx={d.s} ry={d.s * 0.28} fill="#d9708a" opacity={0.15} /><ellipse cy={-4} rx={d.s} ry={d.s * 0.24} fill="#fff" opacity={0.28} /></g>)}
      {/* isyarat bergelang keluar dari penderia */}
      {[0, 1, 2].map((i) => { const e = (t * 3 + i / 3) % 1; return <circle key={i} cx={CX} cy={CY} r={370 + 190 * e} fill="none" stroke="#fff" strokeWidth={20 * (1 - e)} strokeDasharray="60 34" strokeLinecap="round" opacity={(1 - e) * 0.75 * Math.min(1, e * 8)} transform={`rotate(${40 * e} ${CX} ${CY})`} />; })}
      {/* jejak */}
      <path d={'M' + Array.from({length: 60}, (_, i) => TP(i / 59).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#c9506e" strokeWidth={9} strokeDasharray="6 26" strokeLinecap="round" fill="none" strokeDashoffset={-32 * 10 * t} opacity={0.75} />
      {Array.from({length: 12}, (_, i) => { const u = (i + 0.4) / 12, [x, y] = TP(u), pop = Math.max(0, Math.sin(TAU * (t * 2 - u))) ** 6, s = (27 - u * 10) * (1 + 0.25 * pop); return <g key={i} transform={`translate(${x + (i % 2 ? 26 : -26)} ${y + (i % 3 - 1) * 26}) rotate(${i * 67 + 16 * pop})`}><ellipse cx={7} cy={11} rx={s} ry={s * 0.8} fill="#8a2f48" opacity={0.28} /><path d={`M${-s} ${-s * 0.2}Q${-s * 0.6} ${-s} ${s * 0.1} ${-s * 0.8}T${s} ${s * 0.1}Q${s * 0.7} ${s * 0.9} ${-s * 0.1} ${s * 0.75}T${-s} ${-s * 0.2}Z`} fill="url(#ck)" />{i % 2 === 0 && <circle cx={-s * 0.1} r={s * 0.38} fill="url(#cc)" />}</g>; })}
      <circle cx={CX + 24} cy={CY + 36} r={440} fill="url(#sh)" />
      <g transform={`translate(${CX} ${CY}) rotate(${R})`}>
        <g mask="url(#bt)"><path d={EDGE} fill="#8a5024" transform="translate(5 17)" /></g><mask id="bt" maskUnits="userSpaceOnUse" x={-420} y={-420} width={840} height={840}><rect x={-420} y={-420} width={840} height={840} fill="#fff" />{[[250, -270, 82], [330, -190, 66], [196, -340, 60]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#000" />)}</mask>
        <g mask="url(#bt)"><path d={EDGE} fill="url(#ck)" /><path d={EDGE} fill="none" stroke="#fff0c8" strokeWidth={15} opacity={0.35} transform="scale(0.955)" />{PORE.map((p, i) => <g key={i}><ellipse cx={p.x} cy={p.y} rx={p.s} ry={p.s * 0.7} fill="#a8672e" opacity={0.5} /><ellipse cx={p.x + 1} cy={p.y + 3} rx={p.s * 0.8} ry={p.s * 0.4} fill="#ffe2ae" opacity={0.5} /></g>)}<path d="M-260 60C-170 90 -150 40 -60 80S60 150 130 110" stroke="#a8672e" strokeWidth={8} fill="none" opacity={0.45} strokeLinecap="round" /></g>
        {CH.map((c, i) => { const lk = TAU * (t + c.p); return <g key={i} transform={`translate(${c.x} ${c.y})`}><ellipse cx={5} cy={10} rx={c.r * 1.08} ry={c.r} fill="#7a4218" opacity={0.6} /><path d={`M${-c.r} ${c.r * 0.2}Q${-c.r * 0.9} ${-c.r} ${c.r * 0.1} ${-c.r * 0.95}T${c.r} ${c.r * 0.1}Q${c.r * 0.8} ${c.r} ${-c.r * 0.1} ${c.r * 0.9}T${-c.r} ${c.r * 0.2}Z`} fill="url(#cc)" transform={`rotate(${c.a})`} />{c.s ? <g><circle r={c.r * 1.7} fill="url(#gl)" opacity={0.35 + 0.35 * wave(t, 3, c.p)} /><g><circle r={c.r * 0.66} fill="#c9d6da" /><circle r={c.r * 0.55} fill="#10262c" /><circle cx={c.r * 0.05 * Math.cos(lk)} cy={c.r * 0.05 * Math.sin(lk)} r={c.r * 0.4} fill="url(#ey)" opacity={0.75 + 0.25 * wave(t, 3, c.p)} /><circle r={c.r * 0.27} fill="none" stroke="#0f4a4e" strokeWidth={3} /><circle r={c.r * 0.12} fill="#062024" /><circle cx={-c.r * 0.2} cy={-c.r * 0.22} r={c.r * 0.1} fill="#fff" /></g></g> : <ellipse cx={-c.r * 0.3} cy={-c.r * 0.4} rx={c.r * 0.3} ry={c.r * 0.16} fill="#fff" opacity={0.45} transform="rotate(-30)" />}</g>; })}
      </g>
    </svg>
  );
};
