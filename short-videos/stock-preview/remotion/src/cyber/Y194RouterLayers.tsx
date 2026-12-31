import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Exploded view: router rumah terbuka selapis demi selapis; denyut data naik melalui cip. */
const P = (x: number, y: number, z = 0): [number, number] => [660 + (x - y) * 0.88, 662 + (x + y) * 0.46 - z];
const s = (p: number[][]) => p.map((q) => P(q[0], q[1], q[2] ?? 0).map((v) => v.toFixed(1)).join(',')).join(' ');
const HW = 330, HD = 190;
const rr = (w: number, d: number, r: number, z: number) => [[w - r, d - r, 0], [-w + r, d - r, 90], [-w + r, -d + r, 180], [w - r, -d + r, 270]].flatMap(([cx, cy, a]) => Array.from({length: 7}, (_, i) => { const q = ((a + i * 15) * Math.PI) / 180; return [cx + Math.cos(q) * r, cy + Math.sin(q) * r, z]; }));
const Slab: React.FC<{z: number; h: number; w?: number; d?: number; c: [string, string, string]; ln?: string}> = ({z, h, w = HW, d = HD, c, ln}) => { const T = rr(w, d, 46, z + h), B = rr(w, d, 46, z); return <g><polygon points={s([...T.slice(3, 14), ...B.slice(3, 14).reverse()])} fill={c[1]} /><polygon points={s([...T.slice(24), ...T.slice(0, 4), ...B.slice(0, 4).reverse(), ...B.slice(24).reverse()])} fill={c[2]} /><polygon points={s(T)} fill={c[0]} stroke={ln ?? 'none'} strokeWidth={3} /></g>; };
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z, w, d, h, c}) => <g><polygon points={s([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c[1]} /><polygon points={s([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={c[2]} /><polygon points={s([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c[0]} /></g>;
const ss = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };

export const Y194RouterLayers: React.FC = () => {
  const t = useT();
  const e = ss(0.5 + 0.66 * wave(t, 1, 0.06)), z0 = -190, zP = z0 + 52 + e * 105, zS = zP + 34 + e * 105, zT = zS + 12 + e * 120, fl = wave(t, 2) * 4 * e;
  const ant = (x: number, i: number) => { const b = P(x, -HD - 6, zT + 26 + fl), L = 210; return <g key={x} transform={`rotate(${(i - 1) * 7 + wave(t, 1, i * 0.2) * 2} ${b[0]} ${b[1]})`}><rect x={b[0] - 15} y={b[1] - 24} width={30} height={36} rx={9} fill="#5b4aa8" /><path d={`M${b[0]} ${b[1] - 14}V${b[1] - L}`} stroke="#3a2d78" strokeWidth={25} strokeLinecap="round" /><path d={`M${b[0] - 5} ${b[1] - 24}V${b[1] - L + 4}`} stroke="#8f7ee6" strokeWidth={7} strokeLinecap="round" /></g>; };
  const rise = (x: number, y: number, p: number, k: number) => { const u = (t * 3 + p) % 1, z = zP + 20 + u * (zT - zP - 10), c = P(x, y, z); return <g key={k} opacity={Math.sin(Math.PI * u) * e}><circle cx={c[0]} cy={c[1]} r={22} fill="url(#gl)" /><circle cx={c[0]} cy={c[1]} r={6.5} fill="#fff" /></g>; };
  return (
    <AbsoluteFill style={{background: '#efeaff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".36" cy=".45" r=".9"><stop offset="0" stopColor="#ffffff" /><stop offset=".5" stopColor="#ece6ff" /><stop offset="1" stopColor="#b8a9ee" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#8f5bff" stopOpacity=".85" /><stop offset="1" stopColor="#8f5bff" stopOpacity="0" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#3a2470" stopOpacity=".45" /><stop offset="1" stopColor="#3a2470" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 17}, (_, i) => <g key={i} stroke="#a897e6" strokeWidth={1.6} opacity={0.3}><path d={`M${P(-1600 + i * 200, -1600, z0 - 60).join(' ')}L${P(-1600 + i * 200, 1700, z0 - 60).join(' ')}`} /><path d={`M${P(-1600, -1600 + i * 200, z0 - 60).join(' ')}L${P(1900, -1600 + i * 200, z0 - 60).join(' ')}`} /></g>)}
        <ellipse cx={690} cy={877} rx={600} ry={150} fill="url(#sh)" />
        {/* tapak */}
        <Slab z={z0} h={44} c={['#cfc4f2', '#7d6cc4', '#5b4aa8']} /><polygon points={s(rr(HW - 34, HD - 34, 30, z0 + 44.5))} fill="#4a3a92" />{[[-250, -120], [250, -120], [-250, 120], [250, 120]].map(([x, y], i) => <g key={i}><Box x={x - 14} y={y - 14} z={z0 + 45} w={28} d={28} h={22} c={['#e6defc', '#a596e0', '#8473cf']} /></g>)}
        {[[-250, -120], [250, -120], [-250, 120], [250, 120]].map(([x, y], i) => <path key={i} d={`M${P(x, y, z0 + 66).join(' ')}L${P(x, y, zT).join(' ')}`} stroke="#7a5cf0" strokeWidth={3} strokeDasharray="9 11" strokeDashoffset={-t * 40} opacity={e * 0.8} />)}
        {/* papan litar */}
        <Slab z={zP} h={12} w={HW - 26} d={HD - 26} c={['#2fae8b', '#1b7a61', '#13604b']} ln="#86f0cd" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${P(-270 + i * 24, -130 + (i % 3) * 20, zP + 12.5).join(' ')}L${P(-270 + i * 24, 20 + i * 6, zP + 12.5).join(' ')}L${P(-140 + i * 36, 60 + i * 9, zP + 12.5).join(' ')}`} stroke="#a8ffe2" strokeWidth={3} fill="none" opacity={0.55} />)}{Array.from({length: 4}, (_, i) => <path key={i} d={`M${P(-270 + i * 72, -130 + ((i * 3) % 3) * 20, zP + 13).join(' ')}L${P(-270 + i * 72, 20 + i * 18, zP + 13).join(' ')}L${P(-140 + i * 108, 60 + i * 27, zP + 13).join(' ')}`} stroke="#fff" strokeWidth={5} fill="none" pathLength={1} strokeDasharray=".09 .91" strokeDashoffset={-((t * 3 + i * 0.27) % 1)} strokeLinecap="round" />)}
        {[[-250, 90, 50, 50, 18], [-170, 100, 34, 34, 34], [170, -120, 100, 60, 20], [-60, -130, 60, 40, 14], [190, 50, 70, 70, 16]].map(([x, y, w, d, h], i) => <Box key={i} x={x} y={y} z={zP + 12} w={w} d={d} h={h} c={i === 1 ? ['#d8dff0', '#9aa6c4', '#7f8cae'] : ['#3b3560', '#25204a', '#1a1636']} />)}<Box x={-40} y={-50} z={zP + 12} w={110} d={110} h={18} c={['#4a4380', '#2b2558', '#1d1840']} /><polygon points={s([[-22, -32, zP + 31], [52, -32, zP + 31], [52, 42, zP + 31], [-22, 42, zP + 31]])} fill="#8f5bff" opacity={0.6 + 0.4 * wave(t, 3)} />
        {Array.from({length: 4}, (_, i) => <g key={i}><Box x={-150 + i * 76} y={HD - 66} z={zP + 12} w={62} d={46} h={42} c={['#eef1f8', '#aab4cc', '#8b97b4']} /><polygon points={s([[-140 + i * 76, HD - 19.5, zP + 18], [-98 + i * 76, HD - 19.5, zP + 18], [-98 + i * 76, HD - 19.5, zP + 44], [-140 + i * 76, HD - 19.5, zP + 44]])} fill="#1a1636" /></g>)}
        {[[15, 5, 0], [-220, 115, 0.33], [220, -90, 0.62], [225, 85, 0.15]].map(([x, y, p], i) => rise(x, y, p, i))}
        {/* pelindung haba bertebuk */}
        <Slab z={zS} h={7} w={HW - 40} d={HD - 40} c={['#e3e8f4', '#aab4cc', '#8b97b4']} ln="#fff" />{Array.from({length: 9 * 5}, (_, i) => { const x = -232 + (i % 9) * 58 + (Math.floor(i / 9) % 2) * 0, y = -104 + Math.floor(i / 9) * 52, c = P(x, y, zS + 7.5); return <ellipse key={i} cx={c[0]} cy={c[1]} rx={15} ry={8} fill="#7d88a8" opacity={0.85} />; })}
        {/* penutup atas */}
        <Slab z={zT + fl} h={46} c={['#ffffff', '#d6ccf4', '#b3a4ea']} ln="#fff" /><polygon points={s(rr(HW - 60, HD - 60, 30, zT + 46.5 + fl))} fill="#f3eeff" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${P(-170 + i * 40, -90, zT + 47 + fl).join(' ')}L${P(-170 + i * 40, 20, zT + 47 + fl).join(' ')}`} stroke="#b3a4ea" strokeWidth={9} strokeLinecap="round" />)}
        {[0, 1, 2, 3, 4].map((i) => { const c = P(-120 + i * 48, HD + 1, zT + 24 + fl); return <ellipse key={i} cx={c[0]} cy={c[1]} rx={9} ry={9} fill={i === 4 ? '#ff7a6b' : '#36d6a0'} opacity={0.3 + 0.7 * Math.max(0, wave(t, 3 + i, i * 0.23))} />; })}<g transform={`translate(${P(160, 40, zT + 47 + fl).join(' ')}) scale(1 .56)`}>{[24, 46, 68].map((r, i) => <path key={r} d={`M${-r * 0.7} ${-r * 0.7}A${r} ${r} 0 0 1 ${r * 0.7} ${-r * 0.7}`} stroke="#7a5cf0" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.35 + 0.65 * Math.max(0, wave(t, 3, -i * 0.13))} />)}<circle r={9} fill="#7a5cf0" /></g>
        {[-230, 0, 230].map(ant)}
      </svg>
    </AbsoluteFill>
  );
};
