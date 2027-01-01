import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, mix, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(601), DU = seq(70, () => [r() * W, r(), r(), 1 + Math.floor(r() * 2)]);
/** Pingat penamat berukir laluan berliku, berputar penuh. */
export const P0701FinisherMedalSpin: React.FC = () => {
  const t = useT(), cx = 1260, cy = 610, R = 250, a = TAU * t, c = Math.cos(a), s = Math.sin(a), T = 26, front = c >= 0, k = Math.max(0.012, Math.abs(c)), gl = 0.5 + 0.5 * Math.sin(a * 2 + 0.6), ox = s * T;
  const P = (x: number, y: number) => [x * k * (front ? 1 : -1), y];
  const rim = seq(36, (i) => { const q0 = (i / 36) * TAU, q1 = ((i + 1.05) / 36) * TAU, li = 0.5 + 0.5 * Math.sin(q0 * 2 + 0.7); const A = [Math.cos(q0) * R * k, Math.sin(q0) * R], B = [Math.cos(q1) * R * k, Math.sin(q1) * R]; return <path key={i} d={pl([[A[0] - ox, A[1]], [B[0] - ox, B[1]], [B[0] + ox, B[1]], [A[0] + ox, A[1]]])} fill={mix('#6d430c', '#ffe08a', li)} />; });
  const fx = front ? ox : -ox, sgn = ox * (front ? 1 : -1) >= 0 ? 1 : -1; void sgn;
  const rb = (d: number) => seq(16, (i) => { const u = i / 16, v = (i + 1.06) / 16, w = 52, X = (q: number) => cx + d * (18 + q * 120) + 9 * Math.sin(TAU * (t * 1 + q * 0.6)) * q, Y = (q: number) => 300 - q * 340, sh = 0.5 + 0.5 * Math.sin(u * 7 + d + TAU * t); return <g key={`${d}${i}`}><path d={pl([[X(u) - w, Y(u)], [X(u) + w, Y(u)], [X(v) + w, Y(v)], [X(v) - w, Y(v)]])} fill={mix('#123a8c', '#3f86ea', sh)} /><path d={pl([[X(u) - 15, Y(u)], [X(u) + 15, Y(u)], [X(v) + 15, Y(v)], [X(v) - 15, Y(v)]])} fill={mix('#c9d3e6', '#ffffff', sh)} /></g>; });
  return (
    <Sv bg="#060a16">
      <defs><G id="b" r a={[0.65, 0.5, 0.7]} s={[[0, '#1d3a78'], [0.5, '#0c1736'], [1, '#04060f']]} /><G id="g" a={[0, 0, 1, 1]} s={[[0, '#fff2ba'], [0.3, '#e9b544'], [0.55, '#b67a1b'], [0.8, '#f4cf6b'], [1, '#8a560f']]} /><G id="g2" a={[0, 0, 1, 1]} s={[[0, '#a86a14'], [0.5, '#f0c35a'], [1, '#ffeeb0']]} /><G id="gl" r s={[[0, '#ffe39a', 0.55], [1, '#ffe39a', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={cx} cy={cy} r={520} fill="url(#gl)" opacity={0.45 + 0.35 * gl} />
      {seq(16, (i) => { const q = (i / 16) * TAU + a / 16; return <path key={i} d={pl([[cx, cy], [cx + Math.cos(q) * 1400, cy + Math.sin(q) * 1400], [cx + Math.cos(q + 0.1) * 1400, cy + Math.sin(q + 0.1) * 1400]])} fill="#8fb4ff" opacity={0.035} />; })}
      {rb(-1)}{rb(1)}<path d={`M${cx - 66} 292H${cx + 66}L${cx + 30} 352H${cx - 30}Z`} fill="#1d4fae" /><path d={`M${cx - 66} 292H${cx + 66}L${cx + 60} 302H${cx - 60}Z`} fill="#6fa6f7" />
      <g transform={`translate(${cx} ${cy})`}>
        <ellipse cy={-R - 14} rx={Math.max(9, 30 * k)} ry={30} fill="none" stroke="url(#g)" strokeWidth={13} />
        {rim}
        <g transform={`translate(${fx} 0)`}>
          <ellipse rx={R * k} ry={R} fill="url(#g)" /><ellipse rx={R * 0.9 * k} ry={R * 0.9} fill="url(#g2)" /><ellipse rx={R * 0.86 * k} ry={R * 0.86} fill="#c98a24" />
          {seq(40, (i) => { const q = (i / 40) * TAU, A = P(Math.cos(q) * R * 0.955, Math.sin(q) * R * 0.955); return <ellipse key={i} cx={A[0]} cy={A[1]} rx={4.5 * k} ry={4.5} fill="#fff1b8" opacity={0.9} />; })}
          {front ? <g>{/* gunung + jalan */}<path d={pl([P(-190, 60), P(-110, -60), P(-60, 0), P(20, -130), P(90, -20), P(130, -70), P(195, 50)])} fill="#f3cc68" /><path d={pl([P(20, -130), P(90, -20), P(40, -30), P(30, -70), P(10, -40), P(-16, -66)])} fill="#fff3c2" /><path d={pl([P(-204, 60), P(204, 50), P(150, 150), P(0, 212), P(-150, 150)])} fill="#a86c17" />
            <path d={pl([...seq(20, (i) => { const u = i / 19, w = 6 + 62 * u * u; return P(20 + 74 * Math.sin(u * 5.2) * (0.4 + u * 0.5) - w, 52 + u * 150); }), ...seq(20, (i) => { const u = 1 - i / 19, w = 6 + 62 * u * u; return P(20 + 74 * Math.sin(u * 5.2) * (0.4 + u * 0.5) + w, 52 + u * 150); })])} fill="#fbe08f" />
            {seq(6, (i) => { const u = 0.12 + i * 0.16, w = 3 + 6 * u, x = 20 + 74 * Math.sin(u * 5.2) * (0.4 + u * 0.5); return <path key={i} d={pl([P(x - w, 52 + u * 150), P(x + w, 52 + u * 150), P(x + w, 64 + u * 156), P(x - w, 64 + u * 156)])} fill="#a86c17" />; })}{seq(9, (i) => { const q = Math.PI + (i / 8) * Math.PI, A = P(-90 + Math.cos(q) * 44, -96 + Math.sin(q) * 44), B = P(-90 + Math.cos(q) * 62, -96 + Math.sin(q) * 62); return <path key={i} d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`} stroke="#fff3c2" strokeWidth={6} />; })}<ellipse cx={P(-90, -96)[0]} cy={-96} rx={30 * k} ry={30} fill="#fff3c2" /></g>
            : <g>{[-1, 1].map((d) => seq(9, (i) => { const q = Math.PI / 2 - d * (0.3 + i * 0.29), A = P(Math.cos(q) * 158, Math.sin(q) * 158); return <ellipse key={`${d}${i}`} cx={A[0]} cy={A[1]} rx={15 * k} ry={32} fill={i % 2 ? '#fbe08f' : '#f3cc68'} transform={`rotate(${((q * 180) / Math.PI - d * 30) * k} ${A[0]} ${A[1]})`} />; }))}<path d={pl(seq(10, (i) => { const q = (i / 10) * TAU - Math.PI / 2, d = i % 2 ? 44 : 104; return P(Math.cos(q) * d, Math.sin(q) * d); }))} fill="#fff3c2" /></g>}
          <ellipse rx={R * k} ry={R} fill="#fff" opacity={0.5 * Math.exp(-(((fr(t * 2 + 0.1) - 0.5) / 0.09) ** 2))} />
        </g>
      </g>
      {DU.map(([x, p, z, q], i) => { const u = fr(p + t * q); return <circle key={i} cx={x + 30 * wave(t, 1, z)} cy={H - u * H} r={1 + z * 3} fill="#ffe6a6" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
    </Sv>
  );
};
