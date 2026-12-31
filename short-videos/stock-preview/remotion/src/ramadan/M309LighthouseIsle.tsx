import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Rumah api isometrik: alur cahaya berputar, dua perahu mengelilingi pulau. */
const CX = 1220, CY = 672;
const iso = (x: number, y: number, z = 0): [number, number] => [CX + (x - y) * 0.866, CY + (x + y) * 0.5 - z];
const poly = (p: [number, number][]) => `M${p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')}Z`;
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z, w, d, h, c}) => (
  <g><path d={poly([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} /><path d={poly([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} /><path d={poly([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} /></g>
);
const disc = (z: number, r: number) => { const [x, y] = iso(0, 0, z); return {cx: x, cy: y, rx: r * 1.22, ry: r * 0.707}; };
const Cone: React.FC<{z0: number; z1: number; r0: number; r1: number; f: string; top: string}> = ({z0, z1, r0, r1, f, top}) => {
  const a = disc(z0, r0), b = disc(z1, r1);
  return <g><path d={`M${a.cx - a.rx} ${a.cy}A${a.rx} ${a.ry} 0 0 0 ${a.cx + a.rx} ${a.cy}L${b.cx + b.rx} ${b.cy}A${b.rx} ${b.ry} 0 0 1 ${b.cx - b.rx} ${b.cy}Z`} fill={f} /><ellipse {...b} fill={top} /></g>;
};
const Boat: React.FC<{a: number; R: number; t: number; c: string}> = ({a, R, t, c}) => {
  const bob = wave(t, 3, a) * 4, ox = R * Math.cos(a), oy = R * Math.sin(a), h = a + Math.PI / 2, ca = Math.cos(h), sa = Math.sin(h);
  const p = (u: number, v: number, z: number) => iso(ox + u * ca - v * sa, oy + u * sa + v * ca, z + bob);
  const deck: [number, number][] = [[62, 0], [36, 17], [-44, 17], [-54, 0], [-44, -17], [36, -17]], hull: [number, number][] = [[44, 0], [26, 10], [-34, 10], [-40, 0], [-34, -10], [26, -10]];
  return (
    <g>
      {[0, 1, 2].map((i) => { const u = (3 * t + i / 3) % 1, q = (s: number) => iso(ox + (-50 - u * 110) * ca - s * (12 + u * 44) * sa, oy + (-50 - u * 110) * sa + s * (12 + u * 44) * ca), m = p(-40 - u * 80, 0, -bob); return <path key={i} d={`M${q(-1).join(' ')}Q${m.join(' ')} ${q(1).join(' ')}`} stroke="#d8fff6" strokeWidth={5} fill="none" opacity={0.75 * (1 - u)} />; })}
      {deck.map((d, i) => { const n = deck[(i + 1) % 6], hh = hull[i], hn = hull[(i + 1) % 6]; return <path key={i} d={poly([p(d[0], d[1], 26), p(n[0], n[1], 26), p(hn[0], hn[1], 0), p(hh[0], hh[1], 0)])} fill="#8a4a35" stroke="#8a4a35" />; })}
      <path d={poly(deck.map((d) => p(d[0], d[1], 26)))} fill="#e5a567" /><path d={poly(deck.map((d) => p(d[0] * 0.78, d[1] * 0.68, 26)))} fill="#b06a42" />
      <path d={`M${p(8, 0, 26).join(' ')}L${p(8, 0, 150).join(' ')}`} stroke="#6b3a2c" strokeWidth={6} />
      <path d={`M${p(-52, 0, 44).join(' ')}L${p(56, 0, 168).join(' ')}Q${p(20, 20, 90).join(' ')} ${p(34, 0, 40).join(' ')}Z`} fill={c} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
    </g>
  );
};
export const M309LighthouseIsle: React.FC = () => {
  const t = useT(), ba = TAU * t * 2, S = 560, zl = 470;
  const beam = (a: number) => { const o = iso(0, 0, zl), R = 760, e1 = iso(R * Math.cos(a - 0.13), R * Math.sin(a - 0.13), zl - 90), e2 = iso(R * Math.cos(a + 0.13), R * Math.sin(a + 0.13), zl - 90), g = iso(R * Math.cos(a), R * Math.sin(a), zl - 90); return {d: poly([o, e1, e2]), o, g, back: Math.cos(a) + Math.sin(a) < 0}; };
  const beams = [beam(ba), beam(ba + Math.PI)], Beam = ({b, i}: {b: ReturnType<typeof beam>; i: number}) => <g><linearGradient id={`b${i}`} gradientUnits="userSpaceOnUse" x1={b.o[0]} y1={b.o[1]} x2={b.g[0]} y2={b.g[1]}><stop offset="0" stopColor="#fff7c9" stopOpacity="0.95" /><stop offset="1" stopColor="#ffe48a" stopOpacity="0" /></linearGradient><path d={b.d} fill={`url(#b${i})`} /></g>;
  const boats = [{a: TAU * t + 0.6, c: '#fff2d8'}, {a: TAU * t + 0.6 + Math.PI, c: '#ff8b6e'}].map((b) => ({...b, y: Math.cos(b.a) + Math.sin(b.a)}));
  const stone: [string, string, string] = ['#f3d9ae', '#d99c72', '#b8735c'];
  return (
    <AbsoluteFill style={{background: '#123f5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.63" cy="0.5" r="0.8"><stop offset="0" stopColor="#2c7289" /><stop offset="1" stopColor="#10304f" /></radialGradient>
          <linearGradient id="tw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6e2" /><stop offset="0.5" stopColor="#f5dfc0" /><stop offset="1" stopColor="#c9967c" /></linearGradient>
          <linearGradient id="tr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff8064" /><stop offset="0.5" stopColor="#e85f4d" /><stop offset="1" stopColor="#a63a3e" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff3b8" stopOpacity="0.95" /><stop offset="1" stopColor="#ffdf7e" stopOpacity="0" /></radialGradient>
          <clipPath id="sea"><path d={poly([iso(-S, -S), iso(S, -S), iso(S, S), iso(-S, S)])} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path transform="translate(330 220)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#ffedb6" />
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 127) % 520} r={2 + (i % 3)} fill="#ffeec2" opacity={0.5 + 0.4 * wave(t, 1 + (i % 2), i * 0.21)} />)}
        <ellipse cx={CX} cy={CY + 300} rx={900} ry={260} fill="#0a2440" opacity={0.35} />
        {/* laut sebagai blok */}
        <path d={poly([iso(-S, S), iso(S, S), iso(S, S, -90), iso(-S, S, -90)])} fill="#1f8f9b" /><path d={poly([iso(S, -S), iso(S, S), iso(S, S, -90), iso(S, -S, -90)])} fill="#156c80" />
        <path d={poly([iso(-S, -S), iso(S, -S), iso(S, S), iso(-S, S)])} fill="#4cc3bd" />
        <g clipPath="url(#sea)">
          {[330, 300, 268].map((R, i) => <ellipse key={R} {...disc(0, R + wave(t, 2, i * 0.15) * 10)} fill={['#66d2c8', '#8fe3d4', '#d6fbee'][i]} />)}
          {Array.from({length: 60}, (_, i) => { const x = ((i * 191) % 1100) - 550, y = ((i * 337) % 1100) - 550; if (Math.hypot(x, y) < 330) return null; const u = (t * 2 + i * 0.27) % 1, a = iso(x - 34 * u - 8, y + 34 * u + 8), b = iso(x + 34 * u + 8, y - 34 * u - 8), m = iso(x - 16, y - 16); return <path key={i} d={`M${a.join(' ')}Q${m.join(' ')} ${b.join(' ')}`} stroke="#d6fbee" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(u * Math.PI)} />; })}
          {beams.map((b, i) => <ellipse key={i} cx={iso(480 * Math.cos(ba + i * Math.PI), 480 * Math.sin(ba + i * Math.PI))[0]} cy={iso(480 * Math.cos(ba + i * Math.PI), 480 * Math.sin(ba + i * Math.PI))[1]} rx={150} ry={80} fill="url(#gl)" opacity={0.4} />)}
        </g>
        {beams.map((b, i) => b.back && <Beam key={i} b={b} i={i} />)}
        {boats.filter((b) => b.y < 0).map((b) => <Boat key={b.c} a={b.a} R={430} t={t} c={b.c} />)}
        {/* pulau */}
        <Cone z0={0} z1={34} r0={232} r1={214} f="#a8644f" top="#e2ad7c" /><Cone z0={34} z1={74} r0={190} r1={172} f="#bb7558" top="#f3d9ae" />
        <Box x={-150} y={-60} z={74} w={74} d={96} h={62} c={['#ffe9c9', '#e2ad7c', '#bb7558']} />
        {Array.from({length: 7}, (_, i) => <Box key={i} x={60 + i * 20} y={86} z={74 - i * 11} w={24} d={60} h={6} c={stone} />)}
        {/* menara */}
        {Array.from({length: 6}, (_, i) => <Cone key={i} z0={74 + i * 56} z1={74 + (i + 1) * 56} r0={76 - i * 5.6} r1={76 - (i + 1) * 5.6} f={i % 2 ? 'url(#tr)' : 'url(#tw)'} top="#f5dfc0" />)}
        {[130, 246, 356].map((z, i) => { const [x, y] = iso(28, 44 - i * 6, z); return <path key={z} d={`M${x - 11} ${y + 18}V${y - 6}Q${x} ${y - 26} ${x + 11} ${y - 6}V${y + 18}Z`} fill="#ffdf7e" stroke="#7d3b3a" strokeWidth={4} />; })}
        {(() => { const [x, y] = iso(52, 52, 74); return <path d={`M${x - 20} ${y + 4}V${y - 40}Q${x} ${y - 66} ${x + 20} ${y - 40}V${y + 4}Z`} fill="#175a63" stroke="#fff2d8" strokeWidth={5} />; })()}
        <Cone z0={410} z1={424} r0={66} r1={66} f="#175a63" top="#3a8d8c" />
        {Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, p = iso(60 * Math.cos(a), 60 * Math.sin(a), 424); return <path key={i} d={`M${p[0]} ${p[1]}v-28`} stroke="#fff2d8" strokeWidth={4} />; })}
        <Cone z0={424} z1={500} r0={36} r1={36} f="#fff0a8" top="#ffdf7e" />{[-34, -12, 12, 34].map((x) => <path key={x} d={`M${CX + x} ${iso(0, 0, 424)[1] + 22}v-76`} stroke="#175a63" strokeWidth={5} />)}
        <ellipse cx={iso(0, 0, zl)[0]} cy={iso(0, 0, zl)[1]} rx={190} ry={170} fill="url(#gl)" />
        <ellipse {...disc(452, 60)} fill="none" stroke="#fff2d8" strokeWidth={5} />
        {(() => { const [x, y] = iso(0, 0, 498); return <g><path d={`M${x - 54} ${y}C${x - 54} ${y - 66} ${x - 14} ${y - 74} ${x} ${y - 108}C${x + 14} ${y - 74} ${x + 54} ${y - 66} ${x + 54} ${y}A54 30 0 0 1 ${x - 54} ${y}Z`} fill="url(#tr)" /><path d={`M${x} ${y - 104}v-20`} stroke="#ffdf7e" strokeWidth={6} /><path transform={`translate(${x} ${y - 146}) rotate(-20)`} d="M7 -20A21 21 0 1 0 19 9A17 17 0 1 1 7 -20Z" fill="#ffdf7e" /></g>; })()}
        {boats.filter((b) => b.y >= 0).map((b) => <Boat key={b.c} a={b.a} R={430} t={t} c={b.c} />)}
        {beams.map((b, i) => !b.back && <Beam key={i} b={b} i={i} />)}
      </svg>
    </AbsoluteFill>
  );
};
