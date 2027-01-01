import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

/** belon piksel di dunia sisi | latar menatal, belon naik turun | tingkat awan | sisi | pixel art | 16 warna retro | atas */
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const PX = 8, GW = 240, GH = 135;
const draw = (g: CanvasRenderingContext2D, t: number) => {
  const f = Math.floor(t * 120 + 1e-6) / 120, R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x) * PX, Math.round(y) * PX, Math.round(w) * PX, Math.round(h) * PX); };
  ['#5b6ee1', '#639bff', '#7fb5ff', '#a5d2ff', '#cbdbfc'].forEach((c, i) => R(0, i * 22, GW, 24, c)); for (let i = 1; i < 5; i++) for (let x = 0; x < GW; x += 2) R(x + (i % 2), i * 22 - 1, 1, 1, ['#5b6ee1', '#639bff', '#7fb5ff', '#a5d2ff'][i - 1]);
  const sun = [200, 22]; for (let y = -12; y <= 12; y++) { const w = Math.floor(Math.sqrt(150 - y * y)); R(sun[0] - w, sun[1] + y, w * 2, 1, '#fbf236'); } R(194, 14, 5, 2, '#ffffff'); R(192, 16, 3, 4, '#ffffff');
  const tile = (per: number, k: number, fn: (x: number) => void) => { const o = Math.round(f * k * per) % per; for (let x = -per; x < GW + per * 2; x += per) fn(x - o); };
  const cloud = (x: number, y: number) => { R(x + 6, y, 12, 4, '#fff'); R(x + 2, y + 3, 26, 5, '#fff'); R(x + 14, y - 3, 9, 4, '#fff'); R(x, y + 7, 31, 3, '#cbdbfc'); };
  tile(120, 1, (x) => { cloud(x + 10, 30); cloud(x + 70, 48); });
  tile(80, 1, (x) => { for (let i = 0; i < 80; i++) { const h = Math.round(16 + 11 * Math.sin((i / 80) * TAU)); R(x + i, 112 - h, 1, h, '#5fa35f'); R(x + i, 112 - h, 1, 2, '#99e550'); } });
  tile(60, 4, (x) => { for (let i = 0; i < 60; i++) { const h = Math.round(9 + 5 * Math.sin((i / 60) * TAU + 1)); R(x + i, 116 - h, 1, h, '#37946e'); } R(x + 20, 88, 4, 20, '#663931'); R(x + 13, 76, 18, 10, '#4b692f'); R(x + 16, 71, 12, 7, '#6abe30'); R(x + 18, 73, 3, 2, '#99e550'); });
  tile(16, 24, (x) => { R(x, 116, 16, 19, '#8f563b'); R(x, 116, 16, 3, '#6abe30'); R(x, 119, 16, 1, '#4b692f'); R(x + 3, 123, 4, 3, '#663931'); R(x + 11, 128, 3, 3, '#d9a066'); });
  tile(128, 3, (x) => { R(x + 60, 84, 32, 5, '#d77bba'); R(x + 60, 84, 32, 2, '#ffb7e0'); R(x + 62, 89, 28, 2, '#76428a'); for (let j = 0; j < 3; j++) { const w = [5, 3, 1, 3][Math.floor(f * 40 + j) % 4]; R(x + 67 + j * 9 - w / 2, 74, w, 6, '#fbf236'); R(x + 67 + j * 9, 75, 1, 4, '#df7126'); } });
  const bal = (x: number, y: number, c: string, d: string, k: number) => { const P = [6, 8, 10, 10, 12, 12, 12, 12, 12, 10, 10, 8, 6, 4, 2]; P.forEach((w, i) => { R(x - w / 2, y + i, w, 1, c); R(x + w / 2 - (i > 9 ? w / 2 : 2), y + i, i > 9 ? w / 2 : 2, 1, d); }); R(x - 4, y + 2, 2, 4, '#ffffff'); R(x - 2, y + 1, 1, 1, '#ffffff'); R(x - 1, y + 15, 3, 1, d); for (let i = 0; i < 14; i++) R(x + Math.round(Math.sin(i * 0.6 + k + f * TAU * 4) * 1.4), y + 16 + i, 1, 1, '#45283c'); };
  const S = (k: number, p: number) => Math.sin(TAU * (k * f + p)); bal(44, 52 + S(2, 0) * 8, '#ac3232', '#7a1f2b', 0); bal(70, 38 + S(2, 0.2) * 8, '#5fcde4', '#306082', 1); bal(96, 56 + S(2, 0.4) * 8, '#fbf236', '#df7126', 2); bal(122, 42 + S(2, 0.6) * 8, '#99e550', '#37946e', 3); bal(148, 58 + S(2, 0.8) * 8, '#d77bba', '#76428a', 4);
};

export const C0230PixelBalloonRun: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} s={1} /></AbsoluteFill>;
};
