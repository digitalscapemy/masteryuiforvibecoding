import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Parallax: lembu Fjäll putih bertompok berjalan di belakang batang birch musim luruh. */
const MK = R(4, 24, (r) => [r() * 2 - 1, r(), 0.3 + r() * 0.7, r()]);
const LV = R(8, 60, (r) => [r(), r(), r(), 1 + Math.floor(r() * 2)]);
const SPK = R(9, 90, (r) => [-280 + r() * 540, -330 + r() * 200, 2 + r() * 8]);
export const G0019FjallBirch: React.FC = () => {
  const t = useT(), k = 4, S = 130, tr = (S / 0.62) * k;
  const trees = (sp: number, n: number, w: number, y: number, c1: string, c2: string, sd: number) => { const D = tr * sp, P = D / Math.max(1, Math.round(D / 1100)), per = R(sd, n, (r, i) => [((i + 0.2 + r() * 0.5) / n) * P, 0.75 + r() * 0.5, r()]); return <g transform={`translate(${-((t * D) % P)} 0)`}>{Array.from({length: Math.ceil(W / P) + 2}, (_, m) => per.map(([x, s, q], i) => <g key={m + '-' + i} transform={`translate(${x + m * P} 0)`}><path d={`M${-w * s} ${y}C${-w * s * 0.8} ${y * 0.6} ${-w * s * 0.9} ${y * 0.3} ${-w * s * 0.7} -20H${w * s * 0.7}C${w * s * 0.9} ${y * 0.3} ${w * s * 0.8} ${y * 0.6} ${w * s} ${y}Z`} fill={c1} /><path d={`M${w * s * 0.25} ${y}V-20H${w * s * 0.7}C${w * s * 0.9} ${y * 0.3} ${w * s * 0.8} ${y * 0.6} ${w * s} ${y}Z`} fill={c2} opacity={0.35} />{MK.slice(0, w > 30 ? 24 : 12).map(([a, b, l, z], j) => <path key={j} d={`M${a > 0 ? w * s * 0.8 : -w * s * 0.8} ${b * y}q${-Math.sign(a) * w * s * l * 0.6} ${-w * 0.14} ${-Math.sign(a) * w * s * l} ${w * 0.04}q${Math.sign(a) * w * s * l * 0.5} ${w * 0.2} ${Math.sign(a) * w * s * l} ${w * 0.14}Z`} fill="#3b3430" opacity={0.85} transform={`translate(0 ${q * 60})`} />)}</g>))}</g>; };
  const leg = (X: number, p: number, hind: boolean, f: boolean) => { const [dx, dy] = gait(t * k + p, S, 42), fx = X + dx, fy = dy - 6, [kx, ky] = ik(X, -170, fx, fy - 44, 78, 70, hind ? 1 : -1); return <g key={X}><path d={tube([X, -170, kx, ky, fx, fy - 40, fx + 2, fy], hind ? [50, 25, 15, 16] : [38, 23, 15, 16])} fill={f ? '#cfc9c0' : '#f7f4ee'} /><path d={`M${fx - 17} ${fy + 10}l4 -20h28l8 20Z`} fill="#3a322e" /></g>; };
  const b = wave(t, k * 2) * 4;
  return (
    <AbsoluteFill style={{background: '#f6dd8f'}}><Svg>
      <defs>{lg('s', [[0, '#f9e9b8'], [0.6, '#f3c860'], [1, '#dd9a3a']])}{rg('sn', [[0, '#fff8dc', 1], [0.4, '#fff3c4', 0.6], [1, '#fff3c4', 0]])}</defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={560} cy={360} r={460} fill="url(#sn)" />
      {trees(0.5, 4, 11, 800, '#f0d694', '#c98f3a', 2)}{trees(0.9, 3, 20, 850, '#f4e6c0', '#b98a48', 3)}
      <path d="M0 800C400 770 900 830 1920 790V1100H0Z" fill="#c9852f" /><path d="M0 860C500 830 1100 880 1920 850V1100H0Z" fill="#a8641f" />
      <g transform="translate(1000 955) scale(1.28)"><ellipse cy={6} rx={320} ry={18} fill="#5f3410" opacity={0.35} />{leg(150, 0.25, false, true)}{leg(-210, 0, true, true)}
        <g transform={`translate(0 ${b})`}><path d={tube([-286, -310, -326, -230, -320 + wave(t, 2) * 24, -130, -330 + wave(t, 2, -0.1) * 44, -50], [15, 9, 8, 20])} fill="#f7f4ee" /><path d={sm([-284, -326, -170, -346, -20, -336, 110, -360, 220, -364, 262, -280, 220, -170, 100, -116, -80, -106, -220, -124, -300, -210])} fill="#f7f4ee" /><path d={sm([-260, -150, -80, -116, 100, -124, 210, -176, 100, -160, -80, -150, -220, -170])} fill="#cfc4b4" />
          {SPK.map(([x, y, r], i) => { const side = x < 190 && y > -250 && y < -170; if (x > 190) return null; return side || r < 5 ? <ellipse key={i} cx={x} cy={y} rx={r * 1.3} ry={r} fill="#2c2724" /> : null; })}<path d={sm([-240, -270, -120, -290, 20, -270, 150, -280, 200, -230, 120, -180, -40, -170, -190, -180])} fill="#2c2724" opacity={0.92} /><path d={sm([-90, -110, -30, -100, -36, -66, -76, -64])} fill="#eeb5a6" />
          <g transform={`rotate(${wave(t, k, 0.2) * 3} 220 -330)`}><path d={sm([190, -370, 260, -420, 316, -414, 356, -350, 392, -284, 396, -254, 364, -236, 316, -252, 262, -286, 210, -270])} fill="#f7f4ee" /><path d={sm([360, -296, 392, -282, 398, -254, 366, -238, 342, -262])} fill="#3a322e" /><path d={sm([270, -404, 220, -424 + wave(t, 5) * 8, 174, -410, 190, -380, 262, -376])} fill="#2c2724" /><circle cx={322} cy={-352} r={11} fill="#1b1512" /><circle cx={326} cy={-356} r={3.5} fill="#fff" />{[[300, -390], [340, -320], [290, -330], [250, -350], [316, -296]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + (i % 3) * 2} fill="#2c2724" />)}<path d="M206 -290Q250 -240 296 -262" stroke="#8a3a1c" strokeWidth={12} fill="none" /><g transform={`rotate(${wave(t, 8) * 14} 250 -246)`}><path d="M234 -248H268L278 -204H224Z" fill="#c9952f" stroke="#7a5210" strokeWidth={3} /></g></g></g>
        {leg(180, 0.75, false, false)}{leg(-236, 0.5, true, false)}</g>
      <path d="M0 960C500 930 1200 990 1920 950V1100H0Z" fill="#7c4414" />{trees(1.6, 2, 52, 1090, '#fbf6ea', '#9a8468', 7)}
      {LV.map(([x, p, q, n], i) => { const u = (t * n + p) % 1, X = ((x - t * (1) + 2) % 1) * 2200 - 140; return <path key={i} transform={`translate(${X + wave(t, 2, q) * 40} ${u * 1160 - 40}) rotate(${q * 360 + wave(t, n, q) * 90}) scale(${0.6 + q * 0.8})`} d="M0 -18C12 -10 14 4 0 18C-14 4 -12 -10 0 -18Z" fill={['#f7c22f', '#e8871e', '#fff0a8'][i % 3]} />; })}
    </Svg></AbsoluteFill>
  );
};
