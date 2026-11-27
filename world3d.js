/* ==========================================================================
   THE LAST BORING SLIDE — Core Three.js Cinema Renderer, Bloom & Camera Rail
   ========================================================================== */

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { CinemaPostShader } from './shaders.js?v=lbs3';
import { WORLD_POSES, buildAllWorlds } from './scenes3d.js?v=lbs3';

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
  scene.background = new THREE.Color(0x020306);
  scene.fog = new THREE.FogExp2(0x020306, 0.0072);

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 480);
  camera.position.set(...WORLD_POSES[0].cam);

  scene.add(new THREE.AmbientLight(0x3a4866, 1.5));
  const dirLight = new THREE.DirectionalLight(0xfff4e0, 1.8);
  dirLight.position.set(16, 26, 22);
  scene.add(dirLight);

  // EffectComposer: Render -> UnrealBloom -> Optical Chromatic Warp + Shockwave Ripple
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    1.18, 0.58, 0.22
  );
  composer.addPass(bloomPass);

  const postPass = new ShaderPass(CinemaPostShader);
  composer.addPass(postPass);

  // 4,800 Deep-Space Corridor Stars spanning Z = +60 to Z = -1520
  const starCount = 4800;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const cBlue = new THREE.Color(0x88dcff), cWarm = new THREE.Color(0xffd2a6), cWhite = new THREE.Color(0xffffff);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 290;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 180;
    starPos[i * 3 + 2] = 60 - Math.random() * 1580;
    const pick = Math.random();
    const c = pick < 0.3 ? cBlue : pick < 0.55 ? cWarm : cWhite;
    starCol[i * 3] = c.r; starCol[i * 3 + 1] = c.g; starCol[i * 3 + 2] = c.b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.36, vertexColors: true, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  scene.add(new THREE.Points(starGeo, starMat));

  const worlds = buildAllWorlds(scene);

  let activeIdx = 0;
  const targetCam = new THREE.Vector3(...WORLD_POSES[0].cam);
  const targetLook = new THREE.Vector3(...WORLD_POSES[0].look);
  const currentLook = new THREE.Vector3(...WORLD_POSES[0].look);
  let targetBloom = WORLD_POSES[0].bloom;
  let warpEnergy = 0;
  let shockEnergy = 0;
  let shakeEnergy = 0;
  let beatYaw = 0;
  let beatZoom = 0;

  // Interactive 360° Free Orbit + Gentle Mouse Parallax
  let mouseX = 0, mouseY = 0;
  let isDragging = false, prevX = 0, prevY = 0;
  let orbitYaw = 0, orbitPitch = 0, targetYaw = 0, targetPitch = 0;

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true; prevX = e.clientX; prevY = e.clientY;
  });
  window.addEventListener('pointerup', () => { isDragging = false; });
  window.addEventListener('pointermove', (e) => {
    mouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    mouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    if (isDragging) {
      targetYaw -= (e.clientX - prevX) * 0.0055;
      targetPitch = Math.max(-0.85, Math.min(0.85, targetPitch + (e.clientY - prevY) * 0.0045));
      prevX = e.clientX; prevY = e.clientY;
    }
  });

  window.addEventListener('resize', () => {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  });

  function flyToWorld(idx, instant = false) {
    activeIdx = idx;
    const pose = WORLD_POSES[idx];
    targetCam.set(...pose.cam);
    targetLook.set(...pose.look);
    targetBloom = pose.bloom;
    targetYaw = 0; targetPitch = 0;
    beatYaw = 0; beatZoom = 0;
    if (instant) {
      camera.position.copy(targetCam);
      currentLook.copy(targetLook);
      warpEnergy = 0;
    } else {
      warpEnergy = 1.0;
    }
  }

  function setBeatCamera(yawDelta = 0, zoomDelta = 0, bloomBoost = 0) {
    beatYaw = yawDelta;
    beatZoom = zoomDelta;
    targetBloom = WORLD_POSES[activeIdx].bloom + bloomBoost;
  }

  function triggerShake(intensity = 0.75) {
    shakeEnergy = Math.max(shakeEnergy, intensity);
  }

  function triggerShockwave(strength = 1.0) {
    shockEnergy = Math.max(shockEnergy, strength);
  }

  function resetOrbit() { targetYaw = 0; targetPitch = 0; }

  let lastT = performance.now();
  let elapsed = 0;
  const offsetVec = new THREE.Vector3();
  const desiredPos = new THREE.Vector3();

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.max(0, Math.min(0.05, (now - lastT) / 1000));
    lastT = now;
    elapsed += dt;

    for (let i = 0; i < worlds.length; i++) {
      if (Math.abs(i - activeIdx) <= 1) {
        worlds[i].update(dt, elapsed);
      }
    }

    orbitYaw += (targetYaw - orbitYaw) * Math.min(1, dt * 6.5);
    orbitPitch += (targetPitch - orbitPitch) * Math.min(1, dt * 6.5);

    offsetVec.copy(targetCam).sub(targetLook);
    const baseR = offsetVec.length();
    const radius = Math.max(8, baseR + beatZoom);
    const baseAz = Math.atan2(offsetVec.x, offsetVec.z);
    const baseEl = Math.asin(Math.max(-0.98, Math.min(0.98, offsetVec.y / Math.max(0.001, baseR))));

    const idleDrift = activeIdx === 0 ? 0 : Math.sin(elapsed * 0.25) * 0.045;
    const az = baseAz + orbitYaw + beatYaw + idleDrift + mouseX * 0.055;
    const el = Math.max(-1.1, Math.min(1.1, baseEl + orbitPitch - mouseY * 0.038));

    desiredPos.set(
      targetLook.x + radius * Math.cos(el) * Math.sin(az),
      targetLook.y + radius * Math.sin(el),
      targetLook.z + radius * Math.cos(el) * Math.cos(az)
    );

    const flyEase = 1 - Math.exp(-3.4 * dt);
    camera.position.lerp(desiredPos, flyEase);
    currentLook.lerp(targetLook, 1 - Math.exp(-4.2 * dt));

    if (shakeEnergy > 0.002) {
      camera.position.x += (Math.random() - 0.5) * shakeEnergy * 1.1;
      camera.position.y += (Math.random() - 0.5) * shakeEnergy * 1.1;
      shakeEnergy *= Math.exp(-3.2 * dt);
    }

    camera.lookAt(currentLook);

    const dist = camera.position.distanceTo(desiredPos);
    warpEnergy = Math.max(Math.min(1, dist / 52), warpEnergy * Math.exp(-2.8 * dt));
    shockEnergy *= Math.exp(-2.1 * dt);

    const targetFov = 46 + warpEnergy * 22 + shockEnergy * 10;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 7);
      camera.updateProjectionMatrix();
    }

    bloomPass.strength += (targetBloom + warpEnergy * 0.45 + shockEnergy * 0.9 - bloomPass.strength) * Math.min(1, dt * 4.5);
    postPass.uniforms.uWarp.value = warpEnergy;
    postPass.uniforms.uShock.value = shockEnergy;
    postPass.uniforms.uTime.value = elapsed;
    starMat.size = 0.36 + warpEnergy * 0.65;

    composer.render();
  }

  requestAnimationFrame(animate);

  return {
    flyToWorld,
    setBeatCamera,
    triggerShake,
    triggerShockwave,
    resetOrbit,
    getWorld: (idx) => worlds[idx]
  };
}
