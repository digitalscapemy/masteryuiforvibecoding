import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Isometrik: kotak kadbod terbuka, botol, kotak ubat dan jalur blister turun masuk satu demi satu, penutup tutup dan dipita, kotak bergerak keluar. */
const C = Math.cos(Math.PI / 6), S = 0.5;
const P = (x: number, y: number, z = 0) => `${((x - y) * C).toFixed(1)} ${((x + y) * S - z).toFixed(1)}`;
const XY = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * S - z];
const quad = (a: number[][]) => 'M' + a.map((p) => P(p[0], p[1], p[2])).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => <g><path d={quad([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[1]} /><path d={quad([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]])} fill={c[2]} /><path d={quad([[x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[0]} /></g>;
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const A = 130, HB = 190, K = ['#e9bd84', '#cf9a5c', '#b07f45'];
export const D278MedParcel: React.FC = () => {
  const t = useT(), c = (t * 2 + 0.28) % 1;
  const box = (c2: number, inn: boolean) => {
    const cl = sm(0.56, 0.72, c2), an = (1 - cl) * 2.0, tape = sm(0.72, 0.8, c2);
    const flap = (s: number, ax: 'x' | 'y') => {const L = A, y1 = L * Math.cos(an), z1 = L * Math.sin(an); return ax === 'x' ? quad([[s * A, -A, HB], [s * A, A, HB], [s * (A - y1), A, HB + z1], [s * (A - y1), -A, HB + z1]]) : quad([[-A, s * A, HB], [A, s * A, HB], [A, s * (A - y1), HB + z1], [-A, s * (A - y1), HB + z1]]);};
    const drop = (i: number, x: number, y: number, node: React.ReactNode) => {const u = sm(0.04 + i * 0.09, 0.2 + i * 0.09, c2), z = 620 - u * (620 - 60 + i * 0), [q, w] = XY(x, y, z); return inn && c2 < 0.7 ? <g key={i} transform={`translate(${q} ${w}) rotate(${(1 - u) * (i % 2 ? 14 : -14)})`} opacity={sm(0.02 + i * 0.09, 0.06 + i * 0.09, c2)}>{node}</g> : null;};
    return (
      <g>
        {/* dalam */}
        <path d={quad([[-A, -A, HB], [A, -A, HB], [A, -A, 0], [-A, -A, 0]])} fill="#a9763c" /><path d={quad([[-A, -A, HB], [-A, A, HB], [-A, A, 0], [-A, -A, 0]])} fill="#936230" />
        <path d={flap(-1, 'x')} fill={an > 1.57 ? '#d9a868' : '#b8864a'} stroke="#8f6230" strokeWidth={2} /><path d={flap(-1, 'y')} fill={an > 1.57 ? '#e3b477' : '#c39052'} stroke="#8f6230" strokeWidth={2} />
        {drop(0, -50, -50, <g><path d="M-50 -90H50V40Q0 66 -50 40Z" fill="#f58a34" /><path d="M10 -90H50V40Q30 52 10 53Z" fill="#c9641a" /><ellipse cy={-90} rx={50} ry={20} fill="#ffb473" /><path d="M-54 -122H54V-90Q0 -66 -54 -90Z" fill="#eef4f6" /><ellipse cy={-122} rx={54} ry={21} fill="#fff" /><path d="M-50 -52Q0 -28 50 -52V10Q0 34 -50 10Z" fill="#fff" /><path d="M-9 -30h18v12h12v16h-12v12h-18v-12h-12v-16h12Z" fill="#2a86d1" /></g>)}
        {drop(1, 50, -46, <g transform="translate(-0 40)"><Box x={-46} y={-46} a={92} b={92} h={120} c={['#d6eafb', '#6fb3ea', '#3f86c9']} /><path d={quad([[-46, 46.5, 40], [46, 46.5, 40], [46, 46.5, 76], [-46, 46.5, 76]])} fill="#fff" /></g>)}
        {drop(2, -44, 52, <g transform="rotate(-24)"><rect x={-74} y={-46} width={148} height={92} rx={12} fill="#cfdbe3" /><rect x={-74} y={-50} width={148} height={90} rx={12} fill="#f1f6f9" />{Array.from({length: 8}, (_, i) => <g key={i}><ellipse cx={-51 + (i % 4) * 34} cy={-26 + Math.floor(i / 4) * 40} rx={13} ry={14} fill="#a9bcc8" /><ellipse cx={-51 + (i % 4) * 34} cy={-29 + Math.floor(i / 4) * 40} rx={12} ry={12} fill={i % 2 ? '#ff8fa8' : '#ffd166'} /></g>)}</g>)}
        {drop(3, 52, 50, <g><path d="M-26 -70V-96H26V-70C46 -60 50 -50 50 -30V40Q0 64 -50 40V-30C-50 -50 -46 -60 -26 -70Z" fill="#7a3b16" /><path d="M8 -70H26C46 -60 50 -50 50 -30V40Q30 52 8 53Z" fill="#5a270c" /><rect x={-30} y={-116} width={60} height={26} rx={6} fill="#fff" /><path d="M-50 -16Q0 8 50 -16V26Q0 50 -50 26Z" fill="#fff3da" /><path d="M0 -4C10 8 14 14 14 22A14 14 0 0 1 -14 22C-14 14 -10 8 0 -4Z" fill="#e2563f" transform="translate(0 -2) scale(0.8)" /></g>)}
        {/* dinding depan */}
        <path d={quad([[-A, A, 0], [A, A, 0], [A, A, HB], [-A, A, HB]])} fill={K[1]} /><path d={quad([[A, -A, 0], [A, A, 0], [A, A, HB], [A, -A, HB]])} fill={K[2]} />
        <path d={quad([[-94, A + 0.5, 56], [6, A + 0.5, 56], [6, A + 0.5, 132], [-94, A + 0.5, 132]])} fill="#fff" /><path d={quad([[-52, A + 1, 70], [-36, A + 1, 70], [-36, A + 1, 118], [-52, A + 1, 118]])} fill="#2a86d1" /><path d={quad([[-68, A + 1, 86], [-20, A + 1, 86], [-20, A + 1, 102], [-68, A + 1, 102]])} fill="#2a86d1" />
        {[0, 1].map((i) => <path key={i} d={`M${P(A + 0.5, 20 - i * 56, 60)}L${P(A + 0.5, 20 - i * 56, 116)}M${P(A + 0.5, 38 - i * 56, 96)}L${P(A + 0.5, 20 - i * 56, 118)}L${P(A + 0.5, 2 - i * 56, 96)}`} stroke="#7a5528" strokeWidth={7} fill="none" />)}
        <path d={flap(1, 'x')} fill={an > 1.57 ? '#c08c4e' : '#dcae70'} stroke="#8f6230" strokeWidth={2} /><path d={flap(1, 'y')} fill={an > 1.57 ? '#cb9757' : K[0]} stroke="#8f6230" strokeWidth={2} />
        {tape > 0 && <><path d={quad([[-A, -18, HB + 1], [-A + tape * A * 2, -18, HB + 1], [-A + tape * A * 2, 18, HB + 1], [-A, 18, HB + 1]])} fill="#6fb3ea" />{tape > 0.98 && <path d={quad([[A + 0.5, -18, HB], [A + 0.5, 18, HB], [A + 0.5, 18, HB - 50], [A + 0.5, -18, HB - 50]])} fill="#3f86c9" />}<path d={quad([[-A, 18, HB], [-A, -18, HB], [-A, -18, HB], [-A, 18, HB]])} fill="#6fb3ea" /></>}
      </g>
    );
  };
  const mv = sm(0.84, 1, c) * 620; // bergerak satu petak konveyor
  const slot = (k: number) => {const x = k * 620 + mv, cc = k === 0 ? c : k < 0 ? 0.0 : 0.83; return <g key={k} transform={`translate(${x * C} ${x * S})`}>{box(cc, k === 0)}</g>;};
  return (
    <AbsoluteFill style={{background: '#dbe9f6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinejoin="round">
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f1f8fd" /><stop offset="1" stopColor="#aecbe6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-200 + i * 280} 0L${-900 + i * 280} 1080`} stroke="#fff" strokeWidth={34} opacity={0.22} />)}
        <g transform="translate(760 560)">
          {/* konveyor */}
          <Box x={-1500} y={-190} z={-90} a={3200} b={380} h={60} c={['#5f7486', '#44576a', '#33434f']} /><path d={quad([[-1500, -160, -28], [1700, -160, -28], [1700, 160, -28], [-1500, 160, -28]])} fill="#3d4e5c" />
          {Array.from({length: 42}, (_, i) => {const x = -1500 + i * 77.5 + (mv % 77.5); return <path key={i} d={`M${P(x, -160, -27)}L${P(x, 160, -27)}`} stroke="#5f7486" strokeWidth={5} />;})}<path d={quad([[-1500, 160, -28], [1700, 160, -28], [1700, 190, -28], [-1500, 190, -28]])} fill="#ffb347" /><path d={quad([[-1500, -190, -28], [1700, -190, -28], [1700, -160, -28], [-1500, -160, -28]])} fill="#ffb347" />
          {/* lampu petunjuk */}
          {(() => {const [x, y] = XY(330, -240, -30); return <g><path d={`M${x} ${y}V${y - 470}`} stroke="#5f7486" strokeWidth={17} /><rect x={x - 26} y={y - 540} width={52} height={76} rx={12} fill="#33434f" /><circle cx={x} cy={y - 518} r={14} fill="#57e39a" opacity={c > 0.56 && c < 0.84 ? 1 : 0.3} /><circle cx={x} cy={y - 484} r={14} fill="#ffb347" opacity={c < 0.56 ? 1 : 0.3} /></g>;})()}
          <g transform="translate(0 28)"><path d={quad([[-1500 + 0, 0, 0], [-1500, 0, 0], [-1500, 0, 0], [-1500, 0, 0]])} fill="none" />{[-2, -1, 0, 1].map(slot)}</g>
        </g>
        {[0, 1, 2].map((i) => <circle key={i} cx={1500 + i * 130} cy={200 + i * 50 + wave(t, 1, i * 0.3) * 16} r={46 - i * 9} fill="#fff" opacity={0.4} />)}
      </svg>
    </AbsoluteFill>
  );
};
