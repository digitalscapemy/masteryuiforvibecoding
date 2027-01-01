import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, mix, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(631), SN = seq(130, () => [r() * W, r(), 1.5 + r() * 4.5, 1 + Math.floor(r() * 3), r()]);
const FC = (() => { const q = mulberry32(44); return [0, 1, 2].map(() => seq(16, () => [q(), q(), q(), q()])); })();
/** Podium ukiran ais; cahaya ungu dan biru membias di dalam. */
export const P0709IcePodium: React.FC = () => {
  const t = useT(), BL = [{x: 660, w: 250, h: 270, c: 1}, {x: 910, w: 270, h: 400, c: 0}, {x: 1180, w: 250, h: 190, c: 2}], y0 = 880, d = 56;
  return (
    <Sv>
      <defs><G id="b" s={[[0, '#0b0f3a'], [0.5, '#33348f'], [0.8, '#8f6fd6'], [1, '#c9b8f0']]} /><G id="fl" s={[[0, '#dcd6fa'], [1, '#8fa4e0']]} /><G id="ic" a={[0, 0, 1, 1]} s={[[0, '#e9fbff', 0.9], [0.35, '#8fd4f7', 0.62], [0.7, '#6b8ff0', 0.6], [1, '#c9ecff', 0.85]]} /><G id="sd" a={[0, 0, 1, 0]} s={[[0, '#5f86e8', 0.8], [1, '#a9d6fb', 0.75]]} /><G id="g1" r s={[[0, '#ff8af0', 0.75], [1, '#ff8af0', 0]]} /><G id="g2" r s={[[0, '#5ff2ff', 0.8], [1, '#5ff2ff', 0]]} /><G id="bm" s={[[0, '#fff', 0.4], [1, '#fff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(5, (i) => { const x = 200 + i * 380, a = 90 * wave(t, 1, i * 0.2); return <path key={i} d={pl([[x - 12, -10], [x + 12, -10], [x + 190 + a, 860], [x - 190 + a, 860]])} fill="url(#bm)" opacity={0.5} />; })}
      {/* pokok ais latar */}
      {seq(16, (i) => { const x = i * 128, h = 150 + 120 * fr(i * 0.618), y = 800; return <g key={i} opacity={0.55}>{[0, 1, 2].map((k) => <path key={k} d={`M${x - h * (0.34 - k * 0.08)} ${y - k * h * 0.28}L${x} ${y - h * 0.5 - k * h * 0.26}L${x + h * (0.34 - k * 0.08)} ${y - k * h * 0.28}Z`} fill={k % 2 ? '#8f9df0' : '#7484e0'} />)}</g>; })}
      <path d="M-20 800C500 770 1400 770 1940 800V1100H-20Z" fill="url(#fl)" /><ellipse cx={1045} cy={910} rx={720} ry={110} fill="#fff" opacity={0.35} />
      {/* pantulan */}
      {BL.map((b, i) => <path key={i} d={pl([[b.x, y0], [b.x + b.w, y0], [b.x + b.w, y0 + b.h * 0.45], [b.x, y0 + b.h * 0.45]])} fill="url(#ic)" opacity={0.22} />)}
      {[0, 2, 1].map((i) => { const b = BL[i], top = y0 - b.h; return (
        <g key={i}>
          <path d={pl([[b.x + b.w, top], [b.x + b.w + d, top - d * 0.7], [b.x + b.w + d, y0 - d * 0.7], [b.x + b.w, y0]])} fill="url(#sd)" />
          <rect x={b.x} y={top} width={b.w} height={b.h} fill="url(#ic)" />
          <clipPath id={`k${i}`}><rect x={b.x} y={top} width={b.w} height={b.h} /></clipPath>
          <g clipPath={`url(#k${i})`}>
            <circle cx={b.x + b.w / 2 + 90 * wave(t, 1, i * 0.3)} cy={top + b.h * 0.6 + 50 * wave(t, 1, i * 0.3 + 0.25)} r={190} fill="url(#g1)" /><circle cx={b.x + b.w / 2 - 90 * wave(t, 1, i * 0.3 + 0.1)} cy={top + b.h * 0.3 - 40 * wave(t, 1, i * 0.3)} r={180} fill="url(#g2)" />
            {FC[i].map(([x, y, a, s], j) => { const X = b.x + x * b.w, Y = top + y * b.h, q = 40 + s * 90, an = a * TAU, sh = 0.5 + 0.5 * wave(t, 2, a + j * 0.07); return <path key={j} d={pl([[X, Y], [X + Math.cos(an) * q, Y + Math.sin(an) * q], [X + Math.cos(an + 1.1) * q * 0.8, Y + Math.sin(an + 1.1) * q * 0.8]])} fill={mix('#ffffff', '#8fe6ff', s)} opacity={0.1 + 0.3 * sh} />; })}
            <path d={pl([[b.x + 24, top], [b.x + 64, top], [b.x + 20, y0], [b.x - 30, y0]])} fill="#fff" opacity={0.35} />
          </g>
          <path d={pl([[b.x, top], [b.x + b.w, top], [b.x + b.w + d, top - d * 0.7], [b.x + d, top - d * 0.7]])} fill="#f2fdff" opacity={0.95} /><rect x={b.x} y={top} width={b.w} height={b.h} fill="none" stroke="#fff" strokeWidth={4} opacity={0.8} /><path d={pl([[b.x, top], [b.x + d, top - d * 0.7], [b.x + b.w + d, top - d * 0.7], [b.x + b.w, top]])} fill="none" stroke="#fff" strokeWidth={4} />
          {/* ukiran kristal: 1/2/3 cabang cincin */}
          <g transform={`translate(${b.x + b.w / 2} ${top + 86})`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.95}>{seq(6, (k) => <g key={k} transform={`rotate(${k * 60})`}><path d="M0 0V-52" />{seq([2, 1, 3][i], (q) => <path key={q} d={`M0 ${-18 - q * 13}l-11 -11M0 ${-18 - q * 13}l11 -11`} strokeWidth={5} />)}</g>)}</g>
          {/* ais tirus */}
          {seq(8, (j) => { const x = b.x + 16 + j * (b.w / 8), h = 20 + 44 * fr(j * 0.618 + i * 0.37); return <path key={j} d={`M${x - 9} ${top + 2}h18L${x} ${top + h}Z`} fill="#f2fdff" opacity={0.9} />; })}
        </g>); })}
      <path d="M560 884C620 862 690 872 740 884S900 866 980 882S1200 864 1300 880S1440 866 1500 890C1400 920 660 922 560 884Z" fill="#fff" />
      {seq(7, (i) => { const k = Math.max(0, wave(t, 2, i * 0.17)) ** 6, [x, y] = [[700, 640], [940, 500], [1200, 520], [1290, 730], [1060, 620], [780, 800], [1400, 700]][i], s = 40 * k; return <path key={i} d={`M${x} ${y - s}L${x + s * 0.13} ${y - s * 0.13}L${x + s} ${y}L${x + s * 0.13} ${y + s * 0.13}L${x} ${y + s}L${x - s * 0.13} ${y + s * 0.13}L${x - s} ${y}L${x - s * 0.13} ${y - s * 0.13}Z`} fill="#fff" />; })}
      {SN.map(([x, p, s, k, q], i) => { const u = fr(p + t * k); return <circle key={i} cx={x + 40 * Math.sin(TAU * (u * 2 + q))} cy={u * 1120 - 20} r={s} fill="#fff" opacity={0.75} />; })}
    </Sv>
  );
};
