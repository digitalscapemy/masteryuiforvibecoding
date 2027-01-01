// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';


const PC = ['#f2b62c', '#f7d35c', '#e8892a'], BC = ['#1f4fa8', '#2b6cc8', '#173a86', '#3f8be0', '#234a9c'];
/** Antena orbit mekar seperti bunga; kelopak menyala dan gelombang keluar, kaca warna. */
export const Z0337SignalBloom: React.FC = () => {
  const t = useT();
  const pet = (L, w) => `M0 -110C${w} ${-L * 0.45} ${w} ${-L * 0.8} 0 ${-L}C${-w} ${-L * 0.8} ${-w} ${-L * 0.45} 0 -110Z`, gl = (p) => pulse((t * 2) % 1, p, 0.24);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="g"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><radialGradient id="v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.45" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#020410" stopOpacity="0.65" /></radialGradient></defs><rect width={W} height={H} fill="#0d1230" /><g transform="translate(960 540)" stroke="#0a0c18" strokeLinejoin="round">
{Array.from({length: 7}, (_, k) => { const q0 = 1180 - k * 130, n = 32; return Array.from({length: n}, (_, i) => { const a = (i + (k % 2) * 0.5) * TAU / n, b = a + TAU / n, q1 = q0 - 130, u = (q0 - 400) / 780, w = gl(((u * 1) % 1 + 1) % 1), c = BC[(i * 3 + k * 2) % 5]; return <g key={k + '-' + i}><path d={`M${Math.cos(a) * q0} ${Math.sin(a) * q0}A${q0} ${q0} 0 0 1 ${Math.cos(b) * q0} ${Math.sin(b) * q0}L${Math.cos(b) * q1} ${Math.sin(b) * q1}A${q1} ${q1} 0 0 0 ${Math.cos(a) * q1} ${Math.sin(a) * q1}Z`} fill={(i + k * 3) % 11 === 0 ? '#b8322e' : c} strokeWidth={9} />{w > 0.02 && <path d={`M${Math.cos(a) * q0} ${Math.sin(a) * q0}A${q0} ${q0} 0 0 1 ${Math.cos(b) * q0} ${Math.sin(b) * q0}L${Math.cos(b) * q1} ${Math.sin(b) * q1}A${q1} ${q1} 0 0 0 ${Math.cos(a) * q1} ${Math.sin(a) * q1}Z`} fill="#bfe4ff" strokeWidth={9} fillOpacity={w * 0.5} />}</g>; }); })}
<g transform={`rotate(${-t * 60})`}>{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30 + 15})`}><path d={pet(470, 92)} fill={i % 2 ? '#a8262c' : '#d2402f'} strokeWidth={11} /><path d="M0 -110V-470" strokeWidth={6} /><path d={pet(470, 92)} fill="#ffc9a0" stroke="none" opacity={gl(0.55) * 0.45} /></g>)}</g>
<g transform={`rotate(${t * 90})`}>{Array.from({length: 8}, (_, i) => { const s = 1 + 0.06 * wave(t, 2); return <g key={i} transform={`rotate(${i * 45}) scale(${s})`}><path d={pet(360, 118)} fill={PC[i % 2]} strokeWidth={11} /><path d={pet(290, 56)} fill={PC[2]} strokeWidth={8} /><path d="M0 -290V-360M0 -190L-62 -240M0 -190L62 -240" strokeWidth={7} /><path d={pet(360, 118)} fill="#fff8d8" stroke="none" opacity={gl(0.3) * 0.55} /></g>; })}</g>
<circle r={128} fill="#173a86" strokeWidth={12} />{Array.from({length: 16}, (_, i) => { const a = i * TAU / 16; return <path key={i} d={`M${Math.cos(a) * 70} ${Math.sin(a) * 70}L${Math.cos(a) * 128} ${Math.sin(a) * 128}`} strokeWidth={7} />; })}<circle r={100} fill="none" strokeWidth={6} />{Array.from({length: 16}, (_, i) => { const a = (i + 0.5) * TAU / 16, w = pulse((t * 4) % 1, i / 16, 0.18); return <circle key={i} cx={Math.cos(a) * 114} cy={Math.sin(a) * 114} r={9} fill={w > 0.3 ? '#fff3c0' : '#3f8be0'} strokeWidth={4} />; })}<circle r={70} fill="#f2b62c" strokeWidth={10} /><circle r={34} fill="#fff3c0" strokeWidth={8} /><circle r={240} fill="url(#g)" stroke="none" opacity={0.2 + gl(0.1) * 0.6} /></g><rect width={W} height={H} fill="url(#v)" />
    </svg></AbsoluteFill>
  );
};
