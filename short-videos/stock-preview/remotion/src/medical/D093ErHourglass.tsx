import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Jam pasir di mana pasir merah yang jatuh menjadi garis denyut di dasar; berputar sekali setiap gelung. */
export const D093ErHourglass: React.FC = () => {
  const t = useT(), ro = 180 * seg(t, 0.8, 0.92), sl = seg(t, 0.88, 1), f = seg(Math.min(1, t / 0.78), 0, 1) * 0.5 + Math.min(1, t / 0.78) * 0.5, cx = 1200, run = t < 0.78 ? Math.min(1, t * 40) * (1 - seg(t, 0.74, 0.78)) : 0;
  const wd = (y: number) => 16 + 214 * Math.pow(Math.sin((Math.min(1, Math.abs(y) / 330) * Math.PI) / 2), 0.8);
  const poly = (y0: number, y1: number, dip: number) => { const a: [number, number][] = [], b: [number, number][] = []; for (let i = 0; i <= 26; i++) { const y = y0 + ((y1 - y0) * i) / 26; a.push([-wd(y) + 8, y]); b.push([wd(y) - 8, y]); } const top = N(13).map((i) => { const u = (i / 12) * 2 - 1; return [u * (wd(y0) - 8), y0 + dip * (1 - u * u)] as [number, number]; }); return P([...top, ...b, ...a.slice().reverse()]); };
  const tpY = -262 + 240 * f, btY = 318 - 232 * f;
  const beat = Math.exp(-(((mod(t * 10) - 0.2) / 0.09) ** 2));
  return (
    <Sv bg="#1c0f1e">
      <defs><R id="bg" cx={0.62} cy={0.5} r={0.85} s="0 #6e2038, .45 #35142c, 1 #120812" /><G id="au" s="0 #6b4312, .25 #ffe7a8, .5 #c9912f, .75 #ffe2a0, 1 #5e3a0e" /><G id="gs" s="0 #fff .5, .1 #ffd9e0 .12, .5 #fff .02, .9 #ffd9e0 .12, 1 #fff .5" /><G id="sd" s="0 #a3162c, .4 #ff5a5c, 1 #8a1024" /><R id="gw" s="0 #ff5a6a .65, 1 #ff5a6a 0" /><R id="sh" s="0 #000 .6, 1 #000 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{L(40, 6, (r, i) => { const p = mod(r() + t * (1 + (i % 2))); return <circle key={i} cx={r() * W} cy={1100 - p * 1150} r={1.5 + r() * 4} fill="#ffc27a" opacity={0.5 * Math.sin(Math.PI * p)} />; })}
      <circle cx={cx} cy={540} r={620} fill="url(#gw)" opacity={0.45 + 0.35 * beat} /><ellipse cx={cx} cy={1010} rx={380} ry={26} fill="url(#sh)" />
      {(() => { const y = 850, pts = N(161).map((i) => { const x = i * 12, p = mod(x / 480 - 0 * t), e = 150 * Math.exp(-(((p - 0.5) / 0.022) ** 2)) - 56 * Math.exp(-(((p - 0.545) / 0.02) ** 2)) - 26 * Math.exp(-(((p - 0.46) / 0.016) ** 2)) + 22 * Math.exp(-(((p - 0.72) / 0.05) ** 2)); return `${i ? 'L' : 'M'}${x} ${y - e}`; }).join(''); return <g fill="none" strokeLinejoin="round"><path d={pts} stroke="#ff5a6a" strokeWidth={6} opacity={0.22} />{[16, 7].map((w, i) => <path key={i} d={pts} pathLength={100} stroke={i ? '#ffd0d5' : '#ff5a6a'} strokeWidth={w} opacity={i ? 1 : 0.35} strokeDasharray="16 34" strokeDashoffset={-t * 150} strokeLinecap="round" />)}</g>; })()}
      <g transform={`translate(${cx} 520) rotate(${ro})`}>
        {[-210, 210].map((x) => <g key={x}><rect x={x - 15} y={-370} width={30} height={740} fill="url(#au)" /><circle cx={x} cy={0} r={25} fill="url(#au)" /></g>)}
        {f < 0.985 && <path d={poly(tpY, -4, 34 * Math.min(1, f * 6))} fill="url(#sd)" />}{f > 0.01 && <path d={(() => { const a: [number, number][] = [], yy = btY - 82 * sl, y0 = 326 - 64 * sl; for (let i = 0; i <= 26; i++) { const y = y0 - ((y0 - yy) * i) / 26; a.push([wd(y) - 8, y]); } const top = N(13).map((i) => { const u = 1 - (i / 12) * 2; return [u * (wd(yy) - 8), yy - 52 * (1 - Math.abs(u)) * Math.sin(Math.PI * Math.min(1, f + 0.08)) ** 0.5] as [number, number]; }); return P([...a, ...top, ...a.slice().reverse().map((q) => [-q[0], q[1]] as [number, number])]); })()} fill="url(#sd)" />}
        <rect x={-4.500} y={-6} width={9} height={Math.max(0, btY - 40)} fill="#ff6a68" opacity={run} />{N(14).map((i) => { const p = mod(i / 14 + t * 20); return <circle key={i} cx={((i * 7) % 11) - 5} cy={p * (btY - 40)} r={3.500} fill="#ffb0a8" opacity={run} />; })}
        <path d={P([...N(53).map((i) => { const y = -330 + i * 12.692; return [wd(y), y] as [number, number]; }), ...N(53).map((i) => { const y = 330 - i * 12.692; return [-wd(y), y] as [number, number]; })])} fill="url(#gs)" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} strokeLinejoin="round" /><path d="M-168 -270Q-186 -180 -110 -110M-110 110Q-186 180 -168 270" stroke="#fff" strokeWidth={13} fill="none" opacity={0.5} strokeLinecap="round" />
        {[-1, 1].map((s) => <g key={s}><rect x={-262} y={s > 0 ? 326 : -392} width={524} height={66} rx={18} fill="url(#au)" /><rect x={-236} y={s > 0 ? 388 : -430} width={472} height={42} rx={14} fill="url(#au)" /><path transform={`translate(0 ${s * 359})`} d={plus(0, 0, 22)} fill="#6e1a2c" /></g>)}
      </g>
    </Sv>
  );
};
