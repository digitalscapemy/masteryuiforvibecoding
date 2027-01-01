import React from 'react';
import {TAU, useT, wave} from '../lib';
import {aff, cam, cl, dig, ez, fr, LG, lerp, mix, pg, RG, Svg} from './N0401Kit';

/** Tangga isometrik: anak tangga 3, 2, 1 dan pentas 2028; bola melantun turun setiap tangga menekan anak tangga sedikit, kemudian kembali melalui lif tiub di belakang. */
const P = cam(-0.7, 0.55, 960, 690, 0.9), ST = [{x: -640, h: 470, w: 230, c: '#f7a8a0', n: '3'}, {x: -400, h: 340, w: 230, c: '#c9b3f0', n: '2'}, {x: -160, h: 210, w: 230, c: '#a5dcc8', n: '1'}, {x: 90, h: 80, w: 660, c: '#ffe0a3', n: '2028'}];
export const N0480BallStairDrop: React.FC = () => {
  const t = fr(useT() + 0.66), D = 130, K = [0.02, 0.13, 0.24, 0.35], LX = [-525, -285, -45, 420];
  const press = (i: number) => 16 * Math.exp(-Math.max(0, t - K[i]) * 26) * (t > K[i] ? 1 : 0) * Math.cos((t - K[i]) * 60);
  let bx = LX[0], bh = 0, sq = 1; const gh = (i: number) => ST[i].h - press(i);
  if (t < K[0]) { bh = gh(0) + lerp(420, 0, (t / K[0]) ** 2); } else if (t < K[3]) { const i = t < K[1] ? 0 : t < K[2] ? 1 : 2, u = (t - K[i]) / (K[i + 1] - K[i]); bx = lerp(LX[i], LX[i + 1], u); const a = ST[i].h, b = ST[i + 1].h, top = a + 170, v = u; bh = v < 0.4 ? lerp(a, top, 1 - (1 - v / 0.4) ** 2) : lerp(top, b, ((v - 0.4) / 0.6) ** 2); } else { const u = (t - K[3]) / 0.5, hs = [0, 0.09, 0.16, 0.21]; bx = LX[3]; let y = 0; const q = t - K[3]; if (q < hs[1]) y = 180 * (1 - ((q - hs[1] / 2) / (hs[1] / 2)) ** 2); else if (q < hs[2]) y = 90 * (1 - ((q - 0.125) / 0.035) ** 2); else if (q < hs[3]) y = 34 * (1 - ((q - 0.185) / 0.025) ** 2); bh = gh(3) + y + 0 * u; }
  const near = Math.min(...K.map((k) => Math.abs(t - k))); sq = near < 0.012 && t < 0.5 ? 0.78 + 0.22 * (near / 0.012) : 1; const rise = ez(t, 0.9, 0.975), hide = rise > 0, ball = P(bx, bh + 44, 0);
  const box = (i: number) => { const s = ST[i], h = gh(i), z = i === 3 ? 230 : D, v = (x: number, y: number, q: number) => P(x, y, q), x0 = s.x, x1 = s.x + s.w, tp = [v(x0, h, -z), v(x1, h, -z), v(x1, h, z), v(x0, h, z)]; return <g key={i}><polygon points={pg([v(x0, h, z), v(x1, h, z), v(x1, -60, z), v(x0, -60, z)])} fill={mix(s.c, '#6a4a86', 0.16)} /><polygon points={pg([v(x1, h, z), v(x1, h, -z), v(x1, -60, -z), v(x1, -60, z)])} fill={mix(s.c, '#4a3a76', 0.38)} /><polygon points={pg(tp)} fill={mix(s.c, '#ffffff', 0.35)} stroke="#fff" strokeWidth={3} />
    {i < 3 ? <g transform={aff(v(x0, h, z), v(x1, h, z), v(x0, h - 230, z), 230, 230)}><path d={dig('R', s.n, 78, 40, 74, 112)} fill="none" stroke="#fff" strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" /></g> : <g transform={aff(v(x0, h, -z), v(x1, h, -z), v(x0, h, z), 660, 460)}>{[...'2028'].map((c, k) => <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + 0.65 * ez(t, K[3] + k * 0.03, K[3] + 0.04 + k * 0.03) * (1 - ez(t, 0.9, 0.97))}><path d={dig('R', c, 62 + k * 146, 130, 96, 210)} stroke="#d9602f" strokeWidth={46} transform="translate(4 7)" /><path d={dig('R', c, 62 + k * 146, 130, 96, 210)} stroke="#ff8a5c" strokeWidth={42} /></g>)}</g>}</g>; };
  const shp = (i: number) => P(LX[i], gh(i) + 1, 0);
  return (
    <Svg bg="#f3e3f5">
      <defs><RG i="bg" s={['#fff6f6', '#f0dff4@0.6', '#d3bfe8']} c={[0.45, 0.35, 0.85]} /><RG i="ba" s={['#fff', '#ff9ab8@0.25', '#ee4f84@0.7', '#b32a5e']} c={[0.35, 0.3, 0.8]} /><LG i="sh" s={['#6a4a86/0.2', '#6a4a86/0']} v={[0, 0, 1, 0]} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" /><polygon points={pg([P(-700, -60, 260), P(800, -60, 260), P(1300, -60, 700), P(-300, -60, 760)])} fill="#6a4a86" opacity={0.1} />
      {[0, 1, 2, 3].map(box)}
      {(() => { const i = t < K[0] ? 0 : t < K[1] ? (t - K[0] < (K[1] - K[0]) / 2 ? 0 : 1) : t < K[2] ? (t - K[1] < 0.055 ? 1 : 2) : t < K[3] ? (t - K[2] < 0.055 ? 2 : 3) : 3, s = P(bx, gh(i) + 1, 0), k = cl(1 - (bh - gh(i)) / 500); return <ellipse cx={s[0]} cy={s[1]} rx={46 * k} ry={22 * k} fill="#5b3a76" opacity={0.3 * k * (1 - rise)} />; })()}
      <g transform={`translate(${ball[0]} ${ball[1]}) scale(${(2 - sq) * (1 - rise)} ${sq * (1 - rise)})`}><circle r={46} fill="url(#ba)" /><path d="M-48 -8Q0 14 48 -8" stroke="#fff" strokeWidth={7} fill="none" opacity={0.6} transform={`rotate(${t * 900})`} /></g>
      {K.map((k, i) => { const u = (t - k) / 0.08, s = shp(i); return u > 0 && u < 1 && <ellipse key={i} cx={s[0]} cy={s[1]} rx={50 + 90 * u} ry={24 + 43 * u} fill="none" stroke="#fff" strokeWidth={9 * (1 - u)} />; })}
      {t > K[3] && t < 0.9 && Array.from({length: 26}, (_, i) => { const u = cl((t - K[3]) / 0.4), s = P(LX[3], 90, 0), a = (i * TAU) / 26, r = (150 + (i * 47) % 190) * (1 - (1 - u) ** 2); return u < 1 && <rect key={i} x={-9} y={-9} width={18} height={18} rx={i % 2 ? 9 : 3} transform={`translate(${s[0] + r * Math.cos(a) * 1.4} ${s[1] + r * Math.sin(a) * 0.7 - 320 * u + 620 * u * u}) rotate(${i * 30 + 500 * u})`} fill={['#ff8a5c', '#c9b3f0', '#8fd0b8', '#ffd06a'][i % 4]} opacity={1 - u * u} />; })}{0 * wave(t, 1) * Number(hide)}
    </Svg>
  );
};
