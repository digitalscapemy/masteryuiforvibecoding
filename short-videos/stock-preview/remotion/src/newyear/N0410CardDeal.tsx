import React from 'react';
import {useT, wave} from '../lib';
import {dig, ez, fr, LG, lerp, RG, Svg} from './N0401Kit';

/** Lima kad dibahagi dari dek dengan terbalik di udara; kad 8 mendarat atas kad 7, kemudian semua dikutip balik. */
const SL = [[330, 640, -5], [670, 620, -2], [1010, 620, 2], [1350, 640, 5], [1352, 628, 3]], CH = ['2', '0', '2', '7', '8'], DK = [1660, 250];
const rose = (c: string, r: number) => Array.from({length: 8}, (_, i) => <ellipse key={i} rx={r * 0.24} ry={r * 0.55} cy={-r * 0.5} fill={c} transform={`rotate(${i * 45})`} />);
export const N0410CardDeal: React.FC = () => {
  const t = fr(useT() + 0.5);
  const back = <><rect x={-126} y={-184} width={252} height={368} rx={22} fill="#fffaf0" /><rect x={-110} y={-168} width={220} height={336} rx={12} fill="#b3202c" /><rect x={-110} y={-168} width={220} height={336} rx={12} fill="url(#lz)" /><circle r={66} fill="#b3202c" stroke="#ffe3b5" strokeWidth={6} /><g>{rose('#ffe3b5', 52)}</g></>;
  const card = (c: string, i: number) => { const red = i % 2 === 0; return <><rect x={-126} y={-184} width={252} height={368} rx={22} fill="url(#pp)" /><rect x={-108} y={-166} width={216} height={332} rx={12} fill="none" stroke={c === '8' ? '#d8a22b' : red ? '#b3202c' : '#1f3b33'} strokeWidth={4} />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <g key={`${a}${b}`} transform={`translate(${a * 82} ${b * 140}) scale(.3)`}>{rose(red ? '#b3202c' : '#1f3b33', 52)}</g>)}<path d={dig('F', c, -68, -104, 136, 208)} fillRule="evenodd" fill={c === '8' ? 'url(#au)' : red ? '#b3202c' : '#1f3b33'} /></>; };
  return (
    <Svg bg="#0f5a41">
      <defs><RG i="bz" s={['#1e8a63', '#11664a@0.55', '#06351f']} c={[0.5, 0.45, 0.75]} /><LG i="pp" s={['#fffdf6', '#f1e7d2']} v={[0, 0, 1, 1]} /><LG i="au" s={['#f7cf5a', '#c67d12@0.5', '#8a4a04']} /><pattern id="lz" width={28} height={28} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H28M0 0V28" stroke="#ffe3b5" strokeWidth={4} /></pattern><pattern id="fb" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><path d="M0 2H5M4 7H9" stroke="#04301f" strokeOpacity={0.25} strokeWidth={1.5} /></pattern></defs>
      <rect width={1920} height={1080} fill="url(#bz)" /><rect width={1920} height={1080} fill="url(#fb)" />
      <ellipse cx={840} cy={630} rx={790} ry={330} fill="none" stroke="#e9c977" strokeOpacity={0.5} strokeWidth={5} /><ellipse cx={840} cy={630} rx={768} ry={310} fill="none" stroke="#e9c977" strokeOpacity={0.3} strokeWidth={2.5} />
      <g opacity={0.35} transform={`translate(840 180) rotate(${360 * t})`}>{rose('#0a3d29', 120)}</g>
      {[7, 6, 5, 4, 3, 2, 1, 0].map((k) => <g key={k} transform={`translate(${DK[0] + k * 3} ${DK[1] + k * 4}) rotate(14)`}><rect x={-126} y={-184} width={252} height={368} rx={22} fill={k % 2 ? '#d9cdb5' : '#fff8ea'} stroke="#8c7d63" strokeOpacity={0.4} strokeWidth={1.5} />{k === 0 && back}</g>)}
      {SL.map(([x, y, r], i) => { const a = i < 4 ? i * 0.055 : 0.33, u = ez(t, a, a + 0.12), b = 0.86 + (4 - i) * 0.018, v = ez(t, b, b + 0.06), k = u * (1 - v); if (k < 0.002) return null; const z = Math.sin(Math.PI * k), fl = Math.cos(Math.PI * k), sx = Math.max(0.02, Math.abs(fl)); return <g key={i}>
        <rect x={-126} y={-184} width={252} height={368} rx={22} fill="#02180e" opacity={0.42 - 0.2 * z} transform={`translate(${lerp(DK[0], x, k) + 12 + 70 * z} ${lerp(DK[1], y, k) + 14 + 90 * z}) rotate(${lerp(14, r + 360, k)}) scale(${sx} 1)`} />
        <g transform={`translate(${lerp(DK[0], x, k)} ${lerp(DK[1], y, k) - 60 * z}) rotate(${lerp(14, r + 360, k)}) scale(${sx * (1 + 0.14 * z)} ${1 + 0.14 * z})`}>{fl > 0 ? back : card(CH[i], i)}{fl <= 0 && <path d={`M${-220 + 440 * fr(t * 2 + i * 0.1)} -184h50l-90 368h-50Z`} fill="#fff" opacity={0.35} clipPath="url(#cc)" />}</g></g>; })}
      <clipPath id="cc"><rect x={-126} y={-184} width={252} height={368} rx={22} /></clipPath>
      <path d="M0 0H1920V1080H0Z" fill="none" stroke="#3d1d0e" strokeWidth={44} /><path d="M22 22H1898V1058H22Z" fill="none" stroke="#8a4b25" strokeWidth={6} opacity={0.9 + 0.1 * wave(t, 1)} />
    </Svg>
  );
};
