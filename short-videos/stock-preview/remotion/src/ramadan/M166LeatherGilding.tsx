import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kulit buku berkelepak dalam ruang CSS 3D; roda loyang menggolek di bingkai dan meninggalkan jejak emas yang menyejuk. */
const BW = 620, BH = 800, M = 46, w = BW - 2 * M, h = BH - 2 * M, L = 2 * (w + h);
const at = (p: number) => { let s = (((p % 1) + 1) % 1) * L; if (s < w) return [M + s, M, 0]; s -= w; if (s < h) return [M + w, M + s, 90]; s -= h; if (s < w) return [M + w - s, M + h, 180]; s -= w; return [M, M + h - s, 270]; };
const PORE = (() => { const r = mulberry32(21); return Array.from({length: 420}, () => ({x: r() * BW, y: r() * BH, s: 0.8 + r() * 2.2, o: 0.1 + r() * 0.2})); })();
const Tool: React.FC<{c: string; o?: number}> = ({c, o = 1}) => (
  <g stroke={c} fill="none" opacity={o}>
    <rect x={M + 22} y={M + 22} width={w - 44} height={h - 44} strokeWidth={3} />
    <g transform={`translate(${BW / 2} ${BH / 2})`}>
      <path d={`M0 -210C26 -186 40 -196 52 -170C70 -176 78 -160 78 -140C104 -138 110 -112 100 -92C128 -76 134 -40 134 0C134 40 128 76 100 92C110 112 104 138 78 140C78 160 70 176 52 170C40 196 26 186 0 210C-26 186 -40 196 -52 170C-70 176 -78 160 -78 140C-104 138 -110 112 -100 92C-128 76 -134 40 -134 0C-134 -40 -128 -76 -100 -92C-110 -112 -104 -138 -78 -140C-78 -160 -70 -176 -52 -170C-40 -196 -26 -186 0 -210Z`} strokeWidth={6} />
      {[0, 180].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -20C-40 -50 -40 -100 0 -150C40 -100 40 -50 0 -20ZM0 -44C-18 -66 -18 -96 0 -122C18 -96 18 -66 0 -44Z" strokeWidth={4} /><path d="M0 -236C-5 -242 -5 -250 0 -256C5 -250 5 -242 0 -236ZM0 -290C-16 -304 -14 -320 0 -334C14 -320 16 -304 0 -290Z" strokeWidth={4} /></g>)}
      {[1, -1].map((s) => <path key={s} transform={`scale(${s} 1)`} d="M22 0C60 -60 110 -30 96 10C86 40 50 34 54 8C56 -8 76 -8 76 6M22 0C40 40 60 80 40 120M22 0C40 -40 60 -80 40 -120" strokeWidth={4} />)}<circle r={16} strokeWidth={4} /><circle r={6} fill={c} />
    </g>
    {[[0, 0, 1, 1], [1, 0, -1, 1], [1, 1, -1, -1], [0, 1, 1, -1]].map(([a, b, sx, sy], i) => <g key={i} transform={`translate(${M + 22 + a * (w - 44)} ${M + 22 + b * (h - 44)}) scale(${sx} ${sy})`}><path d="M0 150C40 140 70 110 62 90C92 100 110 80 100 62C130 66 150 40 150 0" strokeWidth={5} /><path d="M10 10C50 20 60 50 40 60C24 66 18 46 32 42" strokeWidth={4} /></g>)}
  </g>
);

export const M166LeatherGilding: React.FC = () => {
  const t = useT(), ry = -24 + wave(t, 1) * 5, rx = 34 + wave(t, 1, 0.25) * 2.5, head = t, [x, y] = at(head), wheel = t * L / (TAU * 30), g = 0.55 + 0.45 * wave(t, 1, 0.1);
  const trail = Array.from({length: 110}, (_, i) => { const p = head - i / 110; const [u, v, r] = at(p); return {u, v, r, k: i / 110}; });
  /** Unjuran affine satah buku pada ketinggian z (bukan CSS 3D: lapisan GPU boleh hilang semasa render video). */
  const zr = (ry * Math.PI) / 180, xr = (rx * Math.PI) / 180, cz = Math.cos(zr), sz = Math.sin(zr), cy = Math.cos(xr), OX = 730, OY = 520;
  const pr = (x0: number, y0: number, z: number) => { const dx = x0 - BW / 2, dy = y0 - BH / 2; return [OX + dx * cz - dy * sz, OY + (dx * sz + dy * cz) * cy - z * Math.sin(xr)]; };
  const mat = (z: number) => { const o = pr(0, 0, z); return `matrix(${cz} ${sz * cy} ${-sz} ${cz * cy} ${o[0]} ${o[1]})`; };
  const [sx, sy] = pr(x, y, 3);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(1500px 1000px at 35% 40%, #a8794c 0%, #6b4226 48%, #2e1a10 100%)', overflow: 'hidden'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 9}, (_, i) => <g key={i}><path d={`M-20 ${i * 136 + 20}L1940 ${i * 136 - 60}`} stroke="#1d0f07" strokeOpacity={0.45} strokeWidth={5} /><path d={`M${-20} ${i * 136 + 80}C500 ${i * 136 + 20} 900 ${i * 136 + 110} 1940 ${i * 136}`} stroke="#d9a56c" strokeOpacity={0.12} strokeWidth={6} fill="none" /></g>)}</svg>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="cv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1f7a58" /><stop offset="0.45" stopColor="#12553d" /><stop offset="1" stopColor="#0a3627" /></linearGradient></defs>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} transform={`translate(${34} ${46}) ${mat(-46)}`} x={-i * 7} y={-i * 7} width={BW + i * 14} height={BH + i * 14} rx={i * 8} fill="#0c0502" opacity={0.11} />)}
        <rect transform={mat(-46)} width={BW} height={BH} rx={6} fill="#0c3a2c" />
        {Array.from({length: 22}, (_, i) => <rect key={i} transform={mat(-44 + i * 2)} x={8} y={8} width={BW - 14} height={BH - 16} fill={i % 3 ? '#f6ead0' : '#cdb88c'} />)}
        {[-5, -3, -1].map((z) => <rect key={z} transform={mat(z)} width={BW} height={BH} rx={6} fill="#062a1e" />)}
        <g transform={mat(0)}><rect width={BW} height={BH} rx={6} fill="url(#cv)" /><rect x={2} y={2} width={BW - 4} height={BH - 4} rx={5} fill="none" stroke="#fff" strokeOpacity={0.16} strokeWidth={3} />
              <defs><linearGradient id="gd" gradientUnits="userSpaceOnUse" x1={BW * t * 2 - BW} y1="0" x2={BW * t * 2} y2={BH * 0.6}><stop offset="0" stopColor="#b98526" /><stop offset="0.5" stopColor="#ffeaa6" /><stop offset="1" stopColor="#b98526" /></linearGradient></defs>
              {PORE.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.s} fill={i % 2 ? '#04231a' : '#5fc09a'} opacity={p.o} />)}
              <g transform="translate(-1.5 -2)"><Tool c="#04231a" o={0.8} /></g><Tool c="#e2b04a" /><Tool c="#fff3c2" o={0.42 * g} />
              <rect x={M} y={M} width={w} height={h} fill="none" stroke="#04231a" strokeWidth={24} opacity={0.65} /><rect x={M} y={M} width={w} height={h} fill="none" stroke="#a97a28" strokeWidth={17} opacity={0.75} />
              {trail.map((q, i) => <g key={i} transform={`translate(${q.u} ${q.v}) rotate(${q.r})`}><rect x={-12} y={-9} width={26} height={18} fill={q.k < 0.1 ? '#fff6cf' : '#ffd766'} opacity={(1 - q.k) ** 1.5} /></g>)}
              {Array.from({length: 92}, (_, i) => { const [u, v, r] = at((i + 0.5) / 92); return <path key={i} transform={`translate(${u} ${v}) rotate(${r})`} d="M-9 6C-9 -6 9 -6 9 6M0 5V-1" stroke="#6b4310" strokeWidth={2.6} fill="none" />; })}
        </g>
      </svg>
      <div style={{position: 'absolute', left: sx - 150, top: sy - 518, width: 300, height: 520, transformOrigin: '50% 100%', transform: `rotate(${16 + wave(t, 2) * 3}deg)`}}>
        <div style={{position: 'absolute', left: 90, top: 486, width: 190, height: 54, borderRadius: 30, background: 'radial-gradient(closest-side, rgba(0,0,0,.6), rgba(0,0,0,0))'}} />
              <svg width={300} height={520} style={{overflow: 'visible'}}>
                <defs><linearGradient id="bs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5c18" /><stop offset="0.35" stopColor="#ffe7a0" /><stop offset="0.7" stopColor="#c48f33" /><stop offset="1" stopColor="#6d450f" /></linearGradient><linearGradient id="wo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5b2f17" /><stop offset="0.35" stopColor="#c98350" /><stop offset="1" stopColor="#3f1e0e" /></linearGradient></defs>
                <path d="M136 480L128 330H172L164 480Z" fill="url(#bs)" /><path d="M118 330H182V306H118Z" fill="url(#bs)" /><path d="M122 306C96 220 100 120 128 50C136 26 164 26 172 50C200 120 204 220 178 306Z" fill="url(#wo)" /><path d="M126 270C112 200 116 130 136 66" stroke="#f3bf8c" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
                <g transform="translate(150 484)"><circle r={36} fill="#6d450f" /><circle r={34} fill="#d9a53f" /><g transform={`rotate(${wheel * 360})`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -34V-25" stroke="#6d450f" strokeWidth={6} />)}{[0, 60, 120].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 -22V22" stroke="#8a5c18" strokeWidth={5} />)}</g><circle r={9} fill="#fff0bf" /></g>
              </svg>
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(900px 700px at 30% 20%, rgba(255,226,170,.28), rgba(0,0,0,0) 70%)'}} />
    </AbsoluteFill>
  );
};
