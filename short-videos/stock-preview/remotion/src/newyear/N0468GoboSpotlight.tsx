import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {Cv, ez, fr, glow, LG, pg, RG, row, Svg} from './N0401Kit';

/** Lampu gobo di rig: kon cahaya dengan jalur, bentuk digit pada lantai dalam perspektif (matriks), 3-2-1 dari satu lampu, 2028 dari empat lampu. */
const DU = (() => { const r = mulberry32(4); return Array.from({length: 120}, () => [r(), r(), r(), 1 + Math.floor(r() * 2)]); })();
const FL = (x: number, y: number) => { const z = 1 / (1 + y * 0.00075); return [960 + (x - 960) * z * 1.12, 560 + (1 - z) * 1180]; };
export const N0468GoboSpotlight: React.FC = () => {
  const t = fr(useT() + 0.72), ph = t < 0.14 ? 0 : t < 0.28 ? 1 : t < 0.42 ? 2 : 3, st = [0, 0.14, 0.28, 0.42][ph], en = [0.14, 0.28, 0.42, 1][ph], o = ez(t, st, st + 0.02) * (1 - ez(t, en - 0.02, en));
  const big = row('R', ph < 3 ? '321'[ph] : '2028', 960, ph < 3 ? 130 : 260, ph < 3 ? 420 : 250, ph < 3 ? 620 : 400, 110);
  const proj = (d: string) => { let i = 0, bx = 0; const nums = d.match(/[A-Z]|-?\d+(?:\.\d+)?/g)!; let out = '', k = ''; const cur = [0, 0]; for (let q = 0; q < nums.length; q++) { const s = nums[q]; if (/[A-Z]/.test(s)) { k = s; if (k === 'Z') out += 'Z'; else if (k !== 'H' && k !== 'V') out += k; else out += 'L'; i = 0; continue; } if (k === 'H') { cur[0] = +s; const p = FL(cur[0], cur[1]); out += `${p[0].toFixed(1)} ${p[1].toFixed(1)} `; } else if (k === 'V') { cur[1] = +s; const p = FL(cur[0], cur[1]); out += `${p[0].toFixed(1)} ${p[1].toFixed(1)} `; } else if (i % 2 === 0) { bx = +s; i++; } else { const p = FL(bx, +s); cur[0] = bx; cur[1] = +s; out += `${p[0].toFixed(1)} ${p[1].toFixed(1)} `; i++; } } return out; };
  const lamps = [330, 750, 1170, 1590];
  return (<>
    <Svg bg="#070b1a" abs>
      <defs><LG i="bk" s={['#0b1230', '#101c48@0.5', '#16265c']} /><LG i="fl" s={['#16245a', '#0a1130']} /><LG i="rg" s={['#3a4568', '#12182c']} /><RG i="pl" s={['#fff6d8/0.5', '#8fb4ff/0.16@0.6', '#8fb4ff/0']} /></defs>
      <rect width={1920} height={560} fill="url(#bk)" />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${i * 90} 0Q${i * 90 + 16} 280 ${i * 90} 560`} stroke="#060a1c" strokeWidth={34} fill="none" opacity={0.5} />)}<rect y={560} width={1920} height={520} fill="url(#fl)" />{[40, 160, 320, 560, 900].map((y) => { const p = FL(960, y)[1]; return <path key={y} d={`M0 ${p}H1920`} stroke="#060a1c" strokeWidth={3} opacity={0.6} />; })}{Array.from({length: 21}, (_, i) => <path key={i} d={`M${FL(960 + (i - 10) * 260, 0)[0]} 560L${FL(960 + (i - 10) * 260, 2000)[0]} ${FL(0, 2000)[1]}`} stroke="#060a1c" strokeWidth={3} opacity={0.6} />)}
      <ellipse cx={960} cy={800} rx={ph < 3 ? 520 : 900} ry={ph < 3 ? 210 : 220} fill="url(#pl)" opacity={o} />
      {big.map((g) => { const d = proj(g.d); return <g key={g.i} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} stroke="#ffe9b0" strokeOpacity={0.35} strokeWidth={ph < 3 ? 86 : 62} /><path d={d} stroke="#fff8e0" strokeWidth={ph < 3 ? 62 : 42} /></g>; })}
      <rect y={34} width={1920} height={26} fill="url(#rg)" /><rect y={92} width={1920} height={12} fill="url(#rg)" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${i * 80} 98L${i * 80 + 40} 46L${i * 80 + 80} 98`} stroke="#2b3556" strokeWidth={7} fill="none" />)}
      {[960, ...lamps].map((x, i) => { const tx = i ? big[Math.min(i - 1, big.length - 1)].x + 125 : 960, on = i ? ph === 3 : ph < 3, a = i && ph < 3 ? 0 : Math.atan2(FL(tx, 300)[0] - x, 660) * -57.3; return <g key={i}><path d={`M${x} 100V140`} stroke="#3a4568" strokeWidth={16} /><g transform={`rotate(${a} ${x} 150)`}><path d={`M${x - 34} 120H${x + 34}L${x + 46} 226H${x - 46}Z`} fill="url(#rg)" stroke="#060a1c" strokeWidth={4} /><ellipse cx={x} cy={226} rx={46} ry={13} fill={on ? '#fffbe6' : '#1c2440'} opacity={on ? 0.4 + 0.6 * o : 1} />{[146, 166, 186].map((y) => <path key={y} d={`M${x - 36} ${y}h72`} stroke="#060a1c" strokeWidth={5} />)}</g></g>; })}
    </Svg>
    <Cv abs draw={(c) => {
      c.globalCompositeOperation = 'lighter'; const beams = ph < 3 ? [[960, 960, 250]] : lamps.map((x, i) => [x, FL(big[i].x + 125, 300)[0], 150]);
      for (const [x, tx, w] of beams) for (let k = 0; k < 7; k++) { const u = -1 + (2 * k) / 6, j = 0.5 + 0.5 * Math.sin(TAU * (3 * t) + k * 1.9), g = c.createLinearGradient(x, 220, tx, 900); g.addColorStop(0, `rgba(210,225,255,${0.3 * o})`); g.addColorStop(1, 'rgba(210,225,255,0)'); c.fillStyle = g; c.globalAlpha = 0.25 + 0.4 * j; c.beginPath(); const p = [[x + u * 30 - 6, 226], [x + u * 30 + 6, 226], [tx + u * w + w * 0.14, 860], [tx + u * w - w * 0.14, 860]]; p.forEach((q) => c.lineTo(q[0], q[1])); c.fill(); }
      c.globalAlpha = 1; for (const [x] of beams) glow(c, x, 224, 210, '#dfe9ff', 0.9 * o);
      for (const [a, b, d, k] of DU) { const v = fr(b - t * k), x = a * 1920 + 40 * Math.sin(TAU * (t + d)), y = 260 + 600 * v, nb = Math.max(...beams.map(([bx, tx, w]) => { const q = (y - 226) / 640; return 1 - Math.abs(x - (bx + (tx - bx) * q)) / (40 + w * q); })); if (nb > 0) { c.fillStyle = `rgba(255,250,230,${0.8 * nb * o * Math.sin(Math.PI * v)})`; c.beginPath(); c.arc(x, y, 1.5 + d * 2.5, 0, TAU); c.fill(); } }
    }} />{0 * wave(t, 1) * pg([]).length}
  </>);
};
