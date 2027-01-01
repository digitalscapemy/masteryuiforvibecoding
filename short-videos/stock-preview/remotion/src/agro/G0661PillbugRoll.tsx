import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Linocut: isopod bergulung menjadi bola, bergolek pergi dan balik, kemudian membuka semula. */
const K = '#1b1512', O = '#e8792c', P = '#f6ead2', N = 11;
export const G0661PillbugRoll: React.FC = () => {
  const t = useT();
  const c = ss(0.1, 0.24, t) * (1 - ss(0.76, 0.92, t)), rl = ss(0.24, 0.5, t) - ss(0.5, 0.76, t), X = 560 + 800 * rl, rot = (800 * rl) / 118 * (180 / Math.PI), GY = 850;
  // tulang badan: lengkung dari rata ke bulatan
  const L = 372, tot = c * TAU * 0.97, seg = R(N + 1, (i) => i / N), sp = (() => { const p: number[][] = []; let x = -L / 2, y = 0, a = tot / 2 * -1; const n = 44; for (let i = 0; i <= n; i++) { p.push([x, y, a]); a = -tot / 2 + (tot * (i + 0.5)) / n + 0.25 * (1 - c) * ((i + 0.5) / n - 0.5) * 2; x += (Math.cos(a) * L) / n; y += (Math.sin(a) * L) / n; } const mx = (Math.min(...p.map((q) => q[0])) + Math.max(...p.map((q) => q[0]))) / 2, my = (Math.min(...p.map((q) => q[1])) + Math.max(...p.map((q) => q[1]))) / 2; return p.map((q) => [q[0] - mx, q[1] - my, q[2]]); })();
  const at = (u: number) => { const i = Math.min(43, Math.floor(u * 44)), f = u * 44 - i, a = sp[i], b = sp[i + 1]; return [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f)]; };
  const th = (u: number) => (70 - 34 * c) * Math.sin(Math.PI * (0.13 + 0.74 * u)) ** 0.7 + 14;
  const cyb = mix(GY - 74, GY - 92, c);
  return (
    <Sv bg={P}>
      {R(46, (i) => <path key={i} d={`M${(i * 311) % W} ${40 + ((i * 73) % 640)}q${30 + (i % 4) * 14} ${(i % 3) * 4 - 4} ${60 + (i % 4) * 28} 0`} stroke={O} strokeWidth={4} fill="none" opacity={0.3} strokeLinecap="round" />)}
      {/* pasu terbalik */}
      <path d="M1460 470H1830L1900 860H1390Z" fill={O} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M1372 800H1918V872H1372Z" fill={O} stroke={K} strokeWidth={13} />{R(20, (i) => <path key={i} d={`M${1490 + i * 19} 486q${(i - 9) * 1.4} 150 ${(i - 9) * 3.4} ${290 - (i % 4) * 46}`} stroke={K} strokeWidth={i > 11 ? 9 : 4} fill="none" strokeLinecap="round" opacity={i > 3 && i < 16 ? 1 : 0} />)}{R(18, (i) => <path key={i} d={`M${1640 + i * 15} 814v44`} stroke={K} strokeWidth={6} />)}<path d="M1372 872Q1440 800 1530 872Z" fill={K} />
      {[[120, 1.1], [250, 0.8], [1310, 0.6]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${GY + 6}) scale(${s})`}>{[-58, -34, -12, 12, 36, 60].map((a, k) => <g key={k} transform={`rotate(${a + 3 * wave(t, 2, i * 0.2 + k * 0.1)})`}><path d="M0 0Q-22 -90 0 -210Q22 -90 0 0Z" fill={k % 2 ? O : K} stroke={K} strokeWidth={6} /><path d="M0 -16V-180" stroke={k % 2 ? K : P} strokeWidth={5} /></g>)}</g>)}
      {/* tanah */}
      <path d={wl(-10, W + 10, 90, (x) => GY + 5 * Math.sin(x / 60) * 0.6) + 'V1090H-10Z'} fill={K} />{R(70, (i) => <path key={i} d={`M${(i * 173) % W} ${GY + 34 + ((i * 59) % 180)}q${20 + (i % 4) * 10} -9 ${44 + (i % 4) * 20} 0`} stroke={i % 4 ? P : O} strokeWidth={5 + (i % 3) * 2} strokeLinecap="round" fill="none" />)}
      {R(9, (i) => <path key={i} d={`M${90 + i * 214} ${GY + 110 + (i % 3) * 30}q30 -30 64 0q-32 30 -64 0z`} fill={O} stroke={P} strokeWidth={4} transform={`rotate(${i * 33} ${120 + i * 214} ${GY + 110 + (i % 3) * 30})`} />)}
      <ellipse cx={X} cy={GY + 8} rx={mix(200, 100, c)} ry={11} fill={O} />
      {/* garis gerak */}
      {R(4, (i) => { const v = Math.cos(TAU * t) * 0 + (t > 0.27 && t < 0.47 ? 1 : t > 0.53 && t < 0.73 ? -1 : 0), o = v > 0 ? hp((t - 0.27) / 0.2) : v < 0 ? hp((t - 0.53) / 0.2) : 0; return <path key={i} d={`M${X - v * (140 + i * 14)} ${GY - 150 + i * 38}h${-v * (70 + (i % 2) * 50)}`} stroke={K} strokeWidth={9} strokeLinecap="round" opacity={o} />; })}
      <g transform={`translate(${X} ${cyb}) rotate(${rot})`}>
        {/* kaki + antena */}
        {R(7, (i) => { const u = 0.18 + i * 0.1, p = at(u), q = (1 - c) ** 2, k = 13 * wave(t, 12, i * 0.16) * (t > 0.92 || t < 0.1 ? 1 : 0.2); return q > 0.02 ? <path key={i} d={`M${p[0]} ${p[1] + 16}l${-8 + k * 0.5} ${34 * q}l${10 + k * 0.6} ${26 * q}`} stroke={K} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null; })}
        {(() => { const p = at(1), q = (1 - c) ** 2, s = 8 * wave(t, 6); return q > 0.03 ? <g><path d={`M${p[0] - 4} ${p[1] - 8}q${50 * q} ${-40 * q + s} ${104 * q} ${-14 * q + s}M${p[0] - 4} ${p[1] - 2}q${44 * q} ${-4 * q - s} ${90 * q} ${30 * q - s}`} stroke={K} strokeWidth={9} fill="none" strokeLinecap="round" /></g> : null; })()}
        <circle r={62 * ss(0.55, 1, c)} fill={K} /><circle r={30 * ss(0.7, 1, c)} fill="none" stroke={O} strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" />
        {/* plat perisai */}
        {seg.slice(0, -1).map((u, i) => { const a = at(u), b = at(Math.min(1, u + 1.34 / N)), ha = th(u), hb = th(Math.min(1, u + 1.34 / N)), nx = (q: number[]) => [Math.sin(q[2]), -Math.cos(q[2])], A = nx(a), B = nx(b), lo = mix(20, 8, c), ao = [a[0] + A[0] * ha, a[1] + A[1] * ha], bo = [b[0] + B[0] * hb, b[1] + B[1] * hb]; return <g key={i}><path d={`M${a[0] - A[0] * lo} ${a[1] - A[1] * lo}L${ao}Q${(ao[0] + bo[0]) / 2 + (A[0] + B[0]) * 7} ${(ao[1] + bo[1]) / 2 + (A[1] + B[1]) * 7} ${bo}L${b[0] - B[0] * lo} ${b[1] - B[1] * lo}Z`} fill={i % 2 ? '#3a2d26' : K} stroke={P} strokeWidth={5.5} strokeLinejoin="round" />{[0.3, 0.55, 0.78].map((q) => <path key={q} d={`M${mix(a[0], ao[0], q) + (b[0] - a[0]) * 0.28} ${mix(a[1], ao[1], q) + (b[1] - a[1]) * 0.28}L${mix(b[0], bo[0], q) - (b[0] - a[0]) * 0.3} ${mix(b[1], bo[1], q) - (b[1] - a[1]) * 0.3}`} stroke={O} strokeWidth={5} strokeLinecap="round" />)}</g>; })}
        {(() => { const p = at(0.97), h = th(0.97), x = p[0] + Math.sin(p[2]) * h * 0.4 + 4, y = p[1] - Math.cos(p[2]) * h * 0.4; return <circle cx={x} cy={y} r={7} fill={P} opacity={1 - c} />; })()}
      </g>
    </Sv>
  );
};
