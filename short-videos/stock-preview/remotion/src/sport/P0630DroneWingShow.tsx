import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {Cv, ease, fr, lerp, mix, seq} from './P0601StartCorral';

const N = 420, r = mulberry32(151), J = seq(N, () => [r(), r(), r()]);
/** Bentuk: kasut bersayap, gerbang penamat, medal bintang. */
const onPath = (p: number[][], u: number) => { const L = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])), T = L.reduce((a, b) => a + b, 0); let d = u * T; for (let i = 0; i < L.length; i++) { if (d <= L[i]) return [lerp(p[i][0], p[i + 1][0], d / L[i]), lerp(p[i][1], p[i + 1][1], d / L[i])]; d -= L[i]; } return p[p.length - 1]; };
const sh = (s: number[][][]) => { const len = s.map((p) => p.slice(1).reduce((a, b, i) => a + Math.hypot(b[0] - p[i][0], b[1] - p[i][1]), 0)), T = len.reduce((a, b) => a + b, 0), o: number[][] = []; s.forEach((p, k) => { const n = k === s.length - 1 ? N - o.length : Math.round((len[k] / T) * N); for (let i = 0; i < n; i++) o.push([...onPath(p, (i + 0.5) / n), k]); }); return o; };
const arc = (x: number, y: number, a: number, b: number, s: number, e: number, n = 24) => seq(n + 1, (i) => { const q = lerp(s, e, i / n); return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });
const WING = sh([
  [[610, 560], [1230, 560], [1270, 530], [1250, 490], [1120, 450], [960, 400], [900, 350], [830, 380], [740, 350], [640, 360], [600, 440], [610, 560]], [[605, 525], [1268, 525]], [[960, 400], [920, 430]], [[1010, 418], [970, 450]], [[1060, 434], [1020, 468]],
  [[690, 400], [560, 330], [430, 210], [330, 120]], [[330, 120], [520, 190], [650, 270], [760, 390]], [[700, 430], [540, 400], [420, 320]], [[420, 320], [560, 350]], [[720, 460], [580, 470], [480, 420]], [[480, 420], [620, 440]]]);
const ARCH = sh([[[560, 590], [560, 250]], [[660, 590], [660, 330], [1260, 330], [1260, 590]], [[560, 250], ...arc(960, 250, 400, 150, Math.PI, TAU), [1360, 590]], [[700, 250], [1220, 250]], [[700, 300], [1220, 300]], ...seq(5, (i) => [[700 + i * 130, 250], [700 + i * 130, 300]])]);
const MEDAL = sh([arc(960, 430, 170, 170, 0, TAU, 60), arc(960, 430, 140, 140, 0, TAU, 50), seq(11, (i) => { const a = -Math.PI / 2 + (i / 10) * TAU, q = i % 2 ? 42 : 100; return [960 + Math.cos(a) * q, 430 + Math.sin(a) * q]; }), [[900, 270], [760, 60], [880, 60], [960, 200], [1040, 60], [1160, 60], [1020, 270]], [[820, 60], [935, 235]], [[1100, 60], [985, 235]]]);
const S = [WING, ARCH, MEDAL].map((s) => s.slice().sort((a, b) => a[0] + a[1] * 0.35 - b[0] - b[1] * 0.35)), CO = [['#4fe3ff', '#ffffff', '#ffc857'], ['#ff6b57', '#ffd36b', '#ffffff'], ['#ffd25e', '#ffe9a8', '#5fb8ff']];
/** Pertunjukan dron di atas stadium: 420 titik berubah bentuk. */
export const P0630DroneWingShow: React.FC = () => <Cv draw={(c, t) => {
  const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#050a1e'); g.addColorStop(0.65, '#14234d'); g.addColorStop(0.82, '#3a3a73'); g.addColorStop(1, '#0a0f24'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  for (let i = 0; i < 130; i++) { c.globalAlpha = 0.25 + 0.2 * Math.sin(TAU * (2 * t + i * 0.37)); c.fillStyle = '#dbe6ff'; c.fillRect((i * 439) % 1920, (i * 271) % 760, 1.6 + (i % 3) * 0.6, 1.6 + (i % 3) * 0.6); } c.globalAlpha = 1;
  // stadium siluet
  c.fillStyle = '#0a1230'; c.beginPath(); c.moveTo(0, 940); c.bezierCurveTo(300, 800, 1620, 800, 1920, 940); c.lineTo(1920, 1080); c.lineTo(0, 1080); c.fill(); c.strokeStyle = '#6f8fe0'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 940); c.bezierCurveTo(300, 800, 1620, 800, 1920, 940); c.stroke();
  for (let i = 0; i < 300; i++) { const u = fr(i * 0.61803), x = u * 1920, top = 940 - 105 * (1 - (2 * u - 1) ** 2), y = top + 26 + fr(i * 0.377) * (1060 - top); c.globalAlpha = 0.35 + 0.35 * Math.sin(TAU * (3 * t + i * 0.29)); c.fillStyle = i % 4 ? '#8fb0ff' : '#ffdf9a'; c.fillRect(x, y, 3, 3); } c.globalAlpha = 1;
  const k = fr(t) * 3, a = Math.floor(k), f = k - a, m = (i: number) => ease((f - 0.6 - J[i][0] * 0.12) / 0.26), A = S[a], B = S[(a + 1) % 3];
  const dots = seq(N, (i) => { const q = m(i), b = Math.sin(Math.PI * q), x = lerp(A[i][0], B[i][0], q) + b * 90 * (J[i][1] - 0.5) + 2.5 * Math.sin(TAU * (3 * t + J[i][2])), y = lerp(A[i][1], B[i][1], q) + b * 120 * (J[i][2] - 0.5) + 2.5 * Math.cos(TAU * (3 * t + J[i][1])); return {x, y, c: mix(CO[a][A[i][2] % 3], CO[(a + 1) % 3][B[i][2] % 3], q)}; });
  for (const [R, o] of [[13, 0.1], [7, 0.24], [3.6, 1]]) { c.globalAlpha = o; for (const d of dots) { c.fillStyle = d.c; c.beginPath(); c.arc(d.x, d.y + 30, R, 0, TAU); c.fill(); } } c.globalAlpha = 1; c.fillStyle = '#fff'; for (const d of dots) { c.beginPath(); c.arc(d.x, d.y + 30, 1.6, 0, TAU); c.fill(); }
}} />;
