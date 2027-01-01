import React, {useRef, useLayoutEffect} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
/** Kanvas 4K deterministik; dilukis semula setiap frame, koordinat 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; style?: React.CSSProperties}> = ({draw, style}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; draw(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />; };

/** perarakan mainan kecil | robot, kereta, itik dan gasing berbaris | rak | sisi | pixel art | ungu, sian | atas */
export const X0300PixelToyParade: React.FC = () => {
  const t = useT();
  const px = 12, tk = Math.floor(t * 80), t8 = tk / 80, Sp: Record<string, [string[], Record<string, string>]> = {
    robot: [['....r....', '....g....', '.ggggggg.', '.gwkgwkg.', '.ggggggg.', '..ggggg..', 'gbbbbbbbg', 'gbybrbcbg', 'gbbbbbbbg', '.bbbbbbb.'], {r: '#ff5a5a', g: '#9fb4d8', w: '#fff', k: '#1a1438', b: '#4f6fd0', y: '#ffd95e', c: '#5fe0c8'}],
    duck: [['....yyy...', '...ywkyy..', 'ooooyyyy..', '...yyyyy.y', '.yyyyyyyyy', '.yyaaayyy.', '.yyyaayyy.', '..yyyyyy..', '.rrrrrrrr.'], {y: '#ffd95e', w: '#fff', k: '#1a1438', o: '#ff9a3c', a: '#f2b02e', r: '#e5487f'}],
    train: [['..ww......', '..ww..gggg', '.wwww.gccg', '..rr..gccg', 'rrrrrrgggg', 'rffrrrrrrg', 'rrrrrrrrrr', '.kkkkkkkk.'], {w: '#e9e0ff', g: '#3fb58a', c: '#ffe9a0', r: '#e5484f', f: '#ffd95e', k: '#3a2f6b'}],
    bear: [['.bb...bb.', '.bbbbbbb.', '.bkbbbkb.', '.bbcccbb.', '..bckcb..', '.rrrrrrr.', 'brryyyrrb', 'brryyyrrb', '.rrrrrrr.', '.bb...bb.'], {b: '#c98548', k: '#1a1438', c: '#f5d8a8', r: '#e5484f', y: '#ffd95e'}],
    top: [['....k....', '....k....', '..ppppp..', '.ccccccc.', 'yyyyyyyyy', '.ppppppp.', '..ccccc..', '...yyy...', '....p....'], {k: '#e9e0ff', p: '#ff6bb5', c: '#5fe0e8', y: '#ffd95e'}],
    giraffe: [['yy.......', 'kyy......', 'yyy......', '.yb......', '.yy......', '.by......', '.yyyyyyy.', '.yybyyby.', '.yyyyyyy.', '.y.y.y.y.'], {y: '#ffcf5a', k: '#1a1438', b: '#b5742a'}]};
  const draw = (c: CanvasRenderingContext2D) => { const R1 = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * px, Math.round(y) * px, w * px, h * px); };
    ['#1a1240', '#221850', '#2c2066', '#3a2a7e', '#4b3696', '#6044ac'].forEach((f, i) => R1(0, i * 11, 160, 12, f)); rnd(4, 60, 3).forEach((q, i) => { if ((tk + i * 7) % 20 > 3) R1(q[0] * 160, q[1] * 44, 1, 1, i % 4 ? '#fff' : '#ffd95e'); });
    R1(128, 8, 12, 12, '#fff3c0'); R1(126, 10, 16, 8, '#fff3c0'); R1(131, 11, 3, 3, '#e9d48a'); R1(136, 15, 2, 2, '#e9d48a');
    for (let i = 0; i < 11; i++) { const x = ((((i * 20 - t8 * 220) % 220) + 220) % 220) - 20, h = 8 + ((i * 7) % 11); if (i % 22 < 22) { R1(x, 58 - h, 15, h + 6, '#2c2066'); for (let w = 0; w < 3; w++) if ((i * 3 + w) % 4) R1(x + 2 + w * 4, 61 - h, 2, 2, '#ffd95e'); R1(x + 5, 56 - h, 5, 2, '#2c2066'); } }
    R1(0, 64, 160, 26, '#e9e6ff'); R1(0, 64, 160, 1, '#fff'); R1(0, 78, 160, 12, '#c4bdf0'); for (let i = 0; i < 12; i++) R1(((i * 14 - t8 * 168 * 1 + 336) % 168) - 4, 80 + (i % 3) * 3, 5, 1, '#a49ae0');
    const nm = ['train', 'robot', 'duck', 'bear', 'top', 'giraffe', 'robot', 'duck']; nm.forEach((k, i) => { const [sp, pal] = Sp[k], X = ((((i * 27 - t8 * 216) % 216) + 216) % 216) - 24, sc2 = 2, st = Math.floor(t8 * 40 + i) % 2, hop = k === 'top' ? 0 : st, by = 76 - sp.length * sc2 - hop; R1(X + 2, 76, sp[0].length * sc2 - 4, 1, '#a49ae0'); sp.forEach((row, j) => row.split('').forEach((q, m) => { if (q !== '.') { let f = pal[q]; if (k === 'top') f = [pal.p, pal.c, pal.y][(Math.floor((m + tk * 1.5) / 2) + j) % 3] ?? f; if (k === 'top' && q === 'k') f = pal.k; R1(X + m * sc2 + (k === 'top' ? st : 0), by + j * sc2, sc2, sc2, f); } })); if (k === 'robot') { R1(X + 3, 76 - hop - (st ? 0 : 0), 4, 2 + 0, '#ff9a3c'); R1(X + 11, 76 - hop, 4, 2, '#ff9a3c'); } if (k === 'train') [3, 9, 15].forEach((w) => { R1(X + w, 73, 3, 3, '#ffd95e'); R1(X + w + (st ? 0 : 2), 73 + (st ? 2 : 0), 1, 1, '#3a2f6b'); }); if (k === 'duck') [5, 13].forEach((w) => { R1(X + w, 74, 3, 3, '#5fe0e8'); R1(X + w + st, 75, 1, 1, '#1a1438'); }); });
    for (let i = 0; i < 40; i++) { const q = (i * 37) % 160, y = ((i * 23) + tk * (1 + (i % 2)) * 90 / 80) % 90; R1((q + Math.floor(y / 9) % 3 + 160) % 160, y, 1, 1, '#fff'); } };
  return <AbsoluteFill style={{background: '#1a1240'}}><Cv draw={draw} style={{imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
