import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Permainan sisi 8-bit: unta berlari, melompat batu dan mengutip bintang di gurun menatal. */
const S = 8, GW = 240, GH = 135, GY = 108, LEN = 480;
const R: React.FC<{x: number; y: number; w: number; h: number; c: string; o?: number}> = ({x, y, w, h, c, o}) => <rect x={Math.round(x)} y={Math.round(y)} width={w} height={h} fill={c} opacity={o} />;
const PAL: Record<string, string> = {B: '#e8a55c', D: '#a8622f', L: '#ffd08a', S: '#d8334a', G: '#ffd84a', E: '#2a1430', W: '#fff4d8', R: '#8f3f5c', P: '#5e2a56', T: '#2fa89a', K: '#1c6d72', Y: '#ffb02e'};
const spr = (rows: string[]) => rows.flatMap((r, y) => { const o: {x: number; y: number; w: number; c: string}[] = []; let i = 0; while (i < r.length) { const c = r[i]; let j = i; while (j < r.length && r[j] === c) j++; if (c !== '.') o.push({x: i, y, w: j - i, c: PAL[c]}); i = j; } return o; });
const Sp: React.FC<{s: ReturnType<typeof spr>; x: number; y: number}> = ({s, x, y}) => <g transform={`translate(${Math.round(x)} ${Math.round(y)})`}>{s.map((p, i) => <rect key={i} x={p.x} y={p.y} width={p.w} height={1} fill={p.c} />)}</g>;
const CAMEL = spr(['..................LLLL....', '.................LBBBBB...', '.................LBBEBBBB.', '.................LBBBBBBB.', '.........S.......LBBDBBB..', '........SSS......LBB......', '.......SGGGS.....LBB......', '......SSSSSSS....SGS......', '.....LSGSGSGSL...LBB......', '....LBSSSSSSSBL..LBB......', '...LBBGSGSGSGBBLLBBB......', '..LBBBBGBGBGBBBBBBBD......', '.LBBBBBBBBBBBBBBBBBD......', 'DBBBBBBBBBBBBBBBBBD.......', 'D.BBBBBBBBBBBBBBBDD.......', 'D.DBBBBBBBBBBBBDDD........', '...DDDBBBBBDDDDDD.........']);
const ROCK = spr(['....WRR...', '..WWRRRR..', '.WRRRRRPP.', '.RRRRRPPP.', 'WRRRRRPPPP', 'RRRRPPPPPP']);
const CAC = spr(['...TT...', '...TK...', 'T..TK...', 'T..TK..T', 'TT.TK..T', '.TTTK.TT', '...TKTT.', '...TK...', '...TK...', '...TK...']);
const STARS = [['...G...', '..GGG..', 'GGGWGGG', '.GGGGG.', '..GGG..', '.GG.GG.', '.G...G.'], ['...G...', '...G...', '..GWG..', '..GGG..', '..GGG..', '..G.G..', '..G.G..'], ['...Y...', '...Y...', '...Y...', '...Y...', '...Y...', '...Y...', '...Y...']].map(spr);
const LAMP = spr(['...G...', '..GGG..', '.PPPPP.', '.PGWGP.', '.PWWWP.', '.PGWGP.', '.PPPPP.', '..PPP..', '...P...', '...P...', '...P...', '...P...', '...P...', '...P...', '...P...', '..PPP..']);
const OBS = [110, 262, 390], CACT = [40, 186, 330, 440], LMP = [0, 160, 320];
const STA = [[70, 26], [86, 26], [102, 40], [110, 46], [118, 40], [200, 22], [214, 22], [228, 22], [254, 40], [262, 46], [270, 40], [340, 24], [354, 24], [382, 40], [390, 46], [398, 40], [450, 22], [464, 22]];
const PEB = (() => { const r = mulberry32(3); return Array.from({length: 90}, () => ({x: Math.floor(r() * LEN), y: Math.floor(r() * 24), w: 1 + Math.floor(r() * 4), c: r() > 0.5})); })();
const NS = (() => { const r = mulberry32(5); return Array.from({length: 60}, () => ({x: Math.floor(r() * GW), y: Math.floor(r() * 60), p: Math.floor(r() * 4)})); })();
const dune = (seed: number, len: number, a: number) => Array.from({length: len}, (_, x) => Math.round(a * (Math.sin((x / len) * TAU + seed) + 0.5 * Math.sin((x / len) * TAU * 2 + seed * 2) + 0.3 * Math.sin((x / len) * TAU * 3 + seed))));
const D1 = dune(1, 160, 6), D2 = dune(2.4, 240, 6);
const path = (d: number[], y: number) => { let p = `M0 ${GH}`; for (let r = 0; r < 4; r++) d.forEach((v, x) => { if (x + r * d.length <= 480) p += `V${y - v}h1`; }); return p + `V${GH}Z`; };
const P1 = path(D1, 84), P2 = path(D2, 95);
const Mosque: React.FC<{x: number}> = ({x}) => <g transform={`translate(${Math.round(x)} 0)`} fill="#7a3f86">{[[0, 58, 4, 30], [1, 54, 2, 4], [46, 58, 4, 30], [47, 54, 2, 4], [8, 72, 34, 16], [14, 66, 22, 6], [16, 62, 18, 4], [18, 59, 14, 3], [21, 57, 8, 2], [24, 53, 2, 4]].map(([a, b, c, d], i) => <rect key={i} x={a} y={b} width={c} height={d} />)}<g fill="#ffc46b">{[[12, 77, 3, 5], [23, 76, 4, 12], [34, 77, 3, 5], [1, 64, 2, 3], [47, 64, 2, 3]].map(([a, b, c, d], i) => <rect key={i} x={a} y={b} width={c} height={d} />)}</g></g>;

export const M472PixelCamelRun: React.FC = () => {
  const t = useT(), sc = t * LEN, CXP = 58, tick = Math.floor(t * 80);
  const wrap = (x: number, L = LEN) => ((((x - sc) % L) + L + 60) % L) - 60;
  const jump = Math.max(...OBS.map((o) => { const q = (sc + CXP + 12 - o + 34) / 68, w = ((q * 68 + LEN) % LEN) / 68; return w >= 0 && w <= 1 ? 4 * w * (1 - w) : 0; })) * 38;
  const air = jump > 1, ph = Math.floor(t * 100) % 4;
  const legs = air ? [[4, 7, -1], [7, 6, -1], [13, 6, 1], [16, 7, 1]] : [[4, 0], [7, 2], [13, 1], [16, 3]].map(([x, o]) => { const q = (ph + o) % 4; return [x + [1, 0, -1, 0][q], q === 3 ? 7 : 9, 0]; });
  const cy = GY - 26 - jump + (air ? 0 : ph % 2);
  const sky = ['#2b1a5e', '#3a2070', '#552a80', '#7a3788', '#a64a86', '#cf6480', '#f08a72', '#ffb06a', '#ffd083'];
  return (
    <AbsoluteFill style={{background: '#2b1a5e'}}>
      <svg viewBox={`0 0 ${GW} ${GH}`} width={W} height={H} shapeRendering="crispEdges">
        <defs>{sky.slice(1).map((c, i) => <pattern key={i} id={'d' + i} width={2} height={2} patternUnits="userSpaceOnUse"><rect width={1} height={1} fill={c} /><rect x={1} y={1} width={1} height={1} fill={c} /></pattern>)}</defs>
        {sky.map((c, i) => <g key={i}><rect y={i * 11} width={GW} height={12} fill={c} />{i > 0 && <rect y={i * 11 - 2} width={GW} height={2} fill={`url(#d${i - 1})`} />}</g>)}
        {NS.map((s, i) => (tick >> 2) % 4 !== s.p && <rect key={i} x={s.x} y={s.y * 0.7 | 0} width={1} height={1} fill={i % 5 ? '#fff4d8' : '#ffd84a'} opacity={s.y > 36 ? 0.5 : 0.9} />)}
        <g fill="#fff0b4">{Array.from({length: 23}, (_, y) => { const dy = y - 11, o = Math.sqrt(Math.max(0, 11.4 ** 2 - dy * dy)), i2 = 9.4 ** 2 - (dy + 1.5) ** 2, x0 = Math.round(190 - o), x1 = i2 > 0 ? Math.round(194.5 - Math.sqrt(i2)) : Math.round(190 + o); return x1 > x0 ? <rect key={y} x={x0} y={14 + y} width={x1 - x0} height={1} /> : null; })}</g>
        {[0, 1, 2].map((k) => <Mosque key={k} x={((k * 160 + 70 - sc / 3) % 480 + 480) % 480 - 60} />)}
        <g transform={`translate(${-Math.round((sc / 3) % 160)} 0)`}><path d={P1} fill="#b0527c" /><path d={P1} fill="#d06e7c" transform="translate(3 2)" opacity={0.5} /></g>
        <g transform={`translate(${-Math.round((sc / 2) % 240)} 0)`}><path d={P2} fill="#d8745c" /><path d={P2} fill="#f0935f" transform="translate(4 3)" /></g>
        <rect y={GY} width={GW} height={GH - GY} fill="#e89a4c" /><rect y={GY} width={GW} height={2} fill="#ffd486" /><rect y={GY + 10} width={GW} height={GH} fill="#c77436" /><rect y={GY + 20} width={GW} height={GH} fill="#a3562f" />
        {PEB.map((p, i) => <R key={i} x={wrap(p.x)} y={GY + 3 + p.y} w={p.w} h={1} c={p.c ? '#ffc777' : '#8d4426'} />)}
        {LMP.map((x, i) => <g key={i}><R x={wrap(x) - 4} y={GY - 20} w={15} h={14} c="#ffd84a" o={(tick >> 1) % 2 ? 0.22 : 0.14} /><Sp s={LAMP} x={wrap(x)} y={GY - 16} /></g>)}
        {CACT.map((x, i) => <Sp key={i} s={CAC} x={wrap(x)} y={GY - 10} />)}
        {OBS.map((x, i) => <Sp key={i} s={ROCK} x={wrap(x) - 5} y={GY - 6} />)}
        {STA.map(([x, h], i) => {
          const px = wrap(x), py = GY - h - 6 + ((tick >> 2) + i) % 2, d = CXP + 20 - px;
          if (d > 0 && d < 200) { if (d > 14) return null; const q = d / 14, r = 2 + q * 8; return <g key={i}>{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <R key={k} x={px + 3 + Math.cos((k / 8) * TAU) * r} y={py + 3 + Math.sin((k / 8) * TAU) * r - q * 5} w={q < 0.6 ? 2 : 1} h={q < 0.6 ? 2 : 1} c={k % 2 ? '#fff4d8' : '#ffd84a'} />)}</g>; }
          const fr = [0, 1, 2, 1][(tick + i) % 4 >> 0]; return <Sp key={i} s={STARS[fr]} x={px} y={py} />;
        })}
        <R x={CXP + 4} y={GY + 2} w={18 - Math.round(jump / 6)} h={2} c="#8d4426" o={0.7} />
        <g transform={`translate(${CXP} ${Math.round(cy)})`}>{legs.map(([x, h, k], i) => <g key={i} fill={i % 2 ? PAL.D : PAL.B}>{k ? <><rect x={x} y={16} width={3} height={3} /><rect x={x + k * 2} y={18} width={3} height={h - 4} /></> : <><rect x={x} y={16} width={3} height={h - 1} /><rect x={x} y={16 + h - 1} width={4} height={1} fill={PAL.E} /></>}</g>)}<Sp s={CAMEL} x={0} y={0} /></g>
        {!air && [0, 1, 2].map((k) => { const q = ((t * 25 + k / 3) % 1); return <R key={k} x={CXP + 1 - q * 12} y={GY - 1 - q * 5} w={q < 0.5 ? 2 : 1} h={q < 0.5 ? 2 : 1} c="#ffe0a6" o={0.8} />; })}
        <g>{[0, 1, 2, 3, 4].map((i) => <Sp key={i} s={STARS[0]} x={8 + i * 10} y={7} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
