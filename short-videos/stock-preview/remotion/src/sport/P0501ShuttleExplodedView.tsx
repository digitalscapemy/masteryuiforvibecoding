import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {hold, rgba, camera, Cv, Grain, Svg, RG, render3, lathe, shuttleMesh, xf, V3, Face} from './bm';

const cam = camera([2.4, -6.2, 2.5], [0.95, 0, 1.15], 40);
export const P0501ShuttleExplodedView: React.FC = () => {
  const t = useT(), e = hold(t, 0.06, 0.34, 0.62, 0.9), sp = t * TAU;
  const draw = (c: CanvasRenderingContext2D) => {
    const M0 = xf([-0.1, 0, 1.0 + 0.3 * e + 0.05 * wave(t, 1)], 0.0195, 0, 1.15, 0);
    const split = (v: V3): V3 => { const r = Math.hypot(v[1], v[2]); if (v[0] >= -0.01) return M0([v[0] + e * 34, v[1], v[2]]); return M0([v[0], v[1], v[2]]); };
    const all = shuttleMesh((v) => v, sp);
    const f: Face[] = all.map((q, i) => {
      if (i < 16 * 9) { const k = Math.floor(i / 9), th = sp + (k / 16) * TAU, o = e * 19; return {...q, p: q.p.map((v) => M0([v[0] - e * 12, v[1] + Math.cos(th) * o, v[2] + Math.sin(th) * o]))}; }
      if (i < 16 * 9 + 64) { const a = i < 16 * 9 + 32 ? 1 : -1; return {...q, p: q.p.map((v) => M0([v[0] + e * (a > 0 ? 24 : 12), v[1] * (1 + e * 0.25), v[2] * (1 + e * 0.25)]))}; }
      const band = i >= 16 * 9 + 64 + 36 && i < 16 * 9 + 64 + 72;
      return {...q, p: q.p.map((v) => (band ? M0([v[0] + e * 31, v[1] * (1 + 0.02), v[2] * 1.02]) : split(v)))};
    });
    const base = lathe([[0, 0.02], [1.5, 0.02], [1.55, -0.02], [1.55, -0.16], [1.7, -0.2], [1.7, -0.3]], (j) => (j < 1 ? '#f5f7f4' : j < 3 ? '#1f9d63' : '#e4ebe6'), 72, 0);
    render3(c, cam, base, {amb: 0.72, sky: '#3d6b58', light: [-0.3, -0.5, 1]});
    const s = cam.p([-0.1, 0, 0.03]); c.save(); c.translate(s[0], s[1]); c.scale(1, 0.34); const g = c.createRadialGradient(0, 0, 10, 0, 0, 330 + e * 130); g.addColorStop(0, 'rgba(10,50,34,.42)'); g.addColorStop(1, 'rgba(10,50,34,0)'); c.fillStyle = g; c.fillRect(-600, -600, 1200, 1200); c.restore();
    render3(c, cam, f, {amb: 0.62, sky: '#4c6b7c', light: [-0.5, -0.7, 0.9]});
  };
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg,#dff0e6,#a9d3bd 60%,#7fb89c)'}}>
      <Svg><defs><RG id="g" s={[[0, '#fff', 0.9], [1, '#fff', 0]]} /></defs><ellipse cx={760} cy={430} rx={760} ry={520} fill="url(#g)" /></Svg>
      <Cv draw={draw} /><Grain a={0.05} />
    </AbsoluteFill>
  );
};
