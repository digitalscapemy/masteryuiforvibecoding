import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, G, L, mod, P2, S, sm} from './kit1720';

/** Templat fesyen: jersi kosong, corak panel bertukar dengan sapuan pepenjuru. */
const BD = 'M-96 -330Q0 -262 96 -330L150 -312Q172 -250 168 -130Q176 60 184 330Q0 376 -184 330Q-176 60 -168 -130Q-172 -250 -150 -312Z', SL = 'M150 -312Q250 -286 344 -66L238 -4Q196 -70 168 -130Q172 -250 150 -312Z', SR = 'M-150 -312Q-250 -286 -344 -66L-238 -4Q-196 -70 -168 -130Q-172 -250 -150 -312Z';
const PL = [['#f26a4b', '#ffd9c7', '#23303c'], ['#2f8f9d', '#cfeef0', '#f2b53c'], ['#5b4bb5', '#dcd6fa', '#ff7fa8'], ['#2c9c69', '#d4f2df', '#16324a']];
export const P0904JerseyDesigner: React.FC = () => {
  const t = useT(), q = t * 4, k = Math.floor(q) % 4, f = sm(0.5, 0.92, q - Math.floor(q));
  const pat = (i: number) => { const [a, b, c] = PL[i]; return <g><rect x={-360} y={-360} width={720} height={760} fill={a} />
    {i === 0 && arr(9, (j) => <path key={j} d={L(arr(25, (n) => [-370 + n * 31, -330 + j * 90 + 26 * Math.sin(n * 0.5 + t * TAU * 2 + j * 0.7)] as P2))} stroke={j % 3 === 1 ? c : b} strokeWidth={j % 3 === 1 ? 26 : 12} fill="none" />)}
    {i === 1 && arr(12, (j) => <path key={j} d={`M${-560 + j * 110 + mod(t * 4) * 110} -380l300 800h46l-300 -800z`} fill={j % 2 ? b : c} opacity={j % 2 ? 1 : 0.95} />)}
    {i === 2 && arr(11, (y) => arr(11, (x) => <circle key={x + '-' + y} cx={-350 + x * 70 + (y % 2) * 35} cy={-340 + y * 70} r={9 + 17 * (0.5 + 0.5 * Math.sin(t * TAU * 2 + x * 0.5 + y * 0.6))} fill={(x + y) % 4 ? b : c} />))}
    {i === 3 && arr(9, (y) => arr(8, (x) => { const X = -360 + x * 100 + (y % 2) * 50, Y = -350 + y * 86, g = 0.5 + 0.5 * Math.sin(t * TAU * 2 - x * 0.6 - y * 0.5); return <path key={x + '-' + y} d={`M${X} ${Y}l50 86h-100z`} fill={g > 0.55 ? b : g > 0.25 ? '#57bd8c' : c} opacity={0.95} />; }))}</g>; };
  const jersey = (i: number) => <g clipPath="url(#j)">{pat(i)}</g>;
  return <S bg="#eef0f1">
    <defs><G id="b" r s={[[0, '#ffffff'], [1, '#d9dde0']]} v={[0.55, 0.45, 0.75]} /><clipPath id="j"><path d={BD} /><path d={SL} /><path d={SR} /></clipPath><clipPath id="w"><path d={`M-900 -500H${-900 + 2100 * f}L${-900 + 2100 * f - 500} 500H-900Z`} /></clipPath><G id="sd" s={[[0, '#ffffff', 0.3], [0.35, '#ffffff', 0], [0.75, '#0b1420', 0.06], [1, '#0b1420', 0.34]]} v={[0, 0, 1, 0.2]} /><G id="sg" r s={[[0, '#8b949c', 0.5], [1, '#8b949c', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" /><ellipse cx={1120} cy={980} rx={360} ry={34} fill="url(#sg)" />
    <g transform={`translate(1120 ${560 + 7 * wave(t, 1)}) scale(1.16)`}><path d="M-70 -326Q0 -292 70 -326Q0 -250 -70 -326Z" fill="#1d2731" />
      {jersey(k)}<g clipPath="url(#w)">{jersey((k + 1) % 4)}</g>{f > 0.01 && f < 0.99 && <g clipPath="url(#j)"><path d={`M${-900 + 2100 * f} -500L${-900 + 2100 * f - 500} 500`} stroke="#fff" strokeWidth={12} /></g>}
      <g clipPath="url(#j)"><rect x={-360} y={-360} width={720} height={760} fill="url(#sd)" /><path d="M-130 -120Q-90 40 -140 330M120 -60Q70 120 130 330M-40 120Q0 200 -30 340" stroke="#0b1420" strokeWidth={16} fill="none" opacity={0.07} /></g>
      <path d={BD} fill="none" stroke="#1d2731" strokeWidth={5} /><path d={SL} fill="none" stroke="#1d2731" strokeWidth={5} /><path d={SR} fill="none" stroke="#1d2731" strokeWidth={5} /><path d="M-98 -330Q0 -262 98 -330L90 -352Q0 -288 -90 -352Z" fill="#1d2731" /><path d="M0 -286V344" stroke="#1d2731" strokeWidth={5} /><path d="M0 -286V344" stroke="#fff" strokeWidth={2} strokeDasharray="5 5" /><rect x={-6} y={-262} width={12} height={28} rx={4} fill="#c9ced3" stroke="#1d2731" strokeWidth={2} /><path d="M-182 312Q0 356 182 312" stroke="#1d2731" strokeWidth={4} fill="none" strokeDasharray="10 7" /><path d="M322 -80L250 -38M-322 -80L-250 -38" stroke="#fff" strokeWidth={4} strokeDasharray="8 6" opacity={0.8} />
    </g>
    {/* palet pilihan */}
    {PL.map((p, i) => { const on = i === (f > 0.5 ? (k + 1) % 4 : k); return <g key={i} transform={`translate(${280} ${250 + i * 190})`}><rect x={-120} y={-68} width={240} height={136} rx={26} fill="#fff" stroke={on ? p[0] : '#d2d7db'} strokeWidth={on ? 9 : 4} />{p.map((c, j) => <circle key={j} cx={-66 + j * 66} r={on ? 27 : 23} fill={c} />)}{on && <path d="M136 0l26 -18v36z" fill={p[0]} />}</g>; })}
  </S>;
};
