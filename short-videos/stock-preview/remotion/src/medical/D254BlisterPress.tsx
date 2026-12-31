import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Isometrik: jalur foil bergerak langkah demi langkah; acuan panas menekan lekuk, corong mengisi tablet, penutup foil dilekat, pek dipotong. */
const C = Math.cos(Math.PI / 6), S = 0.5;
const P = (x: number, y: number, z = 0) => `${((x - y) * C).toFixed(1)} ${((x + y) * S - z).toFixed(1)}`;
const XY = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * S - z];
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => <g><path d={`M${P(x, y + b, z)}L${P(x + a, y + b, z)}L${P(x + a, y + b, z + h)}L${P(x, y + b, z + h)}Z`} fill={c[1]} /><path d={`M${P(x + a, y, z)}L${P(x + a, y + b, z)}L${P(x + a, y + b, z + h)}L${P(x + a, y, z + h)}Z`} fill={c[2]} /><path d={`M${P(x, y, z + h)}L${P(x + a, y, z + h)}L${P(x + a, y + b, z + h)}L${P(x, y + b, z + h)}Z`} fill={c[0]} /></g>;
const ST = ['#f1f6f8', '#b9c9d2', '#8ea3af'], TQ = ['#5fe0d0', '#27b5a8', '#178a82'], OR = ['#ffc46b', '#f09a35', '#c9761a'], DK = ['#5b7180', '#42545f', '#303e47'];
const sm = (x: number) => {const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k);};
const Z = 96, PK = 200; // panjang satu pek
export const D254BlisterPress: React.FC = () => {
  const t = useT(), cyc = t * 6, k = Math.floor(cyc + 1e-9), f = cyc - k, adv = sm((f - 0.55) / 0.4), press = sm(f / 0.16) * (1 - sm((f - 0.34) / 0.18));
  const packs = Array.from({length: 7}, (_, i) => -640 + (i - 1 + adv) * PK);
  const cell = (x: number, stage: number, key: string) => Array.from({length: 8}, (_, i) => {
    const [a, b] = XY(x + 28 + (i % 4) * 48, -44 + Math.floor(i / 4) * 88, Z + 1);
    return <g key={key + i}><ellipse cx={a} cy={b} rx={20} ry={11.5} fill="#8fa7b3" /><ellipse cx={a} cy={b + 2} rx={16} ry={8.5} fill={stage > 0 ? '#5f7885' : '#a9bcc6'} />{stage > 1 && <><ellipse cx={a} cy={b - 3} rx={14} ry={8} fill={i % 2 ? '#ff7f9f' : '#ffd166'} /><ellipse cx={a} cy={b - 6} rx={14} ry={8} fill={i % 2 ? '#ffb3c5' : '#ffe7a8'} /></>}{stage > 2 && <><path d={`M${a - 18} ${b - 2}A18 13 0 0 1 ${a + 18} ${b - 2}A18 9 0 0 1 ${a - 18} ${b - 2}Z`} fill="#dff7ff" opacity={0.55} /><path d={`M${a - 10} ${b - 9}q8 -5 16 -1`} stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" /></>}</g>;
  });
  const stg = (x: number) => (x < -330 ? 0 : x < -60 ? 1 : x < 190 ? 2 : 3);
  const tower = (x: number, w: number, dz: number, c: string[], head: React.ReactNode) => (
    <g><Box x={x} y={-150} a={w} b={34} h={330} c={ST} />{head}<Box x={x} y={-150} z={300} a={w} b={250} h={44} c={ST} />{[0.25, 0.75].map((q) => {const [a, b] = XY(x + w * q, 0, 300); return <path key={q} d={`M${a} ${b}V${b + 100 + dz}`} stroke="#8ea3af" strokeWidth={15} />;})}<g transform={`translate(0 ${dz})`}><Box x={x + 8} y={-84} z={168} a={w - 16} b={168} h={52} c={c} /></g></g>
  );
  return (
    <AbsoluteFill style={{background: '#d8eef2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinejoin="round">
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecf9fb" /><stop offset="1" stopColor="#a4d3dc" /></linearGradient><clipPath id="cut"><path d={`M${P(370, -200, 300)}L${P(370, 200, 300)}L${P(370, 200, -100)}L${P(1200, 200, -100)}L${P(1200, -200, 300)}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(990 600) scale(0.86)">
          <path d={`M${P(-800, -260, -40)}L${P(820, -260, -40)}L${P(820, 260, -40)}L${P(-800, 260, -40)}Z`} fill="#5b9aa6" opacity={0.3} transform="translate(0 40)" />
          <Box x={-800} y={-260} z={-40} a={1620} b={520} h={40} c={['#c3e4ea', '#8fc0ca', '#77aab5']} />
          {/* gulungan foil masuk */}
          {[[-760, 0]].map(([x], i) => {const [a, b] = XY(x, 100, 176), [c, d] = XY(x, -100, 176); return <g key={i}><path d={`M${a - 95} ${b}L${c - 95} ${d}A95 95 0 0 1 ${c + 95} ${d}L${a + 95} ${b}Z`} fill="#b9c9d2" /><circle cx={a} cy={b} r={95} fill="#e8eff3" /><circle cx={a} cy={b} r={95} fill="none" stroke="#8ea3af" strokeWidth={5} />{[70, 52, 36].map((q) => <circle key={q} cx={a} cy={b} r={q} fill="none" stroke="#b9c9d2" strokeWidth={5} />)}<g transform={`translate(${a} ${b}) rotate(${-(k + adv) * 60})`}><circle r={22} fill="#27b5a8" />{[0, 1, 2].map((q) => <path key={q} d="M0 0V-34" stroke="#27b5a8" strokeWidth={12} transform={`rotate(${q * 120})`} />)}</g></g>;})}
          <Box x={-700} y={-110} a={1060} b={220} h={78} c={DK} /><Box x={-700} y={-110} z={78} a={1060} b={220} h={12} c={['#7d95a3', '#5b7180', '#42545f']} />
          {/* jalur foil */}
          <path d={`M${P(-760, -88, Z)}L${P(360, -88, Z)}L${P(360, 88, Z)}L${P(-760, 88, Z)}Z`} fill="#dce7ec" /><path d={`M${P(-760, 88, Z)}L${P(360, 88, Z)}L${P(360, 88, Z - 6)}L${P(-760, 88, Z - 6)}Z`} fill="#a3b7c2" />
          {packs.map((x, i) => <path key={i} d={`M${P(x, -88, Z)}L${P(x, 88, Z)}`} stroke="#b9c9d2" strokeWidth={3} strokeDasharray="8 6" />)}
          {packs.filter((x) => x > -740 && x + PK < 565).map((x, i) => <g key={i}>{stg(x) > 0 && cell(x, stg(x), `${i}`)}</g>)}
          {/* stesen */}
          {tower(-440, 190, 72 * press - 36, OR, null)}
          {(() => {const [a, b] = XY(-40, 0, 250); return <g><Box x={-140} y={-150} a={190} b={34} h={330} c={ST} /><Box x={-120} y={-84} z={150} a={150} b={168} h={26} c={TQ} /><path d={`M${a - 86} ${b - 130}L${a - 34} ${b - 20}V${b + 30}H${a + 34}V${b - 20}L${a + 86} ${b - 130}Z`} fill="#dff7ff" opacity={0.85} stroke="#8ea3af" strokeWidth={5} /><ellipse cx={a} cy={b - 130} rx={86} ry={34} fill="#fff" stroke="#8ea3af" strokeWidth={5} />{Array.from({length: 17}, (_, i) => <ellipse key={i} cx={a - 60 + (i % 7) * 20} cy={b - 138 + Math.floor(i / 7) * 13 + wave(t, 12, i * 0.13) * 2} rx={12} ry={7.5} fill={i % 2 ? '#ff9ab3' : '#ffe08a'} stroke={i % 2 ? '#e0607f' : '#dba52a'} strokeWidth={2} />)}{[0, 1, 2].map((i) => {const u = (t * 12 + i / 3) % 1; return <ellipse key={i} cx={a - 14 + i * 14} cy={b + 34 + u * 76} rx={9} ry={6} fill={i % 2 ? '#ff9ab3' : '#ffe08a'} opacity={1 - u * u} />;})}</g>;})()}
          {tower(96, 180, 72 * press - 36, TQ, null)}
          {/* pemotong & pek siap */}
          <Box x={352} y={-130} a={18} b={260} h={88} c={OR} />
          {(() => {const pack = (x: number, z: number) => <><path d={`M${P(x, -88, z - 6)}L${P(x + 194, -88, z - 6)}L${P(x + 194, 88, z - 6)}L${P(x, 88, z - 6)}Z`} fill="#8ea3af" /><path d={`M${P(x, -88, z)}L${P(x + 194, -88, z)}L${P(x + 194, 88, z)}L${P(x, 88, z)}Z`} fill="#dce7ec" stroke="#b9c9d2" strokeWidth={3} /><g transform={`translate(0 ${Z - z})`}>{cell(x, 3, 'p' + x)}</g></>; return <>{[2, 1, 0].map((i) => {const u = i + adv, q = Math.min(1, u); return <g key={i} opacity={i === 2 ? 1 - adv : 1}>{pack(360 + u * 92, Z - q * q * 84 + i * 0)}</g>;})}{adv > 0 && pack(160 + adv * PK, Z)}</>;})()}
          <Box x={352} y={-130} z={98 + 66 * (1 - press)} a={18} b={260} h={40} c={OR} />{[-120, 120].map((y) => {const [a, b] = XY(361, y, 88); return <path key={y} d={`M${a} ${b}v-150`} stroke="#8ea3af" strokeWidth={13} />;})}
          {/* wap haba */}
          {[0, 1, 2].map((i) => {const u = (t * 3 + i / 3) % 1, [a, b] = XY(-345 + i * 20, -60, 390); return <circle key={i} cx={a + wave(t, 2, i / 3) * 14} cy={b - u * 130} r={(12 + u * 26) * Math.sin(u * Math.PI)} fill="#fff" opacity={0.75} />;})}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
