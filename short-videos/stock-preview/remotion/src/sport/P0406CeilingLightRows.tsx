import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W} from '../lib';
import {mod, mix, rgba, camera, d3, linesD, floorD, netD, Cv, glow, vig, vgrad, fillP, strokeP, V3} from './bm';

const cam = camera([-15, -1.7, 2.1], [0, 0.2, 3.1], 58);
export const P0406CeilingLightRows: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#1c2733'], [0.5, '#2a3947'], [1, '#131b24']]); c.fillRect(0, 0, W, H);
    const X0 = -16, X1 = 14, Z = 7.5;
    const wall = (y: number, a: string, b: string) => { for (let i = 0; i < 15; i++) { const x = X1 - (i + 1) * 2; fillP(c, d3(cam, [[x, y, 0], [x + 2, y, 0], [x + 2, y, Z], [x, y, Z]]), i % 2 ? a : b); } };
    fillP(c, d3(cam, [[X0, -7, Z], [X1, -7, Z], [X1, 7, Z], [X0, 7, Z]]), '#1a242f'); wall(7, '#334553', '#2c3c49'); wall(-7, '#2e3f4d', '#283744');
    fillP(c, d3(cam, [[X1, -7, 0], [X1, 7, 0], [X1, 7, Z], [X1, -7, Z]]), '#3c5160'); fillP(c, d3(cam, [[X1, -7, 0], [X1, 7, 0], [X1, 7, 1.2], [X1, -7, 1.2]]), '#25577a');
    fillP(c, d3(cam, [[X0, -7, 0], [X1, -7, 0], [X1, 7, 0], [X0, 7, 0]]), '#5d4c3b'); fillP(c, floorD(cam, 1), '#23688f');
    const lit = (i: number) => Math.exp(-(((mod(t * 2 - i / 10 + 0.5) - 0.5) / 0.2) ** 2));
    for (let i = 9; i >= 0; i--) { const x = X1 - 1.2 - (9 - i) * 2.9 + 0.01, L = 0.22 + 0.78 * lit(i);
      for (const y of [-4.6, 0, 4.6]) { const f = cam.p([x, y, 0]); if (f[2] > 0.8) glow(c, f[0], f[1], cam.px([x, y, 0]) * 3.1, '#cfeaff', 0.34 * L, 0.22);
        const q: V3[] = [[x - 0.45, y - 1.5, Z - 0.35], [x + 0.45, y - 1.5, Z - 0.35], [x + 0.45, y + 1.5, Z - 0.35], [x - 0.45, y + 1.5, Z - 0.35]], m = cam.p([x, y, Z - 0.35]); if (m[2] < 0.4) continue;
        glow(c, m[0], m[1], cam.px([x, y, Z]) * 2.6, '#d5efff', 0.55 * L, 0.5); fillP(c, d3(cam, q), mix('#54697a', '#ffffff', L)); strokeP(c, d3(cam, q), '#10171e', 2); } 
      fillP(c, d3(cam, [[x + 0.7, -7, Z], [x + 0.95, -7, Z], [x + 0.95, 7, Z], [x + 0.7, 7, Z]]), '#40525f'); }
    fillP(c, linesD(cam, 1.3), 'rgba(245,252,255,.92)');
    const n = netD(cam, undefined, 54, 8); strokeP(c, n.mesh, 'rgba(225,240,250,.42)', 1); strokeP(c, n.post, '#d8dee3', n.pw * 1.3); fillP(c, n.tape, '#ffffff'); vig(c, 0.5, '#05090d', 560);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
