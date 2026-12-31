import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Silang pangkah (cross stitch): corak epal, roti, susu, telur dan anak panah naik pada kain aida; jahitan muncul bergelombang. */
const S = 13.3333, NX = 144, NY = 81, r = mulberry32(77), J = Array.from({length: NX * NY}, () => r());
const PAL: Record<string, string> = {r: '#d3263a', d: '#97142a', p: '#f0808c', g: '#2f8a4a', l: '#7cc07a', y: '#eab03a', b: '#b8743a', o: '#e6a866', w: '#ffffff', c: '#b9c9d6', k: '#5a3a2a', u: '#3f78b8'};
const M: string[][] = [
  ['......kk....', '.....k..gg..', '..rrrk.gggg.', '.rrrrrkgg...', 'rrpprrrrrrr.', 'rpprrrrrrrrd', 'rprrrrrrrrrd', 'rrrrrrrrrrdd', 'rrrrrrrrrrdd', '.rrrrrrrrdd.', '.rrrrrrrrdd.', '..rrrddrdd..'],
  ['............', '..oooooooo..', '.oooooooooo.', 'oowoowoowooo', 'ooowoowoowoo', 'oooowoowoowo', 'bbooooooooob', 'boooooooooob', 'boooooooooob', 'boooooooooob', 'bbbbbbbbbbbb', '............'],
  ['...uuuuuu...', '...uuuuuu...', '..cwwwwwwc..', '.cwwwwwwwwc.', '.cwwwwwwwwc.', '.uuuuuuuuuu.', '.uuuwwwuuuu.', '.uuwwwwwuuu.', '.uuuwwwuuuu.', '.uuuuuuuuuu.', '.cwwwwwwwwc.', '.cccccccccc.'],
  ['............', '....cccc....', '...cwwwwc...', '..cwwwwwwc..', '..cwwwwwwc..', '.cwwyyywwwc.', '.cwyyyyywwc.', '.cwyyyyywwc.', '.cwwyyywwwc.', '..cwwwwwwc..', '...cccccc...', '............'],
  ['.....rr.....', '....rrrr....', '...rrrrrr...', '..rrrrrrrr..', '.rrrrrrrrrr.', 'rrrrrrrrrrrr', '....rrrr....', '....rrrr....', '....rrrr....', '....rrrr....', '....dddd....', '....dddd....'],
];
const CELL = (() => { const a: (string | null)[] = Array(NX * NY).fill(null); const set = (x: number, y: number, c: string) => { if (x >= 0 && y >= 0 && x < NX && y < NY) a[y * NX + x] = c; };
  for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) { const ox = i * 18 - (j % 2 ? 9 : 0), oy = 3 + j * 16, m = M[(i * 2 + j * 3 + (j % 2)) % 5]; m.forEach((row, y) => [...row].forEach((ch, x) => ch !== '.' && set(ox + x, oy + y - 1, ch))); const hx = ox + 14, hy = oy + 4; [[0, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [1, 3]].forEach(([x, y]) => set(hx + x, hy + y, (i + j) % 2 ? 'l' : 'g')); }
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) if (y < 1 || y >= NY - 1) a[y * NX + x] = (x + y) % 2 ? 'r' : null; return a; })();

export const W199GroceryStitch: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#f4ecdc'; g.fillRect(0, 0, W, H); g.lineCap = 'round';
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const z = J[y * NX + x]; g.fillStyle = z > 0.5 ? '#fbf5e8' : '#eee4d0'; g.fillRect(x * S + 1.6, y * S + 1.6, S - 3.2, S - 3.2); g.fillStyle = 'rgba(120,95,60,.42)'; g.fillRect(x * S - 1.4, y * S - 1.4, 2.8, 2.8); }
    g.strokeStyle = 'rgba(160,135,95,.16)'; g.lineWidth = 1; for (let x = 0; x < NX * 2; x++) { g.beginPath(); g.moveTo(x * S * 0.5 + 3.3, 0); g.lineTo(x * S * 0.5 + 3.3, H); g.stroke(); } for (let y = 0; y < NY * 2; y++) { g.beginPath(); g.moveTo(0, y * S * 0.5 + 3.3); g.lineTo(W, y * S * 0.5 + 3.3); g.stroke(); }
    // gelombang: jahitan ditanggalkan nipis kemudian dijahit semula, dari kiri bawah ke kanan atas
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const c = CELL[y * NX + x]; if (!c) continue; const z = J[y * NX + x], ph = (((t - (x / NX) * 0.5 - (1 - y / NY) * 0.28 + z * 0.012) % 1) + 1) % 1, u = ph < 0.05 ? ph / 0.05 : 1, out = ph > 0.93 ? (ph - 0.93) / 0.07 : 0, a = x * S + 2.1, b = y * S + 2.1, e = S - 4.2, col = PAL[c], sh = Math.exp(-(((ph - 0.09) / 0.025) ** 2));
      const s1 = Math.min(1, u * 2) * (1 - Math.max(0, out * 2 - 1)), s2 = Math.max(0, u * 2 - 1) * (1 - Math.min(1, out * 2)); if (s1 <= 0) continue;
      g.lineWidth = 5.2; g.strokeStyle = 'rgba(70,40,15,.28)'; g.beginPath(); g.moveTo(a + 1.2, b + 1.8); g.lineTo(a + e * s1 + 1.2, b + e * s1 + 1.8); g.stroke(); g.strokeStyle = col; g.globalAlpha = 0.82; g.beginPath(); g.moveTo(a, b); g.lineTo(a + e * s1, b + e * s1); g.stroke(); g.globalAlpha = 1; if (s2 > 0) { g.strokeStyle = 'rgba(40,15,10,.22)'; g.lineWidth = 6.4; g.beginPath(); g.moveTo(a + 0.6, b + e + 0.8); g.lineTo(a + e * s2 + 0.6, b + e - e * s2 + 0.8); g.stroke(); g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.moveTo(a, b + e); g.lineTo(a + e * s2, b + e - e * s2); g.stroke(); g.strokeStyle = `rgba(255,255,255,${0.32 + 0.6 * sh})`; g.lineWidth = 1.3; g.beginPath(); g.moveTo(a + 1, b + e - 2.2); g.lineTo(a + e * s2 - 1, b + e - e * s2 - 0.4); g.stroke(); } }
    // jarum mengikut barisan gelombang
    const nx = ((t * 2) % 1) * (W + 500) - 250, ny = 760 - ((t * 2) % 1) * 480 + Math.sin(TAU * t * 12) * 22; g.save(); g.translate(nx, ny); g.rotate(-0.42 + Math.sin(TAU * t * 12) * 0.12); g.strokeStyle = 'rgba(70,40,15,.3)'; g.lineWidth = 11; g.beginPath(); g.moveTo(-104, 20); g.lineTo(112, 20); g.stroke(); const ng = g.createLinearGradient(0, -7, 0, 7); ng.addColorStop(0, '#ffffff'); ng.addColorStop(0.5, '#c2cad4'); ng.addColorStop(1, '#7a8492'); g.fillStyle = ng; g.beginPath(); g.moveTo(130, 0); g.quadraticCurveTo(20, -9, -100, -8); g.quadraticCurveTo(-118, 0, -100, 8); g.quadraticCurveTo(20, 9, 130, 0); g.fill(); g.fillStyle = '#6a4a30'; g.beginPath(); g.ellipse(-88, 0, 13, 3, 0, 0, TAU); g.fill(); g.strokeStyle = '#d3263a'; g.lineWidth = 5; g.beginPath(); g.moveTo(-88, 0); g.bezierCurveTo(-150, -40, -210, 40 + Math.sin(TAU * t * 4) * 16, -330, 30); g.stroke(); g.restore();
    const v = g.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1150); v.addColorStop(0, 'rgba(90,50,20,0)'); v.addColorStop(1, 'rgba(90,50,20,.3)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
