import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * 0.866, (x + y) * 0.5 - z];
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
/** Kotak isometrik: sudut x,y,z, saiz w (x), d (y), h (z); c = [atas, kiri, kanan]. */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]; o?: number}> = ({x, y, z = 0, w, d, h, c, o}) => (
  <g opacity={o}>
    <path d={P([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} stroke={c[1]} strokeWidth={0.7} />
    <path d={P([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} stroke={c[2]} strokeWidth={0.7} />
    <path d={P([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} strokeWidth={0.7} />
  </g>
);

/** Depoh isometrik: tiga petak, pintu gulung naik bergilir dan ambulans keluar lalu undur semula. */
const Amb: React.FC<{x: number; y: number; b: number; c: string}> = ({x, y, b, c}) => (
  <g>
    <path d={P([iso(x - 8, y - 4), iso(x + 216, y - 4), iso(x + 216, y + 116), iso(x - 8, y + 116)])} fill="#24414f" opacity={0.3} />
    <Bx x={x} y={y} z={16} w={150} d={100} h={100} c={['#ffffff', '#e8eff1', '#bccbd2']} /><Bx x={x + 150} y={y} z={16} w={52} d={100} h={44} c={['#ffffff', '#e8eff1', '#c9d5da']} />
    <path d={P([iso(x + 150, y + 100, 60), iso(x + 150, y + 100, 114), iso(x + 158, y + 100, 114), iso(x + 192, y + 100, 60)])} fill="#dfe8eb" /><path d={P([iso(x + 192, y, 60), iso(x + 192, y + 100, 60), iso(x + 158, y + 100, 114), iso(x + 158, y, 114)])} fill="#2a4658" /><path d={P([iso(x + 188, y + 70, 64), iso(x + 188, y + 94, 64), iso(x + 160, y + 94, 110), iso(x + 160, y + 82, 110)])} fill="#fff" opacity={0.22} />
    <path d={P([iso(x, y + 100, 44), iso(x + 202, y + 100, 44), iso(x + 202, y + 100, 60), iso(x, y + 100, 60)])} fill={c} /><path d={P([iso(x + 202, y, 44), iso(x + 202, y + 100, 44), iso(x + 202, y + 100, 58), iso(x + 202, y, 58)])} fill={c} />
    <path d={P([iso(x + 60, y + 100, 76), iso(x + 72, y + 100, 76), iso(x + 72, y + 100, 88), iso(x + 60, y + 100, 88), iso(x + 60, y + 100, 100), iso(x + 48, y + 100, 100), iso(x + 48, y + 100, 88), iso(x + 36, y + 100, 88), iso(x + 36, y + 100, 76), iso(x + 48, y + 100, 76), iso(x + 48, y + 100, 64), iso(x + 60, y + 100, 64)])} fill={c} />
    {[38, 164].map((q) => { const [a, d] = iso(x + q, y + 101, 18); return <g key={q} transform={`translate(${a} ${d}) skewY(30) scale(.87 1)`}><circle r={21} fill="#1c2b33" /><circle r={11} fill="#b9c9cf" /></g>; })}
    {[[20], [80]].map(([q]) => { const [a, d] = iso(x + 202, y + q, 34); return <ellipse key={q} cx={a} cy={d} rx={7} ry={6} fill="#fff6c9" />; })}
    <Bx x={x + 120} y={y + 14} z={116} w={22} d={72} h={14} c={[mix('#2f7dd0', '#aee3ff', b), mix('#1f5fae', '#6cc4ff', b), mix('#174e92', '#4aa8ef', b)]} />
  </g>
);
export const D007AmbulanceDepot: React.FC = () => {
  const t = useT(), D = 210;
  return (
    <Sv bg="#bfe3ea">
      <defs><G id="bg" d="0 0 1 1" s="0 #d6eff2, 1 #94cddb" /></defs><rect width={W} height={H} fill="url(#bg)" />
      <g transform="translate(980 300) scale(1.16)">
        <path d={P([iso(-90, -60), iso(760, -60), iso(760, 720), iso(-90, 720)])} fill="#8fb9c2" transform="translate(0 26)" /><path d={P([iso(-90, -60), iso(760, -60), iso(760, 720), iso(-90, 720)])} fill="#e3eeee" />
        <path d={P([iso(290, -60), iso(760, -60), iso(760, 720), iso(290, 720)])} fill="#7b929b" /><path d={P([iso(560, -60), iso(568, -60), iso(568, 720), iso(560, 720)])} fill="#f3d365" />
        {N(4).map((i) => <path key={i} d={P([iso(300, i * D + 4), iso(540, i * D + 4), iso(540, i * D + 12), iso(300, i * D + 12)])} fill="#fff" opacity={0.85} />)}
        {/* belakang, lantai dalam, dinding */}
        <Bx x={-20} y={0} w={20} d={640} h={210} c={['#fff', '#dfe9ea', '#4a6a78']} /><path d={P([iso(0, 0), iso(290, 0), iso(290, 640), iso(0, 640)])} fill="#5b7884" /><Bx x={0} y={-12} w={290} d={14} h={210} c={['#fff', '#57747f', '#dfe9ea']} />
        {N(3).map((i) => { const ph = mod(t + i / 3), op = win(ph, 0.04, 0.2, 0.74, 0.9), go = win(ph, 0.2, 0.44, 0.5, 0.74), y = i * D, b = 0.5 + 0.5 * wave(t, 10, i / 3), dh = 176 * (1 - op); return (
          <g key={i}>
            {go < 0.55 && <Amb x={40 + go * 300} y={y + 54} b={b * op} c={['#f0b429', '#2aa58a', '#ef7d4c'][i]} />}
            <Bx x={0} y={y + D - 12} w={290} d={12} h={210} c={['#fff', '#e9f1f1', '#c7d6da']} />
            <path d={P([iso(290, y + 8, 176), iso(290, y + D - 12, 176), iso(290, y + D - 12, 176 - dh), iso(290, y + 8, 176 - dh)])} fill={['#f6cf6a', '#7fd0bb', '#f7ab87'][i]} />
            {N(8).filter((k) => k * 22 < dh).map((k) => <path key={k} d={`M${iso(290, y + 8, 176 - k * 22).join(' ')}L${iso(290, y + D - 12, 176 - k * 22).join(' ')}`} stroke="#35515d" strokeOpacity={0.35} strokeWidth={3} />)}
            {go >= 0.55 && <Amb x={40 + go * 300} y={y + 54} b={b} c={['#f0b429', '#2aa58a', '#ef7d4c'][i]} />}
            <path d={P([iso(290, y - 2, 210), iso(290, y + D, 210), iso(290, y + D, 176), iso(290, y - 2, 176)])} fill="#f7fbfb" />{(() => { const [a, d] = iso(291, y + D / 2, 193); return <ellipse cx={a} cy={d} rx={9} ry={10} fill={mix('#c5d2d6', '#5cf0a5', op)} />; })()}
          </g>); })}
        <Bx x={-20} y={-12} z={210} w={320} d={664} h={22} c={['#f9fdfd', '#cfdee1', '#b2c6cb']} />
        {[[40, 60], [40, 240], [40, 420]].map(([a, d], i) => <g key={i}>{[0, 1].map((k) => <Bx key={k} x={a + k * 100} y={d} z={232} w={88} d={130} h={6} c={['#2f6f9a', '#1d4d70', '#17405e']} />)}</g>)}
        <Bx x={680} y={640} w={50} d={50} h={20} c={['#5fb37a', '#3d8f5d', '#2f7a4c']} /><Bx x={690} y={650} z={20} w={30} d={30} h={52} c={['#7fd193', '#4fa86c', '#3b9058']} />
      </g>
    </Sv>
  );
};
