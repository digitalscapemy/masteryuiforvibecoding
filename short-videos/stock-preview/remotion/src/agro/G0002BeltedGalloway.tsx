import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, W, wave} from '../lib';
import {gait, hairs, ik, R, sm, Svg, tube} from './G0001TexasLonghorn';

/** Linocut: Belted Galloway berjalan di bukit, tiga plat warna, goresan ukiran. */
const K = '#16211c', C = '#f1ead6', G1 = '#3f7a4d', G2 = '#8fb56a';
const BODY = [-330, -300, -250, -352, -120, -350, 60, -336, 190, -360, 262, -392, 300, -330, 286, -230, 240, -140, 170, -112, 20, -92, -130, -104, -230, -132, -310, -150, -348, -220];
const CUT = R(8, 150, (r) => [-320 + r() * 560, -340 + r() * 220, 20 + r() * 34]);
export const G0002BeltedGalloway: React.FC = () => {
  const t = useT(), k = 6, S = 148, trav = (S / 0.62) * k;
  const bob = wave(t, 12) * 5, nod = wave(t, 6, 0.1) * 4;
  const leg = (x: number, ph: number, hind: boolean, far: boolean) => {
    const [dx, dy] = gait(t * k + ph, S, 46), hy = hind ? -190 : -170, fx = x + dx, fy = -14 + dy, [kx, ky] = ik(x, hy + bob, fx - (hind ? -8 : 0), fy - 50, 84, 74, hind ? 1 : -1);
    return <g key={x + ph}><path d={tube([x, hy + bob, kx, ky, fx, fy - 48, fx + 4, fy], hind ? [62, 30, 19, 20] : [46, 28, 18, 20])} fill={far ? '#0c1411' : K} /><path d={`M${fx - 18} ${fy + 14}L${fx - 14} ${fy - 8}H${fx + 22}L${fx + 30} ${fy + 14}Z`} fill={far ? '#0c1411' : K} stroke={C} strokeWidth={far ? 0 : 2.5} />
      {!far && <path d={`M${kx - 8} ${ky - 30}L${kx - 4} ${ky + 20}M${kx + 4} ${ky - 20}L${kx + 6} ${ky + 16}`} stroke={C} strokeWidth={3} strokeLinecap="round" />}</g>;
  };
  const hill = (y: number, amp: number, per: number, s: number, fill: string, line: string, seed: number, n: number) => {
    const P = trav * s / Math.max(1, Math.round((trav * s) / per)), q: number[] = []; for (let x = -P; x <= W + P * 2; x += P / 12) q.push(x, y - amp * Math.sin((x / P) * Math.PI * 2) - amp * 0.35 * Math.sin((x / P) * Math.PI * 4 + 1));
    const cut = R(seed, n, (r) => { const x = r() * P, d = 10 + r() * 190; return [x, d, 20 + r() * 60, r()]; });
    return <g transform={`translate(${-((t * trav * s) % P)} 0)`}><path d={sm(q, false) + `L${W + P * 2} 1100L${-P} 1100Z`} fill={fill} />
      {Array.from({length: Math.ceil(W / P) + 2}, (_, m) => <path key={m} transform={`translate(${m * P} 0)`} d={cut.map(([x, d, l, a]) => { const yy = y - amp * Math.sin((x / P) * Math.PI * 2) + d; return `M${x} ${yy}q${l / 2} ${-6 - a * 8} ${l} ${-amp * 0.25 * Math.cos((x / P) * 6.28)}`; }).join('')} stroke={line} strokeWidth={5} strokeLinecap="round" fill="none" />)}</g>;
  };
  const tail = [-336, -290, -372, -230, -384 + wave(t, 3) * 26, -150, -372 + wave(t, 3, -0.12) * 50, -70];
  return (
    <AbsoluteFill style={{background: C}}><Svg>
      {Array.from({length: 15}, (_, i) => <path key={i} d={sm(Array.from({length: 14}, (_, j) => [j * 160 - 60, 60 + i * 36 + Math.sin(j * 0.9 + i * 0.7 + t * 6.283) * (5 + i)]).flat(), false)} stroke={i % 3 ? '#d8cfae' : '#c6d2a8'} strokeWidth={7 - i * 0.25} fill="none" strokeDasharray={`${190 - i * 6} ${26 + i * 3}`} strokeLinecap="round" />)}
      {hill(640, 70, 900, 0.25, G2, '#dfe6b8', 4, 60)}{hill(760, 56, 700, 0.5, G1, '#a9c98a', 6, 70)}
      <g transform="translate(1180 938) scale(1.5)">
        {leg(150, 0.25, false, true)}{leg(-240, 0, true, true)}
        <g transform={`translate(0 ${bob})`}>
          <path d={tube(tail, [16, 11, 9, 20])} fill={K} /><path d={`M${tail[6] - 10} ${tail[7] - 20}l-6 34M${tail[6] + 4} ${tail[7] - 20}l0 40`} stroke={C} strokeWidth={3} />
          <path d={sm(BODY)} fill={K} /><path d={hairs(BODY, 190, 20, 3)} stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M-96 -353C-112 -280 -112 -180 -92 -98L66 -94C78 -180 78 -270 70 -340C10 -346 -40 -352 -96 -353Z" fill={C} />
          <path d={CUT.map(([x, y, l]) => (x > -110 && x < 80) || (y > -150 && Math.abs(x) > 180) ? '' : `M${x} ${y}q${-l * 0.35} ${l * 0.5} ${-l * 0.2} ${l}`).join('')} stroke={C} strokeWidth={3.6} fill="none" strokeLinecap="round" />
          <path d={CUT.map(([x, y, l]) => x > -90 && x < 62 ? `M${x} ${y}q${-l * 0.3} ${l * 0.5} ${-l * 0.1} ${l}` : '').join('')} stroke={K} strokeWidth={3} fill="none" strokeLinecap="round" />
          <g transform={`rotate(${nod} 250 -340)`}>
            <path d={sm([236, -404, 300, -424, 366, -402, 420, -330, 452, -284, 440, -246, 392, -240, 330, -262, 280, -250, 240, -300])} fill={K} />
            <path d={hairs([236, -404, 300, -424, 350, -410], 26, 30, 5, 0.3, false)} stroke={K} strokeWidth={7} strokeLinecap="round" fill="none" />
            <path d={sm([262, -388, 210, -404 + wave(t, 5) * 8, 176, -376, 214, -352, 262, -358])} fill={K} stroke={C} strokeWidth={4} /><path d="M252 -376l-48 2M250 -366l-36 6" stroke={C} strokeWidth={3} />
            <ellipse cx={346} cy={-360} rx={11} ry={9} fill={C} /><circle cx={348} cy={-359} r={5} fill={K} />
            <path d="M300 -400q20 14 18 34M322 -408q18 12 20 26M376 -330q16 22 34 40M360 -316q14 22 30 38M310 -330q-14 24 -8 50M330 -320q-8 20 -2 44M426 -272q8 -4 12 -12M300 -350q-16 14 -18 40" stroke={C} strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        </g>
        {leg(186, 0.75, false, false)}{leg(-262, 0.5, true, false)}
      </g>
      {hill(985, 20, 500, 1, '#23493a', '#8fb56a', 12, 46)}
      <rect x={26} y={26} width={W - 52} height={1028} fill="none" stroke={K} strokeWidth={10} />
    </Svg></AbsoluteFill>
  );
};
