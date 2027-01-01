import React from 'react';
import {TAU, useT, wave} from '../lib';
import {aff, cam, dig, ez, fr, LG, pg, RG, Svg} from './N0401Kit';

/** Empat kubus kayu 3D sebenar (unjuran ortografik); kubus akhir berguling 90° ke hadapan: 7 pergi, 8 tiba. */
const P = cam(-0.42, 0.34, 960, 640, 1), S = 118;
export const N0407CubeCalendar: React.FC = () => {
  const t = fr(useT() + 0.5);
  const cube = (cx: number, up: number, rot: number, f: string[], k: number) => {
    const c = Math.cos(rot), s = Math.sin(rot), q = (x: number, y: number, z: number) => P(cx + x, up + y * c - z * s, y * s + z * c);
    const faces = [[[-1, 1, 1], [1, 1, 1], [-1, -1, 1], f[0]], [[-1, 1, -1], [1, 1, -1], [-1, 1, 1], f[1]], [[-1, -1, 1], [1, -1, 1], [-1, -1, -1], f[2]], [[1, 1, 1], [1, 1, -1], [1, -1, 1], ''], [[-1, 1, -1], [-1, 1, 1], [-1, -1, -1], ''], [[-1, -1, -1], [1, -1, -1], [-1, 1, -1], '']] as [number[], number[], number[], string][];
    return <g key={k}>{faces.map(([o, a, b, ch], i) => { const O = q(o[0] * S, o[1] * S, o[2] * S), A = q(a[0] * S, a[1] * S, a[2] * S), B = q(b[0] * S, b[1] * S, b[2] * S), cr = (A[0] - O[0]) * (B[1] - O[1]) - (A[1] - O[1]) * (B[0] - O[0]); if (cr <= 0) return null; const ny = i === 3 || i === 4 ? 0 : i === 0 ? -s : i === 1 ? c : i === 2 ? -c : s, sh = i === 3 ? 0.34 : i === 4 ? 0.2 : 0.12 - 0.22 * ny; return <g key={i} transform={aff(O, A, B, 200, 200)}>
      <rect width={200} height={200} rx={5} fill="url(#wd)" />{[24, 58, 90, 128, 166].map((y, j) => <path key={y} d={`M0 ${y}C60 ${y + 12 - j * 3} 130 ${y - 14 + j * 4} 200 ${y + 4}`} stroke="#9a6a35" strokeOpacity={0.3} strokeWidth={3} fill="none" />)}
      {ch && <><path d={dig('R', ch, 60, 42, 80, 116)} fill="none" stroke="#5b3413" strokeWidth={31} strokeLinejoin="round" strokeLinecap="round" transform="translate(-1.5 -2)" /><path d={dig('R', ch, 60, 42, 80, 116)} fill="none" stroke="#3f6b57" strokeWidth={27} strokeLinejoin="round" strokeLinecap="round" /></>}
      <rect width={200} height={200} rx={5} fill={sh > 0 ? '#3a1f08' : '#fff8e6'} opacity={Math.abs(sh)} /><rect x={2} y={2} width={196} height={196} rx={5} fill="none" stroke="#fff0cf" strokeOpacity={0.5} strokeWidth={3} /></g>; })}</g>;
  };
  const r = ez(t, 0.08, 0.3) * (Math.PI / 2), r2 = ez(t, 0.84, 0.97) * (Math.PI / 2), roll = r - r2, lift = S * (Math.abs(Math.sin(roll)) + Math.abs(Math.cos(roll)));
  const g = (x: number, y: number, z: number) => P(x, y, z);
  const sun = 60 * Math.sin(TAU * t);
  return (
    <Svg bg="#cfd9c5">
      <defs><LG i="wd" s={['#e8bf85', '#d39f5e']} v={[0, 0, 1, 1]} /><LG i="wl" s={['#dfe7d3', '#b9c8ab']} v={[0, 0, 1, 1]} /><LG i="sf" s={['#f8f3e6', '#e2d6bd']} v={[0, 0, 1, 1]} /><RG i="sh" s={['#4a3a20/0.5', '#4a3a20/0']} /><LG i="pot" s={['#e98a62', '#b6552f']} v={[0, 0, 1, 0]} /></defs>
      <rect width={1920} height={1080} fill="url(#wl)" />
      <g transform={`translate(${sun} 0) skewX(-14)`} fill="#fffdf0" opacity={0.5}>{[0, 1].map((a) => [0, 1].map((b) => <rect key={`${a}${b}`} x={520 + a * 300} y={-20 + b * 260} width={270} height={230} />))}</g>
      <polygon points={pg([g(-1700, 0, -260), g(1700, 0, -260), g(1700, 0, 420), g(-1700, 0, 420)])} fill="url(#sf)" /><polygon points={pg([g(-1700, 0, 420), g(1700, 0, 420), g(1700, -90, 420), g(-1700, -90, 420)])} fill="#b9a98a" /><polygon points={pg([g(-1700, 0, 420), g(1700, 0, 420), g(1700, -8, 420), g(-1700, -8, 420)])} fill="#fff" opacity={0.7} />
      {[-405, -140, 125, 415].map((x, i) => <polygon key={i} points={pg([g(x - S, 1, S), g(x + S, 1, S), g(x + S + 190 - sun * 0.6, 1, -40), g(x - S + 190 - sun * 0.6, 1, -240)])} fill="#5a4727" opacity={0.3} />)}
      {/* pasu */}
      {(() => { const [x, y] = g(-820, 0, -60); return <g transform={`translate(${x} ${y})`}><ellipse cx={60} cy={6} rx={150} ry={26} fill="url(#sh)" />{[-60, -38, -14, 12, 36, 62].map((a, i) => <path key={i} d="M0 0C-50 -90 -34 -230 0 -300C34 -230 50 -90 0 0Z" transform={`translate(0 -150) rotate(${a + 2.5 * wave(t, 1, i * 0.17)}) scale(${0.72 + (i % 3) * 0.13})`} fill={['#4f7d5f', '#6c9b75', '#3c6a50'][i % 3]} stroke="#a9c8a4" strokeWidth={2.5} />)}<path d="M-88 -170H88L66 4H-66Z" fill="url(#pot)" /><rect x={-98} y={-190} width={196} height={40} rx={6} fill="#f09a72" /></g>; })()}
      {cube(-405, S, 0, ['2', '', ''], 0)}{cube(-140, S, 0, ['0', '', ''], 1)}{cube(125, S, 0, ['2', '', ''], 2)}{cube(415, lift, roll, ['7', '8', ''], 3)}
    </Svg>
  );
};
