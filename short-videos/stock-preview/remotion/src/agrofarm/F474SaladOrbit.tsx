import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kertas potong: ramuan salad mengorbit di atas mangkuk seramik dalam dua gelang 3D. */
const Cut: React.FC<{d: string; f: string; children?: React.ReactNode; e?: number}> = ({d, f, children, e = 9}) => <g><path d={d} fill="#3c2a10" opacity={0.25} transform="translate(9 13)" /><path d={d} fill="#fffdf6" stroke="#fffdf6" strokeWidth={e} strokeLinejoin="round" /><path d={d} fill={f} />{children}</g>;
const circ = (r: number) => `M${-r} 0A${r} ${r} 0 1 1 ${r} 0A${r} ${r} 0 1 1 ${-r} 0Z`;
const ING: React.ReactNode[] = [
  <Cut key={0} d="M0 74C-40 84 -78 50 -70 14C-96 -10 -76 -52 -44 -54C-34 -88 20 -92 38 -62C74 -64 92 -24 74 4C88 44 44 84 0 74Z" f="#8ccf3f"><path d="M0 66C2 20 0 -20 4 -62M2 24L-38 -4M2 24L40 0M2 -14L-28 -34M2 -14L32 -36" stroke="#e6f7ae" strokeWidth={7} strokeLinecap="round" fill="none" /></Cut>,
  <Cut key={1} d={circ(62)} f="#e23b2c"><circle r={52} fill="#f4614c" />{[0, 90, 180, 270].map((a) => <path key={a} d="M-20 -14C-24 -40 24 -40 20 -14C12 -4 -12 -4 -20 -14Z" fill="#b8231a" transform={`rotate(${a})`} />)}{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><circle cx={-6} cy={-24} r={3.4} fill="#ffd98a" /><circle cx={7} cy={-20} r={3.4} fill="#ffd98a" /></g>)}</Cut>,
  <Cut key={2} d={circ(56)} f="#2f7a3a"><circle r={48} fill="#dff2ae" /><circle r={32} fill="#f1fbd3" />{Array.from({length: 9}, (_, i) => <ellipse key={i} cy={-21} rx={3.4} ry={8} fill="#b8d880" transform={`rotate(${i * 40})`} />)}</Cut>,
  <Cut key={3} d="M-58 14C-62 -40 -22 -72 8 -70C48 -66 66 -20 58 22C50 60 -52 62 -58 14Z" f="#fffaf0"><path d="M-58 14C-62 -40 -22 -72 8 -70C48 -66 66 -20 58 22C50 60 -52 62 -58 14Z" fill="none" stroke="#e8dcc0" strokeWidth={5} /><circle cx={2} cy={4} r={29} fill="#ffb92e" /><path d="M-14 -6A18 18 0 0 1 0 -14" stroke="#ffe39a" strokeWidth={6} strokeLinecap="round" fill="none" /></Cut>,
  <Cut key={4} d="M-54 -40C-20 -70 54 -58 62 -6C66 36 22 60 -6 50C14 34 22 12 10 -6C-2 -24 -30 -26 -54 -40Z" f="#8c3a86"><path d="M-36 -42C0 -58 46 -44 50 -4C52 24 32 40 12 44M-20 -36C6 -44 34 -30 36 -4C36 14 28 26 18 32" stroke="#e8b7e0" strokeWidth={6} fill="none" strokeLinecap="round" /></Cut>,
  <Cut key={5} d={circ(38)} f="#3a3148"><circle r={14} fill="#e9d36a" /><path d="M-24 -12A28 28 0 0 1 -8 -26" stroke="#8c80a6" strokeWidth={6} strokeLinecap="round" fill="none" /></Cut>,
  <Cut key={6} d="M-44 -34L30 -50L52 24L-22 46Z" f="#fff6dc"><circle cx={-8} cy={-10} r={8} fill="#e9d6a4" /><circle cx={20} cy={8} r={6} fill="#e9d6a4" /><circle cx={-6} cy={22} r={5} fill="#e9d6a4" /></Cut>,
  <Cut key={7} d="M-10 72C-50 40 -56 -30 0 -74C56 -30 50 40 10 72Z" f="#3f8f3c"><path d="M-6 66C-40 36 -44 -24 0 -60C44 -24 40 36 6 66Z" fill="#cfe486" /><circle cy={16} r={24} fill="#8a5630" /><path d="M-12 8A15 15 0 0 1 0 0" stroke="#c99a6c" strokeWidth={5} strokeLinecap="round" fill="none" /></Cut>,
];
const RINGS = [{n: 9, rx: 640, ry: 118, y: 420, k: 1, s: 1.05, tilt: -6, o: 0}, {n: 6, rx: 350, ry: 74, y: 214, k: -1, s: 0.86, tilt: 8, o: 3}];
const SCR = (() => { const r = mulberry32(4); return Array.from({length: 18}, () => [r() * W, r() * H, r() * 360, 0.6 + r()] as const); })();
const CX = 960;

export const F474SaladOrbit: React.FC = () => {
  const t = useT();
  const items = RINGS.flatMap((R, ri) => Array.from({length: R.n}, (_, i) => { const a = TAU * (i / R.n + R.k * t), x = Math.cos(a) * R.rx, z = Math.sin(a), y = z * R.ry, c = (R.tilt / 360) * TAU; return {k: `${ri}${i}`, ing: (i * 3 + R.o) % 8, z, x: CX + x * Math.cos(c) - y * Math.sin(c), y: R.y + x * Math.sin(c) + y * Math.cos(c) + 10 * wave(t, 2, i * 0.17), s: R.s * (0.86 + 0.3 * z), r: 16 * wave(t, 1, i * 0.23) + i * 40 + R.k * 360 * t}; }));
  const draw = (f: boolean) => items.filter((o) => o.z >= 0 === f).sort((a, b) => a.z - b.z).map((o) => <g key={o.k} transform={`translate(${o.x} ${o.y}) scale(${o.s}) rotate(${o.r})`}>{ING[o.ing]}</g>);
  const bowl = 'M-330 0C-322 150 -200 232 0 234C200 232 322 150 330 0Z';
  return (
    <AbsoluteFill style={{background: '#ffc93f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="st" width="70" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><rect width="70" height="70" fill="#ffd257" /><rect width="35" height="70" fill="#ffca40" /></pattern>
          <pattern id="pp" width="150" height="150" patternUnits="userSpaceOnUse">{Array.from({length: 36}, (_, i) => <path key={i} d={`M${(i * 47) % 150} ${(i * 83) % 150}l${8 + (i % 5) * 3} ${(i % 3) * 4 - 4}`} stroke={i % 2 ? '#fff' : '#7a5410'} strokeWidth={1.5} opacity={0.14} />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#st)" />
        {/* bentuk kertas besar */}
        <path d="M-20 1100V700C200 620 380 700 560 660C800 610 960 690 1180 650C1420 606 1640 700 1940 620V1100Z" fill="#3c2a10" opacity={0.16} transform="translate(0 -14)" /><path d="M-20 1100V706C200 626 380 706 560 666C800 616 960 696 1180 656C1420 612 1640 706 1940 626V1100Z" fill="#ff8a5c" /><path d="M-20 1100V880C300 820 520 900 860 860C1240 816 1500 900 1940 830V1100Z" fill="#f26a4b" />
        <g transform={`rotate(${t * 30} ${CX} 470)`}>{Array.from({length: 12}, (_, i) => <path key={i} d={`M${CX} 470L${CX - 110} -930H${CX + 110}Z`} transform={`rotate(${i * 30} ${CX} 470)`} fill="#fff" opacity={0.13} />)}</g>
        {SCR.map(([x, y, a, s], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${a + 20 * wave(t, 1, i * 0.1)}) scale(${s})`} d="M-14 -6L10 -10L14 6L-8 11Z" fill={['#fffdf6', '#8ccf3f', '#ff8a5c'][i % 3]} opacity={0.55} />)}
        {draw(false)}
        {/* mangkuk */}
        <ellipse cx={CX + 20} cy={1012} rx={330} ry={34} fill="#7a2a14" opacity={0.35} />
        <g transform={`translate(${CX} 762)`}>
          <path d="M-330 0A330 62 0 0 1 330 0A330 62 0 0 1 -330 0Z" fill="#1f5f6b" />
          {[[-230, -14, 0, -20], [-120, -44, 0, 24], [30, -52, 0, -8], [170, -34, 0, 30], [250, -4, 1, 10], [-20, -14, 1, 60], [-170, 4, 2, 0], [110, 0, 3, 14], [-70, 8, 5, 0], [200, 16, 4, 20], [30, 20, 7, 70]].map(([x, y, k, a], i) => <g key={i} transform={`translate(${x} ${y + 5 * wave(t, 2, i * 0.19)}) rotate(${a + 5 * wave(t, 1, i * 0.27)}) scale(1.12)`}>{ING[k]}</g>)}
          <path d={bowl} fill="#3c2a10" opacity={0.25} transform="translate(12 16)" /><path d="M-336 -4C-240 64 240 64 336 -4L330 20C322 160 200 238 0 240C-200 238 -322 160 -330 20Z" fill="#fffdf6" /><path d="M-326 14C-230 78 230 78 326 14C314 150 200 226 0 228C-200 226 -314 150 -326 14Z" fill="#2f93a3" />
          <clipPath id="bw"><path d="M-326 14C-230 78 230 78 326 14C314 150 200 226 0 228C-200 226 -314 150 -326 14Z" /></clipPath><g clipPath="url(#bw)">{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-360 + i * 60} 104L${-330 + i * 60} 146L${-300 + i * 60} 104Z`} fill="#ffd257" transform={`translate(0 ${-Math.abs(i - 6) * 7 + 22})`} />)}<path d="M-330 60C-200 132 200 132 330 60" stroke="#fffdf6" strokeWidth={9} fill="none" /><path d="M-260 170C-120 214 120 214 260 170" stroke="#fffdf6" strokeWidth={9} fill="none" /></g>
          <path d="M-80 232H80L64 256H-64Z" fill="#1f5f6b" />
        </g>
        {draw(true)}
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
