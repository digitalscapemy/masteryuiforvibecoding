import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {GL, Item, M, RX, RY, RZ, S, T, V} from './k13gl';
import {COIN} from './k14';
import {Cv, Grain, ring, rnd, Vig} from './k13';
const r = rnd(755), LY = ring(11).map((i) => ({x: 0.2 + r(-0.6, 5.0), z: r(-2.6, 1.9), a: r(TAU), s: r(0.42, 0.62), l: i % 3})), DU = ring(60).map(() => [r(1920), r(1080), r(1, 3.4), r()]);
const draw = (t: number) => { const it: Item[] = [], lean = 0.13 + 0.05 * wave(t, 1), pr = TAU * t * 2; it.push({m: COIN, x: M(T(1.75 + 0.16 * Math.cos(TAU * t), 1.52 * Math.cos(lean), 0.16 * Math.sin(TAU * t)), RY(pr), RZ(lean), RY(TAU * t * 4), RZ(TAU * t), S(1.52)), c: '#b9783a', rough: 0.34, metal: 0.85, tex: 1}); LY.forEach((c, i) => { const d = Math.hypot(c.x - 1.75, c.z); if (d < 1.1) return; it.push({m: COIN, x: M(T(c.x + (d < 1.6 ? 0.8 : 0), 0.05 + 0.05 * (i % 3), c.z), RY(c.a), RX(Math.PI / 2 + 0.05 * (i % 3 - 1)), S(c.s, c.s, 0.8)), c: i % 2 ? '#a8692f' : '#8f7a3e', rough: 0.45, metal: 0.8, tex: 1}); });
  return {eye: [0, 2.9, 8.6] as V, at: [0, 1.15, 0] as V, fov: 32, light: [-0.6, 0.9, 0.5] as V, lc: '#ffe2b0', li: 1.7, sky: '#8fc0b4', gnd: '#3a1e10', amb: 0.5, rim: 0.7, floor: 0, fs: 0.6, sr: 5.5, sc: '#000000', ao: [[1.75, 0, 0.7, 0.5]] as never, items: it}; };
export const X0755CashCoinSpin: React.FC = () => (<AbsoluteFill style={{background: 'radial-gradient(ellipse at 66% 62%,#4a3a2c 0%,#2b211b 38%,#120e0c 100%)'}}><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}>{ring(13).map((i) => <path key={i} d={`M-10 ${640 + i * i * 3.4}H1930`} stroke="#6b5036" strokeWidth={2 + i * 0.3} opacity={0.22} />)}{ring(40).map((i) => <path key={`g${i}`} d={`M${(i * 311) % 1900} ${650 + (i * 97) % 420}h${80 + (i * 53) % 260}`} stroke="#7a5a3c" strokeWidth={2} opacity={0.2} />)}</svg>
  <GL draw={draw} tex="if(id==1){float g=fbm(p*3.5+2.);float q=length(p.xy);float rec=smoothstep(.0,.02,.075-abs(p.z));float pa=smoothstep(.42,.62,g+.22*rec);c=mix(c,vec3(.16,.42,.34),pa*.8);m*=1.-pa*.85;r=mix(r,.8,pa);c*=.75+.45*ns(p*14.);}" />
  <Cv draw={(c, t) => { for (const [x, y, s, p] of DU) { const o = 0.5 + 0.5 * wave(t, 2, p), X = x + 24 * wave(t, 1, p), Y = y + 18 * wave(t, 1, p + 0.25); c.fillStyle = `rgba(255,220,160,${0.34 * o})`; c.beginPath(); c.arc(X, Y, s, 0, TAU); c.fill(); } }} /><Grain o={0.06} /><Vig o={0.45} /></AbsoluteFill>);
