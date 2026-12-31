import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** CSS 3D: rasuk lampu merah jambu meluncur atas dulang microgreens; barisan daun menegak dan menyala bila dilalui. */
const ROWS = 17, DZ = 74, TW = 1500, TD = ROWS * DZ;
const r0 = mulberry32(375);
const PL = Array.from({length: ROWS}, () => Array.from({length: 46}, (_, i) => ({x: 14 + (i * (TW - 28)) / 45 + (r0() - 0.5) * 20, h: 0.75 + r0() * 0.5, a: (r0() - 0.5) * 22, c: Math.floor(r0() * 3), p: r0() * 0.2})));
const G = [['#8fe05a', '#4fae3c'], ['#c4f06a', '#74bf42'], ['#a6e88a', '#3f9a58']];

export const F375GantryMicrogreens: React.FC = () => {
  const t = useT(), pos = 0.5 - 0.5 * Math.cos(t * Math.PI * 2), bz = 40 + pos * (TD - 80); // jarak dari depan
  const P: React.CSSProperties = {position: 'absolute', left: 0, top: 0};
  const at = (x: number, y: number, z: number, r = '') => `translate3d(${x}px, ${y}px, ${z}px) ${r}`;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 62%, #6a2470 0%, #35124c 45%, #130a26 100%)', perspective: '1500px', perspectiveOrigin: '50% 8%', overflow: 'hidden'}}>
      <div style={{...P, width: TW, height: 0, transformStyle: 'preserve-3d', transform: `translate3d(${(W - TW) / 2}px, 800px, -120px)`}}>
        {/* lantai */}
        <div style={{...P, width: 5200, height: 3600, left: -1850, transformOrigin: '50% 0', transform: at(0, 190, -2900, 'rotateX(90deg)') + ' translateY(0px)', background: 'repeating-linear-gradient(90deg, #ff5fc822 0 3px, transparent 3px 130px), repeating-linear-gradient(0deg, #ff5fc822 0 3px, transparent 3px 130px)'}} />
        {/* dulang: dasar + dinding */}
        <div style={{...P, width: TW + 60, height: TD + 60, left: -30, transformOrigin: '50% 0', transform: at(0, 40, 30, 'rotateX(90deg)') + ` translateY(${-TD - 60}px)`, background: '#2a1c22'}} />
        <div style={{...P, width: TW + 60, height: 90, left: -30, transform: at(0, 6, -TD - 20), background: '#43315a'}} />
        {PL.map((row, j) => ROWS - 1 - j).map((j) => {
          const z = j * DZ, d = Math.abs(z + 20 - bz), lit = Math.exp(-((d / 130) ** 2)), grow = 0.68 + 0.42 * Math.exp(-((d / 230) ** 2));
          return (
            <svg key={j} width={TW} height={260} viewBox={`0 0 ${TW} 260`} style={{...P, top: -212, overflow: 'visible', transform: at(0, 0, -z - 20)}}>
              <rect x={0} y={224} width={TW} height={34} fill={`rgb(${62 + lit * 90},${38 + lit * 20},${44 + lit * 70})`} />
              {PL[j].map((p, i) => {
                const s = p.h * grow, sw = wave(t, 2, p.p + i * 0.02 + j * 0.05) * 3 + p.a * (1 - lit * 0.7);
                return <g key={i} transform={`translate(${p.x} 236) rotate(${sw}) scale(${s})`}><path d="M-2.4 0L-1.6 -106H1.6L2.4 0Z" fill={lit > 0.5 ? '#ffd9f2' : '#c9a6d0'} /><path d="M0 -104C-8 -132 -40 -140 -50 -122C-52 -104 -22 -96 0 -104Z" fill={G[p.c][0]} /><path d="M0 -104C8 -132 40 -140 50 -122C52 -104 22 -96 0 -104Z" fill={G[p.c][1]} /></g>;
              })}
              <rect x={-10} y={40} width={TW + 20} height={220} fill="#1a0826" opacity={0.42 * (1 - lit) * (0.3 + (j / ROWS) * 0.5)} style={{mixBlendMode: 'multiply'}} />
            </svg>
          );
        })}
        <div style={{...P, width: TW + 60, height: 96, left: -30, transform: at(0, 4, 32), background: 'linear-gradient(#8a68b0, #3f2b5a)', borderRadius: 10}} />
        {/* rel sisi */}
        {[-90, TW + 50].map((x) => <React.Fragment key={x}><div style={{...P, width: 40, height: TD + 160, transformOrigin: '50% 0', transform: at(x, -330, 80, 'rotateX(90deg)') + ` translateY(${-TD - 160}px)`, background: 'linear-gradient(#bfa6e6, #6f55a0)'}} /><div style={{...P, width: 40, height: 520, transform: at(x, -330, 80), background: 'linear-gradient(90deg,#d6c4f4,#6f55a0)'}} /><div style={{...P, width: 40, height: 520, transform: at(x, -330, -TD - 80), background: '#5a4488'}} /></React.Fragment>)}
        {/* gantri + tirai cahaya */}
        <div style={{...P, width: TW + 180, height: 330, left: -90, transform: at(0, -330, -bz), background: 'linear-gradient(rgba(255,120,220,0.62), rgba(255,90,210,0.16) 60%, rgba(255,90,210,0))', clipPath: 'polygon(6% 0, 94% 0, 99% 100%, 1% 100%)'}} />
        <div style={{...P, width: TW + 220, height: 52, left: -110, transform: at(0, -372, -bz + 34), background: 'linear-gradient(#ffffff, #c5b3e6 45%, #6f55a0)', borderRadius: 12}} />
        <svg width={TW + 180} height={40} viewBox={`0 0 ${TW + 180} 40`} style={{...P, left: -90, transform: at(0, -326, -bz + 34)}}>{Array.from({length: 40}, (_, i) => <rect key={i} x={12 + i * 41.4} y={3} width={30} height={15} rx={6} fill={i % 4 === 1 ? '#9fd0ff' : '#ffc4ef'} opacity={0.85 + 0.15 * wave(t, 6, i * 0.1)} />)}</svg>
        {[-128, TW + 68].map((x) => <div key={x} style={{...P, width: 60, height: 84, transform: at(x, -384, -bz + 36), background: 'linear-gradient(#ffb35c, #e0702e)', borderRadius: 12}} />)}
      </div>
      <AbsoluteFill style={{background: 'linear-gradient(#130a26 0%, #130a2600 34%), radial-gradient(ellipse at 50% 60%, transparent 55%, #05030acc 100%)'}} />
      <div style={{position: 'absolute', inset: 0, height: H, opacity: 0}} />
    </AbsoluteFill>
  );
};
