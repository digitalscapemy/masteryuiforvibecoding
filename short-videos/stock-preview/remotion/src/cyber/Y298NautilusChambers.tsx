import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Risograph: nautilus berpetak; data disimpan dalam petak bersekat yang menyala bergilir dari dalam ke luar. */
const X = 1235, Y = 500, B = 0.176, A0 = 15.5, T1 = 18.6; // lingkaran log
const sp = (th: number): [number, number] => { const r = A0 * Math.exp(B * th); return [Math.cos(-th + 0.45) * r, Math.sin(-th + 0.45) * r]; };
const inner = (th: number): [number, number] => sp(Math.max(0, th - TAU));
const N = 30, TH0 = 5.6, CH = Array.from({length: N}, (_, i) => { const a = TH0 + ((T1 - 2.5 - TH0) * i) / N, b = TH0 + ((T1 - 2.5 - TH0) * (i + 1)) / N; return {a, b}; });
const poly = (c: {a: number; b: number}) => { const o: string[] = [], M = 7; for (let k = 0; k <= M; k++) o.push(sp(c.a + ((c.b - c.a) * k) / M).map((v) => v.toFixed(1)).join(' ')); const [ox, oy] = sp(c.b), [ix, iy] = inner(c.b), mx = (ox + ix) / 2, my = (oy + iy) / 2, d = 0.2; const q = [mx - (oy - iy) * d, my + (ox - ix) * d]; const s = `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${ix.toFixed(1)} ${iy.toFixed(1)}`; const n: string[] = []; for (let k = M; k >= 0; k--) n.push(inner(c.a + ((c.b - c.a) * k) / M).map((v) => v.toFixed(1)).join(' ')); const [ax, ay] = sp(c.a), [jx, jy] = inner(c.a), q2 = [(ax + jx) / 2 - (ay - jy) * d, (ay + jy) / 2 + (ax - jx) * d]; return `M${o.join('L')}${s}L${n.join('L')}Q${q2[0].toFixed(1)} ${q2[1].toFixed(1)} ${ax.toFixed(1)} ${ay.toFixed(1)}Z`; };
const PD = CH.map(poly);
const line = (a: number, b: number) => 'M' + Array.from({length: 150}, (_, i) => sp(a + ((b - a) * i) / 149).map((v) => v.toFixed(1)).join(' ')).join('L');
const BODY = (() => { const a = T1 - 2.5, o = Array.from({length: 40}, (_, i) => sp(a + (2.5 * i) / 39)), n = Array.from({length: 40}, (_, i) => inner(T1 - (2.5 * i) / 39)); return 'M' + [...o, ...n].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'; })();
const SHELL = line(0, T1) + 'L' + Array.from({length: 60}, (_, i) => inner(T1 - (TAU * i) / 59).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';

export const Y298NautilusChambers: React.FC = () => {
  const t = (useT() + 0.3) % 1, CO = '#ff5f57', TE = '#0f7f86', bob = 12 * wave(t, 1), rot = 2.4 * wave(t, 1, 0.25), [mx, my] = sp(T1), [nx, ny] = inner(T1), hx = (mx + nx) / 2, hy = (my + ny) / 2, ang = (Math.atan2(my - ny, mx - nx) * 180) / Math.PI + 180;
  return (
    <AbsoluteFill style={{background: '#f7efe0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="d1" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="8" cy="8" r="3.6" fill={CO} /></pattern><pattern id="d2" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx="6.5" cy="6.5" r="3.4" fill={TE} /></pattern><pattern id="d3" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><circle cx="13" cy="13" r="3" fill={TE} /></pattern><pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 6H12" stroke={TE} strokeWidth="3.4" /></pattern></defs>
        <rect width={W} height={H} fill="#f7efe0" />
        <path d={'M0 1080V' + 860 + Array.from({length: 97}, (_, i) => `L${i * 20} ${(860 + 22 * Math.sin((i / 96) * TAU * 3 + TAU * t) + 10 * Math.sin((i / 96) * TAU * 7 - TAU * t)).toFixed(1)}`).join('') + 'V1080Z'} fill="#9fd3cd" /><path d={'M0 1080V' + 950 + Array.from({length: 97}, (_, i) => `L${i * 20} ${(950 + 20 * Math.sin((i / 96) * TAU * 4 - TAU * t + 1) + 8 * Math.sin((i / 96) * TAU * 9 + TAU * t)).toFixed(1)}`).join('') + 'V1080Z'} fill="url(#d2)" />
        <circle cx={X - 30} cy={Y - 20} r={470} fill="#ffd9c4" /><circle cx={X - 18} cy={Y - 10} r={470} fill="url(#d3)" opacity={0.35} />
        {/* tumbuhan laut */}
        {[[120, 1], [210, 0.7], [1800, 1.1], [1700, 0.7]].map(([x, s], i) => <g key={i} transform={`translate(${x} 1090) scale(${s})`}>{[0, 1, 2].map((k) => { const w = 26 * wave(t, 1, i * 0.2 + k * 0.12); return <path key={k} d={`M${k * 34 - 34} 0C${k * 34 - 70 + w} -90 ${k * 34 + w} -160 ${k * 34 - 34 + w * 1.6} ${-250 - k * 40}`} stroke={k % 2 ? CO : TE} strokeWidth={17} strokeLinecap="round" fill="none" />; })}</g>)}
        {Array.from({length: 15}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.17) % 1; return <circle key={i} cx={90 + ((i * 337) % 1760) + 14 * wave(t, 2, i * 0.3)} cy={1100 - 1150 * u} r={7 + (i % 4) * 5} fill="none" stroke={i % 3 ? TE : CO} strokeWidth={4} opacity={0.6 * Math.sin(Math.PI * u)} />; })}
        <g transform={`translate(${X} ${Y + bob}) rotate(${rot}) scale(1.3)`}>
          {/* tentakel & kepala */}
          <g transform={`translate(${hx} ${hy}) rotate(${ang})`}>{Array.from({length: 9}, (_, i) => { const x = -84 + i * 21, w = 26 * wave(t, 2, i * 0.13), L = 120 + (i % 3) * 34; return <path key={i} d={`M${x} 0C${x + w * 0.4} ${L * 0.4} ${x * 1.3 - w} ${L * 0.7} ${x * 1.5 + w} ${L}`} stroke={i % 2 ? CO : '#e2443f'} strokeWidth={19} strokeLinecap="round" fill="none" />; })}<ellipse cx={0} cy={6} rx={112} ry={50} fill={CO} /><ellipse cx={0} cy={6} rx={112} ry={50} fill="url(#ln)" opacity={0.35} /></g>
          <path d={SHELL} fill={TE} transform="translate(-9 -8)" opacity={0.85} /><path d={SHELL} fill="#fff8ec" />
          <path d={BODY} fill="#ffb59c" /><path d={BODY} fill="url(#d1)" />
          {CH.map((c, i) => { const u = ((i / N - t * 2) % 1 + 1) % 1, k = Math.exp(-((Math.min(u, 1 - u) / 0.11) ** 2)); return <g key={i}><path d={PD[i]} fill="#cfeae3" /><path d={PD[i]} fill={i % 2 ? '#8fd0c8' : '#b7dfd8'} opacity={1 - k} /><path d={PD[i]} fill={CO} opacity={k} /><path d={PD[i]} fill="none" stroke={TE} strokeWidth={Math.min(8, 2 + i * 0.22)} strokeLinejoin="round" />{i > 12 ? (() => { const m = (c.a + c.b) / 2, [ax, ay] = sp(m), [bx, by] = inner(m), s = Math.hypot(ax - bx, ay - by) / 150; return <g transform={`translate(${ax * 0.52 + bx * 0.48} ${ay * 0.52 + by * 0.48}) scale(${(s * 0.72).toFixed(3)})`} fill={k > 0.4 ? '#fff8ec' : TE}>{[-1, 0, 1].map((q) => <path key={q} d={`M-24 ${q * 17 - 6}a24 7 0 0 1 48 0v7a24 7 0 0 1 -48 0z`} />)}</g>; })() : null}</g>; })}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = T1 - 0.25 - i * 0.4; const [p, q] = sp(a), [r, s] = inner(a), k = 0.42; return <path key={i} d={`M${p} ${q}Q${p + (r - p) * 0.25 + (q - s) * 0.09} ${q + (s - q) * 0.25 - (p - r) * 0.09} ${p + (r - p) * k} ${q + (s - q) * k}`} stroke={TE} strokeWidth={17 - i} strokeLinecap="round" fill="none" />; })}
          <path d={line(3, T1)} stroke={TE} strokeWidth={12} fill="none" strokeLinecap="round" /><path d={line(12, T1)} stroke={CO} strokeWidth={4} fill="none" transform="translate(7 6)" opacity={0.7} />
        </g>
        {Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 617.3) % 1920} cy={(i * 389.7) % 1080} r={1.5 + (i % 3)} fill={i % 2 ? TE : CO} opacity={0.2} />)}
      </svg>
    </AbsoluteFill>
  );
};
