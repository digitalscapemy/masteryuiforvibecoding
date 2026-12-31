import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

/** Jarum melengkung menjahit dua tepi kain bedah; benang mengikut jarum dan jahitan terkumpul satu demi satu. */
export const D068SutureNeedle: React.FC = () => {
  const t = useT(), n = 8, gp = 200, u = mod(t * 4), sh = u, cy = 640;
  const a = -200 + 400 * seg(u, 0.05, 0.62), lift = Math.sin(Math.PI * seg(u, 0.62, 1)), fx = 1310;
  const seam = (x: number) => cy + 10 * Math.sin((x + sh * gp) / gp * TAU / 1);
  return (
    <Sv bg="#1f7d68">
      <defs><G id="c1" v s="0 #2fae8f, .8 #1f8a70, 1 #166a55" /><G id="c2" v s="0 #1a7560, .2 #249a7e, 1 #1c7d66" /><G id="nd" d="0 0 1 1" s="0 #f7fbfc, .5 #a9bbc2, 1 #eef5f6" /><R id="lt" cx={0.4} cy={0.3} r={0.85} s="0 #eafff6 .35, 1 #eafff6 0" /><R id="v" r={0.8} s=".5 #06372b 0, 1 #06372b .6" /></defs>
      <rect width={W} height={H} fill="url(#c2)" /><rect width={W} height={cy} fill="url(#c1)" />
      <g transform={`translate(${-sh * gp} 0)`}>
        <path d={N(54).map((j) => `M0 ${j * 20 + 8}H2300`).join('')} stroke="#0f5a48" strokeWidth={3} opacity={0.22} /><path d={N(116).map((i) => `M${i * 20} 0V1080`).join('')} stroke="#c9fff0" strokeWidth={2.500} opacity={0.12} />
        {N(12).map((i) => <path key={i} d={`M${i * gp} 0Q${i * gp + 40} 300 ${i * gp - 10} ${cy}T${i * gp + 20} 1080`} stroke="#0b4a3a" strokeWidth={26} opacity={0.13} fill="none" />)}
      </g>
      <path d={'M-10 ' + (cy - 16) + N(100).map((i) => `L${i * 20} ${seam(i * 20) - 13 - 6 * Math.abs(Math.sin(((i * 20 + sh * gp) / gp) * Math.PI))}`).join('') + N(100).map((i) => { const x = 1980 - i * 20; return `L${x} ${seam(x) + 13 + 6 * Math.abs(Math.sin(((x + sh * gp) / gp) * Math.PI))}`; }).join('') + 'Z'} fill="#0a3b2f" /><path d={'M-10 ' + (cy - 16) + N(100).map((i) => `L${i * 20} ${seam(i * 20) - 17}`).join('')} stroke="#7fe8cc" strokeWidth={5} fill="none" opacity={0.6} />
      {N(n + 1).map((i) => { const x = fx - gp * 0.5 - i * gp + gp - sh * gp, vis = i === 0 ? seg(u, 0.72, 0.98) : 1; return vis > 0.01 && x < fx - gp * 0.2 || i > 0 ? <g key={i} opacity={vis}><path d={`M${x - 40} ${cy - 86}L${x + 40} ${cy + 86}`} stroke="#07352a" strokeWidth={20} strokeLinecap="round" opacity={0.45} transform="translate(7 11)" /><path d={`M${x - 40} ${cy - 86}L${x + 40} ${cy + 86}`} stroke="#f4faf7" strokeWidth={16} strokeLinecap="round" /><path d={`M${x - 40} ${cy - 86}L${x + 40} ${cy + 86}`} stroke="#8fb5c9" strokeWidth={5} strokeDasharray="9 9" /><circle cx={x - 40} cy={cy - 90} r={10} fill="#07352a" /><circle cx={x + 40} cy={cy + 90} r={10} fill="#07352a" /></g> : null; })}
      <g transform={`translate(${fx} ${cy - 60 * lift})`}>
        {(() => { const R0 = 170, p = (q: number): [number, number] => [(R0 * 0.42) * Math.cos(((q - 90) * Math.PI) / 180) * 1, R0 * Math.sin(((q - 90) * Math.PI) / 180)], tail = a - 150, tp = p(tail), arc = (q0: number, q1: number) => N(31).map((i) => { const q = q0 + ((q1 - q0) * i) / 30, [x, y] = p(q); return {q, x, y}; }); const pts = arc(tail, a); return <g><path d={`M${-gp * 0.5 - 0 + 40 - sh * 0} ${90 + 60 * lift}Q${-gp * 0.2} ${180 + 60 * lift} ${tp[0]} ${tp[1]}`} stroke="#f4faf7" strokeWidth={9} fill="none" opacity={0} />
          <path d={'M' + pts.map((m) => `${m.x} ${m.y}`).join('L')} stroke="#07352a" strokeWidth={22} fill="none" opacity={0.35} transform="translate(14 20)" strokeLinecap="round" /><path d={'M' + pts.map((m) => `${m.x} ${m.y}`).join('L')} stroke="url(#nd)" strokeWidth={19} fill="none" strokeLinecap="round" /><path d={'M' + pts.slice(3, 27).map((m) => `${m.x} ${m.y}`).join('L')} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
          <path d={`M${tp[0]} ${tp[1]}C${tp[0] + 120} ${tp[1] - 160} ${360 + 30 * wave(t, 4)} ${-260 + 24 * wave(t, 4, 0.2)} ${700} ${-340 + 20 * wave(t, 2)}`} stroke="#07352a" strokeWidth={13} fill="none" opacity={0.3} transform="translate(14 26)" /><path d={`M${tp[0]} ${tp[1]}C${tp[0] + 120} ${tp[1] - 160} ${360 + 30 * wave(t, 4)} ${-260 + 24 * wave(t, 4, 0.2)} ${700} ${-340 + 20 * wave(t, 2)}`} stroke="#f4faf7" strokeWidth={10} fill="none" strokeLinecap="round" /></g>; })()}
      </g>
      <rect width={W} height={H} fill="url(#lt)" /><rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
