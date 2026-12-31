import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pixel art: rak kotak ternakan ketam bakau; setiap ketam mengangkat sepit bergilir, air menitis antara tingkat. */
const P = 8, GW = W / P, GH = H / P; // 240 x 135
const PAL: Record<string, string> = {k: '#0b1420', o: '#e8702e', O: '#ffa552', d: '#a83f1f', g: '#3f7d4a', G: '#6fb35c', D: '#24512f', w: '#fff6dc', b: '#2a6f8a', B: '#55b3c4'};
const BODY = ['....w......w....', '....k......k....', '..dooooooooood..', '.doOOOOOOOOOood.', 'dooOOoOOOoOOoood', 'dooooooooooooood', '.dooooooooooood.', '..dddddddddddd..'];
const CLAW = ['.oo..o', 'oOo.oo', 'oOOooO', 'oOOOOo', '.oOOo.', '..oo..'];
type R = {x: number; y: number; w: number; h: number; c: string};
const spr = (s: string[], x: number, y: number, flip = false, grn = false): R[] => s.flatMap((l, j) => { const a = flip ? l.split('').reverse() : l.split(''); const o: R[] = []; for (let i = 0; i < a.length; i++) { if (a[i] === '.') continue; let n = 1; while (a[i + n] === a[i]) n++; const c = grn ? ({o: 'g', O: 'G', d: 'D'} as Record<string, string>)[a[i]] ?? a[i] : a[i]; o.push({x: x + i, y: y + j, w: n, h: 1, c: PAL[c]}); i += n - 1; } return o; });
const Px: React.FC<{r: R[]}> = ({r}) => <>{r.map((q, i) => <rect key={i} x={q.x} y={q.y} width={q.w} height={q.h} fill={q.c} />)}</>;
const COLS = 4, ROWS = 3, CW = 42, CH = 36, X0 = 62, Y0 = 13;
const rnd = mulberry32(8);
const CELLS = Array.from({length: COLS * ROWS}, (_, i) => ({c: i % COLS, r: Math.floor(i / COLS), ph: ((i % COLS) * 0.13 + Math.floor(i / COLS) * 0.29) % 1, g: rnd() > 0.6, dx: Math.floor(rnd() * 4) - 2}));
const BR = Array.from({length: 170}, () => ({x: Math.floor(rnd() * GW), y: Math.floor(rnd() * GH), w: 3 + Math.floor(rnd() * 6), c: rnd()}));
export const F320CrabCondo: React.FC = () => {
  const t = useT();
  const st = Math.floor(t * 120) / 120; // 12 gambar sesaat, rasa pixel
  const q = (v: number) => Math.round(v);
  return (
    <svg viewBox={`0 0 ${GW} ${GH}`} width={W} height={H} style={{background: '#12202e'}} shapeRendering="crispEdges">
      <rect width={GW} height={GH} fill="#14283a" />
      {BR.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={1} fill={b.c > 0.5 ? '#1b3448' : '#0f1f2e'} />)}
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={0} y={i * 28 + 5} width={GW} height={1} fill="#0f1f2e" />)}
      {/* lampu gantung kiri */}
      <rect x={26} y={0} width={1} height={22} fill="#0b1420" /><rect x={20} y={22} width={13} height={3} fill="#d9862e" /><rect x={18} y={25} width={17} height={2} fill="#ffb94a" /><rect x={23} y={27} width={7} height={3} fill="#fff2b8" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={18 - i * 3} y={30 + i * 12} width={17 + i * 6} height={12} fill="#ffcf6a" opacity={0.15 - i * 0.02 + 0.012 * wave(st, 3)} />)}
      {/* lantai basah */}
      <rect y={123} width={GW} height={12} fill="#0f2f40" />{Array.from({length: 26}, (_, i) => { const x = (i * 37) % GW, y = 125 + (i % 4) * 2.5; return wave(st, 2, i * 0.17) > 0.1 ? <rect key={i} x={x} y={q(y)} width={6 + (i % 3) * 3} height={1} fill={i % 2 ? '#2a6f8a' : '#1d4d63'} /> : null; })}
      {/* baldi + bakul kiri */}
      <Px r={[{x: 14, y: 107, w: 20, h: 2, c: '#c9d6d2'}, {x: 15, y: 109, w: 18, h: 14, c: '#5a8f9c'}, {x: 15, y: 109, w: 4, h: 14, c: '#86bcc2'}, {x: 29, y: 109, w: 4, h: 14, c: '#3c6a78'}, {x: 17, y: 114, w: 14, h: 2, c: '#e8702e'}, {x: 38, y: 115, w: 16, h: 8, c: '#a9783f'}, {x: 38, y: 115, w: 16, h: 1, c: '#e2b56c'}, {x: 38, y: 118, w: 16, h: 1, c: '#7a5228'}, {x: 41, y: 116, w: 1, h: 7, c: '#7a5228'}, {x: 46, y: 116, w: 1, h: 7, c: '#7a5228'}, {x: 51, y: 116, w: 1, h: 7, c: '#7a5228'}]} />
      {/* rangka */}
      <rect x={X0 - 5} y={Y0 - 5} width={3} height={116} fill="#7c8f9c" /><rect x={X0 - 5} y={Y0 - 5} width={1} height={116} fill="#b9c8cf" /><rect x={X0 + COLS * CW + 1} y={Y0 - 5} width={3} height={116} fill="#5b6d7a" />
      {/* paip air tegak */}
      <rect x={X0 + COLS * CW + 6} y={0} width={4} height={123} fill="#2f7f86" /><rect x={X0 + COLS * CW + 6} y={0} width={1} height={123} fill="#6fc7c4" />{Array.from({length: 9}, (_, i) => <rect key={i} x={X0 + COLS * CW + 7} y={q(((i / 9 + st * 2) % 1) * 123)} width={2} height={3} fill="#c9f7ef" />)}
      {CELLS.map((c, i) => {
        const x = X0 + c.c * CW, y = Y0 + c.r * CH, v = ((st * 2 - c.ph) % 1 + 1) % 1, up = v < 0.36 ? Math.sin((v / 0.36) * Math.PI) : 0, a = q(up * 7), s = q(wave(st, 4, c.ph) * 1), cx = x + 12 + c.dx, by = y + 19 + (up > 0.4 ? -1 : 0), snap = up > 0.6 && Math.floor(st * 60) % 2 === 0, bl = ((st * 3 + c.ph) % 1) < 0.05;
        const lv = 12;
        return <g key={i}>
          <rect x={x} y={y} width={CW - 3} height={CH - 6} fill="#1c4a55" /><rect x={x} y={y + lv} width={CW - 3} height={CH - 6 - lv} fill="#23707c" /><rect x={x} y={y + CH - 9} width={CW - 3} height={3} fill="#8a7450" /><rect x={x} y={y + CH - 9} width={CW - 3} height={1} fill="#b59a6a" />
          {Array.from({length: 5}, (_, k) => <rect key={k} x={x + q(((k / 5 + st * 1) % 1) * (CW - 7))} y={y + lv} width={4} height={1} fill="#8fe0dc" />)}
          {/* kaki */}
          {[0, 1, 2].map((k) => { const m = Math.floor(st * 40 + k + i) % 2; return <React.Fragment key={k}><rect x={cx - 3 - k} y={by + 4 + k} width={4} height={1} fill={c.g ? PAL.D : PAL.d} /><rect x={cx - 4 - k} y={by + 5 + k} width={1} height={3 - (k === m ? 1 : 0)} fill={c.g ? PAL.g : PAL.o} /><rect x={cx + 15 + k} y={by + 4 + k} width={4} height={1} fill={c.g ? PAL.D : PAL.d} /><rect x={cx + 19 + k} y={by + 5 + k} width={1} height={3 - (k !== m ? 1 : 0)} fill={c.g ? PAL.g : PAL.o} /></React.Fragment>; })}
          {/* lengan + sepit */}
{[cx - 5, cx + 19].map((ax, k) => { const top = by - 1 - a + (k ? -s : s); return <React.Fragment key={k}><rect x={ax} y={top} width={2} height={by + 4 - top} fill={c.g ? PAL.D : PAL.d} /><rect x={k ? cx + 15 : cx - 4} y={by + 2} width={5} height={2} fill={c.g ? PAL.D : PAL.d} /></React.Fragment>; })}
          <Px r={spr(CLAW, cx - 7, by - 4 - a + s, false, c.g)} /><Px r={spr(CLAW, cx + 17, by - 4 - a - s, true, c.g)} />{snap && <><rect x={cx - 4} y={by - 4 - a + s} width={2} height={1} fill={PAL.o} /><rect x={cx + 18} y={by - 4 - a - s} width={2} height={1} fill={PAL.o} /></>}
          <Px r={spr(BODY, cx, by, false, c.g)} />{bl && <><rect x={cx + 4} y={by} width={1} height={1} fill={PAL.k} /><rect x={cx + 11} y={by} width={1} height={1} fill={PAL.k} /></>}
          {up > 0.3 && [0, 1].map((k) => <rect key={k} x={cx + 5 + k * 5} y={by - 6 - q(((v * 3 + k * 0.4) % 1) * 5)} width={1} height={1} fill="#d9fff6" />)}
          {/* kotak plastik */}
          <g fill="#9fd8d2"><rect x={x - 1} y={y - 1} width={CW - 1} height={1} /><rect x={x - 1} y={y + CH - 6} width={CW - 1} height={1} /><rect x={x - 1} y={y} width={1} height={CH - 6} /><rect x={x + CW - 3} y={y} width={1} height={CH - 6} /></g><rect x={x + 2} y={y + 2} width={1} height={8} fill="#fff" opacity={0.5} /><rect x={x + 4} y={y + 2} width={1} height={4} fill="#fff" opacity={0.35} />
          {/* titis ke tingkat bawah */}
          <rect x={x + CW - 9} y={q(y + CH - 5 + ((st * 5 + c.ph) % 1) * 5)} width={1} height={2} fill="#8fe0dc" />
          <rect x={x - 3} y={y + CH - 4} width={CW + 1} height={2} fill="#7c8f9c" />
        </g>;
      })}
    </svg>
  );
};
void TAU;
