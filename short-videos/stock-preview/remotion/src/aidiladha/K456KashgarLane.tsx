import React, {useMemo} from 'react';
import {f1, H, lerp, Lg, mix, mulberry32, poly, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Lorong tanah liat satu titik lenyap gaya pensel warna: permukaan diarsir; langsir pintu beralun, bayang awan merentas dinding. */
type Q = number[][];
const VX = 1130, VY = 560;
/** dinding: k 0 (dekat) .. 1 (hujung); y -1 (atas) .. 1 (bawah) */
const wallP = (s: -1 | 1, k: number, y: number): number[] => { const z = 1 / (1 + k * 6.2), x = VX + s * (s < 0 ? 1240 : 900) * z, top = VY - 660 * z, bot = VY + 560 * z; return [x, lerp(top, bot, (y + 1) / 2)]; };
const hatch = (q: Q, n: number, sd: number, sl = 0.12) => { const r = mulberry32(sd); let d = ''; for (let i = 0; i < n; i++) { const u = (i + r()) / n, v0 = r() * 0.25, v1 = 0.7 + r() * 0.3, a = [lerp(q[0][0], q[1][0], u), lerp(q[0][1], q[1][1], u)], b = [lerp(q[3][0], q[2][0], Math.min(1, u + sl)), lerp(q[3][1], q[2][1], Math.min(1, u + sl))]; d += `M${f1(lerp(a[0], b[0], v0))} ${f1(lerp(a[1], b[1], v0))}L${f1(lerp(a[0], b[0], v1))} ${f1(lerp(a[1], b[1], v1))}`; } return d; };
export const K456KashgarLane: React.FC = () => {
  const t = useT();
  const S = useMemo(() => {
    const seg = [0, 0.13, 0.3, 0.52, 0.78, 1], out: {q: Q; c: string; h: string; d: string; d2: string}[] = [];
    const add = (q: Q, c: string, n: number, sd: number) => out.push({q, c, h: hatch(q, n, sd), d: mix(c, '#5a3018', 0.45), d2: mix(c, '#fff6da', 0.55)} as never);
    seg.slice(0, 5).forEach((a, i) => { const b = seg[i + 1]; ([-1, 1] as const).forEach((s) => { const top = -1 + (i * 0.37 % 0.24) + (s > 0 ? 0.16 : 0.04); add([wallP(s, a, top), wallP(s, b, top), wallP(s, b, 1), wallP(s, a, 1)], mix(s < 0 ? '#dcae74' : '#b9824f', '#f2d6a4', i * 0.14), 150 - i * 22, i * 9 + s); }); });
    return out;
  }, []);
  const floor = useMemo(() => { const r = mulberry32(3); return times(90, () => { const k = r() ** 2, z = 1 / (1 + k * 6.2), u = r(), x = VX - 1240 * z + u * 2140 * z, y = VY + 560 * z; return `M${f1(x)} ${f1(y)}h${f1(120 * z)}`; }).join(''); }, []);
  const Door: React.FC<{s: -1 | 1; a: number; b: number; y0: number; c: string; ph: number}> = ({s, a, b, y0, c, ph}) => {
    const p = (u: number, y: number) => wallP(s, lerp(a, b, u), y), fr = [p(-0.1, y0 - 0.06), p(1.1, y0 - 0.06), p(1.1, 1), p(-0.1, 1)], sw = (v: number) => 0.06 * v * wave(t, 1, ph) + 0.03 * v * wave(t, 2, ph + v * 0.3);
    return <g><path d={poly(fr)} fill="#6b3f22" /><path d={poly([p(0, y0), p(1, y0), p(1, 0.98), p(0, 0.98)])} fill="#2a1710" />
      {times(6, (i) => { const u0 = i / 6, u1 = (i + 1) / 6, L = 0.84; return <path key={i} d={poly([p(u0, y0 + 0.02), p(u1, y0 + 0.02), ...times(5, (k) => { const v = (k + 1) / 5; return p(u1 + sw(v) + 0.012 * wave(t, 2, i * 0.2 + v), lerp(y0, 0.98, v * L)); }), ...times(5, (k) => { const v = (5 - k) / 5; return p(u0 + sw(v) + 0.012 * wave(t, 2, i * 0.2 + v), lerp(y0, 0.98, v * L)); })])} fill={i % 2 ? c : mix(c, '#fff6e0', 0.55)} />; })}
      {times(5, (i) => { const u = (i + 0.5) / 5, v = 0.5, a1 = p(u + sw(v), lerp(y0, 0.98, v * 0.84)); return <circle key={i} cx={f1(a1[0])} cy={f1(a1[1])} r={f1(Math.abs(p(1, 0)[0] - p(0, 0)[0]) * 0.045)} fill="#d8432f" />; })}
      <path d={poly([p(-0.1, y0 - 0.06), p(1.1, y0 - 0.06), p(1.1, y0), p(-0.1, y0)])} fill="#8a5430" /></g>;
  };
  const Win: React.FC<{s: -1 | 1; a: number; b: number; c: string}> = ({s, a, b, c}) => { const p = (u: number, y: number) => wallP(s, lerp(a, b, u), y); return <g><path d={poly([p(-0.1, -0.42), p(1.1, -0.42), p(1.1, 0.02), p(-0.1, 0.02)])} fill={c} /><path d={poly([p(0, -0.38), p(1, -0.38), p(1, -0.03), p(0, -0.03)])} fill="#2f1c14" />{times(4, (i) => <path key={i} d={poly([p(i / 4 + 0.03, -0.38), p(i / 4 + 0.22, -0.38), p(i / 4 + 0.22, -0.03), p(i / 4 + 0.03, -0.03)])} fill="none" stroke={c} strokeWidth={4} />)}<path d={`M${p(0, -0.2).map(f1).join(' ')}L${p(1, -0.2).map(f1).join(' ')}`} stroke={c} strokeWidth={5} /></g>; };
  return (
    <Svg bg="#f0dcb0">
      <defs><Lg id="sk" s={[[0, '#5fa3d9'], [0.6, '#b9d9e8'], [1, '#fbe6bd']]} /><Rg id="cl" s={[[0, '#4a2a1a', 0.42], [0.7, '#4a2a1a', 0.2], [1, '#4a2a1a', 0]]} /><Lg id="lf" x2={1} y2={0} s={[[0, '#fbe9c4', 0.55], [0.3, '#fbe9c4', 0.3], [0.44, '#fbe9c4', 0]]} />
        <clipPath id="wl"><path d={S.map((q) => poly(q.q)).join('')} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#sk)" /><path d={times(46, (i) => `M${-60 + i * 50} ${20 + (i % 5) * 70}l${150} -46`).join('')} stroke="#ffffff" strokeOpacity={0.24} strokeWidth={6} strokeLinecap="round" />
      <path d={poly([[0, H], [0, VY + 560], wallP(-1, 1, 1), wallP(1, 1, 1), [W, VY + 560], [W, H]])} fill="#e0bb82" /><path d={floor} stroke="#9a6b3c" strokeOpacity={0.55} strokeWidth={4} strokeLinecap="round" /><path d={floor} transform="translate(10 -7)" stroke="#fff3d2" strokeOpacity={0.6} strokeWidth={3} strokeLinecap="round" />
      {/* gerbang hujung */}
      {(() => { const a = wallP(-1, 1, -0.75), b = wallP(1, 1, 1); return <g><rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} fill="#e8c793" /><path d={`M${f1(a[0] + 70)} ${f1(b[1])}V${f1(a[1] + 110)}Q${f1((a[0] + b[0]) / 2)} ${f1(a[1] - 20)} ${f1(b[0] - 60)} ${f1(a[1] + 110)}V${f1(b[1])}Z`} fill="#fff2c8" /></g>; })()}
      {S.slice().reverse().map((q, i) => <g key={i}><path d={poly(q.q)} fill={q.c} /><path d={q.h} stroke={q.d} strokeOpacity={0.36} strokeWidth={3.4} strokeLinecap="round" /><path d={q.h} transform="translate(5 3)" stroke={q.d2} strokeOpacity={0.4} strokeWidth={2.6} strokeLinecap="round" /><path d={poly([q.q[0], q.q[1]], false)} stroke="#6b3f22" strokeWidth={9} strokeLinecap="round" /></g>)}
      {/* rasuk kayu menganjur */}
      {([-1, 1] as const).flatMap((s) => times(13, (i) => { const k = 0.02 + i * 0.075, p = wallP(s, k, -0.72), z = 1 / (1 + k * 6.2); return <path key={`${s}${i}`} d={`M${f1(p[0])} ${f1(p[1])}l${f1(-s * 60 * z)} ${f1(8 * z)}`} stroke="#7a4a28" strokeWidth={f1(20 * z)} strokeLinecap="round" />; }))}
      <Door s={-1} a={0.15} b={0.27} y0={-0.28} c="#2f7fb8" ph={0.1} /><Win s={-1} a={0.34} b={0.46} c="#3f8f8a" /><Door s={-1} a={0.56} b={0.7} y0={-0.24} c="#e0903a" ph={0.5} />
      <Win s={1} a={0.03} b={0.1} c="#2f7fb8" /><Door s={1} a={0.16} b={0.26} y0={-0.28} c="#3f9a6a" ph={0.35} /><Win s={1} a={0.34} b={0.45} c="#2f6fa8" /><Door s={1} a={0.58} b={0.72} y0={-0.2} c="#2f7fb8" ph={0.75} />
      {/* bayang awan */}
      <g clipPath="url(#wl)">{times(3, (i) => { const x = ((i / 3 + t) % 1) * 3400 - 760; return <ellipse key={i} cx={f1(x)} cy={420 + i * 90} rx={520} ry={420} fill="url(#cl)" />; })}</g>
      {/* pasu dan kerusi */}
      {[[330, 960, 1.5], [640, 838, 0.86], [1630, 900, 1.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={40} rx={56} ry={12} fill="#5a3418" opacity={0.4} /><path d="M-34 -20H34L24 40H-24Z" fill="#c4603a" stroke="#7a3418" strokeWidth={3} />{times(11, (k) => <g key={k} transform={`translate(0 -20) rotate(${f1(-60 + k * 12 + 3 * wave(t, 2, k * 0.1 + i * 0.3))})`}><path d="M0 0Q-9 -34 0 -62Q9 -34 0 0Z" fill={k % 2 ? '#4f8f3f' : '#6fae4f'} />{k % 3 === 0 && <circle cy={-66} r={11} fill={i % 2 ? '#f2b33a' : '#e2475a'} />}</g>)}</g>)}
      <rect width={W} height={H} fill="url(#lf)" /><Vig c="#4a2612" o={0.34} />
    </Svg>
  );
};
