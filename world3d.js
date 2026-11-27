/* ==========================================================================
   THE VERTICAL WALL 3D — Core Three.js Engine, Post-Processing & Camera Rail
   Real-time WebGLRenderer + UnrealBloom + Chromatic Warp + 360° Free Orbit
   ========================================================================== */

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { CinematicWarpShader } from './shaders.js';
import { CHAPTER_POSES, buildAllChapters } from './scenes3d.js';

export function createWorld3D(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030408);
  scene.fog = new THREE.FogExp2(0x030408, 0.0085);

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 420);
  camera.position.set(...CHAPTER_POSES[0].cam);

  // Subtle global cinematic lighting
  scene.add(new THREE.AmbientLight(0x3a4866, 1.4));
  const dirLight = new THREE.DirectionalLight(0xfff2dd, 1.8);
  dirLight.position.set(15, 25, 20);
  scene.add(dirLight);

  // Post-Processing Pipeline: Render -> UnrealBloom -> Cinematic Chromatic Warp
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    1.05,  // strength
    0.58,  // radius
    0.22   // threshold
  );
  composer.addPass(bloomPass);

  const warpPass = new ShaderPass(CinematicWarpShader);
  composer.addPass(warpPass);

  // Deep-Space Corridor Starfield (4,200 stars spanning the entire Z=0 to Z=-1250 flight path)
  const starCount = 4200;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const cBlue = new THREE.Color(0x88d8ff);
  const cWarm = new THREE.Color(0xffd2a6);
  const cWhite = new THREE.Color(0xffffff);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 260;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 160;
    starPos[i * 3 + 2] = 60 - Math.random() * 1340;
    const pick = Math.random();
    const c = pick < 0.3 ? cBlue : pick < 0.55 ? cWarm : cWhite;
    starCol[i * 3] = c.r; starCol[i * 3 + 1] = c.g; starCol[i * 3 + 2] = c.b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.38,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const starfield = new THREE.Points(starGeo, starMat);
  scene.add(starfield);

  // Build all 12 3D Chapter Sculptures
  const chapters = buildAllChapters(scene);

  // Camera Choreography State
  let activeIdx = 0;
  const targetCam = new THREE.Vector3(...CHAPTER_POSES[0].cam);
  const targetLook = new THREE.Vector3(...CHAPTER_POSES[0].look);
  const currentLook = new THREE.Vector3(...CHAPTER_POSES[0].look);
  let targetBloom = CHAPTER_POSES[0].bloom;
  let warpEnergy = 0;
  let shakeEnergy = 0;
  let beatYawOffset = 0;
  let beatZoomOffset = 0;

  // Interactive 360° Drag-Orbit + Subtle Mouse Parallax
  let mouseX = 0, mouseY = 0;
  let isDragging = false;
  let prevDragX = 0, prevDragY = 0;
  let orbitYaw = 0, orbitPitch = 0;
  let targetYaw = 0, targetPitch = 0;

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevDragX = e.clientX;
    prevDragY = e.clientY;
  });
  window.addEventListener('pointerup', () => { isDragging = false; });
  window.addEventListener('pointermove', (e) => {
    mouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    mouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    if (isDragging) {
      const dx = e.clientX - prevDragX;
      const dy = e.clientY - prevDragY;
      prevDragX = e.clientX;
      prevDragY = e.clientY;
      targetYaw -= dx * 0.0055;
      targetPitch = Math.max(-0.85, Math.min(0.85, targetPitch + dy * 0.0045));
    }
  });

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  });

  function flyToChapter(idx) {
    activeIdx = idx;
    const pose = CHAPTER_POSES[idx];
    targetCam.set(...pose.cam);
    targetLook.set(...pose.look);
    targetBloom = pose.bloom;
    // Reset custom user orbit & beat offsets smoothly on chapter jump & trigger hyperspace warp surge
    targetYaw = 0;
    targetPitch = 0;
    beatYawOffset = 0;
    beatZoomOffset = 0;
    warpEnergy = 1.0;
  }

  // Smooth dramatic camera push/orbit for mid-chapter Keynote beats!
  function setBeatCamera(yawDelta = 0, zoomDelta = 0, bloomBoost = 0) {
    beatYawOffset = yawDelta;
    beatZoomOffset = zoomDelta;
    targetBloom = CHAPTER_POSES[activeIdx].bloom + bloomBoost;
  }

  function triggerShake(intensity = 0.6) {
    shakeEnergy = Math.max(shakeEnergy, intensity);
  }

  function resetOrbit() {
    targetYaw = 0;
    targetPitch = 0;
  }

  // Main 60fps Animation Loop
  let lastT = performance.now();
  let elapsed = 0;
  const offsetVec = new THREE.Vector3();
  const desiredPos = new THREE.Vector3();

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    elapsed += dt;

    // Update active chapter & immediate neighbors (for seamless fly-ins!)
    for (let i = 0; i < chapters.length; i++) {
      if (Math.abs(i - activeIdx) <= 1) {
        chapters[i].update(dt, elapsed);
      }
    }

    // Damped Orbit + Mouse Parallax around the active chapter's focal point
    orbitYaw += (targetYaw - orbitYaw) * Math.min(1, dt * 6.5);
    orbitPitch += (targetPitch - orbitPitch) * Math.min(1, dt * 6.5);

    offsetVec.copy(targetCam).sub(targetLook);
    const radius = Math.max(8, offsetVec.length() + beatZoomOffset);
    const baseAzimuth = Math.atan2(offsetVec.x, offsetVec.z);
    const baseElevation = Math.asin(Math.max(-0.98, Math.min(0.98, offsetVec.y / Math.max(0.001, offsetVec.length()))));

    // Gentle living IMAX cinema camera drift + user orbit + beat angle
    const idleDrift = Math.sin(elapsed * 0.24) * 0.045;
    const az = baseAzimuth + orbitYaw + beatYawOffset + idleDrift + mouseX * 0.06;
    const el = Math.max(-1.1, Math.min(1.1, baseElevation + orbitPitch - mouseY * 0.04));

    desiredPos.set(
      targetLook.x + radius * Math.cos(el) * Math.sin(az),
      targetLook.y + radius * Math.sin(el),
      targetLook.z + radius * Math.cos(el) * Math.cos(az)
    );

    // Smooth cinematic camera flight interpolation
    const flyEase = 1 - Math.exp(-3.4 * dt);
    camera.position.lerp(desiredPos, flyEase);
    currentLook.lerp(targetLook, 1 - Math.exp(-4.2 * dt));

    // Camera Shake (e.g., on Recursion Ignition)
    if (shakeEnergy > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shakeEnergy * 0.9;
      camera.position.y += (Math.random() - 0.5) * shakeEnergy * 0.9;
      shakeEnergy *= Math.exp(-3.2 * dt);
    }

    camera.lookAt(currentLook);

    // Dynamic Warp FOV kick + Chromatic Aberration during inter-chapter flight
    const distToGoal = camera.position.distanceTo(desiredPos);
    const flightWarp = Math.min(1.0, distToGoal / 45);
    warpEnergy = Math.max(flightWarp, warpEnergy * Math.exp(-2.8 * dt));

    const targetFov = 46 + warpEnergy * 20;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 7);
      camera.updateProjectionMatrix();
    }

    // Dynamic Bloom breathing & transition boost
    bloomPass.strength += (targetBloom + warpEnergy * 0.45 - bloomPass.strength) * Math.min(1, dt * 4);
    warpPass.uniforms.uWarp.value = warpEnergy;
    warpPass.uniforms.uTime.value = elapsed;

    // Subtle hyperspace starfield stretch feel via point size boost on warp
    starMat.size = 0.36 + warpEnergy * 0.55;

    composer.render();
  }

  requestAnimationFrame(animate);

  return {
    flyToChapter,
    setBeatCamera,
    triggerShake,
    resetOrbit,
    getChapter: (idx) => chapters[idx]
  };
}
