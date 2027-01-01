import React from 'react';
import {useT} from '../lib';
import {arr, Bike, Kind, mod, S} from './kit1720';

/** Corak tekstil: baris basikal pelbagai jenis bergerak berlawanan arah, diselangi jalur daun dan titik. */
const KS: Kind[] = ['road', 'city', 'bmx', 'mtb', 'track', 'gravel'], N = '#16264a', M = '#e7a92f', CR = '#f6ecd4', R = '#d9573c';
export const P0972BikeWallpaper: React.FC = () => {
  const t = useT(), DX = 400, H0 = 270;
  return <S bg={N}>
    {arr(4, (j) => { const bg = [N, CR, M, N][j], fg = [CR, N, N, M][j], ac = [M, R, CR, CR][j], dir = j % 2 ? -1 : 1, y = j * H0; return <g key={j}><rect y={y} width={1920} height={H0 + 1} fill={bg} />
      {arr(27, (i) => <circle key={'d' + i} cx={i * 80 - 40} cy={y + 16} r={6} fill={ac} />)}{arr(27, (i) => <circle key={'e' + i} cx={i * 80} cy={y + H0 - 16} r={6} fill={ac} />)}
      {arr(6, (i) => { const x = mod(i * DX + dir * t * DX * 3 + j * 130, DX * 6) - 240, k = (i + j * 2) % 3; return <g key={i}><Bike x={x} y={y + 212} s={0.66} kind={KS[(k * 2 + j) % 6]} flip={dir < 0} a={t * 360 * 3} k={t * 360 * 2 + k * 60} n={10} deep={10} c={{f: ac, f2: fg, tire: fg, rim: ac, sp: fg, seat: fg, bar: fg, metal: fg}} /><g transform={`translate(${x + DX / 2} ${y + 138})`}><g transform={`rotate(${dir * t * 360})`}>{arr(8, (q) => <ellipse key={q} cy={-21} rx={6.5} ry={14} fill={q % 2 ? ac : fg} transform={`rotate(${q * 45})`} />)}</g><circle r={6} fill={bg} /><path d="M0 44V76M0 62q-20 -4 -24 -20q20 0 24 20q20 -4 24 -20q-20 0 -24 20" stroke={fg} strokeWidth={4} fill={ac} /><path d="M0 -44V-76M0 -62q-20 4 -24 20q20 0 24 -20q20 4 24 20q-20 0 -24 -20" stroke={fg} strokeWidth={4} fill={ac} /></g></g>; })}</g>; })}
  </S>;
};
