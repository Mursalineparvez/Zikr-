import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, Eye } from 'lucide-react';
import type { SahabiHajjChapter } from '../data/sahabiderHajjTypes';

interface SahabiderHajjScene3DProps {
  chapters: SahabiHajjChapter[];
  selectedChapter: number;
  onSelectChapter: (chapterNum: number) => void;
  isDay: boolean;
  isBn: boolean;
}

interface ChapterCameraPreset {
  camPos: THREE.Vector3;
  target: THREE.Vector3;
}

function createMarbleMatafTexture(isDay: boolean): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.52);
    if (isDay) {
      bg.addColorStop(0, '#f7f3eb');
      bg.addColorStop(0.55, '#ede5d7');
      bg.addColorStop(1, '#dfd4c1');
    } else {
      bg.addColorStop(0, '#1f2c30');
      bg.addColorStop(0.55, '#162226');
      bg.addColorStop(1, '#0b1518');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    // Concentric Tawaf marble guides
    for (let r = 110; r <= 470; r += 36) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = isDay ? 'rgba(130, 108, 72, 0.22)' : 'rgba(212, 175, 95, 0.16)';
      ctx.lineWidth = r % 72 === 0 ? 2.2 : 1;
      ctx.stroke();
    }

    // Radial seam lines
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 110, cy + Math.sin(a) * 110);
      ctx.lineTo(cx + Math.cos(a) * 485, cy + Math.sin(a) * 485);
      ctx.strokeStyle = isDay ? 'rgba(120, 100, 68, 0.12)' : 'rgba(212, 175, 95, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Fine stone speckle
    for (let i = 0; i < 2400; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.fillStyle = isDay ? 'rgba(90, 75, 50, 0.05)' : 'rgba(255, 240, 200, 0.03)';
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createKiswahBeltTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0c0d10';
    ctx.fillRect(0, 0, w, h);

    // Subtle silk sheen stripes
    for (let y = 0; y < h; y += 8) {
      ctx.fillStyle = y % 16 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0)';
      ctx.fillRect(0, y, w, 4);
    }

    // Gold embroidered Hizam belt
    const bandY = 46;
    const bandH = 44;
    const goldGrad = ctx.createLinearGradient(0, bandY, w, bandY + bandH);
    goldGrad.addColorStop(0, '#b88928');
    goldGrad.addColorStop(0.5, '#f4d374');
    goldGrad.addColorStop(1, '#a9791c');
    ctx.fillStyle = goldGrad;
    ctx.fillRect(0, bandY, w, bandH);

    // Dark inset frame inside gold band
    ctx.fillStyle = '#121318';
    ctx.fillRect(0, bandY + 5, w, bandH - 10);

    // Gold cartouche ornaments + ornamental calligraphy wave motifs
    for (let x = 24; x < w; x += 128) {
      ctx.strokeStyle = '#e7c25c';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x, bandY + 9, 102, bandH - 18);

      ctx.fillStyle = '#f3d26f';
      for (let gx = x + 12; gx < x + 94; gx += 11) {
        const hh = 7 + ((gx * 7) % 10);
        ctx.fillRect(gx, bandY + 14 + (12 - hh) * 0.5, 4, hh);
      }

      // Medallion emblem beneath belt
      ctx.beginPath();
      ctx.arc(x + 51, bandY + bandH + 34, 14, 0, Math.PI * 2);
      ctx.fillStyle = '#cfa038';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 51, bandY + bandH + 34, 9, 0, Math.PI * 2);
      ctx.fillStyle = '#131419';
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255, 224, 140, 1)');
    g.addColorStop(0.4, 'rgba(244, 192, 85, 0.55)');
    g.addColorStop(1, 'rgba(244, 192, 85, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const s = 128;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(0, 0, 0, 0.48)');
    g.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  }
  return new THREE.CanvasTexture(c);
}

const CHAPTER_POSITIONS: Array<{ angle: number; radius: number }> = Array.from({ length: 9 }, (_, i) => ({
  angle: -Math.PI * 0.72 + (i / 8) * Math.PI * 1.44,
  radius: 6.4 + (i % 2) * 0.45,
}));

export const SahabiderHajjScene3D: React.FC<SahabiderHajjScene3DProps> = ({
  chapters,
  selectedChapter,
  onSelectChapter,
  isDay,
  isBn,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onSelectChapterRef = useRef(onSelectChapter);
  onSelectChapterRef.current = onSelectChapter;

  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [viewMode, setViewMode] = useState<'overview' | 'focus'>('overview');
  const [webglError, setWebglError] = useState(false);

  const selectedChapRef = useRef(selectedChapter);
  selectedChapRef.current = selectedChapter;
  const viewModeRef = useRef(viewMode);
  viewModeRef.current = viewMode;
  const resetSignalRef = useRef(0);

  const activeChapter = chapters.find((c) => c.number === selectedChapter) || chapters[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglError(true);
      return;
    }

    const gl = renderer.getContext();
    let isSoftwareGl = false;
    try {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        const rendererName = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
        if (/SwiftShader|llvmpipe|softpipe/i.test(rendererName)) {
          isSoftwareGl = true;
        }
      }
    } catch {
      // ignore debug info lookup failure
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 300);

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDay ? 1.12 : 1.05;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const handleContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const bgHex = isDay ? 0xeef3ee : 0x06161a;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, isDay ? 0.022 : 0.028);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(8.5, 6.2, 10.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.6;
    controls.maxDistance = 17.5;
    controls.maxPolarAngle = Math.PI * 0.455;
    controls.minPolarAngle = 0.25;
    controls.target.set(0, 1.0, 0);

    // Three-point Sanctuary Lighting
    const hemiLight = new THREE.HemisphereLight(
      isDay ? 0xfff8eb : 0x7ec8c2,
      isDay ? 0xc2b299 : 0x071a1f,
      isDay ? 0.85 : 0.72
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(isDay ? 0xfff0d4 : 0xffe4b3, isDay ? 1.85 : 1.55);
    keyLight.position.set(8, 13, 9);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 32;
      keyLight.shadow.camera.left = -10;
      keyLight.shadow.camera.right = 10;
      keyLight.shadow.camera.top = 10;
      keyLight.shadow.camera.bottom = -10;
      keyLight.shadow.bias = -0.0008;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(isDay ? 0x99d9d2 : 0x2dd4bf, 0.55);
    rimLight.position.set(-9, 6, -10);
    scene.add(rimLight);

    // Textures
    const matafTex = createMarbleMatafTexture(isDay);
    const kiswahTex = createKiswahBeltTexture();
    const particleTex = createSoftParticleTexture();
    const shadowDiscTex = createContactShadowTexture();

    // Ground Courtyard / Mataf Plinth
    const courtyardGroup = new THREE.Group();
    const matafGeo = new THREE.CylinderGeometry(11.5, 11.8, 0.28, 64);
    const matafMat = new THREE.MeshStandardMaterial({
      map: matafTex,
      roughness: 0.42,
      metalness: 0.08,
    });
    const matafMesh = new THREE.Mesh(matafGeo, matafMat);
    matafMesh.position.y = -0.14;
    matafMesh.receiveShadow = !isSoftwareGl;
    courtyardGroup.add(matafMesh);

    // Outer perimeter colonnade arcade ring (16 subtle arches in background)
    const arcadeStoneMat = new THREE.MeshStandardMaterial({
      color: isDay ? 0xd9cdb8 : 0x162b30,
      roughness: 0.72,
      metalness: 0.08,
    });
    const arcadeGeo = new THREE.CylinderGeometry(0.18, 0.22, 2.2, 10);
    const archTopGeo = new THREE.BoxGeometry(1.15, 0.3, 0.36);
    for (let i = 0; i < 20; i++) {
      const ang = (i / 20) * Math.PI * 2;
      const rx = Math.cos(ang) * 10.6;
      const rz = Math.sin(ang) * 10.6;
      const col = new THREE.Mesh(arcadeGeo, arcadeStoneMat);
      col.position.set(rx, 1.1, rz);
      col.receiveShadow = !isSoftwareGl;
      courtyardGroup.add(col);

      const lintel = new THREE.Mesh(archTopGeo, arcadeStoneMat);
      lintel.position.set(Math.cos(ang + Math.PI / 20) * 10.6, 2.25, Math.sin(ang + Math.PI / 20) * 10.6);
      lintel.rotation.y = -ang - Math.PI / 20;
      courtyardGroup.add(lintel);
    }
    scene.add(courtyardGroup);

    // Composite Model 1: Sacred Kaaba Sanctuary
    const kaabaGroup = new THREE.Group();

    // Contact shadow disc
    const kaabaShadowMat = new THREE.MeshBasicMaterial({
      map: shadowDiscTex,
      transparent: true,
      depthWrite: false,
      opacity: isDay ? 0.45 : 0.72,
    });
    const kaabaShadow = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.8), kaabaShadowMat);
    kaabaShadow.rotation.x = -Math.PI / 2;
    kaabaShadow.position.y = 0.008;
    kaabaGroup.add(kaabaShadow);

    // Marble Shadherwan Base
    const baseStoneMat = new THREE.MeshStandardMaterial({
      color: isDay ? 0xe5dfd3 : 0xd0c8b8,
      roughness: 0.38,
      metalness: 0.05,
    });
    const shadherwan = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.22, 2.85), baseStoneMat);
    shadherwan.position.y = 0.11;
    shadherwan.castShadow = !isSoftwareGl;
    shadherwan.receiveShadow = !isSoftwareGl;
    kaabaGroup.add(shadherwan);

    // Main Kiswah Cube
    const kiswahMat = new THREE.MeshStandardMaterial({
      map: kiswahTex,
      roughness: 0.52,
      metalness: 0.18,
    });
    const kiswahTopMat = new THREE.MeshStandardMaterial({
      color: 0x0d0e12,
      roughness: 0.65,
      metalness: 0.1,
    });
    const kaabaBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.26, 2.68, 2.52),
      [kiswahMat, kiswahMat, kiswahTopMat, kiswahTopMat, kiswahMat, kiswahMat]
    );
    kaabaBody.position.y = 1.56;
    kaabaBody.castShadow = !isSoftwareGl;
    kaabaBody.receiveShadow = !isSoftwareGl;
    kaabaGroup.add(kaabaBody);

    // Gold Materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe6be53,
      roughness: 0.26,
      metalness: 0.88,
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xdbe3ea,
      roughness: 0.22,
      metalness: 0.92,
    });

    // Raised 3D Gold Door (Bab al-Kaaba) on front-right wall
    const doorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.96, 0.05), goldMat);
    doorMesh.position.set(0.48, 1.02, 1.27);
    kaabaGroup.add(doorMesh);

    // Black Stone (Hajar al-Aswad) silver casing at Southeast corner
    const cornerFrame = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 18), silverMat);
    cornerFrame.rotation.z = Math.PI / 2;
    cornerFrame.rotation.y = -Math.PI / 4;
    cornerFrame.position.set(1.13, 0.82, 1.25);
    kaabaGroup.add(cornerFrame);

    // Mizab al-Rahmah (Gold rain spout on Hatim side)
    const mizab = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.56), goldMat);
    mizab.position.set(0, 2.86, -1.44);
    kaabaGroup.add(mizab);

    scene.add(kaabaGroup);

    // Composite Model 2: Hatim / Hijr Ismail Crescent Wall
    const hatimGroup = new THREE.Group();
    const hatimWallGeo = new THREE.TorusGeometry(1.48, 0.14, 10, 32, Math.PI);
    const hatimWall = new THREE.Mesh(hatimWallGeo, baseStoneMat);
    hatimWall.rotation.x = Math.PI / 2;
    hatimWall.rotation.z = Math.PI;
    hatimWall.position.set(0, 0.18, -1.68);
    hatimWall.castShadow = !isSoftwareGl;
    hatimWall.receiveShadow = !isSoftwareGl;
    hatimGroup.add(hatimWall);

    // Subtle Hatim brass end lanterns
    for (const sx of [-1.48, 1.48]) {
      const lanternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.58, 10), goldMat);
      lanternBase.position.set(sx, 0.29, -1.68);
      hatimGroup.add(lanternBase);
    }
    scene.add(hatimGroup);

    // Composite Model 3: Maqam Ibrahim Golden Cupola
    const maqamGroup = new THREE.Group();
    maqamGroup.position.set(2.35, 0, 2.1);
    const maqamShadow = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), kaabaShadowMat);
    maqamShadow.rotation.x = -Math.PI / 2;
    maqamShadow.position.y = 0.01;
    maqamGroup.add(maqamShadow);

    const maqamPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.36, 8), baseStoneMat);
    maqamPedestal.position.y = 0.18;
    maqamGroup.add(maqamPedestal);

    const maqamCage = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.65, 8), goldMat);
    maqamCage.position.y = 0.68;
    maqamGroup.add(maqamCage);

    const maqamDome = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
    maqamDome.position.y = 1.0;
    maqamGroup.add(maqamDome);
    scene.add(maqamGroup);

    // Composite Model 4: Tawaf Orbital Illuminated Tracks
    const tawafRingGroup = new THREE.Group();
    const orbitRadii = [3.65, 4.35, 5.05];
    const orbitRings: THREE.Mesh[] = [];
    orbitRadii.forEach((rad, idx) => {
      const ringGeo = new THREE.TorusGeometry(rad, 0.016, 8, 96);
      const ringMat = new THREE.MeshBasicMaterial({
        color: idx === 1 ? 0x10b981 : 0xd9a742,
        transparent: true,
        opacity: isDay ? 0.35 : 0.42,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.04 + idx * 0.02;
      tawafRingGroup.add(ring);
      orbitRings.push(ring);
    });
    scene.add(tawafRingGroup);

    // Composite Model 5: 9 Historical Chapter Pillars around the Sanctuary
    const interactiveMeshes: THREE.Object3D[] = [];
    const pillarNodes: Array<{
      chapterNum: number;
      group: THREE.Group;
      beacon: THREE.Mesh;
      halo: THREE.Mesh;
      pos: THREE.Vector3;
    }> = [];

    const shaftMatDefault = new THREE.MeshStandardMaterial({
      color: isDay ? 0x0f766e : 0x0f3b40,
      roughness: 0.36,
      metalness: 0.35,
    });
    const shaftMatActive = new THREE.MeshStandardMaterial({
      color: 0xd99b26,
      roughness: 0.22,
      metalness: 0.85,
    });

    CHAPTER_POSITIONS.forEach((slot, idx) => {
      const chapterNum = idx + 1;
      const px = Math.cos(slot.angle) * slot.radius;
      const pz = Math.sin(slot.angle) * slot.radius;
      const pGroup = new THREE.Group();
      pGroup.position.set(px, 0, pz);

      const pShadow = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), kaabaShadowMat);
      pShadow.rotation.x = -Math.PI / 2;
      pShadow.position.y = 0.01;
      pGroup.add(pShadow);

      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.24, 8), baseStoneMat);
      plinth.position.y = 0.12;
      plinth.castShadow = !isSoftwareGl;
      pGroup.add(plinth);

      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.22, 1.15, 8),
        chapterNum === selectedChapRef.current ? shaftMatActive : shaftMatDefault
      );
      shaft.position.y = 0.82;
      shaft.castShadow = !isSoftwareGl;
      shaft.userData = { chapterNum };
      pGroup.add(shaft);
      interactiveMeshes.push(shaft);

      const beaconMat = new THREE.MeshStandardMaterial({
        color: chapterNum === selectedChapRef.current ? 0xfbbf24 : 0x34d399,
        emissive: chapterNum === selectedChapRef.current ? 0xf59e0b : 0x059669,
        emissiveIntensity: chapterNum === selectedChapRef.current ? 1.1 : 0.35,
        roughness: 0.2,
        metalness: 0.6,
      });
      const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), beaconMat);
      beacon.position.y = 1.65;
      beacon.userData = { chapterNum };
      pGroup.add(beacon);
      interactiveMeshes.push(beacon);

      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.42, 0.5, 24),
        new THREE.MeshBasicMaterial({
          color: 0xfbbf24,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: chapterNum === selectedChapRef.current ? 0.85 : 0.15,
        })
      );
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = 0.03;
      pGroup.add(halo);

      // Large transparent hit cylinder so mobile tapping is effortless
      const hitbox = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.5, 2.0, 8),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitbox.position.y = 1.0;
      hitbox.userData = { chapterNum };
      pGroup.add(hitbox);
      interactiveMeshes.push(hitbox);

      scene.add(pGroup);
      pillarNodes.push({
        chapterNum,
        group: pGroup,
        beacon,
        halo,
        pos: new THREE.Vector3(px, 0, pz),
      });
    });

    // Subtle luminous Tawaf particles
    const particleCount = isSoftwareGl ? 36 : 90;
    const pPositions = new Float32Array(particleCount * 3);
    const pAngles = new Float32Array(particleCount);
    const pRadii = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.1 + (i % 5) * 0.65;
      const a = (i / particleCount) * Math.PI * 2;
      pAngles[i] = a;
      pRadii[i] = r;
      pPositions[i * 3] = Math.cos(a) * r;
      pPositions[i * 3 + 1] = 0.2 + (i % 7) * 0.28;
      pPositions[i * 3 + 2] = Math.sin(a) * r;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.22,
      map: particleTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: isDay ? 0.45 : 0.72,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Pre-allocated vectors for raycasting and damping
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const desiredTarget = new THREE.Vector3(0, 1.0, 0);
    const desiredCamPos = new THREE.Vector3(8.5, 6.2, 10.2);
    let camTransitionActive = false;
    let lastObservedChapter = selectedChapRef.current;
    let lastObservedViewMode = viewModeRef.current;
    let lastResetSignal = resetSignalRef.current;

    const getChapterCameraPreset = (chapNum: number, mode: 'overview' | 'focus'): ChapterCameraPreset => {
      if (mode === 'overview') {
        return {
          camPos: new THREE.Vector3(8.5, 6.2, 10.2),
          target: new THREE.Vector3(0, 1.0, 0),
        };
      }
      const node = pillarNodes.find((p) => p.chapterNum === chapNum);
      if (!node) {
        return {
          camPos: new THREE.Vector3(8.5, 6.2, 10.2),
          target: new THREE.Vector3(0, 1.0, 0),
        };
      }
      const dir = node.pos.clone().normalize();
      return {
        camPos: node.pos.clone().addScaledVector(dir, 4.4).add(new THREE.Vector3(0, 3.0, 0)),
        target: node.pos.clone().multiplyScalar(0.55).add(new THREE.Vector3(0, 1.1, 0)),
      };
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const hitChap = hits[0].object.userData?.chapterNum;
        if (typeof hitChap === 'number') {
          onSelectChapterRef.current(hitChap);
          setViewMode('focus');
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    const handleInteractionStart = () => {
      camTransitionActive = false;
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    controls.addEventListener('start', handleInteractionStart);

    // ResizeObserver
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 280);
        const h = Math.max(entry.contentRect.height, 260);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    // Animation loop (capped ~6-8fps on Software GL, full smooth on GPU, static when reduced-motion)
    let rafId = 0;
    let timerId = 0;
    let disposed = false;
    let prevTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - prevTime) / 1000, 0.1);
      prevTime = now;
      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      // Sync camera target if selected chapter or view mode changed
      if (
        lastObservedChapter !== selectedChapRef.current ||
        lastObservedViewMode !== viewModeRef.current ||
        lastResetSignal !== resetSignalRef.current
      ) {
        lastObservedChapter = selectedChapRef.current;
        lastObservedViewMode = viewModeRef.current;
        lastResetSignal = resetSignalRef.current;
        const preset = getChapterCameraPreset(lastObservedChapter, lastObservedViewMode);
        desiredCamPos.copy(preset.camPos);
        desiredTarget.copy(preset.target);
        camTransitionActive = true;
      }

      if (camTransitionActive) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredCamPos.x, 4.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredCamPos.y, 4.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredCamPos.z, 4.5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, desiredTarget.x, 4.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, desiredTarget.y, 4.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, desiredTarget.z, 4.5, dt);
        if (camera.position.distanceTo(desiredCamPos) < 0.05) {
          camTransitionActive = false;
        }
      }

      // Update pillar highlights
      const curChap = selectedChapRef.current;
      for (const node of pillarNodes) {
        const isSel = node.chapterNum === curChap;
        const bMat = node.beacon.material as THREE.MeshStandardMaterial;
        const hMat = node.halo.material as THREE.MeshBasicMaterial;
        bMat.color.setHex(isSel ? 0xfbbf24 : 0x34d399);
        bMat.emissive.setHex(isSel ? 0xf59e0b : 0x059669);
        bMat.emissiveIntensity = isSel ? 1.15 : 0.35;
        hMat.opacity = isSel ? 0.85 : 0.16;
        node.beacon.rotation.y = elapsed * (isSel ? 1.3 : 0.45);
        node.beacon.position.y = 1.64 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 2 + node.chapterNum) * 0.07);
      }

      // Anti-clockwise Tawaf dust orbit
      if (!prefersReducedMotion) {
        const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          const a = pAngles[i] - elapsed * (0.18 + (i % 3) * 0.04);
          const r = pRadii[i];
          posAttr.setX(i, Math.cos(a) * r);
          posAttr.setZ(i, Math.sin(a) * r);
        }
        posAttr.needsUpdate = true;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        timerId = window.setTimeout(() => {
          rafId = requestAnimationFrame(tick);
        }, 160);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      ro.disconnect();
      controls.removeEventListener('start', handleInteractionStart);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else if (mesh.material) {
            mesh.material.dispose();
          }
        }
      });
      pGeo.dispose();
      pMat.dispose();
      matafTex.dispose();
      kiswahTex.dispose();
      particleTex.dispose();
      shadowDiscTex.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, [isDay]);

  if (webglError) {
    return (
      <div
        className={`rounded-2xl border p-6 text-center space-y-3 ${
          isDay ? 'bg-[#f4efe4] border-amber-300/70 text-slate-900' : 'bg-[#082228] border-amber-500/30 text-white'
        }`}
      >
        <p className="font-bold text-sm">
          {isBn
            ? 'বাইতুল্লাহর ইন্টারেক্টিভ ৩ডি মডেল লোড করতে WebGL সাপোর্ট প্রয়োজন — নিচের অধ্যায় কার্ডগুলো দিয়ে সম্পূর্ণ বই পড়ুন।'
            : 'Interactive 3D Sanctuary view requires WebGL; please browse the complete archive cards below.'}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-[360px] sm:h-[430px] rounded-2xl overflow-hidden border ${
        isDay ? 'border-stone-300 bg-[#eef3ee]' : 'border-[#16414b] bg-[#06161a]'
      }`}
    >
      {/* Interactive 3D Viewport */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Top Left Camera Mode Controls (No backdrop-blur over WebGL!) */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        <button
          onClick={() => {
            setViewMode((prev) => (prev === 'overview' ? 'focus' : 'overview'));
            resetSignalRef.current += 1;
          }}
          className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border cursor-pointer transition active:scale-95 ${
            isDay
              ? 'bg-white/95 text-slate-900 border-stone-300 hover:bg-stone-100'
              : 'bg-[#072026]/95 text-amber-200 border-amber-500/40 hover:bg-[#0b2d36]'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="whitespace-nowrap">
            {viewMode === 'overview'
              ? isBn
                ? 'অধ্যায়-স্তম্ভ ফোকাস'
                : 'Focus Chapter'
              : isBn
              ? 'সম্পূর্ণ হারাম দৃশ্য'
              : 'Full Sanctuary'}
          </span>
        </button>

        <button
          onClick={() => {
            setViewMode('overview');
            resetSignalRef.current += 1;
          }}
          className={`p-2 rounded-xl border cursor-pointer transition active:scale-95 ${
            isDay
              ? 'bg-white/95 text-slate-800 border-stone-300 hover:bg-stone-100'
              : 'bg-[#072026]/95 text-emerald-200 border-[#1c4b56] hover:bg-[#0b2d36]'
          }`}
          title={isBn ? 'ক্যামেরা রিসেট করুন' : 'Reset Camera'}
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Collapsible Bottom Control Dock HUD (Zero backdrop-filter!) */}
      <div
        className={`absolute bottom-3 left-3 right-3 z-10 rounded-xl border transition-all ${
          isDay
            ? 'bg-white/95 border-stone-300 text-slate-900'
            : 'bg-[#061c22]/95 border-[#1a4a55] text-white'
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
          <div className="min-w-0 flex-1">
            <p className={`text-[11px] font-bold ${isDay ? 'text-emerald-700' : 'text-amber-300'}`}>
              {activeChapter?.labelBn} · {activeChapter?.eventIds.length || 0} {isBn ? 'টি ঘটনা' : 'Events'} ·{' '}
              {isBn ? 'পৃষ্ঠা' : 'p.'} {activeChapter?.pageNumber}
            </p>
            <h4 className="text-xs sm:text-sm font-black truncate">{activeChapter?.titleBn}</h4>
          </div>
          <button
            onClick={() => setHudCollapsed((p) => !p)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 border cursor-pointer shrink-0 ${
              isDay
                ? 'bg-stone-100 text-slate-800 border-stone-300 hover:bg-stone-200'
                : 'bg-[#0b2d36] text-emerald-200 border-[#1e5360] hover:bg-[#103c47]'
            }`}
          >
            <span className="hidden sm:inline">{hudCollapsed ? (isBn ? 'অধ্যায়' : 'Chapters') : isBn ? 'লুকান' : 'Hide'}</span>
            {hudCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {!hudCollapsed && (
          <div
            className={`px-3 pb-3 pt-1.5 border-t flex items-center gap-1.5 overflow-x-auto no-scrollbar ${
              isDay ? 'border-stone-200' : 'border-[#143c46]'
            }`}
          >
            {chapters.map((ch) => {
              const active = ch.number === selectedChapter;
              return (
                <button
                  key={ch.number}
                  onClick={() => {
                    onSelectChapter(ch.number);
                    setViewMode('focus');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition ${
                    active
                      ? isDay
                        ? 'bg-[#006747] text-white'
                        : 'bg-amber-400 text-slate-950'
                      : isDay
                      ? 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                      : 'bg-[#0c2b33] text-emerald-200 hover:bg-[#123c47]'
                  }`}
                >
                  {ch.labelBn}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
