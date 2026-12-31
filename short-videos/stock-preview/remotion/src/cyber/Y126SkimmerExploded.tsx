import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Exploded view isometrik: lapisan skimmer merah tersembunyi antara muka dan badan pembaca kad. */
const P = (x: number, y: number, z = 0): [number, number] => [1230 + (x - y) * 0.866, 596 + (x + y) * 0.5 - z];
const pts = (...p: number[][]) => p.map((q) => P(q[0], q[1], q[2] ?? 0).map((v) => v.toFixed(1)).join(',')).join(' ');
const rr = (w: number, d: number, r: number, z: number) => { const o: number[][] = []; [[w - r, -d + r, -90], [w - r, d - r, 0], [-w + r, d - r, 90], [-w + r, -d + r, 180]].forEach(([cx, cy, a]) => { for (let i = 0; i <= 6; i++) { const q = ((a + i * 15) * Math.PI) / 180; o.push([cx + Math.cos(q) * r, cy + Math.sin(q) * r, z]); } }); return o; };
const Slab: React.FC<{w: number; d: number; z: number; h: number; c: [string, string, string]; line?: string; children?: React.ReactNode}> = ({w, d, z, h, c, line, children}) => {
  const top = rr(w, d, 40, z + h), bot = rr(w, d, 40, z);
  const front = [...top.slice(5, 24)], back = [...bot.slice(5, 24)].reverse();
  return <g><polygon points={pts(...front, ...back)} fill={c[1]} /><polygon points={pts(...top.slice(3, 12), ...bot.slice(3, 12).reverse())} fill={c[2]} /><polygon points={pts(...top)} fill={c[0]} stroke={line ?? 'none'} strokeWidth={3} />{children}</g>;
};
const q = (x: number, y: number, w: number, d: number, z: number) => pts([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]);

export const Y126SkimmerExploded: React.FC = () => {
  const t = useT();
  const e0 = 0.5 + 0.5 * wave(t, 1, 0), e = e0 * e0 * (3 - 2 * e0), z = [-260, -120 + 40 * e, 0 + 120 * e - 60 * (1 - e), 0 + 260 * e - 90 * (1 - e) , 0 + 400 * e - 74 * (1 - e)];
  const glow = 0.6 + 0.4 * wave(t, 4);
  const guide = (x: number, y: number) => { const a = P(x, y, z[0] + 50), b = P(x, y, z[4]); return <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke="#5f86c8" strokeWidth={3} strokeDasharray="10 12" strokeDashoffset={t * -44} opacity={0.35 + e * 0.5} />; };
  const ZT = (i: number, h: number) => z[i] + h + 0.5;
  return (
    <AbsoluteFill style={{background: '#0c1a38'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".64" cy=".5" r=".75"><stop offset="0" stopColor="#25488c" /><stop offset=".55" stopColor="#122650" /><stop offset="1" stopColor="#081228" /></radialGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff7b2e" stopOpacity=".6" /><stop offset="1" stopColor="#ff7b2e" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 19}, (_, i) => <g key={i} stroke="#6f9be8" strokeWidth={1.6} opacity={0.12}><path d={`M${P(-1500 + i * 160, -1500, -330).join(' ')}L${P(-1500 + i * 160, 1500, -330).join(' ')}`} /><path d={`M${P(-1500, -1500 + i * 160, -330).join(' ')}L${P(1500, -1500 + i * 160, -330).join(' ')}`} /></g>)}
        <polygon points={pts(...rr(300, 250, 60, -330))} fill="#040a18" opacity={0.6} />
        {/* badan */}
        <Slab w={260} d={210} z={z[0]} h={90} c={['#e8eefb', '#8ea4cf', '#6a82b3']}><polygon points={pts(...rr(216, 166, 26, z[0] + 90.5))} fill="#22365f" /><polygon points={q(-150, -110, 110, 220, z[0] + 91)} fill="#334d82" /><polygon points={q(0, -110, 150, 90, z[0] + 91)} fill="#334d82" /><polygon points={q(20, 20, 130, 90, z[0] + 91)} fill="#c98b1c" /></Slab>
        {[[-225, -175], [225, -175]].map(([x, y], i) => <g key={i}>{guide(x, y)}</g>)}
        {/* papan litar */}
        <Slab w={220} d={172} z={z[1]} h={14} c={['#1f8f73', '#136351', '#0e4b3e']} line="#4fd1ab">
          {[[-170, -120, 90, 70], [10, -120, 120, 60], [60, 20, 70, 90], [-150, 40, 60, 60]].map(([x, y, w, d], i) => <g key={i}><polygon points={q(x, y, w, d, ZT(1, 26))} fill="#1a2440" /><polygon points={pts([x, y + d, ZT(1, 14)], [x + w, y + d, ZT(1, 14)], [x + w, y + d, ZT(1, 26)], [x, y + d, ZT(1, 26)])} fill="#0e152b" /></g>)}
          {Array.from({length: 7}, (_, i) => { const a = P(-60 + i * 12, -90, ZT(1, 14)), b = P(-60 + i * 12, 20 + i * 14, ZT(1, 14)), c = P(-90 + i * 40, 60 + i * 12, ZT(1, 14)); return <path key={i} d={`M${a}L${b}L${c}`} stroke="#8ff0cf" strokeWidth={3} fill="none" opacity={0.6} />; })}
        </Slab>
        {/* skimmer */}
        <ellipse cx={P(0, 0, z[2])[0]} cy={P(0, 0, z[2])[1]} rx={430} ry={250} fill="url(#rg)" opacity={e * glow} />
        <Slab w={236} d={186} z={z[2]} h={10} c={['#ff7a3c', '#c24416', '#99330f']} line="#ffd2a8">
          <polygon points={pts(...rr(196, 146, 26, ZT(2, 10)))} fill="none" stroke="#ffe0c2" strokeWidth={5} strokeDasharray="22 14" strokeDashoffset={-t * 360} />
          <polygon points={q(-60, -50, 120, 100, ZT(2, 22))} fill="#3a1206" stroke="#ffd2a8" strokeWidth={4} /><circle cx={P(0, 0, ZT(2, 22))[0]} cy={P(0, 0, ZT(2, 22))[1]} r={13} fill={wave(t, 4) > 0 ? '#fff' : '#ff5a4d'} />
          {[0, 1, 2].map((k) => { const u = (t * 4 + k / 3) % 1, c = P(0, 0, ZT(2, 22)); return <ellipse key={k} cx={c[0]} cy={c[1]} rx={20 + u * 180} ry={(20 + u * 180) * 0.57} fill="none" stroke="#fff1dc" strokeWidth={5 * (1 - u)} opacity={(1 - u) * e} />; })}
        </Slab>
        {/* muka */}
        <Slab w={260} d={210} z={z[3]} h={34} c={['#f7faff', '#a9bce0', '#8299c7']}>
          <polygon points={q(-205, -160, 180, 120, ZT(3, 34))} fill="#17305e" /><polygon points={q(-195, -150, 160, 100, ZT(3, 34))} fill="#5fd0ff" />{[0, 1, 2].map((i) => <polygon key={i} points={q(-180, -136 + i * 28, 60 + 60 * (0.5 + 0.5 * wave(t, 2, i * 0.3)), 12, ZT(3, 34))} fill="#0f4a78" />)}
          {Array.from({length: 12}, (_, i) => { const x = 20 + (i % 3) * 66, y = -160 + Math.floor(i / 3) * 62; return <polygon key={i} points={q(x, y, 50, 44, ZT(3, 34))} fill={i === 9 ? '#ff5a4d' : i === 11 ? '#36c98a' : '#3b568f'} />; })}
          <polygon points={q(-205, 20, 180, 26, ZT(3, 34))} fill="#0a1732" />{[0, 1, 2].map((i) => <polygon key={i} points={q(-190 + i * 56, 80, 36, 50, ZT(3, 34))} fill="#c9d7f2" />)}
        </Slab>
        {[[-225, 175], [225, 175]].map(([x, y], i) => <g key={i}>{guide(x, y)}</g>)}
        {/* kad */}
        <Slab w={150} d={96} z={z[4] + 46 + wave(t, 2) * 8} h={6} c={['#7a5cf5', '#4a34b0', '#3a278f']} line="#c3b4ff"><polygon points={q(-150, -66, 300, 34, z[4] + 53 + wave(t, 2) * 8)} fill="#241858" /><polygon points={q(-110, 6, 50, 40, z[4] + 53 + wave(t, 2) * 8)} fill="#ffd166" />{[0, 1, 2].map((i) => <polygon key={i} points={q(-40 + i * 56, 56, 42, 12, z[4] + 53 + wave(t, 2) * 8)} fill="#d9ceff" />)}</Slab>
      </svg>
    </AbsoluteFill>
  );
};
