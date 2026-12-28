// ============================================================================
// REAL VROID VRM + THREE.JS MTOON 3D ANIME CHARACTER CREATOR STUDIO
// Loads genuine Pixiv/CC0 VRoid .vrm anime models with MToon cel-shading,
// real SpringBone hair physics, 41-57 native VRoid BlendShapes,
// real-time 3D spatial facial vertex sculpting (jaw, chin, cheeks, eyes, brows,
// 3D nose bridge/tip, lips), and non-destructive UV makeup & iris/hair/cloth recoloring!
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
  { name: '原版雅韵', hex: '#e2e8f0', keepOrig: true },
  { name: '翠谷青莲', hex: '#14787a', topHex: '#259699', topShadeHex: '#125a61', botHex: '#1f3644', botShadeHex: '#101d28' },
  { name: '朱雀鎏金', hex: '#c2263b', topHex: '#d43347', topShadeHex: '#821428', botHex: '#f0c462', botShadeHex: '#ad7a2a' },
  { name: '玄墨剑客', hex: '#263447', topHex: '#32435c', topShadeHex: '#1a2334', botHex: '#227a7a', botShadeHex: '#12464d' },
  { name: '敦煌落霞', hex: '#cc6b2e', topHex: '#e07a3d', topShadeHex: '#943e1e', botHex: '#942e48', botShadeHex: '#561528' }
];

export const PRESETS = [
  {
    id: 'fox', name: '云津灵女', trait: '轻灵步法 · 移速+8%', badge: '灵',
    vrmFile: './assets/vrm/hero_girl.vrm',
    params: {
      presetId: 'fox', skinTone: 0, faceWidth: 1.0, chinSharp: 1.02, cheekFull: 1.0, blush: 0.52,
      foreheadMark: 1, headgear: 1,
      eyeStyle: 0, eyeSize: 1.04, eyeSpacing: 1.0, eyeTilt: 0.04, pupilStyle: 0, eyeColor: 0,
      browStyle: 0, browY: 0.0, browTilt: 0.0,
      noseHeight: 1.02, noseTip: 1.05, noseSize: 1.0,
      mouthStyle: 0, mouthSize: 1.0, mouthY: 0.0, lipColor: 1,
      hairColor: 1, outfitColor: 1
    }
  },
  {
    id: 'swordsman', name: '青铜剑侍', trait: '剑气加长 · 伤害+1', badge: '剑',
    vrmFile: './assets/vrm/hero_boy.vrm',
    params: {
      presetId: 'swordsman', skinTone: 2, faceWidth: 1.0, chinSharp: 1.05, cheekFull: 0.95, blush: 0.12,
      foreheadMark: 3, headgear: 0,
      eyeStyle: 1, eyeSize: 1.0, eyeSpacing: 1.0, eyeTilt: 0.12, pupilStyle: 0, eyeColor: 1,
      browStyle: 1, browY: -0.04, browTilt: 0.12,
      noseHeight: 1.15, noseTip: 1.0, noseSize: 1.0,
      mouthStyle: 3, mouthSize: 1.0, mouthY: 0.0, lipColor: 0,
      hairColor: 2, outfitColor: 0
    }
  },
  {
    id: 'phoenix', name: '灵狐星使', trait: '凤羽浮空 · 滑翔更稳', badge: '狐',
    vrmFile: './assets/vrm/hero_spirit.vrm',
    params: {
      presetId: 'phoenix', skinTone: 1, faceWidth: 1.0, chinSharp: 1.02, cheekFull: 1.02, blush: 0.55,
      foreheadMark: 2, headgear: 0,
      eyeStyle: 3, eyeSize: 1.06, eyeSpacing: 1.0, eyeTilt: 0.08, pupilStyle: 2, eyeColor: 5,
      browStyle: 0, browY: 0.02, browTilt: 0.0,
      noseHeight: 1.0, noseTip: 1.06, noseSize: 0.98,
      mouthStyle: 2, mouthSize: 1.02, mouthY: 0.0, lipColor: 2,
      hairColor: 0, outfitColor: 0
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
  // Normalize luminance so white/pastel/vivid MToon tints stay bright and silky!
  let maxLum = 180;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 20) continue;
    const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    if (l > maxLum) maxLum = l;
  }
  const boost = Math.min(2.3, 250 / Math.max(70, maxLum));
  for (let i = 0; i < d.length; i += 4) {
    const l = Math.min(255, Math.round((0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) * boost));
    // Bright silky anime base (135..255) so white/pastel/vivid hair colors stay crisp & luminous!
    const v = Math.min(255, Math.round(135 + l * 0.47));
    d[i] = v; d[i + 1] = v; d[i + 2] = v;
  }
  g.putImageData(id, 0, 0);
  return c;
}

function makeTintedIrisCanvas(origImg, eyeCol, pupilStyle) {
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
      // Preserve pure black background (for JPEG iris maps) and bright specular dots
      if (lum < 0.045) continue;
      // Blend 3-stop jewel gradient driven by both VRoid's native iris shading luminance & vertical position!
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
      // Keep deep dark pupil center dark & crisp
      const shade = Math.min(1, lum * 2.15);
      d[i] = Math.min(255, Math.round(tr * shade));
      d[i + 1] = Math.min(255, Math.round(tg * shade));
      d[i + 2] = Math.min(255, Math.round(tb * shade));
    }
  }
  g.putImageData(id, 0, 0);

  // Paint crisp anime pupil motifs & luminous lower iris crescent onto BOTH VRoid iris UV disks!
  const centers = [[w * 0.252, h * 0.505], [w * 0.748, h * 0.505]];
  const rad = h * 0.215;
  for (const [cx, cy] of centers) {
    g.save();
    g.translate(cx, cy);
    // Luminous anime lower crescent reflection
    g.fillStyle = 'rgba(255, 255, 255, 0.34)';
    g.beginPath(); g.ellipse(0, rad * 0.44, rad * 0.48, rad * 0.22, 0, 0, Math.PI * 2); g.fill();

    if (pupilStyle === 1) {
      // 妖狐竖瞳
      g.fillStyle = '#120814';
      g.beginPath(); g.ellipse(0, 0, rad * 0.14, rad * 0.66, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = eyeCol.bot; g.lineWidth = Math.max(1.5, rad * 0.06);
      g.beginPath(); g.ellipse(0, 0, rad * 0.18, rad * 0.68, 0, 0, Math.PI * 2); g.stroke();
    } else if (pupilStyle === 2) {
      // 樱花瞳
      g.fillStyle = 'rgba(255, 244, 248, 0.92)';
      for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2 - Math.PI / 2;
        g.beginPath();
        g.ellipse(Math.cos(ang) * rad * 0.24, Math.sin(ang) * rad * 0.24, rad * 0.20, rad * 0.11, ang, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = eyeCol.top; g.beginPath(); g.arc(0, 0, rad * 0.12, 0, Math.PI * 2); g.fill();
    } else if (pupilStyle === 3) {
      // 日轮金瞳
      g.strokeStyle = '#fef08a'; g.lineWidth = Math.max(2, rad * 0.09);
      g.beginPath(); g.arc(0, 0, rad * 0.48, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#120814'; g.beginPath(); g.arc(0, 0, rad * 0.26, 0, Math.PI * 2); g.fill();
    } else {
      // 星空瞳 (subtle 4-point star glint!)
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

  // 1. Soft Rosy Anime Cheek Blush (aligned to standard VRoid Face_00 UV!)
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

  // 2. Soft Glossy Lip Tint right on VRoid mouth UV (x=0.50, y=0.755)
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

  // 3. Guofeng Forehead Flower Mark / Beauty Tear Mole (aligned cleanly between brows on VRoid Face_00 UV!)
  const fx = w * 0.50, fy = h * 0.448;
  const sc = w / 512;
  if (p.foreheadMark === 1) {
    // 朱砂莲花花钿
    g.save(); g.translate(fx, fy); g.scale(sc, sc);
    g.fillStyle = '#e11d48';
    g.beginPath(); g.moveTo(0, -14); g.quadraticCurveTo(6.5, -2, 0, 10); g.quadraticCurveTo(-6.5, -2, 0, -14); g.fill();
    for (const s of [-1, 1]) {
      g.beginPath(); g.moveTo(s * 2.5, 4); g.quadraticCurveTo(s * 13, -7, s * 11, -11); g.quadraticCurveTo(s * 6, -2, s * 2.5, 8); g.fill();
    }
    g.fillStyle = '#fde047'; g.beginPath(); g.arc(0, 10, 2.4, 0, Math.PI * 2); g.fill();
    g.restore();
  } else if (p.foreheadMark === 2) {
    // 鎏金星芒印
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
    // 青冥剑纹
    g.save(); g.translate(fx, fy); g.scale(sc, sc);
    g.fillStyle = '#0d9488'; g.strokeStyle = '#5eead4'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(0, -15); g.lineTo(5, 1); g.lineTo(0, 12); g.lineTo(-5, 1); g.closePath(); g.fill(); g.stroke();
    g.restore();
  } else if (p.foreheadMark === 4) {
    // 眼角泪痣
    g.fillStyle = '#3b1d28';
    g.beginPath(); g.arc(w * 0.675, h * 0.612, 2.6 * sc, 0, Math.PI * 2); g.fill();
  }
  return c;
}

// Build Cute MToon-Compatible 3D Attachable Fox Ears & Guofeng Hairpin parented to VRM head bone!
function createHeadgearGroup() {
  const grp = new THREE.Group();
  grp.name = 'GuofengHeadgear';

  // 1. Fluffy Sculpted 3D Spirit Fox Ears (canonical +Y up, +Z forward on normalized head node!)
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
    const outer = new THREE.Mesh(earGeo, outerMat);
    outer.position.y = 0.042;
    const inner = new THREE.Mesh(inGeo, innerMat);
    inner.position.set(0, 0.038, 0.012);
    pivot.add(outer, inner);
    foxGrp.add(pivot);
  }
  foxGrp.userData.outerMat = outerMat;

  // 2. Ornate Golden Guofeng Lotus Hairpin (步摇金簪 tucked gracefully diagonally behind temple/crown!)
  const pinGrp = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf6c945, metalness: 0.65, roughness: 0.25 });
  const rubyMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, metalness: 0.2, roughness: 0.25, emissive: 0x4c0519 });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0022, 0.22, 10), goldMat);
  rod.position.set(0.015, 0.175, -0.055);
  rod.rotation.set(0.18, 0.1, 1.24);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.015, 1), rubyMat);
  gem.position.set(0.115, 0.205, -0.032);
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.010, 0.055, 8), rubyMat);
  tassel.position.set(0.118, 0.165, -0.030);
  pinGrp.add(rod, gem, tassel);

  grp.add(foxGrp, pinGrp);
  grp.userData = { foxGrp, pinGrp, outerMat };
  return grp;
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

    // Calibrated Studio MToon Lighting (crisp porcelain face + glowing hair halo + zero cloth blowout!)
    this.keyLight = new THREE.DirectionalLight(0xfffaf2, 1.38);
    this.keyLight.position.set(1.1, 2.0, 2.6);
    this.scene.add(this.keyLight);

    this.hemiLight = new THREE.HemisphereLight(0xeef8ff, 0x1d343d, 0.52);
    this.scene.add(this.hemiLight);

    this.rimLight = new THREE.DirectionalLight(0xfde68a, 0.42);
    this.rimLight.position.set(-1.4, 1.8, -1.8);
    this.scene.add(this.rimLight);

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);

    this.loader = new GLTFLoader();
    this.loader.register((parser) => new VRMLoaderPlugin(parser));

    this.vrmCache = new Map(); // presetId -> entry
    this.currentEntry = null;
    this.loadingPromise = null;

    this.yaw = 0.12;
    this.pitch = 0.03;
    this.targetYaw = 0.12;
    this.targetPitch = 0.03;
    this.zoomMode = 'full'; // 'face' | 'full'
    this.camDist = 1.95;
    this.camY = 1.12;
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

  async loadPresetModel(presetId) {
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

    // Apply natural relaxed standing pose immediately before measuring landmarks!
    this._applyNaturalPose(vrm, 0);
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

  _applyNaturalPose(vrm, t = 0, actionPose = false) {
    const hm = vrm.humanoid;
    if (!hm) return;
    const isV0 = vrm.meta?.metaVersion === '0';
    // In three-vrm@3 normalized rig: VRM0 rotates root 180° -> leftUpperArm DOWN is +1.22; VRM1 native -> leftUpperArm DOWN is -1.22!
    const armDown = isV0 ? 1 : -1;
    const setR = (name, x, y, z) => {
      const n = hm.getNormalizedBoneNode(name);
      if (n) n.rotation.set(x, y, z);
    };
    const br = Math.sin(t * 2.1) * 0.014;
    if (actionPose) {
      setR('hips', 0.06, 0.14, 0.0);
      setR('spine', 0.10, -0.06, 0.0);
      setR('chest', 0.06, -0.05, 0.0);
      setR('head', -0.08, -0.16, 0.03);
      setR('leftUpperArm', 0.28, 0.12, armDown * 0.96);
      setR('leftLowerArm', 0.0, 0.38, 0.0);
      setR('rightUpperArm', -0.36, -0.14, -armDown * 0.96);
      setR('rightLowerArm', 0.0, -0.50, 0.0);
      setR('leftUpperLeg', 0.34, 0.0, 0.05);
      setR('leftLowerLeg', -0.48, 0.0, 0.0);
      setR('rightUpperLeg', -0.28, 0.0, -0.05);
      setR('rightLowerLeg', -0.26, 0.0, 0.0);
    } else {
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
    const headNode = hm.getNormalizedBoneNode('head');
    const headPos = new THREE.Vector3();
    if (headNode) headNode.getWorldPosition(headPos);

    // Attach 3D headgear group (Fox Ears / Golden Hairpin) to NORMALIZED head node (canonical +Y up, +Z front across VRM0 & VRM1!)
    const headgear = createHeadgearGroup();
    if (headNode) headNode.add(headgear);

    // Collect face meshes, unique position attributes, landmarks, and categorizable MToon materials
    const faceMeshes = [];
    const faceAttrs = new Map(); // BufferAttribute -> { attr, basePos, headRel }
    const mats = {
      faceSkin: [], bodySkin: [], eyeIris: [], eyeHighlight: [],
      faceBrow: [], faceMouth: [], hair: [], clothTop: [], clothBot: []
    };
    const origImages = new Map(); // material -> origImage (cached before tinting)
    const grayTextures = new Map(); // material -> CanvasTexture grayscale base

    // Default anime head landmarks (refined from exact EyeIris / FaceBrow / FaceMouth boxes below!)
    const lm = {
      headY: headPos.y,
      eyeCX: 0.034, eyeCY: headPos.y + 0.056, eyeCZ: 0.056,
      browCY: headPos.y + 0.092,
      mouthCY: headPos.y + 0.002,
      noseCY: headPos.y + 0.033,
      chinY: headPos.y - 0.033
    };

    const invScene = new THREE.Matrix4().copy(vrm.scene.matrixWorld).invert();
    const tmpV = new THREE.Vector3();

    vrm.scene.traverse((o) => {
      if (!o.isMesh) return;
      o.frustumCulled = false; // prevent culling during closeups & baking
      const matList = Array.isArray(o.material) ? o.material : [o.material];
      const matNames = matList.map(m => m?.name || '').join(' ');
      const isFaceMesh = (o.morphTargetDictionary && Object.keys(o.morphTargetDictionary).length > 10) || /Face|Eye|Brow|Mouth/i.test(matNames);

      if (isFaceMesh) {
        faceMeshes.push(o);
        const posAttr = o.geometry.attributes.position;
        if (posAttr && !faceAttrs.has(posAttr)) {
          const basePos = new Float32Array(posAttr.array);
          // Precompute world-relative coordinates once so sculpting works cleanly regardless of local mesh matrix!
          const worldRel = new Float32Array(posAttr.count * 3);
          for (let i = 0; i < posAttr.count; i++) {
            tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene);
            worldRel[i * 3]     = tmpV.x;
            worldRel[i * 3 + 1] = tmpV.y;
            worldRel[i * 3 + 2] = tmpV.z;
          }
          // Inverse matrix to map world-space delta back to geometry local space!
          const toWorld = new THREE.Matrix4().multiplyMatrices(invScene, o.matrixWorld);
          const toLocalRot = new THREE.Matrix3().setFromMatrix4(toWorld).invert();
          faceAttrs.set(posAttr, { attr: posAttr, basePos, worldRel, toLocalRot });
        }

        // Refine exact landmarks from specific separated primitives (especially crisp on VRM1!)
        if (/EyeIris/i.test(matNames) && posAttr.count < 800) {
          let sumY = 0, sumAbsX = 0, sumZ = 0;
          for (let i = 0; i < posAttr.count; i++) {
            tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene);
            sumAbsX += Math.abs(tmpV.x); sumY += tmpV.y; sumZ += tmpV.z;
          }
          lm.eyeCX = sumAbsX / posAttr.count;
          lm.eyeCY = sumY / posAttr.count;
          lm.eyeCZ = sumZ / posAttr.count;
        }
        if (/FaceBrow/i.test(matNames) && posAttr.count < 400) {
          let sumY = 0;
          for (let i = 0; i < posAttr.count; i++) {
            tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene);
            sumY += tmpV.y;
          }
          lm.browCY = sumY / posAttr.count;
        }
        if (/FaceMouth/i.test(matNames) && posAttr.count < 1600) {
          let sumY = 0;
          for (let i = 0; i < posAttr.count; i++) {
            tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(o.matrixWorld).applyMatrix4(invScene);
            sumY += tmpV.y;
          }
          lm.mouthCY = sumY / posAttr.count;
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

    // Deduplicate material arrays
    for (const k of Object.keys(mats)) mats[k] = [...new Set(mats[k])];

    // Pre-build morph target suffix index lookup per face mesh (works across BOTH VRM0 & VRM1!)
    const morphBindings = faceMeshes.map((mesh) => {
      const dict = mesh.morphTargetDictionary || {};
      const byShort = {};
      for (const [k, idx] of Object.entries(dict)) {
        const short = k.includes('.') ? k.split('.').pop() : k;
        byShort[short] = idx;
      }
      return { mesh, byShort };
    });

    return { id, vrm, headPos, headgear, faceMeshes, faceAttrs: [...faceAttrs.values()], mats, origImages, grayTextures, lm, morphBindings };
  }

  // ---------- 1. True 3D Real-Time Facial Vertex Sculpting! ----------
  applyFaceVertexSculpting() {
    const e = this.currentEntry;
    if (!e) return;
    const p = this.params;
    const lm = e.lm;
    const dVec = new THREE.Vector3();

    const fw = p.faceWidth - 1.0;     // -0.14..+0.14
    const cs = p.chinSharp - 1.0;     // -0.22..+0.24
    const cf = p.cheekFull - 1.0;     // -0.22..+0.26
    const eScale = p.eyeSize - 1.0;   // -0.18..+0.24
    const eSpace = (p.eyeSpacing - 1.0) * 0.055; // horizontal shift in meters
    const eTilt = p.eyeTilt * 0.55;   // radians
    const bY = p.browY * 0.022;       // vertical shift in meters
    const bTilt = p.browTilt * 0.45;  // radians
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

        const absX = Math.abs(x);
        const sgnX = x >= 0 ? 1 : -1;

        // A. Face Width (smooth jaw & mid-face taper, leaves top cranium snug with hair!)
        if (Math.abs(fw) > 0.001 && y < lm.browCY + 0.03) {
          const wMask = Math.exp(-Math.pow((y - (lm.mouthCY + 0.022)) / 0.068, 2));
          dx += x * fw * 0.65 * wMask;
        }

        // B. Chin Sharpness & Length (delicate V-jawline sculpting below mouth!)
        if (Math.abs(cs) > 0.001 && y < lm.mouthCY + 0.01) {
          const tChin = Math.max(0, Math.min(1, (lm.mouthCY + 0.01 - y) / 0.052));
          const cCenter = Math.exp(-Math.pow(absX / 0.048, 2));
          dy -= cs * 0.016 * tChin * cCenter;
          dx -= x * cs * 0.28 * tChin;
        }

        // C. Cheek Fullness (soft anime cheek contour!)
        if (Math.abs(cf) > 0.001 && z > 0.01) {
          const ckM = Math.exp(-Math.pow((absX - 0.054) / 0.028, 2)) * Math.exp(-Math.pow((y - (lm.mouthCY + 0.024)) / 0.030, 2));
          dx += sgnX * cf * 0.016 * ckM;
          dz += cf * 0.010 * ckM;
        }

        // D. Eyes: Size, Spacing & Outer-Corner Tilt (moves iris+sclera+eyelid+lashes 100% together!)
        if ((Math.abs(eScale) > 0.001 || Math.abs(eSpace) > 0.0005 || Math.abs(eTilt) > 0.001) && z > 0.022) {
          const ex = x - sgnX * lm.eyeCX;
          const ey = y - lm.eyeCY;
          const eDistSq = (ex * ex) / (0.030 * 0.030) + (ey * ey) / (0.023 * 0.023);
          if (eDistSq < 4.5) {
            const eMask = Math.exp(-eDistSq * 0.92);
            // Scale around eye center
            dx += ex * eScale * 0.72 * eMask;
            dy += ey * eScale * 0.85 * eMask;
            // Symmetric horizontal spacing
            dx += sgnX * eSpace * eMask;
            // Symmetric corner tilt (positive eTilt lifts outer corner upward!)
            if (Math.abs(eTilt) > 0.001) {
              const ang = sgnX * eTilt * eMask;
              const ca = Math.cos(ang), sa = Math.sin(ang);
              dx += (ex * (ca - 1) - ey * sa);
              dy += (ex * sa + ey * (ca - 1));
            }
          }
        }

        // E. Eyebrows: Height & Tilt (locked cleanly onto brow band!)
        if ((Math.abs(bY) > 0.0005 || Math.abs(bTilt) > 0.001) && z > 0.038) {
          const by = y - lm.browCY;
          if (Math.abs(by) < 0.028) {
            const bMask = Math.exp(-Math.pow(by / 0.013, 2)) * Math.exp(-Math.pow((absX - 0.038) / 0.034, 2));
            dy += bY * bMask;
            dy += bTilt * (absX - 0.036) * 0.65 * bMask;
          }
        }

        // F. TRUE 3D Sculpted Anime Nose Bridge, Upturned Tip & Wing Width!
        if ((Math.abs(nH) > 0.0004 || Math.abs(nTip) > 0.0004 || Math.abs(nSz) > 0.001) && z > 0.052 && absX < 0.028) {
          const nxM = Math.exp(-Math.pow(absX / 0.012, 2));
          const bridgeM = Math.exp(-Math.pow((y - (lm.noseCY + 0.008)) / 0.015, 2)) * nxM;
          const tipM = Math.exp(-Math.pow((y - (lm.noseCY - 0.004)) / 0.009, 2)) * Math.exp(-Math.pow(absX / 0.010, 2));
          dz += nH * bridgeM + nTip * 0.95 * tipM;
          dy += nTip * 0.42 * tipM;
          dx += x * nSz * 0.45 * (bridgeM * 0.5 + tipM);
        }

        // G. Mouth Size & Vertical Position!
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
          arr[i3]     = basePos[i3]     + dVec.x;
          arr[i3 + 1] = basePos[i3 + 1] + dVec.y;
          arr[i3 + 2] = basePos[i3 + 2] + dVec.z;
        } else {
          arr[i3]     = basePos[i3];
          arr[i3 + 1] = basePos[i3 + 1];
          arr[i3 + 2] = basePos[i3 + 2];
        }
      }
      attr.needsUpdate = true;
    }
  }

  // ---------- 2. Native VRoid Facial BlendShapes (Eyes, Brows, Mouth, Cute Fang & Auto-Blink!) ----------
  applyVrmExpressions(blink = 0) {
    const e = this.currentEntry;
    if (!e) return;
    const p = this.params;

    const weights = {};
    // Eye Style (5 styles)
    if (p.eyeStyle === 1) { weights.Fcl_EYE_Angry = 0.34; }
    else if (p.eyeStyle === 2) { weights.Fcl_EYE_Sorrow = 0.36; }
    else if (p.eyeStyle === 3) { weights.Fcl_EYE_Fun = 0.34; weights.Fcl_EYE_Angry = 0.14; }
    else if (p.eyeStyle === 4) { weights.Fcl_EYE_Surprised = 0.42; weights.Fcl_EYE_Spread = 0.28; }

    // Blink overrides eye close cleanly
    if (blink > 0.02) weights.Fcl_EYE_Close = blink;

    // Brow Style (4 styles)
    if (p.browStyle === 1) weights.Fcl_BRW_Angry = 0.58;
    else if (p.browStyle === 2) weights.Fcl_BRW_Sorrow = 0.52;
    else if (p.browStyle === 3) { weights.Fcl_BRW_Surprised = 0.56; weights.Fcl_BRW_Fun = 0.26; }

    // Mouth Style (5 styles including real VRoid cute anime fang!)
    if (p.mouthStyle === 0) { weights.Fcl_MTH_Fun = 0.58; weights.Fcl_MTH_Up = 0.24; }
    else if (p.mouthStyle === 1) { weights.Fcl_MTH_Close = 0.55; weights.Fcl_MTH_Small = 0.38; }
    else if (p.mouthStyle === 2) { weights.Fcl_MTH_Fun = 0.48; weights.Fcl_MTH_SkinFung = 0.92; weights.Fcl_HA_Fung1 = 0.85; }
    else if (p.mouthStyle === 3) { weights.Fcl_MTH_Up = 0.44; weights.Fcl_MTH_Angry = 0.18; }
    else if (p.mouthStyle === 4) { weights.Fcl_MTH_Joy = 0.65; weights.Fcl_MTH_A = 0.36; }

    // Mouth size morph assist
    if (p.mouthSize < 0.95) weights.Fcl_MTH_Small = Math.max(weights.Fcl_MTH_Small || 0, (1.0 - p.mouthSize) * 1.8);
    else if (p.mouthSize > 1.05) weights.Fcl_MTH_Large = Math.max(weights.Fcl_MTH_Large || 0, (p.mouthSize - 1.0) * 1.8);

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

  // ---------- 3. Non-Destructive MToon Recoloring + Canvas UV Makeup & Gem Iris ----------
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
    tex.flipY = false; // glTF/VRM UV convention!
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
    const texKey = [p.skinTone, p.blush, p.foreheadMark, p.lipColor, p.eyeColor, p.pupilStyle, p.hairColor, p.outfitColor, p.headgear].join('|');
    if (texKey === this._lastTexKey) return;
    this._lastTexKey = texKey;

    const skin = SKIN_TONES[p.skinTone] || SKIN_TONES[0];
    const eyeCol = EYE_COLORS[p.eyeColor] || EYE_COLORS[0];
    const hairCol = HAIR_COLORS[p.hairColor] || HAIR_COLORS[0];
    const outf = OUTFIT_THEMES[p.outfitColor] || OUTFIT_THEMES[0];

    // A. Unified Anime Skin Tone + Live Face Makeup Canvas (Blush, Lips, Forehead Flower Mark!)
    for (const m of e.mats.faceSkin) {
      const orig = e.origImages.get(m);
      if (orig?.img) this._swapCanvasTex(m, makeMakeupFaceCanvas(orig.img, p));
      this._setMatColor(m, skin.tint, skin.shade);
    }
    for (const m of e.mats.bodySkin) {
      this._setMatColor(m, skin.tint, skin.shade);
    }

    // B. Gem Eye Iris Canvas Texture (8 Gem Colors x 4 Pupil Motifs!)
    for (const m of e.mats.eyeIris) {
      const orig = e.origImages.get(m);
      if (orig?.img) this._swapCanvasTex(m, makeTintedIrisCanvas(orig.img, eyeCol, p.pupilStyle));
      this._setMatColor(m, [1.0, 1.0, 1.0], [0.85, 0.85, 0.90]);
    }

    // C. Hair Recoloring (Bright Silky Grayscale Base -> Vivid sRGB-Corrected MToon Cel Hair + Auto Brow Tint!)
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
    for (const m of e.mats.faceBrow) {
      this._setMatColorHex(m, hairCol.brow, hairCol.brow);
    }

    // D. Guofeng Outfit Theme Recoloring!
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

    // E. 3D Attachable Headgear (Spirit Fox Ears matching Hair Color / Golden Hairpin!)
    if (e.headgear) {
      const { foxGrp, pinGrp, outerMat } = e.headgear.userData;
      foxGrp.visible = (p.headgear === 1);
      pinGrp.visible = (p.headgear === 2);
      outerMat.color.set(hairCol.hex);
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

  renderFrame(dt = 0.016, overrideCam = null) {
    if (!this.currentEntry) return;
    this.time += dt;

    // Auto-blink animation when interactive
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
    this._applyNaturalPose(vrm, overrideCam ? 0 : this.time, !!(overrideCam && overrideCam.actionPose));
    this.applyVrmExpressions(this.blinkAmt);

    // Resize canvas crisply
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const cw = overrideCam ? overrideCam.w : Math.max(120, Math.round(this.canvas.clientWidth * dpr));
    const ch = overrideCam ? overrideCam.h : Math.max(120, Math.round(this.canvas.clientHeight * dpr));
    if (this.canvas.width !== cw || this.canvas.height !== ch) {
      this.renderer.setSize(cw, ch, false);
    }
    this.camera.aspect = cw / ch;
    this.camera.updateProjectionMatrix();

    const headY = this.currentEntry.lm.headY;
    const wantDist = overrideCam ? overrideCam.dist : (this.zoomMode === 'face' ? 0.80 : 2.32);
    const wantY    = overrideCam ? overrideCam.cy   : (this.zoomMode === 'face' ? headY + 0.085 : headY - 0.19);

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

    // Step real VRM SpringBone hair physics & constraints!
    vrm.update(Math.min(0.033, Math.max(0.008, dt)));
    this.renderer.render(this.scene, this.camera);
  }

  // Bake Custom VRM Anime Character into Transparent High-Res Action & Portrait Sprites for 60fps Gameplay!
  bakeSprites() {
    if (!this.currentEntry) return { actionDataUrl: '', portraitDataUrl: '' };
    const prevW = this.canvas.width, prevH = this.canvas.height;
    const prevDist = this.camDist, prevY = this.camY, prevYaw = this.rootGroup.rotation.y;
    const headY = this.currentEntry.lm.headY;

    // 1. 3/4 Heroic Running/Leaping Pose facing RIGHT for live side-scrolling gameplay (full head-to-boot clear framing!)
    this.renderFrame(0.016, { w: 256, h: 256, yaw: 0.46, pitch: 0.03, dist: 3.15, cy: headY - 0.36, actionPose: true });
    const actionDataUrl = this.canvas.toDataURL('image/png');

    // 2. Crisp Smiling Face Closeup Portrait for HUD Golden Medallion & Portrait Card!
    this.renderFrame(0.016, { w: 192, h: 192, yaw: -0.08, pitch: 0.02, dist: 0.82, cy: headY + 0.085, actionPose: false });
    const portraitDataUrl = this.canvas.toDataURL('image/png');

    this.renderer.setSize(prevW, prevH, false);
    this.camDist = prevDist; this.camY = prevY; this.rootGroup.rotation.y = prevYaw;
    this._applyNaturalPose(this.currentEntry.vrm, this.time, false);
    return { actionDataUrl, portraitDataUrl };
  }
}

window.ANIME3D = {
  Anime3DStudio: VRMAnimeStudio,
  SKIN_TONES, EYE_COLORS, HAIR_COLORS, LIP_COLORS, OUTFIT_THEMES, PRESETS
};
window.dispatchEvent(new CustomEvent('anime3d-ready'));
