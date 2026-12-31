import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buku pop-up: halaman membuka dan fasad bank kertas bangun berlapis, kemudian rebah dan buku menutup. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const F = 1500, P = (x: number, y: number, z: number) => { const a = 0.62, c = Math.cos(a), s = Math.sin(a), Y = y * c + z * s, Z = z * c - y * s + 1700; return [960 + x * F / Z, 690 - Y * F / Z] as const; };
const q = (p: number[][]) => pth(p.map(([x, y, z]) => P(x, y, z)));
const WG = many(3, 240, (r) => ({x: r() * W, y: r() * H, l: 60 + r() * 300, o: r() * 0.13}));

export const W246PopUpBank: React.FC = () => {
  const t = useT();
  const op = ss(0.0, 0.26, fr(t + 0.36)) - ss(0.78, 1, fr(t + 0.36)), th = op * Math.PI * 0.5, up = Math.max(0.001, Math.sin(th)), fw = Math.cos(th);
  // satah tegak pada z0, engsel di lantai, rebah ke belakang bila buku tertutup
  const V = (z0: number) => (x: number, y: number) => [x, y * up, z0 + y * fw] as number[];
  const Card = ({z, d, f, sh = true}: {z: number; d: [number, number][]; f: string; sh?: boolean}) => { const v = V(z); return <g>{sh && <path d={q(d.map(([x, y]) => [x + y * 0.34 * up, 0, z + y * fw - y * 0.16 * up]))} fill="#5a3a2a" opacity={0.2 * up} />}<path d={q(d.map(([x, y]) => v(x, y)))} fill={f} /></g>; };
  const Tab = ({z, x, y, l}: {z: number; x: number; y: number; l: number}) => <path d={q([[x, y * up, z + y * fw], [x + 40, y * up, z + y * fw], [x + 40, 0, z - l], [x, 0, z - l]])} fill="#d9c7a4" opacity={0.9} />;
  const R = (x: number, y: number, w: number, h: number): [number, number][] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  return (
    <AbsoluteFill style={{background: '#3f7fa6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('tb', 1, '#6fb0d0', '#2f6a90')}{L('pg', 0, '#e9dcc0', '#fffaf0 .48', '#d9c9a6 .5', '#fffaf0 .52', '#f0e6d0')}{G('gl', '#fff6d8 0 .55', '#fff6d8 1 0')}{L('bl', 1, '#a9dcf0', '#e3f4f6')}
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />{WG.map((g, i) => <path key={i} d={`M${g.x - 100} ${g.y}h${g.l}`} stroke={i % 2 ? '#fff' : '#123a52'} strokeWidth={2.4} opacity={g.o} />)}
        <ellipse cx={960} cy={620} rx={1000} ry={520} fill="url(#gl)" />
        <path d={q([[-690, -34, -430], [690, -34, -430], [690, -34, 430], [-690, -34, 430]])} fill="#123a52" opacity={0.45} transform="translate(10 34)" />
        <path d={q([[-670, -14, -410], [670, -14, -410], [670, -14, 410], [-670, -14, 410]])} fill="#a82f2a" /><path d={q([[-670, -14, -410], [670, -14, -410], [670, -34, -410], [-670, -34, -410]])} fill="#7a1f1c" />
        {[4, 3, 2, 1, 0].map((i) => <path key={i} d={q([[-640 + i * 3, -i * 3, -385 - i * 3], [640 - i * 3, -i * 3, -385 - i * 3], [640, -i * 3, 385], [-640, -i * 3, 385]])} fill={i % 2 ? '#cdbb96' : '#f3e8cf'} />)}
        <path d={q([[-640, 0, -385], [640, 0, -385], [640, 0, 385], [-640, 0, 385]])} fill="#fff8ea" /><path d={q([[-640, 0, 0], [640, 0, 0], [640, 0, 385], [-640, 0, 385]])} fill="#a9d9a0" opacity={0.7} /><path d={q([[-640, 0, -10], [640, 0, -10], [640, 0, 10], [-640, 0, 10]])} fill="#8a7a5c" opacity={0.35} />
        <path d={q([[-90, 0, 40], [90, 0, 40], [200, 0, -385], [-200, 0, -385]])} fill="#e9c98a" />{seq(6).map((i) => <path key={i} d={q([[-96 - i * 20, 0, 10 - i * 66], [96 + i * 20, 0, 10 - i * 66], [100 + i * 20, 0, 2 - i * 66], [-100 - i * 20, 0, 2 - i * 66]])} fill="#c9a05a" />)}
        <Card z={300} f="url(#bl)" sh={false} d={[[-600, 0], [600, 0], [600, 300], [430, 380], [220, 350], [60, 440], [-160, 390], [-360, 450], [-600, 330]]} />
        <g transform={`translate(${wave(t, 1) * 10} 0)`}><Card z={270} f="#fff" sh={false} d={[[-470, 300], [-300, 300], [-280, 336], [-320, 360], [-360, 392], [-420, 380], [-460, 350]]} /><Card z={270} f="#fff" sh={false} d={[[310, 260], [500, 260], [510, 300], [460, 316], [420, 350], [360, 336], [320, 306]]} /></g>
        <Card z={220} f="#7fb4a0" d={[[-560, 0], [-250, 0], [-250, 170], [-330, 170], [-330, 250], [-420, 250], [-420, 140], [-560, 140]]} /><Card z={220} f="#7fb4a0" d={[[250, 0], [560, 0], [560, 190], [470, 190], [470, 270], [380, 270], [380, 130], [250, 130]]} />
        <Tab z={120} x={-300} y={150} l={70} /><Tab z={120} x={260} y={150} l={70} />
        <Card z={120} f="#5a7f9e" d={R(-290, 0, 580, 250)} /><Card z={118} f="#ffd98a" d={R(-60, 0, 120, 170)} /><path d={q([[0, 0], [0, 170]].map(([x, y]) => V(117)(x, y)).concat([V(117)(3, 170), V(117)(3, 0)]))} fill="#a9743c" />
        {[-262, -160, 104, 206].map((x) => <g key={x}><Card z={60} f="#fffaf0" d={R(x, 0, 56, 250)} sh={x > 100 || x < -200} /><Card z={59} f="#e3d6ba" d={R(x + 38, 0, 18, 250)} sh={false} /></g>)}
        <Card z={56} f="#fffaf0" d={R(-300, 250, 600, 44)} sh={false} /><Card z={55} f="#e3d6ba" d={R(-300, 250, 600, 12)} sh={false} /><Card z={50} f="#d9473a" d={[[-330, 294], [330, 294], [0, 430]]} /><Card z={49} f="#f5a08a" d={[[-210, 310], [210, 310], [0, 396]]} sh={false} /><Card z={48} f="#ffd45a" d={seq(14).map((i) => [Math.cos(i / 14 * TAU) * 24, 340 + Math.sin(i / 14 * TAU) * 24] as [number, number])} sh={false} />
        <Card z={10} f="#f3e6c8" d={R(-330, 0, 660, 26)} sh={false} /><Card z={-16} f="#fffaf0" d={R(-350, 0, 700, 14)} sh={false} />
        {[[-440, -60], [430, -90], [-520, -180], [530, -10]].map(([x, z], i) => <g key={i}><Card z={z} f="#b98a5c" d={R(x - 8, 0, 16, 50)} sh={false} /><Card z={z - 2} f={i % 2 ? '#4f9a5a' : '#6fb36a'} d={[[x - 56, 40], [x + 56, 40], [x + 34, 90], [x, 160], [x - 34, 90]]} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
