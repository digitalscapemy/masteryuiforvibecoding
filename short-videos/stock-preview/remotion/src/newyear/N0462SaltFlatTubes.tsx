import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {Ctx, Cv, fr, glow, LG, SEG, Svg} from './N0401Kit';

/** Instalasi tujuh segmen tiub cahaya di padang garam: satu angka gergasi 3-2-1 di tengah, kemudian empat set 2028; pantulan songsang pada air nipis. */
const HZ = 690;
const seg = (x: number, y: number, w: number, h: number) => [[[x + 12, y], [x + w - 12, y]], [[x + w, y + 12], [x + w, y + h / 2 - 8]], [[x + w, y + h / 2 + 8], [x + w, y + h - 12]], [[x + 12, y + h], [x + w - 12, y + h]], [[x, y + h / 2 + 8], [x, y + h - 12]], [[x, y + 12], [x, y + h / 2 - 8]], [[x + 12, y + h / 2], [x + w - 12, y + h / 2]]];
const PX = (() => { const r = mulberry32(7); return Array.from({length: 34}, () => [r(), r()]); })();
export const N0462SaltFlatTubes: React.FC = () => {
  const t = fr(useT() + 0.72), ph = t < 0.14 ? 0 : t < 0.28 ? 1 : t < 0.42 ? 2 : 3, st = [0, 0.14, 0.28, 0.42][ph], age = t - st, fl = age < 0.022 ? (Math.floor(age * 600) % 3 === 0 ? 0.25 : 0.9) : t > 0.975 ? (Math.floor(t * 600) % 2 ? 0.2 : 0.7) : 1;
  const sets = ph < 3 ? [{s: seg(820, HZ - 470, 280, 450), c: '321'[ph], col: '#ff5f9e'}] : [0, 1, 2, 3].map((i) => ({s: seg(330 + i * 345, HZ - 400, 225, 380), c: '2028'[i], col: ['#ff5f9e', '#ffb14a', '#5fe0ff', '#b98aff'][i]}));
  const ghost = ph < 3 ? [0, 1, 2, 3].map((i) => seg(330 + i * 345, HZ - 400, 225, 380)) : [seg(820, HZ - 470, 280, 450)];
  const tube = (c: Ctx, p: number[][], lit: boolean, col: string, m: boolean, a: number) => { const q = p.map(([x, y]) => [x + (m ? 5 * Math.sin(y * 0.09 + TAU * 4 * t) * 0.6 : 0), m ? 2 * HZ - y : y]); const L = (w: number, s: string) => { c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(q[0][0], q[0][1]); c.lineTo(q[1][0], q[1][1]); c.stroke(); }; c.globalAlpha = a; if (!lit) { L(13, '#2b2140'); L(7, '#6b5a86'); } else { c.globalCompositeOperation = 'lighter'; L(54, `${col}22`); L(34, `${col}44`); c.globalCompositeOperation = 'source-over'; L(19, col); L(9, '#fff'); } c.globalAlpha = 1; };
  return (<>
    <Svg bg="#2a1f4f" abs>
      <defs><LG i="s" s={['#1c1746', '#4a2f74@0.35', '#c2567f@0.68', '#ffab74@0.92', '#ffdca8']} /><LG i="w" s={['#ffdca8', '#f59a76@0.12', '#a84a7a@0.4', '#3a276a@0.75', '#171238']} /></defs>
      <rect width={1920} height={HZ} fill="url(#s)" /><rect y={HZ} width={1920} height={1080 - HZ} fill="url(#w)" /><path d={`M0 ${HZ}L180 ${HZ - 40}L330 ${HZ - 18}L520 ${HZ - 62}L760 ${HZ - 14}L1100 ${HZ - 30}L1320 ${HZ - 70}L1560 ${HZ - 20}L1760 ${HZ - 48}L1920 ${HZ - 10}V${HZ}Z`} fill="#6b3a6e" /><path d={`M0 ${HZ}L180 ${HZ + 34}L330 ${HZ + 16}L520 ${HZ + 54}L760 ${HZ + 12}L1100 ${HZ + 26}L1320 ${HZ + 60}L1560 ${HZ + 16}L1760 ${HZ + 42}L1920 ${HZ + 8}V${HZ}Z`} fill="#6b3a6e" opacity={0.6} />
      {PX.map(([a, b], i) => <circle key={i} cx={a * 1920} cy={b * 330} r={1.6 + (i % 3)} fill="#fff" opacity={0.5 + 0.4 * wave(t, 3, a)} />)}
      {[0, 1, 2, 3].map((r) => Array.from({length: 9 - r}, (_, i) => { const y = HZ + 40 + r * r * 34 + r * 40, s = 60 + r * 60, x = i * s * 3.4 - r * 60; return <path key={`${r}${i}`} d={`M${x} ${y}l${s} ${-s * 0.16}l${s} ${s * 0.16}l${-s * 0.1} ${s * 0.26}l${-s * 0.9} ${s * 0.14}l${-s * 0.9} ${-s * 0.14}Z`} fill="none" stroke="#fff" strokeWidth={2 + r} opacity={0.14} />; }))}
    </Svg>
    <Cv abs draw={(c) => {
      c.globalCompositeOperation = 'lighter'; for (const s of sets) { const [x0, y0] = s.s[0][0], h = s.s[3][0][1] - y0; glow(c, x0 + 120, y0 + h / 2, ph < 3 ? 620 : 420, s.col, 0.4 * fl); glow(c, x0 + 120, 2 * HZ - y0 - h / 2, ph < 3 ? 560 : 380, s.col, 0.22 * fl); } c.globalCompositeOperation = 'source-over';
      for (const g of ghost) for (const p of g) { tube(c, p, false, '', true, 0.12); tube(c, p, false, '', false, 0.22); }
      for (const s of sets) s.s.forEach((p, i) => { const on = SEG[s.c][i] === '1'; tube(c, p, on, s.col, true, on ? 0.42 * fl : 0.15); });
      for (const s of sets) { const x = s.s[5][0][0], w = s.s[0][1][0] + 12 - x, yb = s.s[3][0][1]; c.strokeStyle = '#1c1434'; c.lineWidth = 7; for (const q of [x, x + w]) { c.beginPath(); c.moveTo(q, yb - 4); c.lineTo(q, HZ + 4); c.stroke(); } s.s.forEach((p, i) => { const on = SEG[s.c][i] === '1'; tube(c, p, on, s.col, false, on ? 0.35 + 0.65 * fl : 0.8); }); }
      c.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 26; i++) { const y = HZ + 14 + ((i * 67) % 370), x = ((i * 311) % 1920) + 50 * Math.sin(TAU * (t + i * 0.17)); c.fillRect(x, y, 60 + ((i * 41) % 130), 2.5 + y / 400); }
    }} />
  </>);
};
