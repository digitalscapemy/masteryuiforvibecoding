import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const r = mulberry32(198), NV = '#16314f', MT = '#a8ecd2', PAD = 150;
// laluan zigzag tertutup (bucu dibulatkan)
const WP: [number, number][] = [[230, 200], [1690, 200], [1690, 420], [230, 420], [230, 650], [1690, 650], [1690, 880], [230, 880]];
const R0 = 110, SEG: {L: number; f: (d: number) => [number, number, number]}[] = [];
WP.forEach((b, i) => { const a = WP[(i + 7) % 8], c = WP[(i + 1) % 8], d1 = [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])], d2 = [Math.sign(c[0] - b[0]), Math.sign(c[1] - b[1])], s = [b[0] - d1[0] * R0, b[1] - d1[1] * R0], e = [b[0] + d2[0] * R0, b[1] + d2[1] * R0], o = [s[0] + d2[0] * R0, s[1] + d2[1] * R0], a0 = Math.atan2(s[1] - o[1], s[0] - o[0]), sg = d1[0] * d2[1] - d1[1] * d2[0] > 0 ? 1 : -1, AL = (Math.PI / 2) * R0; SEG.push({L: AL, f: (d) => { const g = a0 + (sg * d) / R0; return [o[0] + Math.cos(g) * R0, o[1] + Math.sin(g) * R0, g + (sg * Math.PI) / 2]; }}); const SL = Math.hypot(c[0] - b[0], c[1] - b[1]) - 2 * R0; if (SL > 1) SEG.push({L: SL, f: (d) => [e[0] + d2[0] * d, e[1] + d2[1] * d, Math.atan2(d2[1], d2[0])]}); });
const LT = SEG.reduce((a, s) => a + s.L, 0), at = (u: number): [number, number, number] => { let d = (((u % 1) + 1) % 1) * LT; for (const s of SEG) { if (d <= s.L) return s.f(d); d -= s.L; } return SEG[0].f(0); };
const BUG = Array.from({length: 30}, (_, i) => { const u = (i + 0.2 + r() * 0.5) / 30, [x, y] = at(u); return {u, x: x + (r() - 0.5) * 110, y: y + (r() - 0.5) * 100, a: r() * 360, c: Math.floor(r() * 3), p: r(), s: 0.7 + r() * 0.35}; });
const TRK = Array.from({length: 34}, () => { let x = Math.round(r() * 24) * 80, y = Math.round(r() * 13) * 80 + 20, d = `M${x} ${y}`; for (let k = 0; k < 4; k++) { const h = k % 2 === 0, l = (r() > 0.5 ? 1 : -1) * (80 + Math.floor(r() * 3) * 80); if (h) x += l; else y += l; d += `L${x} ${y}`; } return {d, x, y}; });
/** Robot vakum meronda lantai litar dari atas secara zigzag, menyedut pepijat merah; laluan bersih berkilau, pepijat baharu muncul semula. */
export const Y098VacuumBugs: React.FC = () => {
  const t = useT(), [vx, vy, va] = at(t), dg = (va * 180) / Math.PI;
  return (
    <AbsoluteFill style={{background: '#dff7ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="cn"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="#dff7ec" />{Array.from({length: 84}, (_, i) => <rect key={i} x={(i % 12) * 160 + 4} y={Math.floor(i / 12) * 160 + 4} width={152} height={152} rx={10} fill={(i + Math.floor(i / 12)) % 2 ? '#d0f1e3' : '#e8fbf3'} />)}
        {TRK.map((k, i) => <g key={i}><path d={k.d} stroke={MT} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={k.d} stroke="#5cc9a4" strokeWidth={5} fill="none" strokeDasharray="16 224" strokeDashoffset={-t * 480 - i * 37} strokeLinecap="round" /><circle cx={k.x} cy={k.y} r={17} fill="#fff" stroke={MT} strokeWidth={9} /></g>)}
        {/* jejak bersih */}
        {Array.from({length: 46}, (_, i) => { const [x, y, a] = at(t - 0.012 - i * 0.0052); return <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`} opacity={(1 - i / 46) * 0.62}><rect x={-16} y={-74} width={34} height={148} fill="#fff" /></g>; })}
        {[0.02, 0.05, 0.085, 0.12, 0.155, 0.19].map((q, i) => { const [x, y] = at(t - q), g = Math.max(0, wave(t, 8, i * 0.23)); return <path key={i} d="M0 -30L5 -5L30 0L5 5L0 30L-5 5L-30 0L-5 -5Z" fill="#5fd8ff" transform={`translate(${x + (i % 2 ? 34 : -30)} ${y + (i % 3) * 26 - 24}) scale(${g * (1 - q * 4)})`} />; })}
        {/* pepijat */}
        {BUG.map((b, i) => { const d = (((t - b.u) % 1) + 1) % 1, ah = 1 - d; let s = b.s, x = b.x, y = b.y, sp = 0; if (ah < 0.026) { const k = 1 - ah / 0.026; x += (vx + Math.cos(va) * 60 - x) * k ** 1.6; y += (vy + Math.sin(va) * 60 - y) * k ** 1.6; s *= 1 - 0.85 * k; sp = k * 420; } else if (d < 0.36) return null; else if (d < 0.42) s *= (d - 0.36) / 0.06; const j = wave(t, 12, b.p) * 5; return (
          <g key={i} transform={`translate(${x + wave(t, 2, b.p) * 9} ${y + wave(t, 3, b.p) * 7}) rotate(${b.a + 24 * wave(t, 2, b.p) + sp}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round"><ellipse cx={6} cy={9} rx={34} ry={42} fill={NV} opacity={0.2} />{[-1, 1].map((q) => [-20, 2, 24].map((k, n) => <path key={`${q}${k}`} d={`M${q * 22} ${k}L${q * 44} ${k - 8 + (n - 1) * 8 + (n % 2 ? j : -j)}L${q * 54} ${k + 6 + (n - 1) * 12 + (n % 2 ? j : -j)}`} stroke={NV} strokeWidth={7} fill="none" />))}<path d="M-9 -50L-18 -68M9 -50L18 -68" stroke={NV} strokeWidth={6} /><circle cy={-38} r={18} fill={NV} /><ellipse cy={6} rx={30} ry={38} fill={['#ff4a52', '#ff6f3c', '#e8347a'][b.c]} stroke={NV} strokeWidth={7} /><path d="M0 -30V42" stroke={NV} strokeWidth={6} /><circle cx={-13} cy={-4} r={6} fill={NV} /><circle cx={13} cy={8} r={6} fill={NV} /><circle cx={-12} cy={20} r={5} fill={NV} /></g>); })}
        {/* sedutan */}
        <g transform={`translate(${vx} ${vy}) rotate(${dg})`}><path d="M70 -56L240 -120Q290 0 240 120L70 56Z" fill="url(#cn)" opacity={0.65} />{[0, 1, 2].map((i) => { const v = 1 - ((t * 24 + i / 3) % 1); return <path key={i} d={`M${100 + v * 130} ${-34 - v * 54}Q${128 + v * 150} 0 ${100 + v * 130} ${34 + v * 54}`} stroke="#5fd8ff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * v) * 0.85} />; })}
          <circle cx={9} cy={14} r={106} fill={NV} opacity={0.26} transform={`rotate(${-dg})`} />
          {[-1, 1].map((s) => <g key={s} transform={`translate(66 ${s * 74}) rotate(${s * t * 360 * 12})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 0L40 -9M0 0L42 0M0 0L40 9" stroke={NV} strokeWidth={5} strokeLinecap="round" transform={`rotate(${a})`} />)}<circle r={9} fill={NV} /></g>)}
          <circle r={104} fill="#fff" stroke={NV} strokeWidth={11} /><path d="M66 -80A104 104 0 0 1 66 80L48 58A76 76 0 0 0 48 -58Z" fill="#5fd8ff" stroke={NV} strokeWidth={7} strokeLinejoin="round" /><circle r={64} fill={MT} stroke={NV} strokeWidth={8} /><g transform={`rotate(${-dg})`}><path d="M0 -40L32 -28V2C32 26 14 38 0 44C-14 38 -32 26 -32 2V-28Z" fill={NV} /><path d="M-14 2L-4 13L16 -10" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><circle cx={-80} r={9} fill={wave(t, 12) > 0 ? '#5fe08a' : '#2f8a55'} /><path d="M-70 -56A90 90 0 0 1 -20 -86" stroke={MT} strokeWidth={9} fill="none" strokeLinecap="round" /></g>
        <rect x={20} y={20} width={W - 40} height={H - 40} rx={30} fill="none" stroke={NV} strokeWidth={10} opacity={0.12} strokeDasharray={`${PAD} 40`} strokeDashoffset={-t * 380} />
      </svg>
    </AbsoluteFill>
  );
};
