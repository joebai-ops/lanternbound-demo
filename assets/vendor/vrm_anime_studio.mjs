// ============================================================================
// REAL VROID VRM + THREE.JS MTOON 3D ANIME CHARACTER CREATOR STUDIO (v2)
// - 3 official/CC0 VRoid .vrm anime models + local .vrm file import!
// - Tailored 3D Guofeng Xianxia Costume Overlay (Cloud-Shoulder Mantle, Gilded
//   Jade-Seal Waist Sash, Animated Flowing Tang Pibo Silk Ribbons, Orbiting Spirit
//   Lantern & 5 3D Headgear Accessories — auto-fitted to each VRM's skeleton!)
// - 3D Studio Ambient Floating Petals/Golden Motes + Glowing Lotus Pedestal Ring
// - Full Real-Time Facial Editing: 3D vertex sculpting (jaw/chin/cheeks/eyes/brows/
//   3D nose/lips) + 57 VRoid BlendShapes + Eye Makeup + Pupil Size + Gem Iris +
//   Blush + Forehead Marks + 6 Live Expression Previews!
// - 4-Pose Animated 3D Gameplay Sprite Baker (run0, run1, jump, slash + portrait)!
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
  { name: '原画发色', hex: '#8c6248', keepOrig: true, shadeHex: '#5a3b2c', brow: '#5b3f30' },
  { name: '霜雪银', hex: '#ffffff', shadeHex: '#c0cee8', brow: '#64748b' },
  { name: '玄墨黑', hex: '#1c2233', shadeHex: '#0b0e18', brow: '#1a1f2c' },
  { name: '朱雀绯', hex: '#e84354', shadeHex: '#961e34', brow: '#7f1d1d' },
  { name: '鎏金茶', hex: '#f2be6b', shadeHex: '#b57b36', brow: '#7c4a1a' },
  { name: '青黛蓝', hex: '#4a85d4', shadeHex: '#254a8a', brow: '#1e3a5f' },
  { name: '落樱粉', hex: '#ffb8d0', shadeHex: '#d46c92', brow: '#9d4c66' },
  { name: '暮紫烟', hex: '#ab80e8', shadeHex: '#633fa3', brow: '#4c1d95' }
];

export const LIP_COLORS = [
  { name: '清润淡', hex: '#f3aba4', alpha: 0.25 },
  { name: '樱花粉', hex: '#f472b6', alpha: 0.46 },
  { name: '朱砂红', hex: '#e11d48', alpha: 0.52 },
  { name: '蜜桃橘', hex: '#fb923c', alpha: 0.44 },
  { name: '豆沙玫', hex: '#db5b7a', alpha: 0.48 }
];

export const OUTFIT_THEMES = [
  { name: '原版雅韵', hex: '#e2e8f0', keepOrig: true, mantleHex: '#187c7e', sashHex: '#c8233a', ribbonHex: '#f59e0b', goldHex: '#f5cb54' },
  { name: '翠谷青莲', hex: '#14787a', topHex: '#1f888c', topShadeHex: '#0e4f56', botHex: '#1c303e', botShadeHex: '#0d1924', mantleHex: '#0f5f66', sashHex: '#c8233a', ribbonHex: '#38d9c0', goldHex: '#f6cf5d' },
  { name: '朱雀鎏金', hex: '#c2263b', topHex: '#cf2d42', topShadeHex: '#7d1225', botHex: '#261420', botShadeHex: '#120810', mantleHex: '#9e182e', sashHex: '#f59e0b', ribbonHex: '#fb7185', goldHex: '#fde047' },
  { name: '玄墨剑客', hex: '#263447', topHex: '#29374c', topShadeHex: '#141d2c', botHex: '#1b4e54', botShadeHex: '#0d2b32', mantleHex: '#1b2838', sashHex: '#14b8a6', ribbonHex: '#67e8f9', goldHex: '#eab308' },
  { name: '敦煌落霞', hex: '#cc6b2e', topHex: '#d87035', topShadeHex: '#8c391a', botHex: '#631d32', botShadeHex: '#380c1c', mantleHex: '#9e431c', sashHex: '#eab308', ribbonHex: '#fdba74', goldHex: '#fef08a' }
];

export const EXPRESSIONS = [
  { id: 'neutral',   name: '自然' },
  { id: 'happy',     name: '微笑' },
  { id: 'smug',      name: '傲娇' },
  { id: 'wink',      name: '眨眼' },
  { id: 'surprised', name: '惊讶' },
  { id: 'battle',    name: '战斗' }
];

export const PRESETS = [
  {
    id: 'fox', name: '云津灵女', trait: '轻灵步法 · 移速+8%', badge: '灵',
    vrmFile: './assets/vrm/hero_girl.vrm',
    params: {
      presetId: 'fox', skinTone: 0, faceWidth: 1.0, chinSharp: 1.03, cheekFull: 1.0, blush: 0.56,
      foreheadMark: 1, headgear: 1, guofengSuit: 1,
      eyeStyle: 0, eyeSize: 1.06, eyeSpacing: 1.0, eyeTilt: 0.05, pupilStyle: 0, pupilSize: 1.04, eyeColor: 0, eyeMakeup: 1,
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
      foreheadMark: 3, headgear: 3, guofengSuit: 1,
      eyeStyle: 1, eyeSize: 1.0, eyeSpacing: 1.0, eyeTilt: 0.12, pupilStyle: 0, pupilSize: 1.0, eyeColor: 1, eyeMakeup: 3,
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
      foreheadMark: 2, headgear: 4, guofengSuit: 1,
      eyeStyle: 3, eyeSize: 1.06, eyeSpacing: 1.0, eyeTilt: 0.08, pupilStyle: 2, pupilSize: 1.05, eyeColor: 5, eyeMakeup: 2,
      browStyle: 0, browY: 0.02, browTilt: 0.0,
      noseHeight: 1.0, noseTip: 1.06, noseSize: 0.98,
      mouthStyle: 2, mouthSize: 1.02, mouthY: 0.0, lipColor: 2,
      hairColor: 6, outfitColor: 2
    }
  }
];

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function makeGrayscaleCanvas(img) {
  const w = img.width || 256, h = img.height || 256;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.drawImage(img, 0, 0, w, h);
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

function makeTintedIrisCanvas(origImg, eyeCol, pupilStyle, pupilSize = 1.0) {
  const w = origImg.width || 512, h = origImg.height || 256;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.drawImage(origImg, 0, 0, w, h);
  const id = g.getImageData(0, 0, w, h), d = id.data;

  const cTop = hexToRgb(eyeCol.top), cMid = hexToRgb(eyeCol.mid), cBot = hexToRgb(eyeCol.bot);

  for (let y = 0; y < h; y++) {
    const vGrad = Math.max(0, Math.min(1, (y / h - 0.26) / 0.50));
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const a = d[i + 3];
      if (a < 18) continue;
      const r = d[i], gr = d[i + 1], b = d[i + 2];
      const lum = (0.299 * r + 0.587 * gr + 0.114 * b) / 255;
      if (lum < 0.045) continue;
      const t = Math.max(0, Math.min(1, lum * 0.72 + vGrad * 0.45));
      let tr, tg, tb;
      if (t < 0.5) {
        const k = t * 2;
        tr = cTop[0] + (cMid[0] - cTop[0]) * k;
        tg = cTop[1] + (cMid[1] - cTop[1]) * k;
        tb = cTop[2] + (cMid[2] - cTop[2]) * k;
      } else {
        const k = (t - 0.5) * 2;
        tr = cMid[0] + (cBot[0] - cMid[0]) * k;
        tg = cMid[1] + (cBot[1] - cMid[1]) * k;
        tb = cMid[2] + (cBot[2] - cMid[2]) * k;
      }
      const shade = Math.min(1, lum * 2.15);
      d[i] = Math.min(255, Math.round(tr * shade));
      d[i + 1] = Math.min(255, Math.round(tg * shade));
      d[i + 2] = Math.min(255, Math.round(tb * shade));
    }
  }
  g.putImageData(id, 0, 0);

  // Apply Pupil Zoom (scale both iris disks smoothly around their UV centers!)
  const centers = [[w * 0.252, h * 0.505], [w * 0.748, h * 0.505]];
  if (Math.abs(pupilSize - 1.0) > 0.015) {
    const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
    tmp.getContext('2d').drawImage(c, 0, 0);
    g.clearRect(0, 0, w, h);
    for (let side = 0; side < 2; side++) {
      const [cx, cy] = centers[side];
      const halfW = w * 0.5;
      g.save();
      g.beginPath(); g.rect(side * halfW, 0, halfW, h); g.clip();
      g.translate(cx, cy);
      g.scale(pupilSize, pupilSize);
      g.drawImage(tmp, -cx, -cy);
      g.restore();
    }
  }

  // Paint crisp anime pupil motifs & luminous lower iris crescent onto BOTH VRoid iris UV disks!
  const rad = h * 0.215 * pupilSize;
  for (const [cx, cy] of centers) {
    g.save();
    g.translate(cx, cy);
    g.fillStyle = 'rgba(255, 255, 255, 0.34)';
    g.beginPath(); g.ellipse(0, rad * 0.44, rad * 0.48, rad * 0.22, 0, 0, Math.PI * 2); g.fill();

    if (pupilStyle === 1) {
      g.fillStyle = '#120814';
      g.beginPath(); g.ellipse(0, 0, rad * 0.14, rad * 0.66, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = eyeCol.bot; g.lineWidth = Math.max(1.5, rad * 0.06);
      g.beginPath(); g.ellipse(0, 0, rad * 0.18, rad * 0.68, 0, 0, Math.PI * 2); g.stroke();
    } else if (pupilStyle === 2) {
      g.fillStyle = 'rgba(255, 244, 248, 0.92)';
      for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2 - Math.PI / 2;
        g.beginPath();
        g.ellipse(Math.cos(ang) * rad * 0.24, Math.sin(ang) * rad * 0.24, rad * 0.20, rad * 0.11, ang, 0, Math.PI * 2);
        g.fill();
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
  const g = c.getContext('2d');
  g.drawImage(origImg, 0, 0, w, h);

  // 1. Guofeng Eye Makeup / Eyeshadow Wings (painted softly around standard VRoid eye sockets x=0.34/0.66, y=0.54!)
  if (p.eyeMakeup > 0) {
    const mkCol = p.eyeMakeup === 1 ? 'rgba(225, 29, 72,' : (p.eyeMakeup === 2 ? 'rgba(245, 130, 32,' : 'rgba(51, 65, 85,');
    for (const s of [-1, 1]) {
      const ex = w * (0.5 + s * 0.19);
      const ey = h * 0.542;
      const eg = g.createRadialGradient(ex, ey, 2, ex, ey, w * 0.085);
      eg.addColorStop(0, mkCol + '0.42)');
      eg.addColorStop(0.55, mkCol + '0.18)');
      eg.addColorStop(1, mkCol + '0)');
      g.fillStyle = eg;
      g.beginPath(); g.ellipse(ex, ey, w * 0.082, h * 0.036, s * -0.25, 0, Math.PI * 2); g.fill();
      // Delicate outer phoenix eyeliner sweep!
      g.strokeStyle = mkCol + '0.72)';
      g.lineWidth = Math.max(1.8, w * 0.0045); g.lineCap = 'round';
      g.beginPath();
      g.moveTo(w * (0.5 + s * 0.175), h * 0.545);
      g.quadraticCurveTo(w * (0.5 + s * 0.215), h * 0.532, w * (0.5 + s * 0.245), h * 0.514);
      g.stroke();
    }
  }

  // 2. Soft Rosy Anime Cheek Blush
  if (p.blush > 0.02) {
    for (const bx of [w * 0.315, w * 0.685]) {
      const by = h * 0.652;
      const rad = w * 0.095;
      const bg = g.createRadialGradient(bx, by, 2, bx, by, rad);
      bg.addColorStop(0, `rgba(251, 113, 133, ${(p.blush * 0.38).toFixed(3)})`);
      bg.addColorStop(0.6, `rgba(251, 146, 160, ${(p.blush * 0.16).toFixed(3)})`);
      bg.addColorStop(1, 'rgba(251, 113, 133, 0)');
      g.fillStyle = bg;
      g.beginPath(); g.ellipse(bx, by, rad, rad * 0.62, 0, 0, Math.PI * 2); g.fill();
      if (p.blush > 0.45) {
        g.strokeStyle = `rgba(244, 63, 94, ${(p.blush * 0.24).toFixed(2)})`;
        g.lineWidth = Math.max(1.2, w * 0.0032); g.lineCap = 'round';
        for (let k = -1; k <= 1; k++) {
          g.beginPath();
          g.moveTo(bx + k * w * 0.015 - 2, by + h * 0.012);
          g.lineTo(bx + k * w * 0.015 + 2, by - h * 0.008);
          g.stroke();
        }
      }
    }
  }

  // 3. Soft Glossy Lip Tint
  const lip = LIP_COLORS[p.lipColor] || LIP_COLORS[0];
  if (lip && lip.alpha > 0.05) {
    g.save();
    const lx = w * 0.50, ly = h * 0.756;
    const lg = g.createRadialGradient(lx, ly, 1, lx, ly, w * 0.068);
    lg.addColorStop(0, lip.hex);
    lg.addColorStop(1, 'rgba(255, 220, 220, 0)');
    g.globalAlpha = lip.alpha;
    g.fillStyle = lg;
    g.beginPath(); g.ellipse(lx, ly + h * 0.004, w * 0.066, h * 0.018, 0, 0, Math.PI * 2); g.fill();
    g.globalAlpha = Math.min(0.65, lip.alpha * 1.15);
    g.fillStyle = '#ffffff';
    g.beginPath(); g.ellipse(lx + w * 0.012, ly + h * 0.006, w * 0.014, h * 0.0045, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  // 4. Guofeng Forehead Flower Mark / Beauty Tear Mole
  const fx = w * 0.50, fy = h * 0.448;
  const sc = w / 512;
  if (p.foreheadMark === 1) {
    g.save(); g.translate(fx, fy); g.scale(sc, sc);
    g.fillStyle = '#e11d48';
    g.beginPath(); g.moveTo(0, -14); g.quadraticCurveTo(6.5, -2, 0, 10); g.quadraticCurveTo(-6.5, -2, 0, -14); g.fill();
    for (const s of [-1, 1]) {
      g.beginPath(); g.moveTo(s * 2.5, 4); g.quadraticCurveTo(s * 13, -7, s * 11, -11); g.quadraticCurveTo(s * 6, -2, s * 2.5, 8); g.fill();
    }
    g.fillStyle = '#fde047'; g.beginPath(); g.arc(0, 10, 2.4, 0, Math.PI * 2); g.fill();
    g.restore();
  } else if (p.foreheadMark === 2) {
    g.save(); g.translate(fx, fy); g.scale(sc, sc);
    g.fillStyle = '#f59e0b'; g.strokeStyle = '#fef08a'; g.lineWidth = 1.4;
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? 12 : 4, a = (i / 8) * Math.PI * 2;
      if (i === 0) g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath(); g.fill(); g.stroke();
    g.restore();
  } else if (p.foreheadMark === 3) {
    g.save(); g.translate(fx, fy); g.scale(sc, sc);
    g.fillStyle = '#0d9488'; g.strokeStyle = '#5eead4'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(0, -15); g.lineTo(5, 1); g.lineTo(0, 12); g.lineTo(-5, 1); g.closePath(); g.fill(); g.stroke();
    g.restore();
  } else if (p.foreheadMark === 4) {
    g.fillStyle = '#3b1d28';
    g.beginPath(); g.arc(w * 0.675, h * 0.612, 2.6 * sc, 0, Math.PI * 2); g.fill();
  }
  return c;
}

// ---------- 5 Customizable 3D MToon Headgear Accessories (parented to normalized head!) ----------
function createHeadgearGroup() {
  const grp = new THREE.Group();
  grp.name = 'GuofengHeadgear';

  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf6c945, metalness: 0.68, roughness: 0.24 });
  const rubyMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, metalness: 0.2, roughness: 0.25, emissive: 0x4c0519 });
  const jadeMat = new THREE.MeshStandardMaterial({ color: 0x14b8a6, metalness: 0.35, roughness: 0.22, emissive: 0x064e3b });

  // 1. Fluffy Sculpted 3D Spirit Fox Ears
  const foxGrp = new THREE.Group();
  const outerMat = new THREE.MeshToonMaterial({ color: 0xf4f7ff });
  const innerMat = new THREE.MeshToonMaterial({ color: 0xfba8ba });
  const earGeo = new THREE.ConeGeometry(0.036, 0.105, 14, 1);
  earGeo.scale(0.86, 1.0, 0.52);
  const inGeo = new THREE.ConeGeometry(0.020, 0.072, 10, 1);
  inGeo.scale(0.84, 1.0, 0.34);
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(s * 0.068, 0.172, -0.012);
    pivot.rotation.set(-0.08, s * 0.22, -s * 0.38);
    const outer = new THREE.Mesh(earGeo, outerMat); outer.position.y = 0.042;
    const inner = new THREE.Mesh(inGeo, innerMat); inner.position.set(0, 0.038, 0.012);
    pivot.add(outer, inner);
    foxGrp.add(pivot);
  }

  // 2. Ornate Golden Guofeng Lotus Hairpin (步摇金簪)
  const pinGrp = new THREE.Group();
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0022, 0.22, 10), goldMat);
  rod.position.set(0.015, 0.175, -0.055); rod.rotation.set(0.18, 0.1, 1.24);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.015, 1), rubyMat);
  gem.position.set(0.115, 0.205, -0.032);
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.010, 0.055, 8), rubyMat);
  tassel.position.set(0.118, 0.165, -0.030);
  pinGrp.add(rod, gem, tassel);

  // 3. Xianxia Martial Jade Topknot Crown (玄玉束发冠)
  const crownGrp = new THREE.Group();
  const cBase = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.052, 14, 1, true), goldMat);
  cBase.position.set(0, 0.205, -0.045); cBase.rotation.x = -0.25;
  const cJade = new THREE.Mesh(new THREE.OctahedronGeometry(0.016, 1), jadeMat);
  cJade.position.set(0, 0.215, -0.012);
  const cPin = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.19, 8), goldMat);
  cPin.position.set(0, 0.205, -0.045); cPin.rotation.z = Math.PI / 2;
  crownGrp.add(cBase, cJade, cPin);

  // 4. Dunhuang Celestial Lotus Diadem (敦煌飞天宝冠)
  const diademGrp = new THREE.Group();
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.005, 8, 24, Math.PI * 0.92), goldMat);
  arc.position.set(0, 0.145, 0.012);
  arc.rotation.set(0.32, 0, Math.PI * 0.04);
  const centerGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.016, 1), rubyMat);
  centerGem.position.set(0, 0.195, 0.072);
  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.042, 6), goldMat);
    wing.position.set(s * 0.042, 0.190, 0.058);
    wing.rotation.set(0.1, 0, -s * 0.45);
    diademGrp.add(wing);
  }
  diademGrp.add(arc, centerGem);

  grp.add(foxGrp, pinGrp, crownGrp, diademGrp);
  grp.userData = { foxGrp, pinGrp, crownGrp, diademGrp, outerMat };
  return grp;
}

// ---------- Tailored 3D Guofeng Xianxia Costume Overlay (Cloud-Collar Mantle + Jade Waist Sash + Animated Pibo Ribbons!) ----------
function buildCloudMantleGeometry(rIn, rOut, dropY) {
  const segU = 40, segV = 8;
  const pos = [], idx = [];
  for (let iv = 0; iv <= segV; iv++) {
    const t = iv / segV;
    for (let iu = 0; iu <= segU; iu++) {
      const a = (iu / segU) * Math.PI * 2;
      // 8-lobe scalloped Tang cloud-collar contour!
      const lobe = 1.0 + Math.pow(t, 1.3) * 0.14 * Math.cos(a * 8);
      const r = (rIn + (rOut - rIn) * t) * lobe;
      // Elliptical shoulder-wider drape + graceful downward slope over chest & shoulders
      const x = Math.sin(a) * r * 1.08;
      const z = Math.cos(a) * r * 0.78;
      const y = -Math.pow(t, 1.15) * dropY - Math.max(0, Math.cos(a)) * t * 0.032;
      pos.push(x, y, z);
    }
  }
  const s = segU + 1;
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * s + iu, b = a + 1, c = a + s, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildPiboRibbonGeometry(shoulderW, len, zFront = 1) {
  const segU = 38, segV = 2;
  const pos = [], idx = [];
  const basePts = [];
  for (let iu = 0; iu <= segU; iu++) {
    const u = (iu / segU) * 2 - 1; // -1 (right tail) .. 0 (upper back arch) .. +1 (left tail)
    const au = Math.abs(u);
    const sgn = u >= 0 ? 1 : -1;
    // Graceful celestial arc cleanly BEHIND shoulders (-zFront!), flaring softly outward at elbows & drifting down!
    const x = sgn * (Math.pow(au, 0.72) * (shoulderW + 0.20) + Math.sin(au * Math.PI) * 0.08);
    const y = 0.02 - Math.pow(au, 1.38) * len + Math.sin(au * Math.PI) * 0.05;
    const z = zFront * (-0.12 - Math.sin(au * Math.PI * 0.85) * 0.08);
    const width = 0.020 + Math.sin(au * Math.PI) * 0.018;
    basePts.push({ x, y, z, width, au, sgn, zFront });
    for (let iv = 0; iv <= segV; iv++) {
      const v = (iv / segV) - 0.5;
      pos.push(x, y + v * width, z + v * width * 0.3);
    }
  }
  const s = segV + 1;
  for (let iu = 0; iu < segU; iu++) {
    for (let iv = 0; iv < segV; iv++) {
      const a = iu * s + iv, b = a + 1, c = a + s, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.userData.basePts = basePts;
  return geo;
}

function attachGuofengCostume(vrm, dims) {
  const hm = vrm.humanoid;
  const upperChest = hm.getNormalizedBoneNode('upperChest') || hm.getNormalizedBoneNode('chest');
  const spineNode = hm.getNormalizedBoneNode('spine') || hm.getNormalizedBoneNode('hips');
  if (!upperChest || !spineNode) return null;

  const isV0 = vrm.meta?.metaVersion === '0';
  // Canonical forward direction in bone-local space (VRM1 = +Z, rotated VRM0 = -Z!)
  const zFront = isV0 ? -1 : 1;

  const mantleMat = new THREE.MeshToonMaterial({ color: 0x0f5f66, side: THREE.DoubleSide });
  const trimMat   = new THREE.MeshStandardMaterial({ color: 0xf6cf5d, metalness: 0.70, roughness: 0.22, side: THREE.DoubleSide });
  const sashMat   = new THREE.MeshToonMaterial({ color: 0xc8233a, side: THREE.DoubleSide });
  const ribbonMat = new THREE.MeshToonMaterial({ color: 0x38d9c0, side: THREE.DoubleSide, transparent: true, opacity: 0.90 });
  const jadeMat   = new THREE.MeshStandardMaterial({ color: 0x2dd4bf, metalness: 0.35, roughness: 0.20, emissive: 0x0f766e, emissiveIntensity: 0.42 });

  // 1. Upper-Chest Group: Sleek Guofeng Gold-Jade Necklace Collar (璎珞) + Animated Back Celestial Pibo Silk Ribbon (披帛)!
  const chestGrp = new THREE.Group();
  chestGrp.name = 'GuofengChestSuite';
  const neckOffY = Math.max(0.08, dims.neckY - dims.upperChestY);

  // Delicate crescent gold collar hugging cleanly around collarbone (zero stiff cone!)
  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.070, 0.0042, 10, 32), trimMat);
  collarRing.position.set(0, neckOffY - 0.014, zFront * 0.010);
  collarRing.rotation.x = Math.PI / 2 + zFront * 0.22;

  // Front Yingluo Jade Pendant & Flanking Gold Beads resting cleanly at sternum!
  const chestSeal = new THREE.Mesh(new THREE.OctahedronGeometry(0.015, 1), jadeMat);
  chestSeal.scale.set(1.0, 1.25, 0.48);
  chestSeal.position.set(0, neckOffY - 0.068, zFront * (dims.chestZ * 0.72));
  const chestFrame = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.0028, 8, 18), trimMat);
  chestFrame.position.copy(chestSeal.position);
  for (const s of [-1, 1]) {
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 10, 8), trimMat);
    bead.position.set(s * 0.036, neckOffY - 0.048, zFront * (dims.chestZ * 0.62));
    chestGrp.add(bead);
  }

  // Animated Flowing Tang Pibo Silk Ribbon (drapes gracefully BEHIND shoulders!)
  const piboGeo = buildPiboRibbonGeometry(dims.shoulderW, 0.68, zFront);
  const pibo = new THREE.Mesh(piboGeo, ribbonMat);
  pibo.position.set(0, neckOffY - 0.02, 0);

  chestGrp.add(collarRing, chestSeal, chestFrame, pibo);
  upperChest.add(chestGrp);

  // 2. Waist Group: Snug Slim Gilded Silk Waistband + Front Jade Seal + Flowing Front Sash Tails!
  const waistGrp = new THREE.Group();
  waistGrp.name = 'GuofengWaistSuite';
  const rx = dims.waistW * 0.90, rz = dims.waistZ * 0.88;
  const sashGeo = new THREE.CylinderGeometry(rx, rx * 1.03, 0.044, 28, 1, true);
  sashGeo.scale(1, 1, rz / rx);
  const sashBand = new THREE.Mesh(sashGeo, sashMat);
  sashBand.position.set(0, 0.024, zFront * 0.006);

  const goldTop = new THREE.Mesh(new THREE.TorusGeometry(rx * 1.005, 0.0032, 8, 28), trimMat);
  goldTop.scale.set(1, rz / rx, 1); goldTop.rotation.x = Math.PI / 2; goldTop.position.set(0, 0.045, zFront * 0.006);
  const goldBot = goldTop.clone(); goldBot.position.set(0, 0.003, zFront * 0.006);

  const waistSeal = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.010, 8), trimMat);
  waistSeal.rotation.x = Math.PI / 2;
  waistSeal.position.set(0, 0.024, zFront * (rz + 0.010));
  const waistJade = new THREE.Mesh(new THREE.OctahedronGeometry(0.013, 1), jadeMat);
  waistJade.scale.set(1, 1, 0.5);
  waistJade.position.set(0, 0.024, zFront * (rz + 0.015));

  // Twin graceful front silk sash ribbons
  const tailGeo = new THREE.PlaneGeometry(0.036, 0.25, 2, 8);
  const tPos = tailGeo.attributes.position;
  for (let i = 0; i < tPos.count; i++) {
    const ty = tPos.getY(i);
    const frac = (0.125 - ty) / 0.25;
    tPos.setZ(i, zFront * (Math.sin(frac * 2.2) * 0.018 + frac * 0.016));
  }
  tailGeo.computeVertexNormals();
  const tailL = new THREE.Mesh(tailGeo, sashMat);
  tailL.position.set(-0.018, -0.115, zFront * (rz + 0.010)); tailL.rotation.z = -0.07;
  const tailR = new THREE.Mesh(tailGeo, sashMat);
  tailR.position.set(0.018, -0.125, zFront * (rz + 0.008)); tailR.rotation.z = 0.11;

  waistGrp.add(sashBand, goldTop, goldBot, waistSeal, waistJade, tailL, tailR);
  spineNode.add(waistGrp);

  return { chestGrp, waistGrp, piboGeo, mats: { mantleMat, trimMat, sashMat, ribbonMat } };
}

// ---------- 3D Orbiting Spirit Paper Lantern + Studio Ambient Floating Petals & Lotus Floor Ring! ----------
function createStudioEnvironment() {
  const env = new THREE.Group();

  // 1. Floating Golden-Petal Particle Field (80 soft glowing motes drifting in 3D!)
  const count = 80;
  const pPos = new Float32Array(count * 3);
  const pCol = new Float32Array(count * 3);
  const pSeed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const rad = 0.45 + Math.random() * 1.15;
    pPos[i * 3] = Math.cos(ang) * rad;
    pPos[i * 3 + 1] = 0.2 + Math.random() * 1.85;
    pPos[i * 3 + 2] = Math.sin(ang) * rad - 0.2;
    const isPetal = i % 3 === 0;
    pCol[i * 3] = isPetal ? 1.0 : 1.0;
    pCol[i * 3 + 1] = isPetal ? 0.78 : 0.92;
    pCol[i * 3 + 2] = isPetal ? 0.85 : 0.56;
    pSeed[i] = Math.random() * 10;
  }
  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  ptGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const ptMat = new THREE.PointsMaterial({ size: 0.026, vertexColors: true, transparent: true, opacity: 0.72, depthWrite: false });
  const motes = new THREE.Points(ptGeo, ptMat);

  // 2. Glowing Guofeng Lotus Floor Ring (subtle golden aura circle at y = 0.01)
  const ringGeo = new THREE.RingGeometry(0.32, 0.36, 48);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide, transparent: true, opacity: 0.42 });
  const floorRing = new THREE.Mesh(ringGeo, ringMat);
  floorRing.rotation.x = -Math.PI / 2;
  floorRing.position.y = 0.01;
  const innerRing = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.255, 36), new THREE.MeshBasicMaterial({ color: 0x5eead4, side: THREE.DoubleSide, transparent: true, opacity: 0.35 }));
  innerRing.rotation.x = -Math.PI / 2; innerRing.position.y = 0.012;

  // 3. Cute 3D Floating Spirit Paper Lantern (随身渡灯) orbiting gently beside character!
  const lantern = new THREE.Group();
  const lGold = new THREE.MeshStandardMaterial({ color: 0xf6c945, metalness: 0.65, roughness: 0.25 });
  const lPaper = new THREE.MeshStandardMaterial({ color: 0xfff0b3, emissive: 0xf59e0b, emissiveIntensity: 0.85, roughness: 0.35 });
  const lRed = new THREE.MeshToonMaterial({ color: 0xdc2626 });
  const lBody = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.078, 6), lPaper);
  const lCapT = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.042, 0.018, 6), lGold); lCapT.position.y = 0.046;
  const lCapB = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.020, 0.014, 6), lGold); lCapB.position.y = -0.044;
  const lTassel = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.012, 0.055, 8), lRed); lTassel.position.y = -0.075;
  lantern.add(lBody, lCapT, lCapB, lTassel);

  env.add(motes, floorRing, innerRing, lantern);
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

    // Calibrated Studio MToon Lighting
    this.keyLight = new THREE.DirectionalLight(0xfffaf2, 1.38);
    this.keyLight.position.set(1.1, 2.0, 2.6);
    this.scene.add(this.keyLight);

    this.hemiLight = new THREE.HemisphereLight(0xeef8ff, 0x1d343d, 0.52);
    this.scene.add(this.hemiLight);

    this.rimLight = new THREE.DirectionalLight(0xfde68a, 0.45);
    this.rimLight.position.set(-1.4, 1.8, -1.8);
    this.scene.add(this.rimLight);

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);

    this.studioEnv = createStudioEnvironment();
    this.scene.add(this.studioEnv.env);

    this.loader = new GLTFLoader();
    this.loader.register((parser) => new VRMLoaderPlugin(parser));

    this.vrmCache = new Map();
    this.currentEntry = null;
    this.expressionMode = 'neutral';

    this.yaw = 0.14;
    this.pitch = 0.03;
    this.targetYaw = 0.14;
    this.targetPitch = 0.03;
    this.zoomMode = 'full';
    this.camDist = 2.32;
    this.camY = 1.18;
    this.time = 0;
    this.blinkTimer = 2.6;
    this.blinkAmt = 0;
    this._lastTexKey = '';

    this._bindOrbit();
    this.readyPromise = this.loadPresetModel(this.params.presetId || 'fox');
  }

  _bindOrbit() {
    let dragging = false, lx = 0, ly = 0;
    this.canvas.addEventListener('pointerdown', (e) => {
      dragging = true; lx = e.clientX; ly = e.clientY;
      try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });
    this.canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      this.targetYaw += (e.clientX - lx) * 0.011;
      this.targetPitch = Math.max(-0.36, Math.min(0.38, this.targetPitch + (e.clientY - ly) * 0.007));
      lx = e.clientX; ly = e.clientY;
    });
    const stop = () => { dragging = false; };
    this.canvas.addEventListener('pointerup', stop);
    this.canvas.addEventListener('pointercancel', stop);
  }

  setZoom(mode) { this.zoomMode = mode; }
  setExpression(exprId) { this.expressionMode = exprId || 'neutral'; }

  async loadCustomVrmFile(file) {
    if (!file) return null;
    const url = URL.createObjectURL(file);
    try {
      this.onStatus(`导入自定义模型【${file.name}】…`);
      const gltf = await this.loader.loadAsync(url);
      const vrm = gltf.userData.vrm;
      if (!vrm) throw new Error('非有效 VRM 模型文件');
      if (vrm.meta?.metaVersion === '0') VRMUtils.rotateVRM0(vrm);
      this._applyPose(vrm, 0, 'idle');
      vrm.update(0.016);
      vrm.scene.updateMatrixWorld(true);
      const customId = 'custom_' + Date.now();
      const entry = this._analyzeVrm(customId, vrm);
      this.vrmCache.set(customId, entry);
      this.params.presetId = customId;
      this._activateEntry(entry);
      this.onStatus('');
      return entry;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async loadPresetModel(presetId) {
    if (this.vrmCache.has(presetId)) {
      this._activateEntry(this.vrmCache.get(presetId));
      return this.currentEntry;
    }
    const preset = PRESETS.find(x => x.id === presetId) || PRESETS[0];
    if (this.currentEntry && this.currentEntry.id === preset.id) {
      this.applyAllCustomizations(true);
      return this.currentEntry;
    }
    if (this.vrmCache.has(preset.id)) {
      this._activateEntry(this.vrmCache.get(preset.id));
      return this.currentEntry;
    }

    this.onStatus(`加载 3D 二次元角色【${preset.name}】…`);
    const gltf = await this.loader.loadAsync(preset.vrmFile);
    const vrm = gltf.userData.vrm;
    if (vrm.meta?.metaVersion === '0') VRMUtils.rotateVRM0(vrm);

    this._applyPose(vrm, 0, 'idle');
    vrm.update(0.016);
    vrm.scene.updateMatrixWorld(true);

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

  // Multi-Pose Humanoid Rigging: 'idle' | 'run0' | 'run1' | 'jump' | 'slash'
  _applyPose(vrm, t = 0, mode = 'idle') {
    const hm = vrm.humanoid;
    if (!hm) return;
    const isV0 = vrm.meta?.metaVersion === '0';
    const armDown = isV0 ? 1 : -1;
    const setR = (name, x, y, z) => {
      const n = hm.getNormalizedBoneNode(name);
      if (n) n.rotation.set(x, y, z);
    };
    const br = Math.sin(t * 2.1) * 0.014;

    if (mode === 'run0' || mode === 'run1') {
      const s = mode === 'run0' ? 1 : -1;
      const legFwd = isV0 ? -1 : 1;
      setR('hips', 0.12, s * 0.14, 0);
      setR('spine', 0.14, -s * 0.10, 0);
      setR('chest', 0.08, -s * 0.06, 0);
      setR('head', -0.10, -0.10, 0.02);
      setR('leftShoulder', 0, 0, isV0 ? 0 : -0.14);
      setR('rightShoulder', 0, 0, isV0 ? 0 : 0.14);
      setR('leftUpperArm', -s * 0.52, 0.15, armDown * 0.88);
      setR('leftLowerArm', 0, armDown * 0.72, 0);
      setR('rightUpperArm', s * 0.52, -0.15, -armDown * 0.88);
      setR('rightLowerArm', 0, -armDown * 0.72, 0);
      setR('leftUpperLeg', legFwd * s * 0.48, 0, 0.03);
      setR('leftLowerLeg', legFwd * (s > 0 ? 0.35 : 0.92), 0, 0);
      setR('rightUpperLeg', -legFwd * s * 0.48, 0, -0.03);
      setR('rightLowerLeg', legFwd * (s > 0 ? 0.92 : 0.35), 0, 0);
    } else if (mode === 'jump') {
      const legFwd = isV0 ? -1 : 1;
      setR('hips', -0.06, 0.12, 0.03);
      setR('spine', -0.04, -0.08, 0);
      setR('chest', 0.04, -0.04, 0);
      setR('head', -0.06, -0.14, 0.07);
      setR('leftShoulder', 0, 0, isV0 ? 0 : -0.10);
      setR('rightShoulder', 0, 0, isV0 ? 0 : 0.10);
      setR('leftUpperArm', 0.25, 0.20, armDown * 0.45);
      setR('leftLowerArm', 0, armDown * 0.35, 0);
      setR('rightUpperArm', -0.20, -0.18, -armDown * 0.52);
      setR('rightLowerArm', 0, -armDown * 0.48, 0);
      setR('leftUpperLeg', legFwd * 0.44, 0.05, 0.05);
      setR('leftLowerLeg', legFwd * 0.95, 0, 0);
      setR('rightUpperLeg', -legFwd * 0.24, -0.04, -0.05);
      setR('rightLowerLeg', legFwd * 0.55, 0, 0);
    } else if (mode === 'slash') {
      const legFwd = isV0 ? -1 : 1;
      setR('hips', 0.14, 0.28, 0);
      setR('spine', 0.12, -0.20, 0.04);
      setR('chest', 0.10, -0.24, 0.04);
      setR('head', -0.10, -0.10, -0.03);
      setR('leftShoulder', 0, 0, isV0 ? 0 : -0.10);
      setR('rightShoulder', 0, 0, isV0 ? 0 : 0.10);
      setR('rightUpperArm', legFwd * 1.15, -0.30, -armDown * 0.35);
      setR('rightLowerArm', 0, -armDown * 0.25, 0);
      setR('leftUpperArm', -legFwd * 0.55, 0.25, armDown * 0.65);
      setR('leftLowerArm', 0, armDown * 0.55, 0);
      setR('leftUpperLeg', legFwd * 0.38, 0, 0.06);
      setR('leftLowerLeg', legFwd * 0.55, 0, 0);
      setR('rightUpperLeg', -legFwd * 0.44, 0, -0.06);
      setR('rightLowerLeg', legFwd * 0.32, 0, 0);
    } else {
      // Graceful natural anime showcase standing pose
      setR('hips', 0, 0.03, 0);
      setR('spine', br * 0.35, -0.015, 0);
      setR('chest', br, 0, 0);
      setR('head', Math.sin(t * 1.15) * 0.022, Math.sin(t * 0.72) * 0.034, Math.sin(t * 0.9) * 0.022);
      setR('leftShoulder', 0, 0, isV0 ? 0 : -0.18);
      setR('rightShoulder', 0, 0, isV0 ? 0 : 0.18);
      setR('leftUpperArm', 0.05, 0.04, armDown * ((isV0 ? 1.24 : 1.04) + br * 0.4));
      setR('leftLowerArm', 0.0, armDown * 0.18, armDown * 0.06);
      setR('rightUpperArm', 0.05, -0.04, -armDown * ((isV0 ? 1.24 : 1.04) + br * 0.4));
      setR('rightLowerArm', 0.0, -armDown * 0.18, -armDown * 0.06);
      setR('leftUpperLeg', 0.015, 0.03, 0.025);
      setR('leftLowerLeg', -0.03, 0, 0);
      setR('rightUpperLeg', -0.015, -0.03, -0.025);
      setR('rightLowerLeg', -0.015, 0, 0);
    }
  }

  _analyzeVrm(id, vrm) {
    const hm = vrm.humanoid;
    const bonePos = (name) => {
      const n = hm.getNormalizedBoneNode(name);
      const v = new THREE.Vector3();
      if (n) n.getWorldPosition(v);
      return v;
    };
    const headNode = hm.getNormalizedBoneNode('head');
    const headPos = bonePos('head');
    const neckPos = bonePos('neck');
    const uChestPos = bonePos('upperChest').y > 0.1 ? bonePos('upperChest') : bonePos('chest');
    const hipsPos = bonePos('hips');
    const lArmPos = bonePos('leftUpperArm');

    // Measure exact chest & waist depth/width for tailored Guofeng costume fit!
    let waistW = 0.145, waistZ = 0.130, chestZ = 0.132;
    const tmpV = new THREE.Vector3();
    vrm.scene.traverse((o) => {
      if (!o.isMesh || !/body/i.test(o.name)) return;
      const pa = o.geometry.attributes.position;
      for (let i = 0; i < pa.count; i++) {
        tmpV.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld);
        if (Math.abs(tmpV.y - (uChestPos.y + 0.04)) < 0.04 && Math.abs(tmpV.x) < 0.22) {
          chestZ = Math.max(chestZ, tmpV.z);
        }
        if (Math.abs(tmpV.y - (hipsPos.y + 0.10)) < 0.04 && Math.abs(tmpV.x) < 0.22) {
          waistW = Math.max(waistW, Math.abs(tmpV.x));
          waistZ = Math.max(waistZ, tmpV.z);
        }
      }
    });
    const dims = {
      neckY: neckPos.y, upperChestY: uChestPos.y,
      shoulderW: Math.max(0.105, Math.abs(lArmPos.x)),
      chestZ: Math.min(0.155, Math.max(0.115, chestZ)),
      waistW: Math.min(0.165, Math.max(0.125, waistW)),
      waistZ: Math.min(0.150, Math.max(0.115, waistZ))
    };

    // Attach 3D Headgear & Tailored Guofeng Xianxia Costume Suite!
    const headgear = createHeadgearGroup();
    if (headNode) headNode.add(headgear);
    const costume = attachGuofengCostume(vrm, dims);

    const faceMeshes = [];
    const faceAttrs = new Map();
    const mats = {
      faceSkin: [], bodySkin: [], eyeIris: [], eyeHighlight: [],
      faceBrow: [], faceMouth: [], hair: [], clothTop: [], clothBot: []
    };
    const origImages = new Map();
    const grayTextures = new Map();

    const lm = {
      headY: headPos.y,
      eyeCX: 0.034, eyeCY: headPos.y + 0.056, eyeCZ: 0.056,
      browCY: headPos.y + 0.092,
      mouthCY: headPos.y + 0.002,
      noseCY: headPos.y + 0.033,
      chinY: headPos.y - 0.033
    };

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
          const basePos = new Float32Array(posAttr.array);
          const worldRel = new Float32Array(posAttr.count * 3);
          for (let i = 0; i < posAttr.count; i++) {
            tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene);
            worldRel[i * 3] = tmpV.x; worldRel[i * 3 + 1] = tmpV.y; worldRel[i * 3 + 2] = tmpV.z;
          }
          const toWorld = new THREE.Matrix4().multiplyMatrices(invScene, o.matrixWorld);
          const toLocalRot = new THREE.Matrix3().setFromMatrix4(toWorld).invert();
          faceAttrs.set(posAttr, { attr: posAttr, basePos, worldRel, toLocalRot });
        }
        if (/EyeIris/i.test(matNames) && posAttr.count < 800) {
          let sx = 0, sy = 0, sz = 0;
          for (let i = 0; i < posAttr.count; i++) {
            tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene);
            sx += Math.abs(tmpV.x); sy += tmpV.y; sz += tmpV.z;
          }
          lm.eyeCX = sx / posAttr.count; lm.eyeCY = sy / posAttr.count; lm.eyeCZ = sz / posAttr.count;
        }
        if (/FaceBrow/i.test(matNames) && posAttr.count < 400) {
          let sy = 0;
          for (let i = 0; i < posAttr.count; i++) { tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene); sy += tmpV.y; }
          lm.browCY = sy / posAttr.count;
        }
        if (/FaceMouth/i.test(matNames) && posAttr.count < 1600) {
          let sy = 0;
          for (let i = 0; i < posAttr.count; i++) { tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene); sy += tmpV.y; }
          lm.mouthCY = sy / posAttr.count;
        }
      }

      for (const m of matList) {
        if (!m || m.isOutline || /\(Outline\)/i.test(m.name || '')) continue;
        const n = m.name || '';
        const cacheOrig = () => {
          if (!origImages.has(m)) {
            origImages.set(m, {
              map: m.map || null,
              img: m.map?.image || null,
              color: m.color ? m.color.clone() : new THREE.Color(1, 1, 1),
              shadeColor: m.shadeColorFactor ? m.shadeColorFactor.clone() : null
            });
          }
        };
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

    lm.noseCY = lm.mouthCY + (lm.eyeCY - lm.mouthCY) * 0.56;
    lm.chinY = lm.mouthCY - 0.036;
    for (const k of Object.keys(mats)) mats[k] = [...new Set(mats[k])];

    const morphBindings = faceMeshes.map((mesh) => {
      const dict = mesh.morphTargetDictionary || {};
      const byShort = {};
      for (const [k, idx] of Object.entries(dict)) {
        byShort[k.includes('.') ? k.split('.').pop() : k] = idx;
      }
      return { mesh, byShort };
    });

    return { id, vrm, headPos, headgear, costume, faceMeshes, faceAttrs: [...faceAttrs.values()], mats, origImages, grayTextures, lm, morphBindings };
  }

  // ---------- 1. True 3D Real-Time Facial Vertex Sculpting ----------
  applyFaceVertexSculpting() {
    const e = this.currentEntry;
    if (!e) return;
    const p = this.params;
    const lm = e.lm;
    const dVec = new THREE.Vector3();

    const fw = p.faceWidth - 1.0;
    const cs = p.chinSharp - 1.0;
    const cf = p.cheekFull - 1.0;
    const eScale = p.eyeSize - 1.0;
    const eSpace = (p.eyeSpacing - 1.0) * 0.055;
    const eTilt = p.eyeTilt * 0.55;
    const bY = p.browY * 0.022;
    const bTilt = p.browTilt * 0.45;
    const nH = (p.noseHeight - 1.0) * 0.018;
    const nTip = (p.noseTip - 1.0) * 0.016;
    const nSz = p.noseSize - 1.0;
    const mScale = p.mouthSize - 1.0;
    const mY = p.mouthY * 0.018;

    for (const item of e.faceAttrs) {
      const { attr, basePos, worldRel, toLocalRot } = item;
      const arr = attr.array;
      const n = attr.count;

      for (let i = 0; i < n; i++) {
        const i3 = i * 3;
        const x = worldRel[i3], y = worldRel[i3 + 1], z = worldRel[i3 + 2];
        let dx = 0, dy = 0, dz = 0;
        const absX = Math.abs(x), sgnX = x >= 0 ? 1 : -1;

        if (Math.abs(fw) > 0.001 && y < lm.browCY + 0.03) {
          const wMask = Math.exp(-Math.pow((y - (lm.mouthCY + 0.022)) / 0.068, 2));
          dx += x * fw * 0.65 * wMask;
        }
        if (Math.abs(cs) > 0.001 && y < lm.mouthCY + 0.01) {
          const tChin = Math.max(0, Math.min(1, (lm.mouthCY + 0.01 - y) / 0.052));
          const cCenter = Math.exp(-Math.pow(absX / 0.048, 2));
          dy -= cs * 0.016 * tChin * cCenter;
          dx -= x * cs * 0.28 * tChin;
        }
        if (Math.abs(cf) > 0.001 && z > 0.01) {
          const ckM = Math.exp(-Math.pow((absX - 0.054) / 0.028, 2)) * Math.exp(-Math.pow((y - (lm.mouthCY + 0.024)) / 0.030, 2));
          dx += sgnX * cf * 0.016 * ckM;
          dz += cf * 0.010 * ckM;
        }
        if ((Math.abs(eScale) > 0.001 || Math.abs(eSpace) > 0.0005 || Math.abs(eTilt) > 0.001) && z > 0.022) {
          const ex = x - sgnX * lm.eyeCX, ey = y - lm.eyeCY;
          const eDistSq = (ex * ex) / (0.030 * 0.030) + (ey * ey) / (0.023 * 0.023);
          if (eDistSq < 4.5) {
            const eMask = Math.exp(-eDistSq * 0.92);
            dx += ex * eScale * 0.72 * eMask;
            dy += ey * eScale * 0.85 * eMask;
            dx += sgnX * eSpace * eMask;
            if (Math.abs(eTilt) > 0.001) {
              const ang = sgnX * eTilt * eMask;
              const ca = Math.cos(ang), sa = Math.sin(ang);
              dx += (ex * (ca - 1) - ey * sa);
              dy += (ex * sa + ey * (ca - 1));
            }
          }
        }
        if ((Math.abs(bY) > 0.0005 || Math.abs(bTilt) > 0.001) && z > 0.038) {
          const by = y - lm.browCY;
          if (Math.abs(by) < 0.028) {
            const bMask = Math.exp(-Math.pow(by / 0.013, 2)) * Math.exp(-Math.pow((absX - 0.038) / 0.034, 2));
            dy += bY * bMask + bTilt * (absX - 0.036) * 0.65 * bMask;
          }
        }
        if ((Math.abs(nH) > 0.0004 || Math.abs(nTip) > 0.0004 || Math.abs(nSz) > 0.001) && z > 0.052 && absX < 0.028) {
          const nxM = Math.exp(-Math.pow(absX / 0.012, 2));
          const bridgeM = Math.exp(-Math.pow((y - (lm.noseCY + 0.008)) / 0.015, 2)) * nxM;
          const tipM = Math.exp(-Math.pow((y - (lm.noseCY - 0.004)) / 0.009, 2)) * Math.exp(-Math.pow(absX / 0.010, 2));
          dz += nH * bridgeM + nTip * 0.95 * tipM;
          dy += nTip * 0.42 * tipM;
          dx += x * nSz * 0.45 * (bridgeM * 0.5 + tipM);
        }
        if ((Math.abs(mScale) > 0.001 || Math.abs(mY) > 0.0004) && z > 0.032 && absX < 0.040) {
          const my = y - lm.mouthCY;
          if (Math.abs(my) < 0.024) {
            const mMask = Math.exp(-Math.pow(absX / 0.026, 2)) * Math.exp(-Math.pow(my / 0.014, 2));
            dx += x * mScale * 0.65 * mMask;
            dy += my * mScale * 0.55 * mMask + mY * mMask;
          }
        }

        if (dx !== 0 || dy !== 0 || dz !== 0) {
          dVec.set(dx, dy, dz).applyMatrix3(toLocalRot);
          arr[i3] = basePos[i3] + dVec.x; arr[i3 + 1] = basePos[i3 + 1] + dVec.y; arr[i3 + 2] = basePos[i3 + 2] + dVec.z;
        } else {
          arr[i3] = basePos[i3]; arr[i3 + 1] = basePos[i3 + 1]; arr[i3 + 2] = basePos[i3 + 2];
        }
      }
      attr.needsUpdate = true;
    }
  }

  // ---------- 2. Native VRoid Morph Targets + Live Studio Expression Audition ----------
  applyVrmExpressions(blink = 0, exprOverride = null) {
    const e = this.currentEntry;
    if (!e) return;
    const p = this.params;
    const expr = exprOverride || this.expressionMode || 'neutral';
    const weights = {};

    // Base sculpted feature style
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

    // Live Expression Audition Overlay!
    if (expr === 'happy') {
      weights.Fcl_EYE_Joy = 0.88; weights.Fcl_MTH_Joy = 0.82; weights.Fcl_BRW_Fun = 0.65;
    } else if (expr === 'smug') {
      weights.Fcl_EYE_Fun = 0.55; weights.Fcl_BRW_Angry = 0.45; weights.Fcl_MTH_Up = 0.72; weights.Fcl_MTH_SkinFung = 0.90;
    } else if (expr === 'wink') {
      weights.Fcl_EYE_Close_L = 0.98; weights.Fcl_EYE_Fun = 0.32; weights.Fcl_MTH_Fun = 0.75; weights.Fcl_BRW_Joy = 0.45;
    } else if (expr === 'surprised') {
      weights.Fcl_EYE_Surprised = 0.92; weights.Fcl_BRW_Surprised = 0.85; weights.Fcl_MTH_O = 0.72;
    } else if (expr === 'battle') {
      weights.Fcl_EYE_Angry = 0.75; weights.Fcl_BRW_Angry = 0.95; weights.Fcl_MTH_A = 0.62; weights.Fcl_MTH_Angry = 0.55;
    } else if (blink > 0.02) {
      weights.Fcl_EYE_Close = blink;
    }

    for (const b of e.morphBindings) {
      const inf = b.mesh.morphTargetInfluences;
      if (!inf) continue;
      inf.fill(0);
      for (const [name, w] of Object.entries(weights)) {
        const idx = b.byShort[name];
        if (idx !== undefined) inf[idx] = Math.max(0, Math.min(1, w));
      }
    }
  }

  // ---------- 3. Non-Destructive MToon Recoloring + UV Makeup + Guofeng Costume Sync ----------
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

  _swapCanvasTex(m, canvas) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = false;
    tex.needsUpdate = true;
    const prev = m.userData._customTex;
    m.map = tex;
    if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = tex;
    m.userData._customTex = tex;
    if (prev && prev !== tex) prev.dispose();
    m.needsUpdate = true;
  }

  applyTexturesAndColors() {
    const e = this.currentEntry;
    if (!e) return;
    const p = this.params;
    const texKey = [p.skinTone, p.blush, p.foreheadMark, p.eyeMakeup, p.lipColor, p.eyeColor, p.pupilStyle, p.pupilSize, p.hairColor, p.outfitColor, p.headgear, p.guofengSuit].join('|');
    if (texKey === this._lastTexKey) return;
    this._lastTexKey = texKey;

    const skin = SKIN_TONES[p.skinTone] || SKIN_TONES[0];
    const eyeCol = EYE_COLORS[p.eyeColor] || EYE_COLORS[0];
    const hairCol = HAIR_COLORS[p.hairColor] || HAIR_COLORS[0];
    const outf = OUTFIT_THEMES[p.outfitColor] || OUTFIT_THEMES[0];

    for (const m of e.mats.faceSkin) {
      const orig = e.origImages.get(m);
      if (orig?.img) this._swapCanvasTex(m, makeMakeupFaceCanvas(orig.img, p));
      this._setMatColor(m, skin.tint, skin.shade);
    }
    for (const m of e.mats.bodySkin) this._setMatColor(m, skin.tint, skin.shade);

    for (const m of e.mats.eyeIris) {
      const orig = e.origImages.get(m);
      if (orig?.img) this._swapCanvasTex(m, makeTintedIrisCanvas(orig.img, eyeCol, p.pupilStyle, p.pupilSize || 1.0));
      this._setMatColor(m, [1.0, 1.0, 1.0], [0.85, 0.85, 0.90]);
    }

    for (const m of e.mats.hair) {
      const orig = e.origImages.get(m);
      if (hairCol.keepOrig && orig) {
        if (orig.map) { m.map = orig.map; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = orig.map; }
        if (m.color) m.color.copy(orig.color);
        if (m.shadeColorFactor && orig.shadeColor) m.shadeColorFactor.copy(orig.shadeColor);
        m.needsUpdate = true;
      } else {
        if (!e.grayTextures.has(m) && orig?.img) {
          const gt = new THREE.CanvasTexture(makeGrayscaleCanvas(orig.img));
          gt.colorSpace = THREE.SRGBColorSpace; gt.flipY = false; gt.needsUpdate = true;
          e.grayTextures.set(m, gt);
        }
        const gt = e.grayTextures.get(m);
        if (gt) { m.map = gt; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = gt; }
        if (m.emissive) m.emissive.set(0x000000);
        this._setMatColorHex(m, hairCol.hex, hairCol.shadeHex);
      }
    }
    for (const m of e.mats.faceBrow) this._setMatColorHex(m, hairCol.brow, hairCol.brow);

    const applyCloth = (list, hex, shHex) => {
      for (const m of list) {
        const orig = e.origImages.get(m);
        if (outf.keepOrig && orig) {
          if (orig.map) { m.map = orig.map; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = orig.map; }
          if (m.color) m.color.copy(orig.color);
          if (m.shadeColorFactor && orig.shadeColor) m.shadeColorFactor.copy(orig.shadeColor);
          m.needsUpdate = true;
        } else {
          if (!e.grayTextures.has(m) && orig?.img) {
            const gt = new THREE.CanvasTexture(makeGrayscaleCanvas(orig.img));
            gt.colorSpace = THREE.SRGBColorSpace; gt.flipY = false; gt.needsUpdate = true;
            e.grayTextures.set(m, gt);
          }
          const gt = e.grayTextures.get(m);
          if (gt) { m.map = gt; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = gt; }
          this._setMatColorHex(m, hex, shHex);
        }
      }
    };
    applyCloth(e.mats.clothTop, outf.topHex, outf.topShadeHex);
    applyCloth(e.mats.clothBot, outf.botHex, outf.botShadeHex);

    // Sync 3D Guofeng Headgear (5 styles!)
    if (e.headgear) {
      const { foxGrp, pinGrp, crownGrp, diademGrp, outerMat } = e.headgear.userData;
      foxGrp.visible = (p.headgear === 1);
      pinGrp.visible = (p.headgear === 2);
      crownGrp.visible = (p.headgear === 3);
      diademGrp.visible = (p.headgear === 4);
      outerMat.color.set(hairCol.hex);
    }

    // Sync 3D Guofeng Xianxia Costume Suite (Cloud-Shoulder Mantle, Jade Waist Sash & Silk Pibo Ribbons!)
    if (e.costume) {
      const show = (p.guofengSuit !== 0);
      e.costume.chestGrp.visible = show;
      e.costume.waistGrp.visible = show;
      e.costume.mats.mantleMat.color.set(outf.mantleHex || '#0f5f66');
      e.costume.mats.sashMat.color.set(outf.sashHex || '#c8233a');
      e.costume.mats.ribbonMat.color.set(outf.ribbonHex || '#38d9c0');
      e.costume.mats.trimMat.color.set(outf.goldHex || '#f6cf5d');
    }
  }

  applyAllCustomizations(meshDirty = true) {
    if (!this.currentEntry) return;
    if (meshDirty) this.applyFaceVertexSculpting();
    this.applyVrmExpressions(this.blinkAmt);
    this.applyTexturesAndColors();
  }

  rebuildCharacter(meshDirty = true) {
    if (this.currentEntry && this.currentEntry.id !== this.params.presetId) {
      this.readyPromise = this.loadPresetModel(this.params.presetId);
      return;
    }
    this.applyAllCustomizations(meshDirty);
  }

  _animatePiboAndEnv(t, showEnv) {
    // 1. Live Wind-Billowing Celestial Pibo Silk Ribbon!
    const c = this.currentEntry?.costume;
    if (c && c.chestGrp.visible && c.piboGeo) {
      const pts = c.piboGeo.userData.basePts;
      const pa = c.piboGeo.attributes.position;
      let vi = 0;
      for (let i = 0; i < pts.length; i++) {
        const bp = pts[i];
        const wave = Math.sin(t * 2.6 - bp.au * 4.5) * 0.045 * bp.au;
        const swayZ = Math.cos(t * 2.1 - bp.au * 3.8) * 0.032 * bp.au;
        for (let k = 0; k <= 2; k++) {
          const v = (k / 2) - 0.5;
          pa.setXYZ(vi++, bp.x + wave * bp.sgn, bp.y + v * bp.width + wave * 0.35, bp.z + swayZ + v * bp.width * 0.35);
        }
      }
      pa.needsUpdate = true;
    }

    // 2. Studio Ambient Floating Petals + Orbiting Spirit Lantern (hidden cleanly during transparent sprite baking!)
    this.studioEnv.env.visible = showEnv;
    if (showEnv) {
      const headY = this.currentEntry?.lm?.headY || 1.38;
      this.studioEnv.lantern.position.set(0.27 + Math.sin(t * 1.4) * 0.03, headY - 0.14 + Math.cos(t * 2.2) * 0.04, 0.08 + Math.cos(t * 1.4) * 0.03);
      this.studioEnv.lantern.rotation.y = t * 0.7;
      this.studioEnv.lantern.rotation.z = Math.sin(t * 2.0) * 0.06;
      this.studioEnv.floorRing.rotation.z = t * 0.25;

      const pa = this.studioEnv.ptGeo.attributes.position;
      const seeds = this.studioEnv.pSeed;
      for (let i = 0; i < seeds.length; i++) {
        let py = pa.getY(i) - 0.0028;
        if (py < 0.05) py = 2.05;
        pa.setY(i, py);
        pa.setX(i, pa.getX(i) + Math.sin(t * 0.9 + seeds[i]) * 0.0007);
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
    } else {
      this.blinkAmt = 0;
    }

    const vrm = this.currentEntry.vrm;
    const poseMode = (overrideCam && overrideCam.poseMode) ? overrideCam.poseMode : 'idle';
    this._applyPose(vrm, overrideCam ? 0 : this.time, poseMode);
    this._animatePiboAndEnv(overrideCam ? 0.8 : this.time, !overrideCam);

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const cw = overrideCam ? overrideCam.w : Math.max(120, Math.round(this.canvas.clientWidth * dpr));
    const ch = overrideCam ? overrideCam.h : Math.max(120, Math.round(this.canvas.clientHeight * dpr));
    if (this.canvas.width !== cw || this.canvas.height !== ch) {
      this.renderer.setSize(cw, ch, false);
    }
    this.camera.aspect = cw / ch;
    this.camera.updateProjectionMatrix();

    const headY = this.currentEntry.lm.headY;
    const wantDist = overrideCam ? overrideCam.dist : (this.zoomMode === 'face' ? 0.80 : 2.38);
    const wantY    = overrideCam ? overrideCam.cy   : (this.zoomMode === 'face' ? headY + 0.085 : headY - 0.22);

    if (overrideCam) {
      this.camDist = wantDist; this.camY = wantY;
    } else {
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
    // Apply custom VRoid facial morph targets AFTER vrm.update so expressionManager never resets them!
    this.applyVrmExpressions(this.blinkAmt, overrideCam?.exprOverride || null);
    this.renderer.render(this.scene, this.camera);
  }

  // Bake 4 Animated 3D Action Poses (run0, run1, jump, slash) + Smiling HUD Portrait!
  bakeSprites() {
    if (!this.currentEntry) return { actionDataUrl: '', portraitDataUrl: '', run0: '', run1: '', jump: '', slash: '' };
    const prevW = this.canvas.width, prevH = this.canvas.height;
    const prevDist = this.camDist, prevY = this.camY, prevYaw = this.rootGroup.rotation.y;
    const headY = this.currentEntry.lm.headY;
    const vrm = this.currentEntry.vrm;

    const snap = (poseMode, yaw, exprOverride = null) => {
      if (vrm.springBoneManager) vrm.springBoneManager.reset();
      this.renderFrame(0.016, { w: 256, h: 256, yaw, pitch: 0.03, dist: 3.15, cy: headY - 0.38, poseMode, exprOverride });
      return this.canvas.toDataURL('image/png');
    };

    const run0  = snap('run0',  0.62, 'neutral');
    const run1  = snap('run1',  0.62, 'neutral');
    const jump  = snap('jump',  0.48, 'happy');
    const slash = snap('slash', 0.56, 'battle');

    if (vrm.springBoneManager) vrm.springBoneManager.reset();
    this.renderFrame(0.016, { w: 192, h: 192, yaw: -0.08, pitch: 0.02, dist: 0.82, cy: headY + 0.085, poseMode: 'idle', exprOverride: 'neutral' });
    const portraitDataUrl = this.canvas.toDataURL('image/png');

    this.renderer.setSize(prevW, prevH, false);
    this.camDist = prevDist; this.camY = prevY; this.rootGroup.rotation.y = prevYaw;
    this._applyPose(vrm, this.time, 'idle');
    if (vrm.springBoneManager) vrm.springBoneManager.reset();
    this.studioEnv.env.visible = true;
    return { actionDataUrl: run0, run0, run1, jump, slash, portraitDataUrl };
  }
}

window.ANIME3D = {
  Anime3DStudio: VRMAnimeStudio,
  SKIN_TONES, EYE_COLORS, HAIR_COLORS, LIP_COLORS, OUTFIT_THEMES, EXPRESSIONS, PRESETS
};
window.dispatchEvent(new CustomEvent('anime3d-ready'));
