import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { Volume2, VolumeX, RotateCcw, ArrowRight, Upload } from 'lucide-react';
import {
  INTRO_SCENES,
  TOTAL_INTRO_DURATION,
  computeTimelineWeights,
  createSeededRandom,
  getSceneStartTime,
  type IntroSceneId,
} from '../utils/introTimeline';
import {
  createGlyphAtlasTextureCanvas,
  createPlaceholderCampusCanvas,
} from '../utils/campusPlaceholder';
import { CinematicAudioEngine } from '../utils/cinematicAudio';

interface CinematicIntroProps {
  campusPhotoUrl: string | null;
  onComplete: () => void;
  onUploadPhoto: (file: File) => void;
}

const GRID_COLS = 160;
const GRID_ROWS = 80;
const PARTICLE_COUNT = GRID_COLS * GRID_ROWS; // 12,800 glyphs in 1 draw call
const PLANE_WIDTH = 16.0;
const PLANE_HEIGHT = 9.0;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uReconstruct;
  uniform float uDissolve;
  uniform float uScanProgress;
  uniform float uRevealTitle;
  uniform float uPixelRatio;

  attribute vec3 aUniversePos;
  attribute vec3 aTargetPos;
  attribute vec3 aDissolveDir;
  attribute vec3 aTargetColor;
  attribute vec3 aCodeColor;
  attribute float aSeed;
  attribute float aGlyph;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vGlyph;
  varying float vHot;

  void main() {
    vGlyph = aGlyph;

    // Scene 1: swirling high-velocity 3D digital code field
    vec3 uPos = aUniversePos;
    float speed = 1.6 + aSeed * 3.8;
    float zWrap = mod(uPos.z + uTime * speed + 24.0, 48.0) - 24.0;
    uPos.z = zWrap;
    uPos.x += sin(uTime * (0.45 + aSeed * 0.6) + aSeed * 6.28318) * 1.15;
    uPos.y += cos(uTime * (0.35 + aSeed * 0.5) + aSeed * 12.5663) * 0.9;

    // Staggered arrival curve per particle so reconstruction looks pixel-by-pixel
    float radialDelay = length(aTargetPos.xy) / 9.2;
    float localDelay = clamp(radialDelay * 0.34 + aSeed * 0.24, 0.0, 0.58);
    float arrive = smoothstep(localDelay, 1.0, uReconstruct);

    vec3 assembled = mix(uPos, aTargetPos, arrive);

    // Subtle holographic scanline wave during reconstruction
    float normY = (aTargetPos.y + 4.5) / 9.0;
    float scanBand = exp(-pow((normY - uScanProgress) * 11.0, 2.0)) * (1.0 - step(0.99, uReconstruct) * 0.85);
    assembled.z += scanBand * 0.65 * arrive;

    // Scene 3: 3D explosive dispersion outward with spiral curl
    float burstDelay = aSeed * 0.22;
    float burst = smoothstep(burstDelay, 1.0, uDissolve);
    float swirlAngle = burst * (1.2 + aSeed * 2.4) * (aSeed > 0.5 ? 1.0 : -1.0);
    float cs = cos(swirlAngle);
    float sn = sin(swirlAngle);
    vec2 rotatedXY = vec2(
      aDissolveDir.x * cs - aDissolveDir.y * sn,
      aDissolveDir.x * sn + aDissolveDir.y * cs
    );
    vec3 explosionOffset = vec3(rotatedXY, aDissolveDir.z) * (burst * burst * 28.0);

    vec3 pos = assembled + explosionOffset;

    // Scene 4: organic 3D elliptical luminous halo around central light source (uncorrelated hashes)
    if (uRevealTitle > 0.001) {
      float h1 = fract(sin(aSeed * 127.1 + aGlyph * 31.7) * 43758.5453);
      float h2 = fract(sin(aSeed * 269.5 + aGlyph * 17.3) * 24634.6345);
      float h3 = fract(sin(aSeed * 419.2 + aGlyph * 53.1) * 19532.4521);
      float ringAngle = h1 * 6.28318 + uTime * (0.08 + h2 * 0.16) * (h3 > 0.5 ? 1.0 : -1.0);
      float ringRadius = 4.2 + pow(h2, 0.72) * 10.5;
      float tilt = (h3 - 0.5) * 2.4;
      vec3 coronaPos = vec3(
        cos(ringAngle) * ringRadius * 1.48,
        sin(ringAngle) * ringRadius * 0.78 + tilt * 1.8,
        -1.5 + (h3 - 0.5) * 14.0
      );
      pos = mix(pos, coronaPos, smoothstep(0.0, 0.85, uRevealTitle));
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = max(2.2, -mvPosition.z);
    float baseSize = mix(22.0, 14.0, arrive);
    float sizeBoost = 1.0 + scanBand * 0.85 + burst * 0.55;
    gl_PointSize = clamp((baseSize * sizeBoost * uPixelRatio * 10.0) / depth, 1.5, 42.0);

    // Blend digital code hues into exact sampled image RGB colors
    vec3 scanHighlight = vec3(0.55, 0.94, 1.0);
    vec3 photoMix = mix(aCodeColor, aTargetColor, smoothstep(0.35, 0.92, arrive));
    photoMix = mix(photoMix, scanHighlight, scanBand * 0.65 * arrive);

    // During Scene 4 shift particles back to crisp white/ice/sapphire starfield halo
    vColor = mix(photoMix, mix(aCodeColor, vec3(0.92, 0.97, 1.0), 0.32), smoothstep(0.0, 0.85, uRevealTitle));
    vHot = scanBand * 0.6 + (1.0 - burst) * 0.15;

    float distFade = smoothstep(34.0, 4.5, depth);
    float explodeFade = 1.0 - smoothstep(0.58, 1.0, burst);
    // Keep glyphs delicate over the fully sharp photograph so the photo reads razor-clear
    float photoClearDim = 1.0 - smoothstep(0.88, 1.0, uReconstruct) * (1.0 - smoothstep(0.0, 0.15, uDissolve)) * 0.78;
    float coronaAlpha = smoothstep(0.1, 0.85, uRevealTitle) * 0.62;
    float baseAlpha = max(mix(0.88, 1.0, arrive) * photoClearDim * explodeFade, coronaAlpha);
    vAlpha = baseAlpha * distFade;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uAtlas;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vGlyph;
  varying float vHot;

  void main() {
    float idx = floor(vGlyph + 0.5);
    float col = mod(idx, 4.0);
    float row = floor(idx / 4.0);

    // Map point coord to cell inside 4x4 glyph atlas
    vec2 cellUv = vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y);
    vec2 atlasUv = (vec2(col, 3.0 - row) + cellUv) * 0.25;

    vec4 tex = texture2D(uAtlas, atlasUv);
    float mask = tex.a;
    if (mask < 0.06) discard;

    vec3 glowColor = vColor + vec3(0.18, 0.26, 0.34) * vHot;
    gl_FragColor = vec4(glowColor, mask * vAlpha);
  }
`;

function sampleCanvasToParticleColors(
  sourceCanvas: HTMLCanvasElement,
  targetColors: Float32Array
): void {
  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = GRID_COLS;
  sampleCanvas.height = GRID_ROWS;
  const ctx = sampleCanvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  ctx.clearRect(0, 0, GRID_COLS, GRID_ROWS);
  // Cover-fit image cleanly inside 16:9 sampling grid
  const srcRatio = sourceCanvas.width / (sourceCanvas.height || 1);
  const dstRatio = GRID_COLS / GRID_ROWS;
  let sx = 0;
  let sy = 0;
  let sw = sourceCanvas.width;
  let sh = sourceCanvas.height;

  if (srcRatio > dstRatio) {
    sw = sourceCanvas.height * dstRatio;
    sx = (sourceCanvas.width - sw) * 0.5;
  } else {
    sh = sourceCanvas.width / dstRatio;
    sy = (sourceCanvas.height - sh) * 0.5;
  }

  ctx.drawImage(sourceCanvas, sx, sy, sw, sh, 0, 0, GRID_COLS, GRID_ROWS);
  const imgData = ctx.getImageData(0, 0, GRID_COLS, GRID_ROWS).data;

  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      // Flip Y to match Three.js coordinate system (+Y up)
      const srcY = GRID_ROWS - 1 - row;
      const pixelIdx = (srcY * GRID_COLS + col) * 4;
      const outIdx = (row * GRID_COLS + col) * 3;
      const r = imgData[pixelIdx] / 255;
      const g = imgData[pixelIdx + 1] / 255;
      const b = imgData[pixelIdx + 2] / 255;
      // Lift shadows subtly so holographic glyphs stay readable against pure black
      targetColors[outIdx] = Math.min(1, r * 1.18 + 0.08);
      targetColors[outIdx + 1] = Math.min(1, g * 1.18 + 0.12);
      targetColors[outIdx + 2] = Math.min(1, b * 1.2 + 0.18);
    }
  }
}

export function CinematicIntro({
  campusPhotoUrl,
  onComplete,
  onUploadPhoto,
}: CinematicIntroProps) {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const photoPlaneMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const photoTexRef = useRef<THREE.CanvasTexture | null>(null);
  const targetColorAttrRef = useRef<THREE.BufferAttribute | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const playheadRef = useRef<{ time: number }>({ time: 0 });
  const audioRef = useRef<CinematicAudioEngine | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const titleOverlayRef = useRef<HTMLDivElement | null>(null);
  const bloomOverlayRef = useRef<HTMLDivElement | null>(null);
  const photoLabelRef = useRef<HTMLDivElement | null>(null);
  const rootOverlayRef = useRef<HTMLDivElement | null>(null);
  const scanFrameRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [activeScene, setActiveScene] = useState<IntroSceneId>(1);
  const [soundOn, setSoundOn] = useState(false);
  const [hasWebglError, setHasWebglError] = useState(false);
  const lastSceneUiRef = useRef<IntroSceneId>(1);

  // Sync uploaded campus photo or clearly labeled placeholder into the 3D scene & particle colors
  useEffect(() => {
    let cancelled = false;

    const applyCanvas = (source: HTMLCanvasElement) => {
      if (cancelled) return;
      const targetAttr = targetColorAttrRef.current;
      if (targetAttr) {
        sampleCanvasToParticleColors(source, targetAttr.array as Float32Array);
        targetAttr.needsUpdate = true;
      }
      if (photoPlaneMatRef.current) {
        if (photoTexRef.current) {
          photoTexRef.current.dispose();
        }
        const tex = new THREE.CanvasTexture(source);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        photoTexRef.current = tex;
        photoPlaneMatRef.current.map = tex;
        photoPlaneMatRef.current.needsUpdate = true;
      }
    };

    if (!campusPhotoUrl) {
      applyCanvas(createPlaceholderCampusCanvas());
      return () => {
        cancelled = true;
      };
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      const offscreen = document.createElement('canvas');
      offscreen.width = 1280;
      offscreen.height = 720;
      const ctx = offscreen.getContext('2d');
      if (!ctx) return;

      const srcRatio = img.naturalWidth / (img.naturalHeight || 1);
      const dstRatio = 1280 / 720;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (srcRatio > dstRatio) {
        sw = img.naturalHeight * dstRatio;
        sx = (img.naturalWidth - sw) * 0.5;
      } else {
        sh = img.naturalWidth / dstRatio;
        sy = (img.naturalHeight - sh) * 0.5;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 1280, 720);
      applyCanvas(offscreen);
    };
    img.onerror = () => {
      applyCanvas(createPlaceholderCampusCanvas());
    };
    img.src = campusPhotoUrl;

    return () => {
      cancelled = true;
    };
  }, [campusPhotoUrl]);

  // Mount Three.js scene + GSAP master timeline once
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    audioRef.current = new CinematicAudioEngine();

    // Detect software WebGL strictly for rendering cost (pixel ratio, frame pacing)
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setHasWebglError(true);
      return;
    }

    const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 1);
    renderer.setSize(mount.clientWidth || window.innerWidth, mount.clientHeight || window.innerHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.022);

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(48, width / Math.max(height, 1), 0.1, 120);
    camera.position.set(0, 0, 18.5);

    // Procedural glyph atlas texture
    const atlasCanvas = createGlyphAtlasTextureCanvas();
    const atlasTexture = new THREE.CanvasTexture(atlasCanvas);
    atlasTexture.colorSpace = THREE.SRGBColorSpace;
    atlasTexture.minFilter = THREE.LinearFilter;
    atlasTexture.magFilter = THREE.LinearFilter;

    // Build particle buffers deterministically
    const rng = createSeededRandom(1971);
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const universePos = new Float32Array(PARTICLE_COUNT * 3);
    const targetPos = new Float32Array(PARTICLE_COUNT * 3);
    const dissolveDir = new Float32Array(PARTICLE_COUNT * 3);
    const targetColor = new Float32Array(PARTICLE_COUNT * 3);
    const codeColor = new Float32Array(PARTICLE_COUNT * 3);
    const seeds = new Float32Array(PARTICLE_COUNT);
    const glyphs = new Float32Array(PARTICLE_COUNT);

    // Populate initial placeholder color target
    const initialPlaceholder = createPlaceholderCampusCanvas();
    sampleCanvasToParticleColors(initialPlaceholder, targetColor);

    // Palette of crisp white, electric blue, and ice cyan
    const palette = [
      [0.95, 0.98, 1.0],
      [0.22, 0.74, 0.98],
      [0.15, 0.44, 0.98],
      [0.65, 0.91, 1.0],
    ];

    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        const i = row * GRID_COLS + col;
        const i3 = i * 3;

        // 3D deep universe distribution
        const ux = (rng() - 0.5) * 40;
        const uy = (rng() - 0.5) * 26;
        const uz = (rng() - 0.5) * 48;
        universePos[i3] = ux;
        universePos[i3 + 1] = uy;
        universePos[i3 + 2] = uz;

        positions[i3] = ux;
        positions[i3 + 1] = uy;
        positions[i3 + 2] = uz;

        // Exact pixel position on 16:9 central hologram plane
        const tx = ((col + 0.5) / GRID_COLS - 0.5) * PLANE_WIDTH;
        const ty = ((row + 0.5) / GRID_ROWS - 0.5) * PLANE_HEIGHT;
        const tz = (rng() - 0.5) * 0.08;
        targetPos[i3] = tx;
        targetPos[i3 + 1] = ty;
        targetPos[i3 + 2] = tz;

        // Spherical explosive dispersion vector for Scene 3
        const theta = rng() * Math.PI * 2;
        const phi = Math.acos(2 * rng() - 1);
        const radius = 0.55 + rng() * 1.15;
        dissolveDir[i3] = Math.sin(phi) * Math.cos(theta) * radius + tx * 0.08;
        dissolveDir[i3 + 1] = Math.sin(phi) * Math.sin(theta) * radius + ty * 0.08;
        dissolveDir[i3 + 2] = Math.cos(phi) * radius * 1.25;

        const swatch = palette[Math.floor(rng() * palette.length)];
        codeColor[i3] = swatch[0];
        codeColor[i3 + 1] = swatch[1];
        codeColor[i3 + 2] = swatch[2];

        seeds[i] = rng();
        glyphs[i] = Math.floor(rng() * 16);
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aUniversePos', new THREE.BufferAttribute(universePos, 3));
    geometry.setAttribute('aTargetPos', new THREE.BufferAttribute(targetPos, 3));
    geometry.setAttribute('aDissolveDir', new THREE.BufferAttribute(dissolveDir, 3));
    const targetColorAttr = new THREE.BufferAttribute(targetColor, 3);
    geometry.setAttribute('aTargetColor', targetColorAttr);
    targetColorAttrRef.current = targetColorAttr;
    geometry.setAttribute('aCodeColor', new THREE.BufferAttribute(codeColor, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute('aGlyph', new THREE.BufferAttribute(glyphs, 1));

    const particleMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uReconstruct: { value: 0 },
        uDissolve: { value: 0 },
        uScanProgress: { value: 0 },
        uRevealTitle: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uAtlas: { value: atlasTexture },
      },
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, particleMat);
    points.frustumCulled = false;
    scene.add(points);

    // High-resolution crisp photograph plane revealed inside Scene 2
    const photoTex = new THREE.CanvasTexture(initialPlaceholder);
    photoTex.colorSpace = THREE.SRGBColorSpace;
    photoTexRef.current = photoTex;

    const photoGeo = new THREE.PlaneGeometry(PLANE_WIDTH, PLANE_HEIGHT);
    const photoMat = new THREE.MeshBasicMaterial({
      map: photoTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    photoPlaneMatRef.current = photoMat;
    const photoMesh = new THREE.Mesh(photoGeo, photoMat);
    photoMesh.position.set(0, 0, -0.05);
    scene.add(photoMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // GSAP master timeline drives the continuous 4-scene experience
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    playheadRef.current.time = 0;

    const tl = gsap.timeline({
      paused: false,
      onComplete: () => {
        onCompleteRef.current();
      },
    });
    tl.to(playheadRef.current, {
      time: TOTAL_INTRO_DURATION,
      duration: reducedMotion ? 2.5 : TOTAL_INTRO_DURATION,
      ease: 'none',
    });
    timelineRef.current = tl;

    // WebGL context loss guard
    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    const onContextRestored = () => {
      renderer.setSize(mount.clientWidth || window.innerWidth, mount.clientHeight || window.innerHeight);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      // Pull camera gently back on portrait/mobile viewports so 16:9 hologram fits cleanly
      const aspectAdjust = camera.aspect < 1.25 ? (1.25 / Math.max(camera.aspect, 0.45)) * 10.5 : 0;
      camera.position.z = 18.5 + aspectAdjust * 0.45;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    onResize();
    window.addEventListener('resize', onResize);

    // Subtle pointer parallax
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let frameId = 0;
    let disposed = false;
    const clockStart = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const elapsed = (performance.now() - clockStart) * 0.001;
      const t = playheadRef.current.time;
      const w = computeTimelineWeights(t);

      // Update GLSL uniforms (zero GC)
      particleMat.uniforms.uTime.value = elapsed;
      particleMat.uniforms.uReconstruct.value = w.reconstruct;
      particleMat.uniforms.uDissolve.value = w.dissolve;
      particleMat.uniforms.uScanProgress.value = w.scanProgress;
      particleMat.uniforms.uRevealTitle.value = w.revealTitle;

      // Cross-fade high-res campus photograph plane
      photoMat.opacity = w.photoSharpness;
      photoMesh.scale.setScalar(1 + (1 - w.photoSharpness) * 0.025);

      // Smooth camera drift + parallax + final Scene 4 zoom into homepage
      const baseZ = camera.aspect < 1.25 ? 18.5 + (1.25 / Math.max(camera.aspect, 0.45)) * 4.7 : 18.5;
      const targetCamX = pointerX * (w.scene === 2 ? 0.6 : 1.1);
      const targetCamY = -pointerY * (w.scene === 2 ? 0.35 : 0.7);
      const zoomPull = w.exitZoom * 10.5;
      const targetCamZ = baseZ - w.reconstruct * 1.1 + w.dissolve * 1.4 - zoomPull;

      camera.position.x += (targetCamX - camera.position.x) * 0.06;
      camera.position.y += (targetCamY - camera.position.y) * 0.06;
      camera.position.z += (targetCamZ - camera.position.z) * 0.08;
      camera.lookAt(0, 0, 0);

      // Update DOM overlays directly (never setState at 60Hz)
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${w.overall})`;
      }
      if (bloomOverlayRef.current) {
        bloomOverlayRef.current.style.opacity = String(w.revealBloom);
        bloomOverlayRef.current.style.transform = `scale(${0.75 + w.revealBloom * 0.65})`;
      }
      if (titleOverlayRef.current) {
        titleOverlayRef.current.style.opacity = String(w.revealTitle * (1 - w.exitZoom * 0.95));
        titleOverlayRef.current.style.transform = `scale(${0.92 + w.revealTitle * 0.08 + w.exitZoom * 0.28})`;
      }
      if (scanFrameRef.current) {
        scanFrameRef.current.style.opacity = String(w.photoSharpness * 0.92);
      }
      if (photoLabelRef.current) {
        photoLabelRef.current.style.opacity = String(w.photoSharpness);
      }
      if (rootOverlayRef.current) {
        rootOverlayRef.current.style.opacity = String(1 - w.exitZoom * 0.98);
      }

      // Notify audio cue & scene state only on discrete transitions
      if (w.scene !== lastSceneUiRef.current) {
        lastSceneUiRef.current = w.scene;
        setActiveScene(w.scene);
        audioRef.current?.triggerSceneCue(w.scene);
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      tl.kill();
      audioRef.current?.dispose();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      geometry.dispose();
      particleMat.dispose();
      photoGeo.dispose();
      photoMat.dispose();
      photoTexRef.current?.dispose();
      atlasTexture.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleJumpScene = (sceneId: Exclude<IntroSceneId, 5>) => {
    const start = getSceneStartTime(sceneId);
    playheadRef.current.time = start;
    lastSceneUiRef.current = sceneId;
    setActiveScene(sceneId);
    audioRef.current?.triggerSceneCue(sceneId);
    if (timelineRef.current) {
      timelineRef.current.seek(start, false);
      timelineRef.current.play();
    }
  };

  const handleReplay = () => {
    handleJumpScene(1);
  };

  const handleToggleSound = () => {
    const engine = audioRef.current;
    if (!engine) return;
    if (engine.isEnabled()) {
      engine.disable();
      setSoundOn(false);
    } else {
      const ok = engine.enable();
      setSoundOn(ok);
      if (ok) engine.triggerSceneCue(activeScene);
    }
  };

  const handleSkip = () => {
    timelineRef.current?.kill();
    audioRef.current?.disable();
    onComplete();
  };

  const currentSceneSpec =
    INTRO_SCENES.find((s) => s.id === activeScene) || INTRO_SCENES[0];

  return (
    <div
      ref={rootOverlayRef}
      data-intro-scene={activeScene}
      className="fixed inset-0 z-50 bg-black text-white overflow-hidden select-none"
      role="region"
      aria-label="Vivekanand College 3D Holographic Introduction"
    >
      {/* Dedicated isolated WebGL canvas mount (no React children inside) */}
      <div
        ref={canvasMountRef}
        data-testid="intro-webgl-canvas"
        className="absolute inset-0 w-full h-full"
      />

      {/* Fallback when WebGL is unavailable */}
      {hasWebglError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black px-6 text-center">
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-white">
            Vivekanand College
          </h1>
          <p className="mt-3 text-sm font-mono tracking-[0.22em] text-[#BAE6FD]">
            CHHATRAPATI SAMBHAJINAGAR
          </p>
          <button
            type="button"
            onClick={handleSkip}
            className="mt-8 px-6 py-2.5 text-sm font-medium bg-[#2563EB] text-white rounded-md hover:bg-[#1D4ED8] transition-colors"
          >
            Enter Website
          </button>
        </div>
      )}

      {/* Scene 2 Holographic Optical Registration Frame */}
      <div
        ref={scanFrameRef}
        style={{ opacity: 0 }}
        className="pointer-events-none fixed inset-0 flex items-center justify-center px-6"
        aria-hidden="true"
      >
        <div className="relative w-full max-w-[min(64vw,920px)] aspect-video">
          <div className="absolute -top-2 -left-2 w-7 h-7 border-t-2 border-l-2 border-[#BAE6FD]/90" />
          <div className="absolute -top-2 -right-2 w-7 h-7 border-t-2 border-r-2 border-[#BAE6FD]/90" />
          <div className="absolute -bottom-2 -left-2 w-7 h-7 border-b-2 border-l-2 border-[#BAE6FD]/90" />
          <div className="absolute -bottom-2 -right-2 w-7 h-7 border-b-2 border-r-2 border-[#BAE6FD]/90" />
        </div>
      </div>

      {/* Scene 2 Quiet Caption below hologram */}
      <div
        ref={photoLabelRef}
        style={{ opacity: 0 }}
        className="pointer-events-none fixed bottom-24 inset-x-0 flex justify-center px-6"
      >
        <p className="font-mono text-xs tracking-[0.18em] text-[#BAE6FD]/90 text-center">
          {campusPhotoUrl
            ? 'ACTUAL CAMPUS PHOTOGRAPH · VIVEKANAND COLLEGE, SAMARTH NAGAR'
            : 'PLACEHOLDER HOLOGRAM · UPLOAD ACTUAL AERIAL PHOTO TO RECONSTRUCT'}
        </p>
      </div>

      {/* Scene 4 Central Futuristic Light Bloom */}
      <div
        ref={bloomOverlayRef}
        style={{ opacity: 0 }}
        className="pointer-events-none fixed inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          className="w-[560px] h-[560px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(56,189,248,0.28) 26%, rgba(37,99,235,0.12) 52%, transparent 72%)',
          }}
        />
      </div>

      {/* Scene 4 College Reveal Typography */}
      <div
        ref={titleOverlayRef}
        style={{ opacity: 0 }}
        className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <p className="font-mono text-xs sm:text-sm tracking-[0.28em] text-[#BAE6FD] mb-4">
          ESTABLISHED 1971 · SAMARTH NAGAR
        </p>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[0.04em] text-white leading-[1.06] text-balance drop-shadow-[0_0_32px_rgba(56,189,248,0.45)]">
          VIVEKANAND COLLEGE
        </h1>
        <p className="font-display mt-3 text-base sm:text-2xl font-medium tracking-[0.22em] text-[#BAE6FD]">
          CHHATRAPATI SAMBHAJINAGAR
        </p>
        <div className="mt-7 h-px w-40 bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent" />
      </div>

      {/* Minimal Top Edge Bar (no backdrop-blur over WebGL) */}
      <div className="fixed top-5 inset-x-0 px-5 sm:px-8 flex items-center justify-between gap-4 pointer-events-none">
        <div className="text-xs font-mono tracking-[0.16em] text-[#BAE6FD]/85 whitespace-nowrap">
          0{currentSceneSpec.id}. {currentSceneSpec.label}
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onUploadPhoto(file);
                handleJumpScene(2);
              }
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="webgl-hud-surface inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium text-[#E2EFFF] hover:border-[#38BDF8]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span className="hidden sm:inline">Upload Campus Photo</span>
            <span className="sm:hidden">Upload</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Mute ambient sound' : 'Enable ambient sound'}
            className="webgl-hud-surface inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#E2EFFF] hover:border-[#38BDF8]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5 text-[#38BDF8]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#9FB0C8]" />
            )}
            <span className="hidden sm:inline">{soundOn ? 'Sound On' : 'Sound Off'}</span>
          </button>
        </div>
      </div>

      {/* Unified Compact Bottom Dock (zero occlusion over center viewport) */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 w-[min(94vw,760px)] webgl-hud-surface rounded-lg overflow-hidden">
        <div className="h-[2px] w-full bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-white"
          />
        </div>
        <div className="px-3 py-2 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Intro scenes">
            {INTRO_SCENES.map((scene) => {
              const isActive = activeScene === scene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleJumpScene(scene.id as Exclude<IntroSceneId, 5>)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2563EB]/90 text-white'
                      : 'text-[#9FB0C8] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {scene.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 pl-2 border-l border-white/10">
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay intro animation"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Replay</span>
            </button>
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white text-[#03060D] hover:bg-[#BAE6FD] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Skip to Website</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
