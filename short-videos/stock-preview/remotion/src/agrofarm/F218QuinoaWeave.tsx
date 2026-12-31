import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Tenunan Andes: setiap sel ialah satu jahitan benang; motif quinoa berganti warna mengikut gelombang baris. */
const C = 12, NX = 160, NY = 80;
const PAL = {bg: [74, 22, 56], bg2: [52, 14, 44], mag: [222, 48, 116], pink: [250, 134, 158], yel: [250, 186, 52], org: [236, 104, 42], teal: [30, 148, 140], grn: [104, 168, 66], cre: [250, 236, 206], pur: [128, 62, 156]} as const;
type K = keyof typeof PAL;
// motif quinoa 27 x 44 (separuh dicermin)
const MOT = ['.............h', '............hh', '...........hhH', '..........hhHH', '.........hhHhH', '........hhHhhH', '.........hHhHH', '.......hh.hhHh', '......hhHh.hHH', '.....hhHhHh.hH', '....hhHhhHhh.H', '.....hHhHhHhhH', '......hhhHhHhH', '...hh..hhhhHhH', '..hhHhh..hhhHH', '.hhHhHhh...hhH', '.hHhhHhHhh..hs', '..hhHhHhHhh..s', '...hhhhHhHhh.s', '.....hhhhhhhhs', '........hhhh.s', '.............s', '.....g.......s', '....ggg......s', '...ggGgg.....s', '..ggGGGgg....s', '...ggGGGgg...s', '.....ggGGgg..s', '.......ggGgg.s', '.........gggss', '...........gss', '.............s', '...g.........s', '..ggg........s', '.ggGgg.......s', 'ggGGGgg......s', '.ggGGGggg....s', '...ggGGGggg..s', '.....gggGgggss', '........gggggs', '.............s', '............ss'];
const RND = (() => { const r = mulberry32(6); return Array.from({length: NX * NY}, () => r()); })();
const HEADS: [K, K][] = [['mag', 'pink'], ['yel', 'org'], ['org', 'yel'], ['pur', 'pink'], ['teal', 'cre']];

export const F218QuinoaWeave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#240a20'; g.fillRect(0, 0, W, H);
    const cell = (cx: number, cy: number): readonly number[] => {
      // jalur sempadan zigzag
      const band = (y0: number, h: number) => { const d = cy - y0; if (d < 0 || d >= h) return null; const z = Math.abs((((cx + (y0 > 40 ? -1 : 1) * Math.floor(t * 16 + RND[cy * NX + cx])) % 16) + 16) % 16 - 8); return d === 0 || d === h - 1 ? PAL.yel : z + d * 1.4 < 6 ? PAL.teal : z + d * 1.4 < 9 ? PAL.cre : z - (h - d) * 1.2 > 1 ? PAL.org : PAL.mag; };
      const b = band(3, 9) ?? band(61, 9); if (b) return b;
      if (cy < 3) return cy === 1 ? PAL.org : PAL.pur; if (cy >= 70) return (cy === 71 || cy === 74) ? PAL.org : PAL.bg2;
      const my = cy - 16; const tile = Math.floor(cx / 32), mx = cx % 32 - 2;
      if (my >= 0 && my < MOT.length && mx >= 0 && mx < 27) {
        const c = MOT[my][mx < 14 ? mx : 26 - mx];
        if (c === 's') return PAL.yel; if (c === 'g') return PAL.grn; if (c === 'G') return PAL.teal;
        if (c === 'h' || c === 'H') {
          // gelombang tukar warna naik ikut baris: 5 warna x 1 pusingan
          const ph = t * 5 + tile + my / 26, i = Math.floor(ph), f = Math.min(1, (ph - i) * 5), A = HEADS[((i - 1) % 5 + 5) % 5], B = HEADS[((i % 5) + 5) % 5], k = c === 'H' ? 1 : 0;
          return RND[cy * NX + cx] < f ? PAL[B[k]] : PAL[A[k]];
        }
      }
      // latar dengan berlian halus
      const q = (cx % 32), dy = Math.abs(cy - 38), dx = Math.min(q, 32 - q); return (dx + dy) % 8 === 0 && dx < 3 ? PAL.pink : cy % 2 ? PAL.bg : PAL.bg2;
    };
    const rowW = (t * NY * 1.0);
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      const c = cell(x, y), px = x * C, py = y * C + 2, tw = (x + y) % 2, near = Math.exp(-((((y - rowW + NY * 1.5) % NY) - NY / 2) ** 2) / 14), sh = 0.8 + RND[y * NX + x] * 0.26 + near * 0.42 + 0.1 * Math.sin(x / 13 + y / 17 + TAU * t);
      const col = (m: number) => `rgb(${c.map((v) => Math.min(255, v * m) | 0).join(',')})`;
      // satu jahitan: dua helai benang condong
      g.fillStyle = col(sh * 0.56); g.fillRect(px, py, C, C);
      g.lineCap = 'round'; const s = tw ? 1 : -1, lift = near * 1.6;
      g.strokeStyle = col(sh * 0.94); g.lineWidth = 5.4; g.beginPath(); g.moveTo(px + 1.4, py + 6 + s * 3.4 - lift); g.lineTo(px + C - 1.4, py + 6 - s * 3.4 - lift); g.stroke();
      g.strokeStyle = col(sh * 1.24); g.lineWidth = 1.5; g.beginPath(); g.moveTo(px + 2, py + 4.6 + s * 3.2 - lift); g.lineTo(px + C - 2.6, py + 4.6 - s * 3.2 - lift); g.stroke();
    }
    // jumbai bawah
    for (let i = 0; i < 160; i++) { const x = 6 + i * 12, l = 74 + RND[i] * 26, sw = Math.sin(TAU * (t * 2 - i / 40)) * 9, c = [PAL.yel, PAL.mag, PAL.cre, PAL.org, PAL.teal][Math.floor(i / 5) % 5]; for (const [w, m] of [[8, 0.55], [5.4, 1], [1.6, 1.25]] as const) { g.strokeStyle = `rgb(${c.map((v) => Math.min(255, v * m) | 0).join(',')})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, 960); g.quadraticCurveTo(x, 960 + l * 0.6, x + sw, 960 + l); g.stroke(); } }
    // benang pakan bercahaya bergerak bersama gelombang
    const wy = (rowW % NY) * C + 6, e = Math.min(1, Math.min(wy, 960 - wy) / 60); const lg = g.createLinearGradient(0, 0, W, 0); lg.addColorStop(0, 'rgba(255,240,190,0)'); lg.addColorStop(0.5, `rgba(255,240,190,${0.85 * e})`); lg.addColorStop(1, 'rgba(255,240,190,0)'); g.strokeStyle = lg; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= W; x += 12) g.lineTo(x, wy + Math.sin(x / 12 * Math.PI) * 2); g.stroke();
    const v = g.createRadialGradient(700, 380, 300, 960, 540, 1200); v.addColorStop(0, 'rgba(255,220,180,0.1)'); v.addColorStop(0.5, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(16,2,16,0.55)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#240a20'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
