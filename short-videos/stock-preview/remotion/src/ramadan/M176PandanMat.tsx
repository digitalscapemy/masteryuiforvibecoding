import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tikar mengkuang gaya papercut: bilah melintang menyusup masuk satu demi satu di antara bilah menegak, kemudian ditarik keluar. */
const S = 92, NV = 13, NH = 11;
const VC = ['#7fb24a', '#a6cf63', '#7fb24a', '#f2c84b', '#7fb24a', '#a6cf63', '#d8433b', '#a6cf63', '#7fb24a', '#f2c84b', '#7fb24a', '#a6cf63', '#7fb24a'];
const HC = ['#f8ecc8', '#e8d49a', '#d8433b', '#f8ecc8', '#e8d49a', '#4d8a3c', '#e8d49a', '#f8ecc8', '#d8433b', '#e8d49a', '#f8ecc8'];
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const back = (v: number) => { const x = Math.max(0, Math.min(1, v)); return 1 - Math.pow(1 - x, 3); };
const TIP = (() => { const r = mulberry32(4); return Array.from({length: 40}, () => r()); })();
const LEAF = (() => { const r = mulberry32(14); return Array.from({length: 9}, (_, i) => ({x: -40 + i * 74 + r() * 30, a: -62 + i * 15 + r() * 8, l: 300 + r() * 190, c: ['#3f7a35', '#5d9a44', '#2f6630'][i % 3]})); })();

export const M176PandanMat: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.5) % 1;
  const pos = (j: number) => (1 - back((t - 0.02 - j * 0.034) / 0.12)) + sm((t - 0.62 - (NH - 1 - j) * 0.022) / 0.13);
  const sh = 'drop-shadow(7px 10px 5px rgba(60,28,8,.38))';
  return (
    <AbsoluteFill style={{background: '#f2a65a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#f7c27c" /><stop offset="1" stopColor="#e27f45" /></linearGradient><linearGradient id="fb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.14" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* lapisan kertas latar */}
        <path d="M0 700C260 640 420 820 700 800S1100 960 1240 1080H0Z" fill="#fbdca8" style={{filter: 'drop-shadow(0 -8px 6px rgba(90,40,10,.25))'}} /><path d="M0 850C240 800 400 930 620 940S860 1030 900 1080H0Z" fill="#fff0cf" style={{filter: 'drop-shadow(0 -6px 5px rgba(90,40,10,.22))'}} />
        <g transform="translate(1210 470) rotate(-32) translate(-598 -506)">
          <rect x={-20} y={-20} width={NV * S + 40} height={NH * S + 40} fill="#5a2a0c" opacity={0.22} transform="translate(26 34)" />
          {/* menegak */}
          {VC.map((c, i) => { const a = TIP[i] * 50 + 60, b = TIP[i + 14] * 50 + 60; return <g key={i} transform={`translate(${i * S} 0)`} filter="none"><path d={`M8 ${-a + 14}L${S / 2} ${-a - 16}L${S - 4} ${-a + 14}V${NH * S + b}L${S / 2} ${NH * S + b - 24}L8 ${NH * S + b}Z`} fill="#5a2a0c" opacity={0.35} transform="translate(8 9)" /><path d={`M4 ${-a + 14}L${S / 2} ${-a - 16}L${S - 4} ${-a + 14}V${NH * S + b}L${S / 2} ${NH * S + b - 24}L4 ${NH * S + b}Z`} fill={c} /><rect x={4} y={-a + 14} width={S - 8} height={NH * S + a + b - 40} fill="url(#fb)" /><path d={`M${S * 0.3} ${-a + 20}V${NH * S + b - 30}M${S * 0.7} ${-a + 20}V${NH * S + b - 30}`} stroke="#2f4a12" strokeWidth={2} opacity={0.18} /></g>; })}
          {/* melintang + bahagian menegak yang menindih */}
          {HC.map((c, j) => { const p = pos(j); if (p > 0.995) return null; const dx = p * 1900 * (j % 2 ? 1 : 1), a = TIP[j + 20] * 50 + 60; return (
            <g key={j}><g transform={`translate(${dx} ${j * S})`}><path d={`M${-a} 12L${-a + 26} ${S / 2}L${-a} ${S - 4}H${NV * S + a}L${NV * S + a + 26} ${S / 2}L${NV * S + a} 12Z`} fill="#5a2a0c" opacity={0.36} transform="translate(7 10)" /><path d={`M${-a} 4L${-a + 26} ${S / 2}L${-a} ${S - 4}H${NV * S + a}L${NV * S + a + 26} ${S / 2}L${NV * S + a} 4Z`} fill={c} /><path d={`M${-a} 6H${NV * S + a}`} stroke="#fff" strokeWidth={5} opacity={0.4} /><path d={`M${-a + 20} ${S * 0.32}H${NV * S + a}M${-a + 20} ${S * 0.68}H${NV * S + a}`} stroke="#6d4a12" strokeWidth={2} opacity={0.2} /></g>
              {VC.map((vc, i) => ((i + j) % 2 === 0 && i * S + S > dx - a ? <g key={i} transform={`translate(${i * S} ${j * S})`}><path d={`M12 2H${S + 4}V${S + 4}H12Z`} fill="#5a2a0c" opacity={0.28} transform="translate(5 3)" /><path d={`M4 -5C20 -9 70 -9 ${S - 4} -5V${S + 5}C70 ${S + 9} 20 ${S + 9} 4 ${S + 5}Z`} fill={vc} /><rect x={4} y={-4} width={S - 8} height={S + 8} fill="url(#fb)" /><path d={`M${S * 0.3} -4V${S + 4}M${S * 0.7} -4V${S + 4}`} stroke="#2f4a12" strokeWidth={2} opacity={0.2} /></g> : null))}
            </g>); })}
        </g>
        {/* daun mengkuang hadapan */}
        <g transform="translate(60 1130)" style={{filter: sh}}>{LEAF.map((l, i) => <g key={i} transform={`translate(${l.x * 0.35} 0) rotate(${l.a + wave(t0, 1, i * 0.11) * 3.5})`}><path d={`M-20 0C-26 ${-l.l * 0.5} -12 ${-l.l * 0.85} 0 ${-l.l}C12 ${-l.l * 0.85} 26 ${-l.l * 0.5} 20 0Z`} fill={l.c} /><path d={`M0 0V${-l.l * 0.94}`} stroke="#c9e48a" strokeWidth={4} opacity={0.6} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
