// ============================================================================
// REAL VROID VRM + THREE.JS MTOON 3D ANIME CHARACTER STUDIO (v4 MAGNUM OPUS)
// - Official/CC0 Sparse-Compressed VRoid .vrm models (2.4-3.4 MB) + local .vrm import
// - Hand-Painted Hanfu Brocade UV + 3D Wide Xianxia Sleeves (广袖仙袂) + Pleated
//   Open-Front Silk Over-Skirt + Brocade Sash + Tang Yingluo + Animated Silk Pibo
// - 4 Sculpted & Painted 3D Guofeng Weapons (渡灯剑 / 油纸伞 / 朱雀扇 / 敦煌琵琶)
// - 6 3D Headgears (incl. Curved Fox Ears & Crane Crystal Crown) + Animated 3D Fox Tail
// - True Anime Heterochromia (异色双瞳) + Dual-Tone Ombre Hair + Full 3D Facial Sculpt
// - 3 Real-Time 3D Studio Lighting Moods (江南烟雨 / 敦煌落霞 / 长安夜月)
// - 7-Pose Animated 3D Hero Baker (run0-3, glide, grapple, slash) + Parry Cut-In +
//   720x1280 High-Res Guofeng 3D Poster Generator + Compact Shareable Face Codes!
// ============================================================================
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';

export const SKIN_TONES = [
  { name: '凝脂白', hex: '#fff4ee', tint: [1.02, 0.99, 0.98], shade: [0.92, 0.80, 0.80] },
  { name: '暖瓷粉', hex: '#ffe8de', tint: [1.00, 0.95, 0.92], shade: [0.89, 0.74, 0.73] },
  { name: '自然杏', hex: '#f5d6be', tint: [0.96, 0.89, 0.82], shade: [0.83, 0.69, 0.62] },
  { name: '敦煌蜜', hex: '#e3b895', tint: [0.89, 0.77, 0.66], shade: [0.73, 0.57, 0.47] },
  { name: '冰玉白', hex: '#f5eff8', tint: [0.98, 0.96, 1.02], shade: [0.83, 0.79, 0.90] },
  { name: '绯霞润', hex: '#fad9ce', tint: [1.01, 0.91, 0.88], shade: [0.88, 0.70, 0.70] }
];

export const EYE_COLORS = [
  { name: '琥珀金', hex: '#f59e0b', top: '#692a06', mid: '#f59e0b', bot: '#fef08a' },
  { name: '翠玉青', hex: '#14b8a6', top: '#04473c', mid: '#14b8a6', bot: '#99f6e4' },
  { name: '朱砂红', hex: '#ef4444', top: '#730f1a', mid: '#ef4444', bot: '#fecaca' },
  { name: '星海蓝', hex: '#3b82f6', top: '#172d78', mid: '#3b82f6', bot: '#bae6fd' },
  { name: '紫罗兰', hex: '#8b5cf6', top: '#43148a', mid: '#8b5cf6', bot: '#e9d5ff' },
  { name: '樱花粉', hex: '#ec4899', top: '#7a1240', mid: '#ec4899', bot: '#fbcfe8' },
  { name: '碧落绿', hex: '#22c55e', top: '#114726', mid: '#22c55e', bot: '#bbf7d0' },
  { name: '墨玉黑', hex: '#334155', top: '#0b1120', mid: '#334155', bot: '#cbd5e1' }
];

export const HAIR_COLORS = [
  { name: '原画发色', hex: '#8c6248', keepOrig: true, root: '#5c3c28', mid: '#8c6248', tip: '#c48d62', shadeHex: '#5a3b2c', brow: '#5b3f30' },
  { name: '霜雪冰银', hex: '#f2f7ff', root: '#eef4ff', mid: '#ffffff', tip: '#9ec9ff', shadeHex: '#b4c6e8', brow: '#64748b' },
  { name: '玄墨青冥', hex: '#232d42', root: '#151a28', mid: '#232d42', tip: '#2a8f8f', shadeHex: '#0c101c', brow: '#1a1f2c' },
  { name: '朱雀流焰', hex: '#e63c50', root: '#9c162c', mid: '#e63c50', tip: '#f5b041', shadeHex: '#8a172e', brow: '#7f1d1d' },
  { name: '鎏金晚茶', hex: '#f0bc68', root: '#c48636', mid: '#f0bc68', tip: '#ffeab5', shadeHex: '#aa702c', brow: '#7c4a1a' },
  { name: '青黛星海', hex: '#3d78cc', root: '#1d3c78', mid: '#3d78cc', tip: '#7ce8f5', shadeHex: '#1f4280', brow: '#1e3a5f' },
  { name: '落樱蜜桃', hex: '#ffb5ce', root: '#f082aa', mid: '#ffb5ce', tip: '#ffe0b8', shadeHex: '#cf678e', brow: '#9d4c66' },
  { name: '暮紫烟霞', hex: '#a47ae8', root: '#5b349c', mid: '#a47ae8', tip: '#f9b5d6', shadeHex: '#5c399c', brow: '#4c1d95' }
];

export const LIP_COLORS = [
  { name: '清润淡', hex: '#f3aba4', alpha: 0.25 },
  { name: '樱花粉', hex: '#f472b6', alpha: 0.46 },
  { name: '朱砂红', hex: '#e11d48', alpha: 0.52 },
  { name: '蜜桃橘', hex: '#fb923c', alpha: 0.44 },
  { name: '豆沙玫', hex: '#db5b7a', alpha: 0.48 }
];

export const OUTFIT_THEMES = [
  { name: '原版雅韵', hex: '#e2e8f0', keepOrig: true, topA: '#238286', topB: '#0f4c54', lapel: '#fff8ec', trim: '#f5cb54', sashA: '#c8233a', sashB: '#7a0f22', skirtA: '#13565e', skirtB: '#092a34', ribbonA: '#5eead4', ribbonB: '#fef08a' },
  { name: '翠谷青莲', hex: '#14787a', topA: '#228e92', topB: '#0d4e56', lapel: '#fff9ed', trim: '#f6d160', sashA: '#cf243c', sashB: '#7c0f24', skirtA: '#16666d', skirtB: '#0a2d36', ribbonA: '#4ae3cc', ribbonB: '#fef08a', botHex: '#122630', botShadeHex: '#08141c' },
  { name: '朱雀鎏金', hex: '#c2263b', topA: '#d62f46', topB: '#7d1024', lapel: '#fff6e3', trim: '#fde047', sashA: '#f59e0b', sashB: '#b45309', skirtA: '#9f1239', skirtB: '#4c0519', ribbonA: '#fda4af', ribbonB: '#fde047', botHex: '#28101c', botShadeHex: '#12060c' },
  { name: '玄墨剑客', hex: '#263447', topA: '#2b3b52', topB: '#121b2b', lapel: '#e6f7f5', trim: '#eab308', sashA: '#0d9488', sashB: '#064e3b', skirtA: '#1d2d40', skirtB: '#0b1420', ribbonA: '#67e8f9', ribbonB: '#fde68a', botHex: '#10222b', botShadeHex: '#071218' },
  { name: '敦煌落霞', hex: '#cc6b2e', topA: '#df7436', topB: '#8a3519', lapel: '#fff5e0', trim: '#fef08a', sashA: '#9f1239', sashB: '#500724', skirtA: '#b45309', skirtB: '#5c210c', ribbonA: '#fdba74', ribbonB: '#fef08a', botHex: '#3b151e', botShadeHex: '#1e080e' }
];

export const STUDIO_MOODS = [
  { id: 0, name: '江南烟雨', keyHex: '#fffaf2', keyInt: 1.38, skyHex: '#e6faf8', gndHex: '#18343b', rimHex: '#fde68a', rimInt: 0.48, moteA: [1.0, 0.78, 0.86], moteB: [0.65, 0.98, 0.92], bgKey: 'bgTitle' },
  { id: 1, name: '敦煌落霞', keyHex: '#ffe3b3', keyInt: 1.48, skyHex: '#ffe4c4', gndHex: '#3b1d14', rimHex: '#fb923c', rimInt: 0.62, moteA: [1.0, 0.84, 0.42], moteB: [1.0, 0.56, 0.28], bgKey: 'bgDunhuangPano' },
  { id: 2, name: '长安夜月', keyHex: '#dceeff', keyInt: 1.32, skyHex: '#b4d6ff', gndHex: '#11142b', rimHex: '#67e8f9', rimInt: 0.66, moteA: [0.55, 0.92, 1.0], moteB: [1.0, 0.86, 0.48], bgKey: 'bgChanganPano' }
];

export const EXPRESSIONS = [
  { id: 'neutral', name: '自然' }, { id: 'happy', name: '微笑' }, { id: 'smug', name: '傲娇' },
  { id: 'wink', name: '眨眼' }, { id: 'surprised', name: '惊讶' }, { id: 'battle', name: '战斗' }
];

export const PRESETS = [
  {
    id: 'fox', name: '云津灵女', trait: '轻灵步法 · 移速+8%', badge: '灵',
    vrmFile: './assets/vrm/hero_girl.vrm',
    params: {
      presetId: 'fox', skinTone: 0, faceWidth: 1.0, chinSharp: 1.03, cheekFull: 1.0, blush: 0.56,
      foreheadMark: 1, headgear: 1, guofengSuit: 1, weapon: 2, tail: 0, studioMood: 0,
      eyeStyle: 0, eyeSize: 1.06, eyeSpacing: 1.0, eyeTilt: 0.05, pupilStyle: 0, pupilSize: 1.04, eyeColor: 0, eyeColorR: -1, eyeMakeup: 1,
      browStyle: 0, browY: 0.0, browTilt: 0.0,
      noseHeight: 1.04, noseTip: 1.06, noseSize: 1.0,
      mouthStyle: 0, mouthSize: 1.0, mouthY: 0.0, lipColor: 1,
      hairColor: 1, outfitColor: 1
    }
  },
  {
    id: 'swordsman', name: '青铜剑侍', trait: '剑气加长 · 伤害+1', badge: '剑',
    vrmFile: './assets/vrm/hero_boy.vrm',
    params: {
      presetId: 'swordsman', skinTone: 2, faceWidth: 1.0, chinSharp: 1.06, cheekFull: 0.94, blush: 0.12,
      foreheadMark: 3, headgear: 3, guofengSuit: 1, weapon: 1, tail: 0, studioMood: 2,
      eyeStyle: 1, eyeSize: 1.0, eyeSpacing: 1.0, eyeTilt: 0.12, pupilStyle: 0, pupilSize: 1.0, eyeColor: 1, eyeColorR: -1, eyeMakeup: 3,
      browStyle: 1, browY: -0.04, browTilt: 0.12,
      noseHeight: 1.16, noseTip: 1.0, noseSize: 1.0,
      mouthStyle: 3, mouthSize: 1.0, mouthY: 0.0, lipColor: 0,
      hairColor: 2, outfitColor: 3
    }
  },
  {
    id: 'phoenix', name: '灵狐星使', trait: '凤羽浮空 · 滑翔更稳', badge: '狐',
    vrmFile: './assets/vrm/hero_spirit.vrm',
    params: {
      presetId: 'phoenix', skinTone: 1, faceWidth: 1.0, chinSharp: 1.02, cheekFull: 1.02, blush: 0.55,
      foreheadMark: 2, headgear: 4, guofengSuit: 1, weapon: 3, tail: 0, studioMood: 1,
      eyeStyle: 3, eyeSize: 1.06, eyeSpacing: 1.0, eyeTilt: 0.08, pupilStyle: 2, pupilSize: 1.05, eyeColor: 5, eyeColorR: -1, eyeMakeup: 2,
      browStyle: 0, browY: 0.02, browTilt: 0.0,
      noseHeight: 1.0, noseTip: 1.06, noseSize: 0.98,
      mouthStyle: 2, mouthSize: 1.02, mouthY: 0.0, lipColor: 2,
      hairColor: 6, outfitColor: 2
    }
  }
];

// Compact Shareable Face Code Codec (LB3D-...)
const CODE_KEYS = [
  'presetId','skinTone','faceWidth','chinSharp','cheekFull','blush','foreheadMark','headgear','guofengSuit',
  'weapon','tail','studioMood','eyeStyle','eyeSize','eyeSpacing','eyeTilt','pupilStyle','pupilSize',
  'eyeColor','eyeColorR','eyeMakeup','browStyle','browY','browTilt','noseHeight','noseTip','noseSize',
  'mouthStyle','mouthSize','mouthY','lipColor','hairColor','outfitColor'
];
export function encodeFaceCode(params) {
  const arr = CODE_KEYS.map(k => params[k] ?? 0);
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(arr)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return 'LB3D-' + b64;
}
export function decodeFaceCode(code) {
  const clean = String(code || '').trim().replace(/^LB3D-/i, '').replace(/-/g, '+').replace(/_/g, '/');
  const arr = JSON.parse(decodeURIComponent(escape(atob(clean))));
  if (!Array.isArray(arr) || arr.length < 15) throw new Error('Invalid face code');
  const out = {};
  CODE_KEYS.forEach((k, i) => { if (arr[i] !== undefined) out[k] = arr[i]; });
  return out;
}

function hexToRgb(hex) { const n = parseInt(hex.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function lerpC(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }

// ---------- 1. Dual-Tone Ombre Hair & Hanfu Brocade UV Painters ----------
function makeDualToneHairCanvas(origImg, hairCol) {
  const w = origImg.width || 256, h = origImg.height || 512;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.drawImage(origImg, 0, 0, w, h);
  const id = g.getImageData(0, 0, w, h), d = id.data;
  const cRoot = hexToRgb(hairCol.root), cMid = hexToRgb(hairCol.mid), cTip = hexToRgb(hairCol.tip);
  let maxLum = 180;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 20) continue;
    const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    if (l > maxLum) maxLum = l;
  }
  const boost = Math.min(2.2, 248 / Math.max(70, maxLum));
  for (let y = 0; y < h; y++) {
    const v = y / h;
    const col = v < 0.58 ? lerpC(cRoot, cMid, v / 0.58) : lerpC(cMid, cTip, (v - 0.58) / 0.42);
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const lum = Math.min(1, ((0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) * boost) / 255);
      const strand = 0.80 + lum * 0.24 + Math.sin(x * 0.42) * 0.035;
      const ringCenter = 0.27 + Math.sin((x / w) * Math.PI * 6) * 0.022;
      const ring = Math.exp(-Math.pow((v - ringCenter) / 0.045, 2)) * (0.45 + 0.55 * Math.sin(x * 0.72) ** 2);
      const specAdd = ring * 52;
      d[i] = Math.min(255, Math.round(col[0] * strand + specAdd));
      d[i + 1] = Math.min(255, Math.round(col[1] * strand + specAdd));
      d[i + 2] = Math.min(255, Math.round(col[2] * strand + specAdd));
    }
  }
  g.putImageData(id, 0, 0);
  return c;
}

function drawCloudMotif(g, cx, cy, s, color, alpha = 0.28) {
  g.save(); g.translate(cx, cy); g.scale(s, s);
  g.strokeStyle = color; g.globalAlpha = alpha; g.lineWidth = 2.0; g.lineCap = 'round';
  g.beginPath();
  g.arc(-10, 0, 7, Math.PI * 0.8, Math.PI * 2.1);
  g.arc(0, -3, 9, Math.PI * 1.1, Math.PI * 2.05);
  g.arc(11, 0, 6.5, Math.PI * 1.1, Math.PI * 2.3);
  g.moveTo(-16, 4); g.quadraticCurveTo(0, 7, 16, 4);
  g.stroke(); g.restore();
}

function drawHuiwenBorder(g, x0, y0, len, h, color) {
  g.save(); g.strokeStyle = color; g.lineWidth = 1.6;
  const step = Math.max(8, h * 1.35);
  for (let p = 0; p < len - step; p += step) {
    const x = x0 + p, y = y0;
    g.beginPath();
    g.moveTo(x, y + h); g.lineTo(x, y); g.lineTo(x + step * 0.82, y);
    g.lineTo(x + step * 0.82, y + h * 0.72); g.lineTo(x + step * 0.32, y + h * 0.72);
    g.lineTo(x + step * 0.32, y + h * 0.32); g.lineTo(x + step * 0.56, y + h * 0.32);
    g.stroke();
  }
  g.restore();
}

function makeHanfuTopCanvas(origImg, outf, isBoyVest = false) {
  const w = 512, h = origImg && origImg.height > origImg.width ? 1024 : 512;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, outf.topA); bg.addColorStop(0.5, outf.topB); bg.addColorStop(1, outf.topA);
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (origImg) {
    const gray = makeGrayscaleCanvas(origImg);
    g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.72; g.drawImage(gray, 0, 0, w, h); g.restore();
  }
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 6; col++) drawCloudMotif(g, (col + (row % 2) * 0.5) * (w / 5.5), row * (h / 11), 1.05, outf.trim, 0.22);
  }
  if (!isBoyVest && h >= 900) {
    const fg = g.createLinearGradient(0, h * 0.08, 0, h * 0.42);
    fg.addColorStop(0, outf.topA); fg.addColorStop(1, outf.topB);
    g.save(); g.globalAlpha = 0.52; g.fillStyle = fg; g.fillRect(0, h * 0.06, w, h * 0.38); g.restore();
    g.save();
    g.fillStyle = outf.lapel;
    g.beginPath(); g.moveTo(w * 0.36, h * 0.08); g.lineTo(w * 0.64, h * 0.08); g.lineTo(w * 0.50, h * 0.225); g.closePath(); g.fill();
    const drawLapelStrip = (x1, y1, x2, y2, width) => {
      g.strokeStyle = outf.lapel; g.lineWidth = width + 6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
      g.strokeStyle = outf.sashA; g.lineWidth = width;
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
      g.strokeStyle = outf.trim; g.lineWidth = 3.2;
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    };
    drawLapelStrip(w * 0.61, h * 0.095, w * 0.505, h * 0.195, 15);
    drawLapelStrip(w * 0.39, h * 0.095, w * 0.65, h * 0.34, 17);
    for (const cy of [h * 0.26, h * 0.72]) {
      drawCloudMotif(g, w * 0.50, cy, 2.2, outf.trim, 0.55);
      drawCloudMotif(g, w * 0.36, cy + 44, 1.5, outf.trim, 0.36);
      drawCloudMotif(g, w * 0.64, cy + 44, 1.5, outf.trim, 0.36);
    }
    const paintCuff = (x1, y1, x2, y2) => {
      g.strokeStyle = outf.sashA; g.lineWidth = 28; g.lineCap = 'butt';
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
      g.strokeStyle = outf.trim; g.lineWidth = 4;
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    };
    paintCuff(w * 0.04, h * 0.12, w * 0.13, h * 0.25); paintCuff(w * 0.96, h * 0.12, w * 0.87, h * 0.25);
    paintCuff(w * 0.04, h * 0.62, w * 0.13, h * 0.75); paintCuff(w * 0.96, h * 0.62, w * 0.87, h * 0.75);
    for (const hy of [h * 0.382, h * 0.882]) {
      g.fillStyle = outf.sashB; g.fillRect(w * 0.20, hy, w * 0.60, 26);
      g.fillStyle = outf.trim;  g.fillRect(w * 0.20, hy, w * 0.60, 3.5);
      drawHuiwenBorder(g, w * 0.21, hy + 6, w * 0.58, 13, outf.trim);
    }
    g.restore();
  } else {
    g.save();
    g.strokeStyle = outf.trim; g.lineWidth = 5;
    g.beginPath(); g.moveTo(w * 0.41, h * 0.36); g.lineTo(w * 0.50, h * 0.54); g.lineTo(w * 0.59, h * 0.36); g.stroke();
    g.fillStyle = outf.sashB; g.fillRect(0, h * 0.86, w, h * 0.09);
    g.fillStyle = outf.trim;  g.fillRect(0, h * 0.86, w, 4);
    drawHuiwenBorder(g, 10, h * 0.88, w - 20, 14, outf.trim);
    drawCloudMotif(g, w * 0.50, h * 0.68, 2.0, outf.trim, 0.42);
    g.restore();
  }
  return c;
}

function makeWideSleeveCanvas(outf) {
  const w = 256, h = 256;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  // Smooth gradient from main silk robe to luminous translucent cloud-silk cuff with gilded Huiwen border!
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, outf.topA); gr.addColorStop(0.55, outf.topB); gr.addColorStop(0.84, outf.sashA); gr.addColorStop(1, outf.sashB);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let x = 24; x < w; x += 64) {
    drawCloudMotif(g, x, h * 0.38, 1.1, outf.trim, 0.38);
    drawCloudMotif(g, x + 32, h * 0.66, 1.0, outf.trim, 0.44);
  }
  g.fillStyle = outf.trim; g.fillRect(0, h - 38, w, 3.5); g.fillRect(0, h - 8, w, 5);
  drawHuiwenBorder(g, 4, h - 31, w - 8, 18, outf.trim);
  return c;
}

function makeBrocadeSashCanvas(outf) {
  const w = 512, h = 128;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, outf.sashB); gr.addColorStop(0.5, outf.sashA); gr.addColorStop(1, outf.sashB);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = outf.trim; g.fillRect(0, 4, w, 7); g.fillRect(0, h - 11, w, 7);
  drawHuiwenBorder(g, 4, 15, w - 8, 16, outf.trim); drawHuiwenBorder(g, 4, h - 31, w - 8, 16, outf.trim);
  for (let x = 28; x < w; x += 64) drawCloudMotif(g, x, h / 2, 1.15, outf.trim, 0.58);
  return c;
}

function makePleatedSkirtCanvas(outf) {
  const w = 512, h = 256;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, outf.skirtA); gr.addColorStop(0.65, outf.skirtB); gr.addColorStop(1, outf.sashB);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 16) {
    const pg = g.createLinearGradient(x, 0, x + 16, 0);
    pg.addColorStop(0, 'rgba(0,0,0,0.28)'); pg.addColorStop(0.35, 'rgba(255,255,255,0.10)');
    pg.addColorStop(0.75, 'rgba(0,0,0,0.06)'); pg.addColorStop(1, 'rgba(0,0,0,0.28)');
    g.fillStyle = pg; g.fillRect(x, 0, 16, h);
  }
  for (let x = 32; x < w; x += 64) {
    drawCloudMotif(g, x, h * 0.58, 1.35, outf.trim, 0.42);
    drawCloudMotif(g, x + 28, h * 0.34, 0.95, outf.trim, 0.25);
  }
  g.fillStyle = outf.trim; g.fillRect(0, h - 32, w, 4); g.fillRect(0, h - 8, w, 5);
  drawHuiwenBorder(g, 4, h - 25, w - 8, 14, outf.trim);
  return c;
}

function makePiboSilkCanvas(outf) {
  const w = 256, h = 64;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, outf.trim); gr.addColorStop(0.14, outf.ribbonA); gr.addColorStop(0.5, outf.ribbonB);
  gr.addColorStop(0.86, outf.ribbonA); gr.addColorStop(1, outf.trim);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let x = 18; x < w; x += 48) drawCloudMotif(g, x, h / 2, 0.72, '#ffffff', 0.45);
  return c;
}

function makeFoxFurCanvas(hairCol, whiteTip = false) {
  const w = 128, h = 128;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, h, 0, 0);
  gr.addColorStop(0, hairCol.mid); gr.addColorStop(0.58, hairCol.root);
  gr.addColorStop(1, whiteTip ? '#ffffff' : hairCol.tip);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 1.5;
  for (let x = 4; x < w; x += 6) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + (Math.random() - 0.5) * 4, 8); g.stroke(); }
  return c;
}

function makeFanTextureCanvas() {
  const w = 256, h = 256;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(w / 2, h, 18, w / 2, h, h);
  gr.addColorStop(0, '#fff7e0'); gr.addColorStop(0.55, '#fca5a5'); gr.addColorStop(0.82, '#be123c'); gr.addColorStop(1, '#facc15');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) drawCloudMotif(g, 36 + i * 40, 110 + (i % 2) * 32, 1.1, '#fef08a', 0.72);
  g.strokeStyle = '#7c2d12'; g.lineWidth = 2;
  for (let a = -0.9; a <= 0.91; a += 0.18) {
    g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2 + Math.sin(a) * h, h - Math.cos(a) * h); g.stroke();
  }
  return c;
}

function makeUmbrellaCanvas() {
  const w = 256, h = 256;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, '#fef3c7'); gr.addColorStop(0.45, '#e11d48'); gr.addColorStop(0.82, '#881337'); gr.addColorStop(1, '#fde047');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#78350f'; g.lineWidth = 2;
  for (let x = 0; x < w; x += 21) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let x = 16; x < w; x += 48) drawCloudMotif(g, x, h * 0.52, 0.95, '#fef08a', 0.65);
  return c;
}

function makePalaceLanternCanvas() {
  const w = 256, h = 256;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, '#c2410c'); gr.addColorStop(0.18, '#fbbf24');
  gr.addColorStop(0.50, '#fffbeb'); gr.addColorStop(0.82, '#fb923c'); gr.addColorStop(1, '#991b1b');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#9f1239'; g.fillRect(0, 0, w, 18); g.fillRect(0, h - 18, w, 18);
  g.fillStyle = '#fde047'; g.fillRect(0, 18, w, 4); g.fillRect(0, h - 22, w, 4);
  for (let i = 0; i < 6; i++) {
    const x = Math.round((i / 6) * w);
    g.fillStyle = '#7f1d1d'; g.fillRect(x, 0, 4, h);
    if (i % 2 === 0) { g.fillStyle = '#9f1239'; g.font = 'bold 34px serif'; g.textAlign = 'center'; g.fillText('渡', x + w / 12, h * 0.56); }
    else drawCloudMotif(g, x + w / 12, h * 0.50, 0.85, '#b45309', 0.65);
  }
  return c;
}

function makeLotusMandalaCanvas() {
  const s = 512, c = document.createElement('canvas'); c.width = s; c.height = s;
  const g = c.getContext('2d'), cx = s / 2, cy = s / 2;
  const rg = g.createRadialGradient(cx, cy, 20, cx, cy, s * 0.48);
  rg.addColorStop(0, 'rgba(94, 234, 212, 0.28)'); rg.addColorStop(0.55, 'rgba(253, 224, 71, 0.16)'); rg.addColorStop(1, 'rgba(253, 224, 71, 0)');
  g.fillStyle = rg; g.fillRect(0, 0, s, s);
  g.strokeStyle = 'rgba(253, 224, 71, 0.72)'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 220, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, 198, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = 'rgba(94, 234, 212, 0.65)'; g.beginPath(); g.arc(cx, cy, 142, 0, Math.PI * 2); g.stroke();
  g.save(); g.translate(cx, cy);
  for (let i = 0; i < 12; i++) {
    g.rotate((Math.PI * 2) / 12);
    g.strokeStyle = 'rgba(254, 240, 138, 0.65)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, -142); g.quadraticCurveTo(24, -172, 0, -198); g.quadraticCurveTo(-24, -172, 0, -142); g.stroke();
    g.fillStyle = 'rgba(253, 224, 71, 0.85)'; g.beginPath(); g.arc(0, -209, 3.2, 0, Math.PI * 2); g.fill();
  }
  g.restore();
  return c;
}

function makeGrayscaleCanvas(img) {
  const w = img.width || 256, h = img.height || 256;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
  const id = g.getImageData(0, 0, w, h), d = id.data;
  let maxLum = 180;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 20) continue;
    const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    if (l > maxLum) maxLum = l;
  }
  const boost = Math.min(2.3, 250 / Math.max(70, maxLum));
  for (let i = 0; i < d.length; i += 4) {
    const l = Math.min(255, Math.round((0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) * boost));
    const v = Math.min(255, Math.round(135 + l * 0.47));
    d[i] = v; d[i + 1] = v; d[i + 2] = v;
  }
  g.putImageData(id, 0, 0);
  return c;
}

// Supports True Anime Heterochromia (independent Left & Right gem eye colors on ALL VRMs!)
function makeTintedIrisCanvas(origImg, eyeColL, eyeColR, pupilStyle, pupilSize = 1.0) {
  const w = origImg.width || 512, h = origImg.height || 256;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.drawImage(origImg, 0, 0, w, h);
  let id = g.getImageData(0, 0, w, h), d = id.data;
  // Detect mirrored single-side iris textures (e.g. VRM1_Constraint_Twist_Sample) and mirror right half -> left half!
  let leftPix = 0, rightPix = 0;
  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      if (d[(y * w + x) * 4 + 3] > 30) { if (x < w * 0.5) leftPix++; else rightPix++; }
    }
  }
  if (leftPix < rightPix * 0.25) {
    g.save(); g.translate(w, 0); g.scale(-1, 1); g.drawImage(origImg, w * 0.5, 0, w * 0.5, h, w * 0.5, 0, w * 0.5, h); g.restore();
    id = g.getImageData(0, 0, w, h); d = id.data;
  } else if (rightPix < leftPix * 0.25) {
    g.save(); g.translate(w, 0); g.scale(-1, 1); g.drawImage(origImg, 0, 0, w * 0.5, h, 0, 0, w * 0.5, h); g.restore();
    id = g.getImageData(0, 0, w, h); d = id.data;
  }
  const cL = [hexToRgb(eyeColL.top), hexToRgb(eyeColL.mid), hexToRgb(eyeColL.bot)];
  const cR = [hexToRgb(eyeColR.top), hexToRgb(eyeColR.mid), hexToRgb(eyeColR.bot)];

  for (let y = 0; y < h; y++) {
    const vGrad = Math.max(0, Math.min(1, (y / h - 0.26) / 0.50));
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3] < 18) continue;
      const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      if (lum < 0.045) continue;
      const pal = x < w * 0.5 ? cL : cR;
      const t = Math.max(0, Math.min(1, lum * 0.72 + vGrad * 0.45));
      const col = t < 0.5 ? lerpC(pal[0], pal[1], t * 2) : lerpC(pal[1], pal[2], (t - 0.5) * 2);
      const shade = Math.min(1, lum * 2.15);
      d[i] = Math.min(255, Math.round(col[0] * shade));
      d[i + 1] = Math.min(255, Math.round(col[1] * shade));
      d[i + 2] = Math.min(255, Math.round(col[2] * shade));
    }
  }
  g.putImageData(id, 0, 0);

  const centers = [[w * 0.252, h * 0.505, eyeColL], [w * 0.748, h * 0.505, eyeColR]];
  if (Math.abs(pupilSize - 1.0) > 0.015) {
    const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
    tmp.getContext('2d').drawImage(c, 0, 0);
    g.clearRect(0, 0, w, h);
    for (let side = 0; side < 2; side++) {
      const [cx, cy] = centers[side];
      const halfW = w * 0.5;
      g.save(); g.beginPath(); g.rect(side * halfW, 0, halfW, h); g.clip();
      g.translate(cx, cy); g.scale(pupilSize, pupilSize); g.drawImage(tmp, -cx, -cy); g.restore();
    }
  }

  const rad = h * 0.215 * pupilSize;
  for (const [cx, cy, eyeCol] of centers) {
    g.save(); g.translate(cx, cy);
    g.fillStyle = 'rgba(255, 255, 255, 0.36)';
    g.beginPath(); g.ellipse(0, rad * 0.44, rad * 0.48, rad * 0.22, 0, 0, Math.PI * 2); g.fill();
    if (pupilStyle === 1) {
      g.fillStyle = '#120814'; g.beginPath(); g.ellipse(0, 0, rad * 0.14, rad * 0.66, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = eyeCol.bot; g.lineWidth = Math.max(1.5, rad * 0.06);
      g.beginPath(); g.ellipse(0, 0, rad * 0.18, rad * 0.68, 0, 0, Math.PI * 2); g.stroke();
    } else if (pupilStyle === 2) {
      g.fillStyle = 'rgba(255, 244, 248, 0.92)';
      for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2 - Math.PI / 2;
        g.beginPath(); g.ellipse(Math.cos(ang) * rad * 0.24, Math.sin(ang) * rad * 0.24, rad * 0.20, rad * 0.11, ang, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = eyeCol.top; g.beginPath(); g.arc(0, 0, rad * 0.12, 0, Math.PI * 2); g.fill();
    } else if (pupilStyle === 3) {
      g.strokeStyle = '#fef08a'; g.lineWidth = Math.max(2, rad * 0.09);
      g.beginPath(); g.arc(0, 0, rad * 0.48, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#120814'; g.beginPath(); g.arc(0, 0, rad * 0.26, 0, Math.PI * 2); g.fill();
    } else {
      g.fillStyle = 'rgba(255, 255, 255, 0.85)';
      g.beginPath(); g.arc(-rad * 0.24, -rad * 0.22, rad * 0.11, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(rad * 0.22, rad * 0.26, rad * 0.08, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }
  return c;
}

function makeMakeupFaceCanvas(origImg, p) {
  const w = origImg.width || 512, h = origImg.height || 512;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.drawImage(origImg, 0, 0, w, h);
  if (p.eyeMakeup > 0) {
    const mkCol = p.eyeMakeup === 1 ? 'rgba(225, 29, 72,' : (p.eyeMakeup === 2 ? 'rgba(245, 130, 32,' : 'rgba(51, 65, 85,');
    for (const s of [-1, 1]) {
      const ex = w * (0.5 + s * 0.19), ey = h * 0.542;
      const eg = g.createRadialGradient(ex, ey, 2, ex, ey, w * 0.085);
      eg.addColorStop(0, mkCol + '0.42)'); eg.addColorStop(0.55, mkCol + '0.18)'); eg.addColorStop(1, mkCol + '0)');
      g.fillStyle = eg; g.beginPath(); g.ellipse(ex, ey, w * 0.082, h * 0.036, s * -0.25, 0, Math.PI * 2); g.fill();
      g.strokeStyle = mkCol + '0.72)'; g.lineWidth = Math.max(1.8, w * 0.0045); g.lineCap = 'round';
      g.beginPath(); g.moveTo(w * (0.5 + s * 0.175), h * 0.545); g.quadraticCurveTo(w * (0.5 + s * 0.215), h * 0.532, w * (0.5 + s * 0.245), h * 0.514); g.stroke();
    }
  }
  if (p.blush > 0.02) {
    for (const bx of [w * 0.315, w * 0.685]) {
      const by = h * 0.652, rad = w * 0.095;
      const bg = g.createRadialGradient(bx, by, 2, bx, by, rad);
      bg.addColorStop(0, `rgba(251, 113, 133, ${(p.blush * 0.38).toFixed(3)})`);
      bg.addColorStop(0.6, `rgba(251, 146, 160, ${(p.blush * 0.16).toFixed(3)})`);
      bg.addColorStop(1, 'rgba(251, 113, 133, 0)');
      g.fillStyle = bg; g.beginPath(); g.ellipse(bx, by, rad, rad * 0.62, 0, 0, Math.PI * 2); g.fill();
      if (p.blush > 0.45) {
        g.strokeStyle = `rgba(244, 63, 94, ${(p.blush * 0.24).toFixed(2)})`; g.lineWidth = Math.max(1.2, w * 0.0032); g.lineCap = 'round';
        for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(bx + k * w * 0.015 - 2, by + h * 0.012); g.lineTo(bx + k * w * 0.015 + 2, by - h * 0.008); g.stroke(); }
      }
    }
  }
  const lip = LIP_COLORS[p.lipColor] || LIP_COLORS[0];
  if (lip && lip.alpha > 0.05) {
    g.save();
    const lx = w * 0.50, ly = h * 0.756;
    const lg = g.createRadialGradient(lx, ly, 1, lx, ly, w * 0.068);
    lg.addColorStop(0, lip.hex); lg.addColorStop(1, 'rgba(255, 220, 220, 0)');
    g.globalAlpha = lip.alpha; g.fillStyle = lg;
    g.beginPath(); g.ellipse(lx, ly + h * 0.004, w * 0.066, h * 0.018, 0, 0, Math.PI * 2); g.fill();
    g.globalAlpha = Math.min(0.65, lip.alpha * 1.15); g.fillStyle = '#ffffff';
    g.beginPath(); g.ellipse(lx + w * 0.012, ly + h * 0.006, w * 0.014, h * 0.0045, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  const fx = w * 0.50, fy = h * 0.448, sc = w / 512;
  if (p.foreheadMark === 1) {
    g.save(); g.translate(fx, fy); g.scale(sc, sc); g.fillStyle = '#e11d48';
    g.beginPath(); g.moveTo(0, -14); g.quadraticCurveTo(6.5, -2, 0, 10); g.quadraticCurveTo(-6.5, -2, 0, -14); g.fill();
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 2.5, 4); g.quadraticCurveTo(s * 13, -7, s * 11, -11); g.quadraticCurveTo(s * 6, -2, s * 2.5, 8); g.fill(); }
    g.fillStyle = '#fde047'; g.beginPath(); g.arc(0, 10, 2.4, 0, Math.PI * 2); g.fill(); g.restore();
  } else if (p.foreheadMark === 2) {
    g.save(); g.translate(fx, fy); g.scale(sc, sc); g.fillStyle = '#f59e0b'; g.strokeStyle = '#fef08a'; g.lineWidth = 1.4;
    g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 === 0 ? 12 : 4, a = (i / 8) * Math.PI * 2; if (i === 0) g.moveTo(Math.cos(a) * r, Math.sin(a) * r); else g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    g.closePath(); g.fill(); g.stroke(); g.restore();
  } else if (p.foreheadMark === 3) {
    g.save(); g.translate(fx, fy); g.scale(sc, sc); g.fillStyle = '#0d9488'; g.strokeStyle = '#5eead4'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(0, -15); g.lineTo(5, 1); g.lineTo(0, 12); g.lineTo(-5, 1); g.closePath(); g.fill(); g.stroke(); g.restore();
  } else if (p.foreheadMark === 4) {
    g.fillStyle = '#3b1d28'; g.beginPath(); g.arc(w * 0.675, h * 0.612, 2.6 * sc, 0, Math.PI * 2); g.fill();
  }
  return c;
}

// ---------- 2. Sculpted 3D Headgears (6 Styles incl. Relic Crane Crystal Crown!) ----------
function buildSculptedFoxEarGeo(height, width, depth, isInner = false) {
  const segU = 16, segV = 10, pos = [], uv = [], idx = [];
  for (let iv = 0; iv <= segV; iv++) {
    const t = iv / segV;
    const bulge = Math.sin(Math.pow(t, 0.72) * Math.PI);
    const rx = width * (0.20 + bulge * 0.85) * (1 - t * 0.88);
    const rz = depth * (0.28 + bulge * 0.78) * (1 - t * 0.85);
    const curveX = Math.pow(t, 1.8) * 0.016, curveZ = -Math.pow(t, 1.6) * 0.010, y = t * height;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU, a = u * Math.PI * 2;
      let px = Math.sin(a) * rx + curveX, pz = Math.cos(a) * rz + curveZ;
      if (!isInner && Math.cos(a) > 0.25) pz *= 0.68;
      pos.push(px, y, pz); uv.push(u, 1 - t);
    }
  }
  const s = segU + 1;
  for (let iv = 0; iv < segV; iv++) for (let iu = 0; iu < segU; iu++) { const a = iv * s + iu, b = a + 1, c = a + s, d = c + 1; idx.push(a, b, c, b, d, c); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals(); return geo;
}

function createHeadgearGroup(zFront = 1) {
  const grp = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf7cf52, metalness: 0.72, roughness: 0.22 });
  const rubyMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, metalness: 0.25, roughness: 0.22, emissive: 0x5c0620 });
  const jadeMat = new THREE.MeshStandardMaterial({ color: 0x14b8a6, metalness: 0.35, roughness: 0.18, emissive: 0x064e3b });
  const plumeMat = new THREE.MeshToonMaterial({ color: 0xf0fdfa, emissive: 0x5eead4, emissiveIntensity: 0.36, side: THREE.DoubleSide });

  // 1. Curved Fluffy Fox Ears
  const foxGrp = new THREE.Group();
  const outerMat = new THREE.MeshToonMaterial({ color: 0xffffff });
  const innerMat = new THREE.MeshToonMaterial({ color: 0xfcb4c6 });
  const earGeo = buildSculptedFoxEarGeo(0.118, 0.044, 0.026, false);
  const inGeo  = buildSculptedFoxEarGeo(0.084, 0.024, 0.011, true);
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(s * 0.066, 0.168, -zFront * 0.010);
    pivot.rotation.set(-zFront * 0.08, s * zFront * 0.22, -s * 0.36);
    if (s < 0) pivot.scale.x = -1;
    if (zFront < 0) pivot.scale.z = -1;
    const outer = new THREE.Mesh(earGeo, outerMat), inner = new THREE.Mesh(inGeo, innerMat);
    inner.position.set(0.002, 0.008, 0.011);
    pivot.add(outer, inner); foxGrp.add(pivot);
  }

  // 2. Golden Hairpin
  const pinGrp = new THREE.Group();
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0022, 0.23, 10), goldMat);
  rod.position.set(0.015, 0.175, -zFront * 0.055); rod.rotation.set(zFront * 0.18, 0.1, 1.24);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.015, 1), rubyMat); gem.position.set(0.115, 0.205, -zFront * 0.032);
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.011, 0.058, 8), rubyMat); tassel.position.set(0.118, 0.165, -zFront * 0.030);
  pinGrp.add(rod, gem, tassel);

  // 3. Jade Martial Crown
  const crownGrp = new THREE.Group();
  const cBase = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.052, 16, 1, true), goldMat);
  cBase.position.set(0, 0.205, -zFront * 0.045); cBase.rotation.x = -zFront * 0.25;
  const cJade = new THREE.Mesh(new THREE.OctahedronGeometry(0.016, 1), jadeMat); cJade.position.set(0, 0.215, -zFront * 0.012);
  const cPin = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.19, 8), goldMat);
  cPin.position.set(0, 0.205, -zFront * 0.045); cPin.rotation.z = Math.PI / 2;
  crownGrp.add(cBase, cJade, cPin);

  // 4. Dunhuang Diadem
  const diademGrp = new THREE.Group();
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.005, 8, 24, Math.PI * 0.92), goldMat);
  arc.position.set(0, 0.145, zFront * 0.012); arc.rotation.set(zFront * 0.32, 0, Math.PI * 0.04);
  const centerGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.016, 1), rubyMat); centerGem.position.set(0, 0.192, zFront * 0.072);
  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.044, 6), goldMat);
    wing.position.set(s * 0.042, 0.188, zFront * 0.058); wing.rotation.set(zFront * 0.1, 0, -s * 0.45);
    diademGrp.add(wing);
  }
  diademGrp.add(arc, centerGem);

  // 5. Relic Unlock: Crane-Feather Jade Crystal Crown (仙鹤琉璃冠 — radiant forehead jade + flared crane wings!)
  const craneGrp = new THREE.Group();
  const crBand = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.0055, 8, 28, Math.PI), goldMat);
  crBand.position.set(0, 0.132, zFront * 0.012); crBand.rotation.set(zFront * 0.36, 0, 0);
  const crHalo = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.0032, 8, 20), goldMat);
  crHalo.position.set(0, 0.182, zFront * 0.078);
  const crGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.019, 1), jadeMat);
  crGem.scale.set(0.82, 1.35, 0.55); crGem.position.set(0, 0.182, zFront * 0.080);
  const plumeGeo = buildSculptedFoxEarGeo(0.145, 0.028, 0.006, true);
  for (const s of [-1, 1]) {
    const p1 = new THREE.Mesh(plumeGeo, plumeMat);
    p1.position.set(s * 0.064, 0.148, zFront * 0.018);
    p1.rotation.set(-zFront * 0.18, s * zFront * 0.32, -s * 0.86);
    if (s < 0) p1.scale.x = -1;
    if (zFront < 0) p1.scale.z = -1;
    const p2 = new THREE.Mesh(plumeGeo, goldMat);
    p2.scale.set(s < 0 ? -0.68 : 0.68, 0.76, zFront < 0 ? -0.7 : 0.7);
    p2.position.set(s * 0.076, 0.136, zFront * 0.010);
    p2.rotation.set(-zFront * 0.12, s * zFront * 0.22, -s * 1.12);
    craneGrp.add(p1, p2);
  }
  craneGrp.add(crBand, crHalo, crGem);

  grp.add(foxGrp, pinGrp, crownGrp, diademGrp, craneGrp);
  grp.userData = { foxGrp, pinGrp, crownGrp, diademGrp, craneGrp, outerMat };
  return grp;
}

// ---------- 3. Sculpted 3D Weapons (4 Guofeng Treasures), Wide Sleeves & Animated Fox Tail! ----------
function createWeaponsGroup(zFront = 1) {
  const grp = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf7cf52, metalness: 0.74, roughness: 0.22 });
  const jadeBladeMat = new THREE.MeshStandardMaterial({ color: 0x67e8f9, metalness: 0.55, roughness: 0.18, emissive: 0x0f766e, emissiveIntensity: 0.48 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c2414, roughness: 0.55 });
  const redSilk = new THREE.MeshToonMaterial({ color: 0xdc2626 });

  // 1. Bronze Spirit Lantern Sword (青铜渡灯剑 — heroic glowing jade-gold blade!)
  const swordGrp = new THREE.Group();
  const blade = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.80, 4), jadeBladeMat);
  blade.scale.set(1.0, 1.0, 0.32); blade.position.y = 0.26;
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.007, 0.68, 6), goldMat); ridge.position.y = 0.20;
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.028, 0.030), goldMat); guard.position.y = -0.14;
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.013, 0.17, 10), redSilk); grip.position.y = -0.23;
  const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.022, 1), goldMat); pommel.position.y = -0.33;
  const swTassel = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.015, 0.12, 8), redSilk); swTassel.position.y = -0.41;
  swordGrp.add(blade, ridge, guard, grip, pommel, swTassel);
  swordGrp.position.set(0.04, 0.04, -zFront * 0.145);
  swordGrp.rotation.set(0, 0, -0.58);

  // 2. Painted Ink Oil-Paper Umbrella (绘墨油纸伞)
  const umbGrp = new THREE.Group();
  const umbTex = new THREE.CanvasTexture(makeUmbrellaCanvas()); umbTex.colorSpace = THREE.SRGBColorSpace;
  const umbMat = new THREE.MeshToonMaterial({ map: umbTex, side: THREE.DoubleSide });
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.14, 18, 1, true), umbMat);
  canopy.position.y = 0.26;
  const capTip = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.055, 8), goldMat); capTip.position.y = 0.35;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.009, 0.72, 10), woodMat); pole.position.y = -0.06;
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), goldMat); bell.position.y = -0.43;
  umbGrp.add(canopy, capTip, pole, bell);
  umbGrp.position.set(-0.08, 0.08, -zFront * 0.165);
  umbGrp.rotation.set(zFront * -0.18, 0, 0.44);

  // 3. Vermilion-Gold Phoenix Folding Fan (朱雀鎏金扇)
  const fanGrp = new THREE.Group();
  const fanTex = new THREE.CanvasTexture(makeFanTextureCanvas()); fanTex.colorSpace = THREE.SRGBColorSpace;
  const fanLeaf = new THREE.Mesh(new THREE.CircleGeometry(0.28, 20, Math.PI * 0.16, Math.PI * 0.68), new THREE.MeshToonMaterial({ map: fanTex, side: THREE.DoubleSide }));
  fanLeaf.position.set(0, -0.05, 0);
  const fanPivot = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), goldMat); fanPivot.position.set(0, -0.05, 0);
  const fanTassel = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.014, 0.10, 8), redSilk); fanTassel.position.set(0, -0.12, 0);
  fanGrp.add(fanLeaf, fanPivot, fanTassel);
  fanGrp.position.set(0.10, 0.02, -zFront * 0.155);
  fanGrp.rotation.set(0, 0, -0.42);

  // 4. Dunhuang Celestial Pipa Lute (敦煌飞天琵琶)
  const pipaGrp = new THREE.Group();
  const pipaBody = new THREE.Mesh(new THREE.SphereGeometry(0.135, 18, 14), new THREE.MeshStandardMaterial({ color: 0xb85828, roughness: 0.35, metalness: 0.12 }));
  pipaBody.scale.set(0.88, 1.38, 0.34); pipaBody.position.y = -0.10;
  const pipaTrim = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.008, 8, 24), goldMat);
  pipaTrim.scale.set(0.88, 1.38, 0.5); pipaTrim.position.y = -0.10;
  const pipaNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.028, 0.34, 10), woodMat); pipaNeck.position.y = 0.20;
  const pipaHead = new THREE.Mesh(new THREE.OctahedronGeometry(0.032, 1), goldMat); pipaHead.position.set(0, 0.38, -zFront * 0.02);
  pipaGrp.add(pipaBody, pipaTrim, pipaNeck, pipaHead);
  pipaGrp.position.set(0.04, 0.0, -zFront * 0.16);
  pipaGrp.rotation.set(0, 0, -0.52);

  grp.add(swordGrp, umbGrp, fanGrp, pipaGrp);
  grp.userData = { swordGrp, umbGrp, fanGrp, pipaGrp };
  return grp;
}

// Sculpted Curved 3D Fluffy Multi-Tail Spirit Fox Tails (九尾灵狐尾 — twin fanned plush S-curves visible from front & side!)
function buildSingleFoxTailGeo(zFront, sideSgn, spreadX, liftY, scaleR) {
  const segU = 18, segV = 16, pos = [], uv = [], idx = [];
  for (let iv = 0; iv <= segV; iv++) {
    const t = iv / segV;
    const r = (0.026 + Math.sin(Math.pow(t, 0.70) * Math.PI) * 0.092) * scaleR;
    const cx = sideSgn * (Math.pow(t, 1.05) * spreadX + Math.sin(t * Math.PI) * 0.08);
    const cy = -0.06 - Math.sin(t * Math.PI * 0.65) * 0.14 + Math.pow(t, 1.9) * liftY;
    const cz = -zFront * (0.09 + Math.sin(t * Math.PI * 0.85) * 0.22 + t * 0.05);
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU, a = u * Math.PI * 2;
      pos.push(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.92, cz + Math.sin(a) * r * 0.58);
      uv.push(u, 1 - t);
    }
  }
  const s = segU + 1;
  for (let iv = 0; iv < segV; iv++) for (let iu = 0; iu < segU; iu++) { const a = iv * s + iu, b = a + 1, c = a + s, d = c + 1; idx.push(a, b, c, b, d, c); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  return geo;
}
function buildFoxTailMesh(zFront = 1) {
  const grp = new THREE.Group();
  const mat = new THREE.MeshToonMaterial({ color: 0xffffff });
  // 3 fanned plush spirit fox tails sweeping gracefully out both sides of the Ma-Mian-Qun skirt!
  const tMain = new THREE.Mesh(buildSingleFoxTailGeo(zFront, 1, 0.42, 0.30, 1.05), mat);
  const tLeft = new THREE.Mesh(buildSingleFoxTailGeo(zFront, -1, 0.38, 0.22, 0.88), mat);
  const tHigh = new THREE.Mesh(buildSingleFoxTailGeo(zFront, 1, 0.28, 0.48, 0.80), mat);
  grp.add(tMain, tLeft, tHigh);
  grp.userData.furMat = mat;
  return grp;
}

// Sculpted Flowing Tang Dynasty Wide Silk Sleeve (广袖仙袂 — seamlessly bridges upper sleeve to wide embroidered cuff!)
function buildWideSleeveGeo(len) {
  const segU = 22, segV = 8, pos = [], uv = [], idx = [];
  const startY = -0.042;
  const totalLen = len + 0.042;
  for (let iv = 0; iv <= segV; iv++) {
    const t = iv / segV; // 0 upper elbow overlap -> 1 flared embroidered silk cuff near wrist
    const r = 0.046 + Math.pow(t, 1.15) * 0.076;
    const y = startY + t * totalLen;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU, a = u * Math.PI * 2;
      const drape = Math.max(0, -Math.sin(a)) * Math.pow(t, 1.12) * 0.068;
      pos.push(Math.cos(a) * r, y, Math.sin(a) * r - drape);
      uv.push(u, t);
    }
  }
  const s = segU + 1;
  for (let iv = 0; iv < segV; iv++) for (let iu = 0; iu < segU; iu++) { const a = iv * s + iu, b = a + 1, c = a + s, d = c + 1; idx.push(a, b, c, b, d, c); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  return geo;
}

function buildPiboRibbonGeometry(shoulderW, len, zFront = 1) {
  const segU = 38, segV = 2, pos = [], uv = [], idx = [], basePts = [];
  for (let iu = 0; iu <= segU; iu++) {
    const u = (iu / segU) * 2 - 1, au = Math.abs(u), sgn = u >= 0 ? 1 : -1;
    const x = sgn * (Math.pow(au, 0.72) * (shoulderW + 0.21) + Math.sin(au * Math.PI) * 0.08);
    const y = 0.02 - Math.pow(au, 1.38) * len + Math.sin(au * Math.PI) * 0.05;
    const z = zFront * (-0.12 - Math.sin(au * Math.PI * 0.85) * 0.08);
    const width = 0.024 + Math.sin(au * Math.PI) * 0.020;
    basePts.push({ x, y, z, width, au, sgn, zFront });
    for (let iv = 0; iv <= segV; iv++) { const v = iv / segV; pos.push(x, y + (v - 0.5) * width, z + (v - 0.5) * width * 0.3); uv.push(iu / segU, v); }
  }
  const s = segV + 1;
  for (let iu = 0; iu < segU; iu++) for (let iv = 0; iv < segV; iv++) { const a = iu * s + iv, b = a + 1, c = a + s, d = c + 1; idx.push(a, b, c, b, d, c); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals(); geo.userData.basePts = basePts; return geo;
}

function buildPleatedOverskirtGeo(rx, rz, height, zFront = 1) {
  const segU = 36, segV = 8, pos = [], uv = [], idx = [];
  const openHalf = 0.36, startAng = openHalf, endAng = Math.PI * 2 - openHalf;
  for (let iv = 0; iv <= segV; iv++) {
    const t = iv / segV, flare = 1.0 + Math.pow(t, 1.1) * 0.58, y = -t * height;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU, a = startAng + (endAng - startAng) * u;
      const pleat = 1.0 + Math.sin(u * Math.PI * 14) * 0.045 * t;
      pos.push(Math.sin(a) * rx * flare * pleat, y, zFront * Math.cos(a) * rz * flare * pleat);
      uv.push(u, t);
    }
  }
  const s = segU + 1;
  for (let iv = 0; iv < segV; iv++) for (let iu = 0; iu < segU; iu++) { const a = iv * s + iu, b = a + 1, c = a + s, d = c + 1; idx.push(a, c, b, b, c, d); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals(); return geo;
}

function buildSwallowtailGeo(wTop, wBot, len, zFront = 1) {
  const segV = 8, pos = [], uv = [], idx = [];
  for (let iv = 0; iv <= segV; iv++) {
    const t = iv / segV, hw = (wTop + (wBot - wTop) * t) * 0.5, y = -t * len;
    const z = zFront * (Math.sin(t * 2.4) * 0.016 + t * 0.018);
    const midY = (iv === segV) ? y + 0.026 : y;
    pos.push(-hw, y, z, 0, midY, z + zFront * 0.003, hw, y, z);
    uv.push(0, t, 0.5, t, 1, t);
  }
  for (let iv = 0; iv < segV; iv++) {
    const r0 = iv * 3, r1 = r0 + 3;
    idx.push(r0, r1, r0 + 1, r0 + 1, r1, r1 + 1, r0 + 1, r1 + 1, r0 + 2, r0 + 2, r1 + 1, r1 + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals(); return geo;
}

function attachGuofengCostume(vrm, dims, isFemale = false) {
  const hm = vrm.humanoid;
  const upperChest = hm.getNormalizedBoneNode('upperChest') || hm.getNormalizedBoneNode('chest');
  const spineNode = hm.getNormalizedBoneNode('spine') || hm.getNormalizedBoneNode('hips');
  const hipsNode = hm.getNormalizedBoneNode('hips') || spineNode;
  if (!upperChest || !spineNode) return null;

  const isV0 = vrm.meta?.metaVersion === '0';
  const zFront = isV0 ? -1 : 1;

  const trimMat   = new THREE.MeshStandardMaterial({ color: 0xf7cf52, metalness: 0.72, roughness: 0.22, side: THREE.DoubleSide });
  const sashMat   = new THREE.MeshToonMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const skirtMat  = new THREE.MeshToonMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const sleeveMat = new THREE.MeshToonMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const ribbonMat = new THREE.MeshToonMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
  const jadeMat   = new THREE.MeshStandardMaterial({ color: 0x2dd4bf, metalness: 0.35, roughness: 0.18, emissive: 0x0f766e, emissiveIntensity: 0.45 });
  const pearlMat  = new THREE.MeshStandardMaterial({ color: 0xfff8e7, metalness: 0.2, roughness: 0.22 });

  // 1. Upper Chest: Multi-Strand Tang Yingluo + Celestial Pibo + 4 Back Weapons!
  const chestGrp = new THREE.Group();
  const neckOffY = Math.max(0.08, dims.neckY - dims.upperChestY);
  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.070, 0.004, 10, 32), trimMat);
  collarRing.position.set(0, neckOffY - 0.014, zFront * 0.010); collarRing.rotation.x = Math.PI / 2 + zFront * 0.22;
  const chestSeal = new THREE.Mesh(new THREE.OctahedronGeometry(0.015, 1), jadeMat);
  chestSeal.scale.set(1.0, 1.25, 0.48); chestSeal.position.set(0, neckOffY - 0.072, zFront * (dims.chestZ * 0.74));
  const chestFrame = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.0028, 8, 18), trimMat); chestFrame.position.copy(chestSeal.position);
  for (const [ox, oy, oz, sz, isPearl] of [[-0.034,-0.056,0.68,0.0058,true],[0.034,-0.056,0.68,0.0058,true],[-0.062,-0.038,0.50,0.0048,false],[0.062,-0.038,0.50,0.0048,false]]) {
    const bead = new THREE.Mesh(new THREE.SphereGeometry(sz, 10, 8), isPearl ? pearlMat : trimMat);
    bead.position.set(ox, neckOffY + oy, zFront * (dims.chestZ * oz)); chestGrp.add(bead);
  }
  const piboGeo = buildPiboRibbonGeometry(dims.shoulderW, 0.70, zFront);
  const pibo = new THREE.Mesh(piboGeo, ribbonMat); pibo.position.set(0, neckOffY - 0.02, 0);
  chestGrp.add(collarRing, chestSeal, chestFrame, pibo);
  upperChest.add(chestGrp);

  const weaponsGrp = createWeaponsGroup(zFront);
  upperChest.add(weaponsGrp);

  // 2. Waist: Brocade Waistband + Jade Seal + Tapered Swallowtail Silk Ribbons
  const waistGrp = new THREE.Group();
  const rx = dims.waistW * 0.92, rz = dims.waistZ * 0.90;
  const sashGeo = new THREE.CylinderGeometry(rx, rx * 1.03, 0.048, 32, 1, true); sashGeo.scale(1, 1, rz / rx);
  const sashBand = new THREE.Mesh(sashGeo, sashMat); sashBand.position.set(0, 0.024, zFront * 0.006);
  const waistSeal = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.023, 0.010, 8), trimMat);
  waistSeal.rotation.x = Math.PI / 2; waistSeal.position.set(0, 0.024, zFront * (rz + 0.011));
  const waistJade = new THREE.Mesh(new THREE.OctahedronGeometry(0.013, 1), jadeMat);
  waistJade.scale.set(1, 1, 0.5); waistJade.position.set(0, 0.024, zFront * (rz + 0.016));
  const tailGeo = buildSwallowtailGeo(0.034, 0.044, 0.28, zFront);
  const tailL = new THREE.Mesh(tailGeo, sashMat); tailL.position.set(-0.020, 0.004, zFront * (rz + 0.010)); tailL.rotation.z = -0.10;
  const tailR = new THREE.Mesh(tailGeo, sashMat); tailR.position.set(0.020, 0.004, zFront * (rz + 0.008)); tailR.rotation.z = 0.14;
  waistGrp.add(sashBand, waistSeal, waistJade, tailL, tailR);
  spineNode.add(waistGrp);

  // 3. Pleated Open-Front Silk Over-Skirt (Female VRM)
  let skirtMesh = null;
  if (isFemale && hipsNode) {
    skirtMesh = new THREE.Mesh(buildPleatedOverskirtGeo(rx * 1.02, rz * 1.02, 0.32, zFront), skirtMat);
    skirtMesh.position.set(0, 0.072, zFront * 0.006);
    hipsNode.add(skirtMesh);
  }

  // 4. Sculpted 3D Xianxia Wide Silk Sleeves (广袖仙袂 — dynamically aligned along forearm bone vectors!)
  const sleeves = [];
  if (isFemale) {
    for (const [lowName, handName] of [['leftLowerArm', 'leftHand'], ['rightLowerArm', 'rightHand']]) {
      const lowN = hm.getNormalizedBoneNode(lowName);
      const handN = hm.getNormalizedBoneNode(handName);
      if (lowN && handN) {
        const hw = new THREE.Vector3(); handN.getWorldPosition(hw);
        const localHand = lowN.worldToLocal(hw.clone());
        const armLen = Math.max(0.16, Math.min(0.28, localHand.length() * 0.90));
        const dir = localHand.clone().normalize();
        const slv = new THREE.Mesh(buildWideSleeveGeo(armLen), sleeveMat);
        slv.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        lowN.add(slv);
        sleeves.push(slv);
      }
    }
  }

  // 5. Animated 3D Fluffy Spirit Fox Tail (parented to hips!)
  const foxTail = buildFoxTailMesh(zFront);
  if (hipsNode) hipsNode.add(foxTail);

  return { chestGrp, waistGrp, skirtMesh, sleeves, weaponsGrp, foxTail, piboGeo, mats: { trimMat, sashMat, skirtMat, sleeveMat, ribbonMat } };
}

function createStudioEnvironment() {
  const env = new THREE.Group();
  const count = 88, pPos = new Float32Array(count * 3), pCol = new Float32Array(count * 3), pSeed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2, rad = 0.42 + Math.random() * 1.15;
    pPos[i * 3] = Math.cos(ang) * rad; pPos[i * 3 + 1] = 0.18 + Math.random() * 1.9; pPos[i * 3 + 2] = Math.sin(ang) * rad - 0.18;
    pCol[i * 3] = 1.0; pCol[i * 3 + 1] = 0.85; pCol[i * 3 + 2] = 0.72; pSeed[i] = Math.random() * 10;
  }
  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  ptGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const motes = new THREE.Points(ptGeo, new THREE.PointsMaterial({ size: 0.026, vertexColors: true, transparent: true, opacity: 0.76, depthWrite: false }));

  const lotusTex = new THREE.CanvasTexture(makeLotusMandalaCanvas()); lotusTex.colorSpace = THREE.SRGBColorSpace;
  const floorRing = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.92), new THREE.MeshBasicMaterial({ map: lotusTex, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
  floorRing.rotation.x = -Math.PI / 2; floorRing.position.y = 0.01;

  const lantern = new THREE.Group();
  const lTex = new THREE.CanvasTexture(makePalaceLanternCanvas()); lTex.colorSpace = THREE.SRGBColorSpace;
  const lGold = new THREE.MeshStandardMaterial({ color: 0xf7cf52, metalness: 0.72, roughness: 0.22 });
  const lPaper = new THREE.MeshStandardMaterial({ map: lTex, emissive: 0xf59e0b, emissiveMap: lTex, emissiveIntensity: 0.55, roughness: 0.35 });
  const lRed = new THREE.MeshToonMaterial({ color: 0xc81e3a });
  const lBody = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.086, 6), lPaper);
  const lCapT = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.044, 0.018, 6), lGold); lCapT.position.y = 0.050;
  const lCapB = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.018, 0.015, 6), lGold); lCapB.position.y = -0.048;
  const lRing = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0022, 6, 14), lGold); lRing.position.y = 0.065;
  const lTassel = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.012, 0.058, 8), lRed); lTassel.position.y = -0.080;
  const gC = document.createElement('canvas'); gC.width = 64; gC.height = 64;
  const gg = gC.getContext('2d'), gRad = gg.createRadialGradient(32, 32, 4, 32, 32, 32);
  gRad.addColorStop(0, 'rgba(255, 240, 175, 0.78)'); gRad.addColorStop(0.5, 'rgba(251, 146, 60, 0.28)'); gRad.addColorStop(1, 'rgba(251, 146, 60, 0)');
  gg.fillStyle = gRad; gg.fillRect(0, 0, 64, 64);
  const haloSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gC), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  haloSprite.scale.set(0.24, 0.24, 1);
  lantern.add(haloSprite, lBody, lCapT, lCapB, lRing, lTassel);

  env.add(motes, floorRing, lantern);
  return { env, motes, ptGeo, pSeed, floorRing, lantern };
}

export class VRMAnimeStudio {
  constructor(canvasEl, initialParams, onStatus) {
    this.canvas = canvasEl;
    this.onStatus = onStatus || (() => {});
    this.params = Object.assign({}, PRESETS[0].params, initialParams || {});

    this.renderer = new THREE.WebGLRenderer({ canvas: canvasEl, alpha: true, antialias: true, preserveDrawingBuffer: true });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(25, 1, 0.08, 30);

    this.keyLight = new THREE.DirectionalLight(0xfffaf2, 1.38); this.keyLight.position.set(1.1, 2.0, 2.6); this.scene.add(this.keyLight);
    this.hemiLight = new THREE.HemisphereLight(0xeef8ff, 0x1d343d, 0.54); this.scene.add(this.hemiLight);
    this.rimLight = new THREE.DirectionalLight(0xfde68a, 0.48); this.rimLight.position.set(-1.4, 1.8, -1.8); this.scene.add(this.rimLight);

    this.rootGroup = new THREE.Group(); this.scene.add(this.rootGroup);
    this.studioEnv = createStudioEnvironment(); this.scene.add(this.studioEnv.env);

    this.loader = new GLTFLoader();
    this.loader.register((parser) => new VRMLoaderPlugin(parser));

    this.vrmCache = new Map();
    this.currentEntry = null;
    this.expressionMode = 'neutral';
    this.yaw = 0.14; this.pitch = 0.03; this.targetYaw = 0.14; this.targetPitch = 0.03;
    this.zoomMode = 'full'; this.camDist = 2.68; this.camY = 1.06;
    this.time = 0; this.blinkTimer = 2.6; this.blinkAmt = 0; this._lastTexKey = '';

    this._bindOrbit();
    this.applyStudioMood();
    this.readyPromise = this.loadPresetModel(this.params.presetId || 'fox');
  }

  _bindOrbit() {
    let dragging = false, lx = 0, ly = 0;
    this.canvas.addEventListener('pointerdown', (e) => { dragging = true; lx = e.clientX; ly = e.clientY; try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {} });
    this.canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      this.targetYaw += (e.clientX - lx) * 0.011;
      this.targetPitch = Math.max(-0.36, Math.min(0.38, this.targetPitch + (e.clientY - ly) * 0.007));
      lx = e.clientX; ly = e.clientY;
    });
    const stop = () => { dragging = false; };
    this.canvas.addEventListener('pointerup', stop); this.canvas.addEventListener('pointercancel', stop);
  }

  setZoom(mode) { this.zoomMode = mode; }
  setExpression(exprId) { this.expressionMode = exprId || 'neutral'; }

  applyStudioMood() {
    const m = STUDIO_MOODS[this.params.studioMood] || STUDIO_MOODS[0];
    this.keyLight.color.set(m.keyHex); this.keyLight.intensity = m.keyInt;
    this.hemiLight.color.set(m.skyHex); this.hemiLight.groundColor.set(m.gndHex);
    this.rimLight.color.set(m.rimHex); this.rimLight.intensity = m.rimInt;
    const colA = this.studioEnv.ptGeo.attributes.color;
    for (let i = 0; i < colA.count; i++) {
      const c = (i % 2 === 0) ? m.moteA : m.moteB;
      colA.setXYZ(i, c[0], c[1], c[2]);
    }
    colA.needsUpdate = true;
  }

  async loadCustomVrmFile(file) {
    if (!file) return null;
    const url = URL.createObjectURL(file);
    try {
      this.onStatus(`导入自定义模型【${file.name}】…`);
      const gltf = await this.loader.loadAsync(url);
      const vrm = gltf.userData.vrm;
      if (!vrm) throw new Error('非有效 VRM 模型文件');
      if (vrm.meta?.metaVersion === '0') VRMUtils.rotateVRM0(vrm);
      this._applyPose(vrm, 0, 'idle'); vrm.update(0.016); vrm.scene.updateMatrixWorld(true);
      const customId = 'custom_' + Date.now();
      const entry = this._analyzeVrm(customId, vrm);
      this.vrmCache.set(customId, entry);
      this.params.presetId = customId;
      this._activateEntry(entry);
      this.onStatus('');
      return entry;
    } finally { URL.revokeObjectURL(url); }
  }

  async loadPresetModel(presetId) {
    if (this.vrmCache.has(presetId)) { this._activateEntry(this.vrmCache.get(presetId)); return this.currentEntry; }
    const preset = PRESETS.find(x => x.id === presetId) || PRESETS[0];
    if (this.currentEntry && this.currentEntry.id === preset.id) { this.applyAllCustomizations(true); return this.currentEntry; }
    if (this.vrmCache.has(preset.id)) { this._activateEntry(this.vrmCache.get(preset.id)); return this.currentEntry; }

    this.onStatus(`加载 3D 二次元角色【${preset.name}】…`);
    const gltf = await this.loader.loadAsync(preset.vrmFile);
    const vrm = gltf.userData.vrm;
    if (vrm.meta?.metaVersion === '0') VRMUtils.rotateVRM0(vrm);
    this._applyPose(vrm, 0, 'idle'); vrm.update(0.016); vrm.scene.updateMatrixWorld(true);

    const entry = this._analyzeVrm(preset.id, vrm);
    this.vrmCache.set(preset.id, entry);
    this._activateEntry(entry);
    this.onStatus('');
    return entry;
  }

  _activateEntry(entry) {
    if (this.currentEntry) this.rootGroup.remove(this.currentEntry.vrm.scene);
    this.currentEntry = entry;
    this.rootGroup.add(entry.vrm.scene);
    this._lastTexKey = '';
    this.applyAllCustomizations(true);
  }

  // 7-Pose Multi-Phase Humanoid Rigging ('idle' | 'run0'..'run3' | 'glide' | 'grapple' | 'slash')
  _applyPose(vrm, t = 0, mode = 'idle') {
    const hm = vrm.humanoid; if (!hm) return;
    const isV0 = vrm.meta?.metaVersion === '0';
    const armDown = isV0 ? 1 : -1;
    const legFwd = isV0 ? -1 : 1;
    const setR = (name, x, y, z) => { const n = hm.getNormalizedBoneNode(name); if (n) n.rotation.set(x, y, z); };
    const br = Math.sin(t * 2.1) * 0.014;

    if (mode === 'run0' || mode === 'run1' || mode === 'run2' || mode === 'run3') {
      // Smooth 4-phase sinusoidal anime sprint cycle (0, PI/2, PI, 3PI/2)
      const phase = ({ run0: 0, run1: Math.PI * 0.5, run2: Math.PI, run3: Math.PI * 1.5 })[mode];
      const s = Math.cos(phase), c = Math.sin(phase);
      setR('hips', 0.14, s * 0.15, 0);
      setR('spine', 0.15, -s * 0.10, 0);
      setR('chest', 0.09, -s * 0.07, 0);
      setR('head', -0.10, -0.10, 0.02);
      setR('leftShoulder', 0, 0, isV0 ? 0 : -0.12);
      setR('rightShoulder', 0, 0, isV0 ? 0 : 0.12);
      setR('leftUpperArm', -s * 0.56, 0.14, armDown * 0.88);
      setR('leftLowerArm', 0, armDown * (0.65 + c * 0.18), 0);
      setR('rightUpperArm', s * 0.56, -0.14, -armDown * 0.88);
      setR('rightLowerArm', 0, -armDown * (0.65 - c * 0.18), 0);
      setR('leftUpperLeg', legFwd * (s * 0.52 + 0.06), 0, 0.03);
      setR('leftLowerLeg', legFwd * (0.58 - s * 0.34 + Math.max(0, -c) * 0.45), 0, 0);
      setR('rightUpperLeg', legFwd * (-s * 0.52 + 0.06), 0, -0.03);
      setR('rightLowerLeg', legFwd * (0.58 + s * 0.34 + Math.max(0, c) * 0.45), 0, 0);
    } else if (mode === 'glide') {
      // Graceful Oil-Paper Umbrella Airborne Glide Pose (right arm raised smoothly to hold umbrella!)
      setR('hips', -0.05, 0.12, 0.04);
      setR('spine', -0.04, -0.06, 0);
      setR('chest', 0.03, -0.04, 0);
      setR('head', -0.06, -0.10, 0.08);
      setR('leftShoulder', 0, 0, isV0 ? 0 : -0.08);
      setR('rightShoulder', 0, 0, isV0 ? 0 : 0.08);
      setR('rightUpperArm', -legFwd * 0.65, -0.12, -armDown * 0.55);
      setR('rightLowerArm', 0, -armDown * 0.85, 0);
      setR('leftUpperArm', 0.18, 0.18, armDown * 0.92);
      setR('leftLowerArm', 0, armDown * 0.42, 0);
      setR('leftUpperLeg', legFwd * 0.34, 0.05, 0.05);
      setR('leftLowerLeg', legFwd * 0.92, 0, 0);
      setR('rightUpperLeg', -legFwd * 0.22, -0.04, -0.05);
      setR('rightLowerLeg', legFwd * 0.66, 0, 0);
    } else if (mode === 'grapple') {
      // Sleek Mid-Air Golden Talisman Dash Pose (forward lunge reaching ahead!)
      setR('hips', 0.28, 0.18, 0);
      setR('spine', 0.22, -0.12, 0);
      setR('chest', 0.15, -0.12, 0);
      setR('head', -0.22, -0.10, 0.03);
      setR('leftShoulder', 0, 0, isV0 ? 0 : -0.08);
      setR('rightShoulder', 0, 0, isV0 ? 0 : 0.08);
      setR('rightUpperArm', -legFwd * 0.95, 0.18, -armDown * 0.62);
      setR('rightLowerArm', 0, -armDown * 0.28, 0);
      setR('leftUpperArm', legFwd * 0.52, -0.18, armDown * 1.02);
      setR('leftLowerArm', 0, armDown * 0.45, 0);
      setR('leftUpperLeg', legFwd * 0.48, 0, 0.05);
      setR('leftLowerLeg', legFwd * 1.02, 0, 0);
      setR('rightUpperLeg', -legFwd * 0.42, 0, -0.05);
      setR('rightLowerLeg', legFwd * 0.68, 0, 0);
    } else if (mode === 'slash') {
      // Heroic Forward Lantern-Blade Strike Pose!
      setR('hips', 0.16, 0.34, 0);
      setR('spine', 0.14, -0.24, 0.04);
      setR('chest', 0.12, -0.30, 0.04);
      setR('head', -0.10, -0.08, -0.04);
      setR('leftShoulder', 0, 0, isV0 ? 0 : -0.10);
      setR('rightShoulder', 0, 0, isV0 ? 0 : 0.10);
      setR('rightUpperArm', -legFwd * 0.88, -0.35, -armDown * 0.72);
      setR('rightLowerArm', 0, -armDown * 0.48, 0);
      setR('leftUpperArm', legFwd * 0.45, 0.22, armDown * 0.98);
      setR('leftLowerArm', 0, armDown * 0.62, 0);
      setR('leftUpperLeg', legFwd * 0.44, 0, 0.06);
      setR('leftLowerLeg', legFwd * 0.58, 0, 0);
      setR('rightUpperLeg', -legFwd * 0.46, 0, -0.06);
      setR('rightLowerLeg', legFwd * 0.36, 0, 0);
    } else {
      setR('hips', 0, 0.03, 0); setR('spine', br * 0.35, -0.015, 0); setR('chest', br, 0, 0);
      setR('head', Math.sin(t * 1.15) * 0.022, Math.sin(t * 0.72) * 0.034, Math.sin(t * 0.9) * 0.022);
      setR('leftShoulder', 0, 0, isV0 ? 0 : -0.14); setR('rightShoulder', 0, 0, isV0 ? 0 : 0.14);
      setR('leftUpperArm', 0.05, 0.04, armDown * ((isV0 ? 1.24 : 1.12) + br * 0.4));
      setR('leftLowerArm', 0.0, armDown * 0.18, armDown * 0.06);
      setR('rightUpperArm', 0.05, -0.04, -armDown * ((isV0 ? 1.24 : 1.12) + br * 0.4));
      setR('rightLowerArm', 0.0, -armDown * 0.18, -armDown * 0.06);
      setR('leftUpperLeg', 0.015, 0.03, 0.025); setR('leftLowerLeg', -0.03, 0, 0);
      setR('rightUpperLeg', -0.015, -0.03, -0.025); setR('rightLowerLeg', -0.015, 0, 0);
    }
  }

  _analyzeVrm(id, vrm) {
    const hm = vrm.humanoid;
    const bonePos = (name) => { const n = hm.getNormalizedBoneNode(name), v = new THREE.Vector3(); if (n) n.getWorldPosition(v); return v; };
    const headNode = hm.getNormalizedBoneNode('head');
    const headPos = bonePos('head'), neckPos = bonePos('neck');
    const uChestPos = bonePos('upperChest').y > 0.1 ? bonePos('upperChest') : bonePos('chest');
    const hipsPos = bonePos('hips'), lArmPos = bonePos('leftUpperArm');

    let waistW = 0.145, waistZ = 0.130, chestZ = 0.132;
    const tmpV = new THREE.Vector3();
    vrm.scene.traverse((o) => {
      if (!o.isMesh || !/body/i.test(o.name)) return;
      const pa = o.geometry.attributes.position;
      for (let i = 0; i < pa.count; i++) {
        tmpV.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld);
        if (Math.abs(tmpV.y - (uChestPos.y + 0.04)) < 0.04 && Math.abs(tmpV.x) < 0.22) chestZ = Math.max(chestZ, tmpV.z);
        if (Math.abs(tmpV.y - (hipsPos.y + 0.10)) < 0.04 && Math.abs(tmpV.x) < 0.22) { waistW = Math.max(waistW, Math.abs(tmpV.x)); waistZ = Math.max(waistZ, tmpV.z); }
      }
    });
    const dims = {
      neckY: neckPos.y, upperChestY: uChestPos.y, shoulderW: Math.max(0.105, Math.abs(lArmPos.x)),
      chestZ: Math.min(0.155, Math.max(0.115, chestZ)), waistW: Math.min(0.165, Math.max(0.125, waistW)), waistZ: Math.min(0.150, Math.max(0.115, waistZ))
    };

    const isV0 = vrm.meta?.metaVersion === '0';
    const headgear = createHeadgearGroup(isV0 ? -1 : 1); if (headNode) headNode.add(headgear);
    const costume = attachGuofengCostume(vrm, dims, id === 'fox');

    const faceMeshes = [], faceAttrs = new Map();
    const mats = { faceSkin: [], bodySkin: [], eyeIris: [], eyeHighlight: [], faceBrow: [], faceMouth: [], hair: [], clothTop: [], clothBot: [] };
    const origImages = new Map(), grayTextures = new Map();
    const lm = { headY: headPos.y, eyeCX: 0.034, eyeCY: headPos.y + 0.056, eyeCZ: 0.056, browCY: headPos.y + 0.092, mouthCY: headPos.y + 0.002, noseCY: headPos.y + 0.033, chinY: headPos.y - 0.033 };
    const invScene = new THREE.Matrix4().copy(vrm.scene.matrixWorld).invert();

    vrm.scene.traverse((o) => {
      if (!o.isMesh) return;
      o.frustumCulled = false;
      const matList = Array.isArray(o.material) ? o.material : [o.material];
      const matNames = matList.map(m => m?.name || '').join(' ');
      const isFaceMesh = (o.morphTargetDictionary && Object.keys(o.morphTargetDictionary).length > 10) || /Face|Eye|Brow|Mouth/i.test(matNames);

      if (isFaceMesh) {
        faceMeshes.push(o);
        const posAttr = o.geometry.attributes.position;
        if (posAttr && !faceAttrs.has(posAttr)) {
          const basePos = new Float32Array(posAttr.array), worldRel = new Float32Array(posAttr.count * 3);
          for (let i = 0; i < posAttr.count; i++) {
            tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene);
            worldRel[i * 3] = tmpV.x; worldRel[i * 3 + 1] = tmpV.y; worldRel[i * 3 + 2] = tmpV.z;
          }
          const toWorld = new THREE.Matrix4().multiplyMatrices(invScene, o.matrixWorld);
          faceAttrs.set(posAttr, { attr: posAttr, basePos, worldRel, toLocalRot: new THREE.Matrix3().setFromMatrix4(toWorld).invert() });
        }
        if (/EyeIris/i.test(matNames) && posAttr.count < 800) {
          let sx = 0, sy = 0, sz = 0;
          const uvAttr = o.geometry.attributes.uv;
          let rUsum = 0, rCnt = 0, lUsum = 0, lCnt = 0;
          for (let i = 0; i < posAttr.count; i++) {
            tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene);
            sx += Math.abs(tmpV.x); sy += tmpV.y; sz += tmpV.z;
            if (uvAttr) {
              const u = uvAttr.getX(i);
              if (tmpV.x > 0) { rUsum += u; rCnt++; } else { lUsum += u; lCnt++; }
            }
          }
          lm.eyeCX = sx / posAttr.count; lm.eyeCY = sy / posAttr.count; lm.eyeCZ = sz / posAttr.count;
          // Un-mirror single-side EyeIris UVs (so Left & Right eyes map to opposite halves for true Heterochromia!)
          if (uvAttr && rCnt > 0 && lCnt > 0) {
            const rMean = rUsum / rCnt, lMean = lUsum / lCnt;
            if ((rMean > 0.5 && lMean > 0.5) || (rMean < 0.5 && lMean < 0.5)) {
              for (let i = 0; i < posAttr.count; i++) {
                tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene);
                if (tmpV.x > 0) uvAttr.setX(i, 1.0 - uvAttr.getX(i));
              }
              uvAttr.needsUpdate = true;
            }
          }
        }
        if (/FaceBrow/i.test(matNames) && posAttr.count < 400) {
          let sy = 0; for (let i = 0; i < posAttr.count; i++) { tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene); sy += tmpV.y; }
          lm.browCY = sy / posAttr.count;
        }
        if (/FaceMouth/i.test(matNames) && posAttr.count < 1600) {
          let sy = 0; for (let i = 0; i < posAttr.count; i++) { tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene); sy += tmpV.y; }
          lm.mouthCY = sy / posAttr.count;
        }
      }
      for (const m of matList) {
        if (!m || m.isOutline || /\(Outline\)/i.test(m.name || '')) continue;
        const n = m.name || '';
        const cacheOrig = () => { if (!origImages.has(m)) origImages.set(m, { map: m.map || null, img: m.map?.image || null, color: m.color ? m.color.clone() : new THREE.Color(1, 1, 1), shadeColor: m.shadeColorFactor ? m.shadeColorFactor.clone() : null }); };
        if (/Face_00_SKIN/i.test(n)) { cacheOrig(); mats.faceSkin.push(m); }
        else if (/Body_00_SKIN/i.test(n)) { cacheOrig(); mats.bodySkin.push(m); }
        else if (/EyeIris/i.test(n)) { cacheOrig(); mats.eyeIris.push(m); }
        else if (/EyeHighlight/i.test(n)) { cacheOrig(); mats.eyeHighlight.push(m); }
        else if (/FaceBrow/i.test(n)) { cacheOrig(); mats.faceBrow.push(m); }
        else if (/FaceMouth/i.test(n)) { cacheOrig(); mats.faceMouth.push(m); }
        else if (/Hair/i.test(n)) { cacheOrig(); mats.hair.push(m); }
        else if (/Tops|AccessoryNeck/i.test(n)) { cacheOrig(); mats.clothTop.push(m); }
        else if (/Bottoms|Shoes/i.test(n)) { cacheOrig(); mats.clothBot.push(m); }
      }
    });

    lm.noseCY = lm.mouthCY + (lm.eyeCY - lm.mouthCY) * 0.56; lm.chinY = lm.mouthCY - 0.036;
    for (const k of Object.keys(mats)) mats[k] = [...new Set(mats[k])];
    const morphBindings = faceMeshes.map((mesh) => {
      const dict = mesh.morphTargetDictionary || {}, byShort = {};
      for (const [k, idx] of Object.entries(dict)) byShort[k.includes('.') ? k.split('.').pop() : k] = idx;
      return { mesh, byShort };
    });
    return { id, vrm, headPos, headgear, costume, faceMeshes, faceAttrs: [...faceAttrs.values()], mats, origImages, grayTextures, lm, morphBindings };
  }

  applyFaceVertexSculpting() {
    const e = this.currentEntry; if (!e) return;
    const p = this.params, lm = e.lm, dVec = new THREE.Vector3();
    const fw = p.faceWidth - 1.0, cs = p.chinSharp - 1.0, cf = p.cheekFull - 1.0;
    const eScale = p.eyeSize - 1.0, eSpace = (p.eyeSpacing - 1.0) * 0.055, eTilt = p.eyeTilt * 0.55;
    const bY = p.browY * 0.022, bTilt = p.browTilt * 0.45;
    const nH = (p.noseHeight - 1.0) * 0.018, nTip = (p.noseTip - 1.0) * 0.016, nSz = p.noseSize - 1.0;
    const mScale = p.mouthSize - 1.0, mY = p.mouthY * 0.018;

    for (const item of e.faceAttrs) {
      const { attr, basePos, worldRel, toLocalRot } = item;
      const arr = attr.array, n = attr.count;
      for (let i = 0; i < n; i++) {
        const i3 = i * 3, x = worldRel[i3], y = worldRel[i3 + 1], z = worldRel[i3 + 2];
        let dx = 0, dy = 0, dz = 0;
        const absX = Math.abs(x), sgnX = x >= 0 ? 1 : -1;
        if (Math.abs(fw) > 0.001 && y < lm.browCY + 0.03) dx += x * fw * 0.65 * Math.exp(-Math.pow((y - (lm.mouthCY + 0.022)) / 0.068, 2));
        if (Math.abs(cs) > 0.001 && y < lm.mouthCY + 0.01) {
          const tChin = Math.max(0, Math.min(1, (lm.mouthCY + 0.01 - y) / 0.052));
          dy -= cs * 0.016 * tChin * Math.exp(-Math.pow(absX / 0.048, 2)); dx -= x * cs * 0.28 * tChin;
        }
        if (Math.abs(cf) > 0.001 && z > 0.01) {
          const ckM = Math.exp(-Math.pow((absX - 0.054) / 0.028, 2)) * Math.exp(-Math.pow((y - (lm.mouthCY + 0.024)) / 0.030, 2));
          dx += sgnX * cf * 0.016 * ckM; dz += cf * 0.010 * ckM;
        }
        if ((Math.abs(eScale) > 0.001 || Math.abs(eSpace) > 0.0005 || Math.abs(eTilt) > 0.001) && z > 0.022) {
          const ex = x - sgnX * lm.eyeCX, ey = y - lm.eyeCY;
          const eDistSq = (ex * ex) / (0.030 * 0.030) + (ey * ey) / (0.023 * 0.023);
          if (eDistSq < 4.5) {
            const eMask = Math.exp(-eDistSq * 0.92);
            dx += ex * eScale * 0.72 * eMask + sgnX * eSpace * eMask; dy += ey * eScale * 0.85 * eMask;
            if (Math.abs(eTilt) > 0.001) { const ang = sgnX * eTilt * eMask, ca = Math.cos(ang), sa = Math.sin(ang); dx += (ex * (ca - 1) - ey * sa); dy += (ex * sa + ey * (ca - 1)); }
          }
        }
        if ((Math.abs(bY) > 0.0005 || Math.abs(bTilt) > 0.001) && z > 0.038) {
          const by = y - lm.browCY;
          if (Math.abs(by) < 0.028) { const bMask = Math.exp(-Math.pow(by / 0.013, 2)) * Math.exp(-Math.pow((absX - 0.038) / 0.034, 2)); dy += bY * bMask + bTilt * (absX - 0.036) * 0.65 * bMask; }
        }
        if ((Math.abs(nH) > 0.0004 || Math.abs(nTip) > 0.0004 || Math.abs(nSz) > 0.001) && z > 0.052 && absX < 0.028) {
          const nxM = Math.exp(-Math.pow(absX / 0.012, 2));
          const bridgeM = Math.exp(-Math.pow((y - (lm.noseCY + 0.008)) / 0.015, 2)) * nxM;
          const tipM = Math.exp(-Math.pow((y - (lm.noseCY - 0.004)) / 0.009, 2)) * Math.exp(-Math.pow(absX / 0.010, 2));
          dz += nH * bridgeM + nTip * 0.95 * tipM; dy += nTip * 0.42 * tipM; dx += x * nSz * 0.45 * (bridgeM * 0.5 + tipM);
        }
        if ((Math.abs(mScale) > 0.001 || Math.abs(mY) > 0.0004) && z > 0.032 && absX < 0.040) {
          const my = y - lm.mouthCY;
          if (Math.abs(my) < 0.024) { const mMask = Math.exp(-Math.pow(absX / 0.026, 2)) * Math.exp(-Math.pow(my / 0.014, 2)); dx += x * mScale * 0.65 * mMask; dy += my * mScale * 0.55 * mMask + mY * mMask; }
        }
        if (dx !== 0 || dy !== 0 || dz !== 0) { dVec.set(dx, dy, dz).applyMatrix3(toLocalRot); arr[i3] = basePos[i3] + dVec.x; arr[i3 + 1] = basePos[i3 + 1] + dVec.y; arr[i3 + 2] = basePos[i3 + 2] + dVec.z; }
        else { arr[i3] = basePos[i3]; arr[i3 + 1] = basePos[i3 + 1]; arr[i3 + 2] = basePos[i3 + 2]; }
      }
      attr.needsUpdate = true;
    }
  }

  applyVrmExpressions(blink = 0, exprOverride = null) {
    const e = this.currentEntry; if (!e) return;
    const p = this.params, expr = exprOverride || this.expressionMode || 'neutral', weights = {};
    if (p.eyeStyle === 1) weights.Fcl_EYE_Angry = 0.34;
    else if (p.eyeStyle === 2) weights.Fcl_EYE_Sorrow = 0.36;
    else if (p.eyeStyle === 3) { weights.Fcl_EYE_Fun = 0.34; weights.Fcl_EYE_Angry = 0.14; }
    else if (p.eyeStyle === 4) { weights.Fcl_EYE_Surprised = 0.42; weights.Fcl_EYE_Spread = 0.28; }

    if (p.browStyle === 1) weights.Fcl_BRW_Angry = 0.58;
    else if (p.browStyle === 2) weights.Fcl_BRW_Sorrow = 0.52;
    else if (p.browStyle === 3) { weights.Fcl_BRW_Surprised = 0.56; weights.Fcl_BRW_Fun = 0.26; }

    if (p.mouthStyle === 0) { weights.Fcl_MTH_Fun = 0.58; weights.Fcl_MTH_Up = 0.24; }
    else if (p.mouthStyle === 1) { weights.Fcl_MTH_Close = 0.55; weights.Fcl_MTH_Small = 0.38; }
    else if (p.mouthStyle === 2) { weights.Fcl_MTH_Fun = 0.48; weights.Fcl_MTH_SkinFung = 0.92; weights.Fcl_HA_Fung1 = 0.85; }
    else if (p.mouthStyle === 3) { weights.Fcl_MTH_Up = 0.44; weights.Fcl_MTH_Angry = 0.18; }
    else if (p.mouthStyle === 4) { weights.Fcl_MTH_Joy = 0.65; weights.Fcl_MTH_A = 0.36; }

    if (p.mouthSize < 0.95) weights.Fcl_MTH_Small = Math.max(weights.Fcl_MTH_Small || 0, (1.0 - p.mouthSize) * 1.8);
    else if (p.mouthSize > 1.05) weights.Fcl_MTH_Large = Math.max(weights.Fcl_MTH_Large || 0, (p.mouthSize - 1.0) * 1.8);

    if (expr === 'happy') { weights.Fcl_EYE_Joy = 0.88; weights.Fcl_MTH_Joy = 0.82; weights.Fcl_BRW_Fun = 0.65; }
    else if (expr === 'smug') { weights.Fcl_EYE_Fun = 0.55; weights.Fcl_BRW_Angry = 0.45; weights.Fcl_MTH_Up = 0.72; weights.Fcl_MTH_SkinFung = 0.90; }
    else if (expr === 'wink') { weights.Fcl_EYE_Close_L = 0.98; weights.Fcl_EYE_Fun = 0.32; weights.Fcl_MTH_Fun = 0.75; weights.Fcl_BRW_Joy = 0.45; }
    else if (expr === 'surprised') { weights.Fcl_EYE_Surprised = 0.92; weights.Fcl_BRW_Surprised = 0.85; weights.Fcl_MTH_O = 0.72; }
    else if (expr === 'battle') { weights.Fcl_EYE_Angry = 0.78; weights.Fcl_BRW_Angry = 0.96; weights.Fcl_MTH_A = 0.62; weights.Fcl_MTH_Angry = 0.55; }
    else if (blink > 0.02) { weights.Fcl_EYE_Close = blink; }

    for (const b of e.morphBindings) {
      const inf = b.mesh.morphTargetInfluences; if (!inf) continue;
      inf.fill(0);
      for (const [name, w] of Object.entries(weights)) { const idx = b.byShort[name]; if (idx !== undefined) inf[idx] = Math.max(0, Math.min(1, w)); }
    }
  }

  _setMatColorHex(m, hex, shadeHex) {
    if (m.color && hex) m.color.set(hex);
    if (m.shadeColorFactor && shadeHex) m.shadeColorFactor.set(shadeHex);
    if (m.uniforms && m.uniforms.litFactor && hex) m.uniforms.litFactor.value.set(hex);
    if (m.uniforms && m.uniforms.shadeColorFactor && shadeHex) m.uniforms.shadeColorFactor.value.set(shadeHex);
    if (m.parametricRimColorFactor) m.parametricRimColorFactor.set('#fff3d6');
    m.needsUpdate = true;
  }
  _setMatColor(m, rgb, shadeRgb) {
    if (m.color && rgb) m.color.setRGB(rgb[0], rgb[1], rgb[2], THREE.SRGBColorSpace);
    if (m.shadeColorFactor && shadeRgb) m.shadeColorFactor.setRGB(shadeRgb[0], shadeRgb[1], shadeRgb[2], THREE.SRGBColorSpace);
    if (m.uniforms && m.uniforms.litFactor && rgb) m.uniforms.litFactor.value.setRGB(rgb[0], rgb[1], rgb[2], THREE.SRGBColorSpace);
    if (m.uniforms && m.uniforms.shadeColorFactor && shadeRgb) m.uniforms.shadeColorFactor.value.setRGB(shadeRgb[0], shadeRgb[1], shadeRgb[2], THREE.SRGBColorSpace);
    m.needsUpdate = true;
  }
  _swapCanvasTex(m, canvas, flipY = false) {
    const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.flipY = flipY; tex.needsUpdate = true;
    const prev = m.userData._customTex;
    m.map = tex; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = tex;
    m.userData._customTex = tex; if (prev && prev !== tex) prev.dispose(); m.needsUpdate = true;
  }

  applyTexturesAndColors() {
    const e = this.currentEntry; if (!e) return;
    const p = this.params;
    const texKey = [p.skinTone, p.blush, p.foreheadMark, p.eyeMakeup, p.lipColor, p.eyeColor, p.eyeColorR, p.pupilStyle, p.pupilSize, p.hairColor, p.outfitColor, p.headgear, p.guofengSuit, p.weapon, p.tail, p.studioMood].join('|');
    if (texKey === this._lastTexKey) return;
    this._lastTexKey = texKey;
    this.applyStudioMood();

    const skin = SKIN_TONES[p.skinTone] || SKIN_TONES[0];
    const eyeColL = EYE_COLORS[p.eyeColor] || EYE_COLORS[0];
    const eyeColR = (p.eyeColorR >= 0 && EYE_COLORS[p.eyeColorR]) ? EYE_COLORS[p.eyeColorR] : eyeColL;
    const hairCol = HAIR_COLORS[p.hairColor] || HAIR_COLORS[0];
    const outf = OUTFIT_THEMES[p.outfitColor] || OUTFIT_THEMES[0];

    for (const m of e.mats.faceSkin) { const orig = e.origImages.get(m); if (orig?.img) this._swapCanvasTex(m, makeMakeupFaceCanvas(orig.img, p)); this._setMatColor(m, skin.tint, skin.shade); }
    for (const m of e.mats.bodySkin) this._setMatColor(m, skin.tint, skin.shade);
    for (const m of e.mats.eyeIris) {
      const orig = e.origImages.get(m);
      if (orig?.img) this._swapCanvasTex(m, makeTintedIrisCanvas(orig.img, eyeColL, eyeColR, p.pupilStyle, p.pupilSize || 1.0));
      this._setMatColor(m, [1.0, 1.0, 1.0], [0.85, 0.85, 0.90]);
    }
    for (const m of e.mats.hair) {
      const orig = e.origImages.get(m);
      if (hairCol.keepOrig && orig) {
        if (orig.map) { m.map = orig.map; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = orig.map; }
        if (m.color) m.color.copy(orig.color); if (m.shadeColorFactor && orig.shadeColor) m.shadeColorFactor.copy(orig.shadeColor); m.needsUpdate = true;
      } else {
        if (orig?.img) this._swapCanvasTex(m, makeDualToneHairCanvas(orig.img, hairCol));
        if (m.emissive) m.emissive.set(0x000000);
        this._setMatColorHex(m, '#ffffff', hairCol.shadeHex);
      }
    }
    for (const m of e.mats.faceBrow) this._setMatColorHex(m, hairCol.brow, hairCol.brow);

    const useGuofengPaint = (p.guofengSuit !== 0) && (!outf.keepOrig);
    for (const m of e.mats.clothTop) {
      const orig = e.origImages.get(m);
      if (outf.keepOrig && orig) {
        if (orig.map) { m.map = orig.map; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = orig.map; }
        if (m.color) m.color.copy(orig.color); if (m.shadeColorFactor && orig.shadeColor) m.shadeColorFactor.copy(orig.shadeColor); m.needsUpdate = true;
      } else if (useGuofengPaint && (e.id === 'fox' || e.id === 'swordsman')) {
        this._swapCanvasTex(m, makeHanfuTopCanvas(orig?.img, outf, e.id === 'swordsman'));
        this._setMatColorHex(m, '#ffffff', outf.topB);
      } else {
        if (!e.grayTextures.has(m) && orig?.img) { const gt = new THREE.CanvasTexture(makeGrayscaleCanvas(orig.img)); gt.colorSpace = THREE.SRGBColorSpace; gt.flipY = false; gt.needsUpdate = true; e.grayTextures.set(m, gt); }
        const gt = e.grayTextures.get(m); if (gt) { m.map = gt; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = gt; }
        this._setMatColorHex(m, outf.topA, outf.topB);
      }
    }
    for (const m of e.mats.clothBot) {
      const orig = e.origImages.get(m);
      if (outf.keepOrig && orig) {
        if (orig.map) { m.map = orig.map; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = orig.map; }
        if (m.color) m.color.copy(orig.color); if (m.shadeColorFactor && orig.shadeColor) m.shadeColorFactor.copy(orig.shadeColor); m.needsUpdate = true;
      } else {
        if (!e.grayTextures.has(m) && orig?.img) { const gt = new THREE.CanvasTexture(makeGrayscaleCanvas(orig.img)); gt.colorSpace = THREE.SRGBColorSpace; gt.flipY = false; gt.needsUpdate = true; e.grayTextures.set(m, gt); }
        const gt = e.grayTextures.get(m); if (gt) { m.map = gt; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = gt; }
        this._setMatColorHex(m, outf.botHex || outf.skirtB, outf.botShadeHex || '#0a121a');
      }
    }

    if (e.headgear) {
      const { foxGrp, pinGrp, crownGrp, diademGrp, craneGrp, outerMat } = e.headgear.userData;
      foxGrp.visible = (p.headgear === 1); pinGrp.visible = (p.headgear === 2);
      crownGrp.visible = (p.headgear === 3); diademGrp.visible = (p.headgear === 4);
      craneGrp.visible = (p.headgear === 5);
      this._swapCanvasTex(outerMat, makeFoxFurCanvas(hairCol, false), true); outerMat.color.set('#ffffff');
    }

    if (e.costume) {
      const show = (p.guofengSuit !== 0);
      e.costume.chestGrp.visible = show; e.costume.waistGrp.visible = show;
      if (e.costume.skirtMesh) e.costume.skirtMesh.visible = show;
      for (const slv of e.costume.sleeves) slv.visible = show;
      this._swapCanvasTex(e.costume.mats.sashMat, makeBrocadeSashCanvas(outf), false);
      this._swapCanvasTex(e.costume.mats.skirtMat, makePleatedSkirtCanvas(outf), false);
      this._swapCanvasTex(e.costume.mats.sleeveMat, makeWideSleeveCanvas(outf), false);
      this._swapCanvasTex(e.costume.mats.ribbonMat, makePiboSilkCanvas(outf), false);
      e.costume.mats.trimMat.color.set(outf.trim || '#f6cf5d');

      const wp = p.weapon || 0;
      const wg = e.costume.weaponsGrp.userData;
      wg.swordGrp.visible = (wp === 1); wg.umbGrp.visible = (wp === 2);
      wg.fanGrp.visible = (wp === 3); wg.pipaGrp.visible = (wp === 4);

      if (e.costume.foxTail) {
        e.costume.foxTail.visible = (p.tail === 1);
        const fMat = e.costume.foxTail.userData?.furMat || e.costume.foxTail.material;
        if (fMat) this._swapCanvasTex(fMat, makeFoxFurCanvas(hairCol, true), true);
      }
    }
  }

  applyAllCustomizations(meshDirty = true) {
    if (!this.currentEntry) return;
    if (meshDirty) this.applyFaceVertexSculpting();
    this.applyVrmExpressions(this.blinkAmt);
    this.applyTexturesAndColors();
  }

  rebuildCharacter(meshDirty = true) {
    if (this.currentEntry && this.currentEntry.id !== this.params.presetId) { this.readyPromise = this.loadPresetModel(this.params.presetId); return; }
    this.applyAllCustomizations(meshDirty);
  }

  _animatePiboAndEnv(t, showEnv) {
    const c = this.currentEntry?.costume;
    if (c && c.chestGrp.visible && c.piboGeo) {
      const pts = c.piboGeo.userData.basePts, pa = c.piboGeo.attributes.position;
      let vi = 0;
      for (let i = 0; i < pts.length; i++) {
        const bp = pts[i], wave = Math.sin(t * 2.6 - bp.au * 4.5) * 0.045 * bp.au, swayZ = Math.cos(t * 2.1 - bp.au * 3.8) * 0.032 * bp.au;
        for (let k = 0; k <= 2; k++) { const v = (k / 2) - 0.5; pa.setXYZ(vi++, bp.x + wave * bp.sgn, bp.y + v * bp.width + wave * 0.35, bp.z + swayZ + v * bp.width * 0.3); }
      }
      pa.needsUpdate = true;
    }
    if (c && c.foxTail && c.foxTail.visible) {
      c.foxTail.rotation.y = Math.sin(t * 2.2) * 0.16;
      c.foxTail.rotation.z = Math.cos(t * 1.8) * 0.07;
    }
    this.studioEnv.env.visible = showEnv;
    if (showEnv) {
      const headY = this.currentEntry?.lm?.headY || 1.38;
      this.studioEnv.lantern.position.set(0.28 + Math.sin(t * 1.4) * 0.03, headY - 0.14 + Math.cos(t * 2.2) * 0.04, 0.08 + Math.cos(t * 1.4) * 0.03);
      this.studioEnv.lantern.rotation.y = t * 0.65; this.studioEnv.lantern.rotation.z = Math.sin(t * 2.0) * 0.05;
      this.studioEnv.floorRing.rotation.z = t * 0.18;
      const pa = this.studioEnv.ptGeo.attributes.position, seeds = this.studioEnv.pSeed;
      for (let i = 0; i < seeds.length; i++) {
        let py = pa.getY(i) - 0.0028; if (py < 0.05) py = 2.05;
        pa.setY(i, py); pa.setX(i, pa.getX(i) + Math.sin(t * 0.9 + seeds[i]) * 0.0007);
      }
      pa.needsUpdate = true;
    }
  }

  renderFrame(dt = 0.016, overrideCam = null) {
    if (!this.currentEntry) return;
    this.time += dt;
    if (!overrideCam) {
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        this.blinkAmt = Math.sin(Math.min(1, (-this.blinkTimer) / 0.15) * Math.PI);
        if (-this.blinkTimer >= 0.15) { this.blinkAmt = 0; this.blinkTimer = 2.6 + Math.random() * 2.4; }
      }
    } else this.blinkAmt = 0;

    const vrm = this.currentEntry.vrm;
    const poseMode = (overrideCam && overrideCam.poseMode) ? overrideCam.poseMode : 'idle';
    this._applyPose(vrm, overrideCam ? 0 : this.time, poseMode);
    this._animatePiboAndEnv(overrideCam ? 0.8 : this.time, overrideCam ? !!overrideCam.showEnv : true);

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const cw = overrideCam ? overrideCam.w : Math.max(120, Math.round(this.canvas.clientWidth * dpr));
    const ch = overrideCam ? overrideCam.h : Math.max(120, Math.round(this.canvas.clientHeight * dpr));
    if (this.canvas.width !== cw || this.canvas.height !== ch) this.renderer.setSize(cw, ch, false);
    this.camera.aspect = cw / ch; this.camera.updateProjectionMatrix();

    const headY = this.currentEntry.lm.headY;
    const wantDist = overrideCam ? overrideCam.dist : (this.zoomMode === 'face' ? 0.80 : 2.68);
    const wantY    = overrideCam ? overrideCam.cy   : (this.zoomMode === 'face' ? headY + 0.085 : headY - 0.32);
    if (overrideCam) { this.camDist = wantDist; this.camY = wantY; }
    else {
      this.camDist += (wantDist - this.camDist) * Math.min(1, dt * 8);
      this.camY    += (wantY - this.camY) * Math.min(1, dt * 8);
      this.yaw     += (this.targetYaw - this.yaw) * Math.min(1, dt * 10);
      this.pitch   += (this.targetPitch - this.pitch) * Math.min(1, dt * 10);
    }

    const yaw = overrideCam ? overrideCam.yaw : this.yaw;
    const pitch = overrideCam ? overrideCam.pitch : this.pitch;
    this.rootGroup.rotation.y = yaw;
    this.camera.position.set(0, this.camY + Math.sin(pitch) * this.camDist * 0.45, this.camDist);
    this.camera.lookAt(0, this.camY, 0);

    vrm.update(Math.min(0.033, Math.max(0.008, dt)));
    this.applyVrmExpressions(this.blinkAmt, overrideCam?.exprOverride || null);
    this.renderer.render(this.scene, this.camera);
  }

  // Bake 7 Animated 3D Action Poses + Smiling HUD Portrait + Fierce Boss Parry Cut-In Portrait!
  bakeSprites() {
    if (!this.currentEntry) return { actionDataUrl: '', portraitDataUrl: '', cutin: '', run0: '', run1: '', run2: '', run3: '', glide: '', grapple: '', slash: '' };
    const prevW = this.canvas.width, prevH = this.canvas.height;
    const prevDist = this.camDist, prevY = this.camY, prevYaw = this.rootGroup.rotation.y;
    const headY = this.currentEntry.lm.headY;
    const vrm = this.currentEntry.vrm;

    const snap = (poseMode, yaw, exprOverride = null) => {
      if (vrm.springBoneManager) vrm.springBoneManager.reset();
      this.renderFrame(0.016, { w: 256, h: 256, yaw, pitch: 0.03, dist: 3.18, cy: headY - 0.38, poseMode, exprOverride });
      return this.canvas.toDataURL('image/png');
    };

    const run0    = snap('run0',    0.64, 'neutral');
    const run1    = snap('run1',    0.64, 'neutral');
    const run2    = snap('run2',    0.64, 'neutral');
    const run3    = snap('run3',    0.64, 'neutral');
    const glide   = snap('glide',   0.46, 'happy');
    const grapple = snap('grapple', 0.68, 'surprised');
    const slash   = snap('slash',   0.56, 'battle');

    if (vrm.springBoneManager) vrm.springBoneManager.reset();
    this.renderFrame(0.016, { w: 192, h: 192, yaw: -0.08, pitch: 0.02, dist: 0.82, cy: headY + 0.085, poseMode: 'idle', exprOverride: 'neutral' });
    const portraitDataUrl = this.canvas.toDataURL('image/png');

    // Dramatic Wide-Format Fierce Battle Cut-In Portrait (eyes dead-center for Boss Red-Flash Parry Cinema!)
    this.renderFrame(0.016, { w: 320, h: 200, yaw: 0.20, pitch: 0.01, dist: 0.54, cy: headY + 0.088, poseMode: 'idle', exprOverride: 'battle' });
    const cutin = this.canvas.toDataURL('image/png');

    this.renderer.setSize(prevW, prevH, false);
    this.camDist = prevDist; this.camY = prevY; this.rootGroup.rotation.y = prevYaw;
    this._applyPose(vrm, this.time, 'idle');
    if (vrm.springBoneManager) vrm.springBoneManager.reset();
    this.studioEnv.env.visible = true;
    return { actionDataUrl: run0, run0, run1, run2, run3, glide, grapple, slash, portraitDataUrl, cutin };
  }

  // Generate 720x1280 Vertical High-Res Guofeng 3D Character Poster for Sharing!
  renderPoster({ heroName = '云津灵女', trait = '', recordText = '', bgImg = null }) {
    if (!this.currentEntry) return '';
    const prevW = this.canvas.width, prevH = this.canvas.height;
    const prevDist = this.camDist, prevY = this.camY, prevYaw = this.rootGroup.rotation.y;
    const headY = this.currentEntry.lm.headY;

    // 1. Render ultra-crisp 640x860 WebGL 3D Character Showcase (with lantern & petals!)
    this.renderFrame(0.016, { w: 640, h: 860, yaw: this.yaw, pitch: 0.02, dist: 2.68, cy: headY - 0.34, poseMode: 'idle', exprOverride: this.expressionMode, showEnv: true });
    const charSnap = document.createElement('canvas'); charSnap.width = 640; charSnap.height = 860;
    charSnap.getContext('2d').drawImage(this.canvas, 0, 0);

    this.renderer.setSize(prevW, prevH, false);
    this.camDist = prevDist; this.camY = prevY; this.rootGroup.rotation.y = prevYaw;

    // 2. Composite onto 720x1280 Museum-Grade Guofeng Vertical Poster!
    const PW = 720, PH = 1280;
    const pc = document.createElement('canvas'); pc.width = PW; pc.height = PH;
    const g = pc.getContext('2d');
    const bgG = g.createLinearGradient(0, 0, 0, PH);
    bgG.addColorStop(0, '#0f2d34'); bgG.addColorStop(0.55, '#091b22'); bgG.addColorStop(1, '#050e13');
    g.fillStyle = bgG; g.fillRect(0, 0, PW, PH);

    if (bgImg && bgImg.complete) {
      g.save(); g.globalAlpha = 0.42;
      const sc = Math.max(PW / bgImg.width, PH / bgImg.height);
      const dw = bgImg.width * sc, dh = bgImg.height * sc;
      g.drawImage(bgImg, (PW - dw) / 2, (PH - dh) / 2, dw, dh);
      g.restore();
    }
    // Warm Moon Halo behind character
    const halo = g.createRadialGradient(PW / 2, 470, 30, PW / 2, 470, 330);
    halo.addColorStop(0, 'rgba(254, 240, 138, 0.34)'); halo.addColorStop(0.5, 'rgba(45, 212, 191, 0.14)'); halo.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = halo; g.fillRect(0, 0, PW, PH);

    // Draw High-Res 3D Character Render FIRST so Calligraphic Title & Seal stamp crisply on top!
    g.drawImage(charSnap, (PW - 640) / 2 + 12, 152, 640, 860);

    // Ornate Double Gold Frame
    g.strokeStyle = '#d9a441'; g.lineWidth = 4; g.strokeRect(24, 24, PW - 48, PH - 48);
    g.strokeStyle = 'rgba(253,230,138,0.45)'; g.lineWidth = 1.5; g.strokeRect(36, 36, PW - 72, PH - 72);

    // Vertical Calligraphic Title on Top-Left + Vermilion Seal Chop (cleanly framed with ink drop shadow!)
    g.save();
    g.shadowColor = 'rgba(4, 12, 16, 0.88)'; g.shadowBlur = 12;
    g.fillStyle = '#fef3c7'; g.font = 'bold 48px serif'; g.textAlign = 'center';
    ['渡', '燈', '行'].forEach((ch, i) => g.fillText(ch, 88, 108 + i * 58));
    g.restore();
    g.fillStyle = '#be123c'; g.fillRect(68, 252, 40, 40);
    g.strokeStyle = '#fde68a'; g.lineWidth = 2; g.strokeRect(68, 252, 40, 40);
    g.fillStyle = '#fffbeb'; g.font = 'bold 24px serif'; g.textAlign = 'center'; g.fillText('渡', 88, 281);

    // Top-Right Edition Seal Badge
    g.fillStyle = 'rgba(8, 22, 28, 0.78)'; g.fillRect(PW - 228, 54, 174, 34);
    g.strokeStyle = 'rgba(253, 230, 138, 0.65)'; g.lineWidth = 1.5; g.strokeRect(PW - 228, 54, 174, 34);
    g.fillStyle = '#fde68a'; g.font = 'bold 14px serif'; g.textAlign = 'center';
    g.fillText('九州三卷 · 3D典藏定妆', PW - 141, 76);

    // Bottom Parchment Scroll Footer
    const fy = 995;
    const fg = g.createLinearGradient(0, fy, 0, PH - 36);
    fg.addColorStop(0, 'rgba(8, 22, 28, 0.88)'); fg.addColorStop(1, 'rgba(5, 13, 18, 0.96)');
    g.fillStyle = fg; g.fillRect(38, fy, PW - 76, PH - fy - 38);
    g.strokeStyle = 'rgba(253, 230, 138, 0.55)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(64, fy); g.lineTo(PW - 64, fy); g.stroke();

    g.textAlign = 'center';
    g.fillStyle = '#fef08a'; g.font = 'bold 38px serif';
    g.fillText(`${heroName} · 3D 定制渡灯使`, PW / 2, fy + 62);
    g.fillStyle = '#99f6e4'; g.font = '20px sans-serif';
    g.fillText(trait || '轻灵步法 · 九州三卷国风横版动作', PW / 2, fy + 102);
    g.fillStyle = '#e2e8f0'; g.font = '18px sans-serif';
    g.fillText(recordText || 'LANTERNBOUND · 扫码或输入捏脸码复刻同款造型', PW / 2, fy + 142);

    const code = encodeFaceCode(this.params);
    g.fillStyle = 'rgba(15, 34, 42, 0.92)'; g.fillRect(72, fy + 166, PW - 144, 44);
    g.strokeStyle = 'rgba(253, 230, 138, 0.45)'; g.lineWidth = 1.2; g.strokeRect(72, fy + 166, PW - 144, 44);
    g.fillStyle = '#fde68a'; g.font = 'bold 14px monospace';
    g.fillText(`捏脸码：${code.slice(0, 48)}…`, PW / 2, fy + 193);

    return pc.toDataURL('image/png');
  }
}

window.ANIME3D = {
  Anime3DStudio: VRMAnimeStudio,
  SKIN_TONES, EYE_COLORS, HAIR_COLORS, LIP_COLORS, OUTFIT_THEMES, STUDIO_MOODS, EXPRESSIONS, PRESETS,
  encodeFaceCode, decodeFaceCode
};
window.dispatchEvent(new CustomEvent('anime3d-ready'));
