import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, C, mod, P2, rnd, S, sm, spl} from './kit1720';

/** Satu garis dakwat tanpa putus melukis basikal, kemudian dipadam mengikut arah sama; titik merah di hujung. */
const ring = (x: number, y: number, r: number, a0: number, n: number): P2[] => arr(Math.round(16 * Math.abs(n)) + 1, (i) => { const a = a0 + (i / 16) * TAU * Math.sign(n), q = r + 2.6 * Math.sin(i * 1.7); return [x + q * Math.cos(a), y + q * Math.sin(a)]; });
const PT: P2[] = [[-80, 866], [120, 872], [330, 866], [520, 870], ...ring(600, 672, 196, Math.PI / 2, 1.5), [604, 560], ...ring(600, 672, 20, -Math.PI / 2, 1), [690, 682], [850, 694], ...ring(912, 696, 54, Math.PI, 1.5), [912, 640], [850, 500], [800, 392], [760, 350], [690, 344], [680, 326], [760, 318], [850, 330], [868, 348], [820, 372], [836, 412], [960, 404], [1120, 396], [1190, 392], [1170, 330], [1184, 302], [1262, 290], [1326, 306], [1340, 350], [1306, 388], [1270, 376], [1240, 340], [1196, 346], [1204, 420], [1130, 510], [1010, 620], [930, 690], [1020, 600], [1140, 490], [1216, 446], [1262, 560], [1310, 660], ...ring(1322, 672, 20, Math.PI, 1), [1316, 760], ...ring(1322, 672, 196, Math.PI / 2, -1), [1420, 872], [1600, 866], [1780, 872], [2000, 866]];
const Q = spl(PT, 7), LN = (() => { const o = [0]; for (let i = 1; i < Q.length; i++) o.push(o[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); return o; })();
const at = (d: number): P2 => { let i = 1; while (i < LN.length - 1 && LN[i] < d) i++; const k = (d - LN[i - 1]) / Math.max(1e-6, LN[i] - LN[i - 1]); return [Q[i - 1][0] + (Q[i][0] - Q[i - 1][0]) * k, Q[i - 1][1] + (Q[i][1] - Q[i - 1][1]) * k]; };
export const P0961OneLineBike: React.FC = () => {
  const t = useT(), T = LN[LN.length - 1], u = mod(t + 0.5), a = T * sm(0.55, 0.99, u), b = T * sm(0.01, 0.45, u), d = 'M' + Q.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), h = at(b), e = at(a), dr = b > 0 && b < T, er = a > 0 && a < T;
  return <S bg="#fbfaf6">
    {rnd(3, 150, (r, i) => <circle key={i} cx={r() * 1920} cy={r() * 1080} r={1 + r() * 1.6} fill="#e2ddd0" />)}<circle cx={1330} cy={330} r={212 + 6 * wave(t, 1)} fill="#f0402f" opacity={0.95} />
    <path d={C([[0, 960], [480, 956], [960, 962], [1440, 957], [1920, 960]])} stroke="#e6e1d4" strokeWidth={3} fill="none" />
    <path d={d} stroke="#16161a" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${Math.max(0.01, b - a)} ${T * 2}`} strokeDashoffset={-a} />
    {dr && <g><circle cx={h[0]} cy={h[1]} r={26} fill="#f0402f" opacity={0.25} /><circle cx={h[0]} cy={h[1]} r={13} fill="#f0402f" /></g>}{er && <circle cx={e[0]} cy={e[1]} r={9} fill="#16161a" />}
  </S>;
};
