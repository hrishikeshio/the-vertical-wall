/* ==========================================================================
   THE VERTICAL WALL 3D — 12 Monumental Interactive 3D WebGL Sculptures
   Positioned along a continuous cosmic flight corridor in 3D space
   ========================================================================== */

import * as THREE from 'three';
import {
  AccretionDiskShader,
  PlasmaStarShader,
  AdversarialCoreShader,
  LightWallShader
} from './shaders.js';

// Spatial coordinates of all 12 3D monuments & their choreographed camera poses
// Each monument sits slightly right-of-center from its camera so the left HUD never obscures the hero 3D art.
export const CHAPTER_POSES = [
  { anchor: [0, 0, 0],          cam: [-8.5, 4.4, 28],     look: [-3.2, 0.2, 0],    bloom: 1.05 }, // 01 Singularity (hero right)
  { anchor: [48, 14, -105],     cam: [39.0, 21.5, -80],   look: [44.0, 16.5, -105],bloom: 0.90 }, // 02 Anchor Bias
  { anchor: [-52, -10, -210],   cam: [-61.0, 2.5, -182],  look: [-54.5, -7.5, -210],bloom: 0.95 }, // 03 Hardware Engine
  { anchor: [46, -20, -315],    cam: [37.0, -15.0, -287], look: [43.5, -20.0, -315],bloom: 1.15 }, // 04 Ignition Tokamak
  { anchor: [-46, 24, -420],    cam: [-54.5, 27.5, -392], look: [-48.0, 24.0, -420],bloom: 1.05 }, // 05 Time Dilation
  { anchor: [50, 12, -525],     cam: [42.0, 15.5, -497],  look: [47.0, 12.0, -525],bloom: 1.00 }, // 06 Copy-Paste Hive
  { anchor: [-48, -16, -630],   cam: [-56.0, -8.5, -601], look: [-52.0, -16.5, -630],bloom: 0.95 }, // 07 Bits to Atoms
  { anchor: [42, 26, -735],     cam: [34.5, 31.0, -708],  look: [39.5, 26.0, -735],bloom: 1.02 }, // 08 Science Orrery
  { anchor: [-50, 10, -840],    cam: [-59.0, 19.5, -812], look: [-52.0, 12.0, -840],bloom: 0.92 }, // 09 Economy Phase
  { anchor: [46, -18, -945],    cam: [38.5, -13.5, -919], look: [43.5, -18.0, -945],bloom: 1.15 }, // 10 Control Horizon
  { anchor: [-40, 18, -1050],   cam: [-50.5, 23.5, -1016],look: [-44.0, 18.0, -1050],bloom: 1.22 }, // 11 Dyson Swarm
  { anchor: [0, 0, -1180],      cam: [0, 4.2, -1148],     look: [0, 5.2, -1180],   bloom: 1.12 }  // 12 Finale Horizon
];

export function buildAllChapters(scene) {
  const controllers = [];
  const dummy = new THREE.Object3D();

  // Helper to attach each chapter at its spatial anchor
  function makeGroup(idx) {
    const g = new THREE.Group();
    const [x, y, z] = CHAPTER_POSES[idx].anchor;
    g.position.set(x, y, z);
    scene.add(g);
    return g;
  }

  /* ========================================================================
     CHAPTER 01 — EVENT HORIZON SINGULARITY & VERTICAL LIGHT WALL
     ======================================================================== */
  {
    const g = makeGroup(0);

    // Pitch-black Event Horizon Sphere
    const bhGeo = new THREE.SphereGeometry(3.05, 48, 48);
    const bhMat = new THREE.MeshBasicMaterial({ color: 0x010103 });
    g.add(new THREE.Mesh(bhGeo, bhMat));

    // Photon ring rim halo
    const rimGeo = new THREE.TorusGeometry(3.22, 0.08, 24, 120);
    const rimMat = new THREE.MeshBasicMaterial({ color: 0xffd088 });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    g.add(rim);

    // Swirling GLSL Accretion Disk
    const diskUniforms = { uTime: { value: 0 } };
    const diskGeo = new THREE.RingGeometry(3.1, 14.5, 128, 12);
    const diskMat = new THREE.ShaderMaterial({
      uniforms: diskUniforms,
      vertexShader: AccretionDiskShader.vertexShader,
      fragmentShader: AccretionDiskShader.fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const disk = new THREE.Mesh(diskGeo, diskMat);
    disk.rotation.x = Math.PI * 0.43;
    disk.rotation.y = -0.18;
    g.add(disk);

    // Vertical Gravitational Lensing Halo (Interstellar Gargantua style)
    const warpRing = new THREE.Mesh(
      new THREE.RingGeometry(3.15, 7.8, 96, 4),
      diskMat
    );
    warpRing.rotation.y = 0.25;
    g.add(warpRing);

    // Towering Volumetric Vertical Light-Wall Blade
    const wallUniforms = {
      uTime: { value: 0 },
      uColorTop: { value: new THREE.Color(0x38e8ff) },
      uColorBot: { value: new THREE.Color(0xff4d1a) }
    };
    const wallGeo = new THREE.PlaneGeometry(5.5, 46);
    const wallMat = new THREE.ShaderMaterial({
      uniforms: wallUniforms,
      vertexShader: LightWallShader.vertexShader,
      fragmentShader: LightWallShader.fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const wall1 = new THREE.Mesh(wallGeo, wallMat);
    const wall2 = new THREE.Mesh(wallGeo, wallMat);
    wall2.rotation.y = Math.PI / 2;
    g.add(wall1, wall2);

    // 1,800 orbiting relativistic dust particles
    const count = 1800;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const meta = [];
    const c1 = new THREE.Color(0x38e8ff);
    const c2 = new THREE.Color(0xff6b2b);
    for (let i = 0; i < count; i++) {
      const r = 4.2 + Math.pow(Math.random(), 1.4) * 14.5;
      const a = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * (1.8 / (0.4 + r * 0.12));
      meta.push({ r, a, y, sp: 0.15 + 1.8 / r });
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(a) * r;
      const c = r > 10 ? c1 : c2;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.14, vertexColors: true, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const dust = new THREE.Points(pGeo, pMat);
    dust.rotation.z = -0.18;
    dust.rotation.x = 0.12;
    g.add(dust);

    controllers.push({
      update(dt, t) {
        diskUniforms.uTime.value = t;
        wallUniforms.uTime.value = t;
        rim.rotation.z = t * 0.4;
        const arr = pGeo.attributes.position.array;
        for (let i = 0; i < count; i++) {
          const m = meta[i];
          m.a += m.sp * dt;
          arr[i * 3] = Math.cos(m.a) * m.r;
          arr[i * 3 + 2] = Math.sin(m.a) * m.r;
        }
        pGeo.attributes.position.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     CHAPTER 02 — ANCHOR BIAS: MORPHING 3D SPACE-TIME VERTICAL WALL
     ======================================================================== */
  {
    const g = makeGroup(1);
    let targetExp = 1.0;
    let blend = 1.0;

    // 3D Deformable Coordinate Plane Mesh (24x24 grid)
    const segsX = 48, segsZ = 18;
    const planeGeo = new THREE.PlaneGeometry(24, 12, segsX, segsZ);
    planeGeo.rotateX(-Math.PI / 2);
    const basePos = planeGeo.attributes.position.array.slice();
    const planeMat = new THREE.MeshBasicMaterial({
      color: 0xff4d1a,
      wireframe: true,
      transparent: true,
      opacity: 0.48
    });
    const surface = new THREE.Mesh(planeGeo, planeMat);
    surface.position.set(1.5, -4.5, 0);
    g.add(surface);

    // 60 Glowing Vertical Extruded Capability Pillars morphing Linear <-> Super-Exponential
    const N = 46;
    const barGeo = new THREE.BoxGeometry(0.36, 1, 2.4);
    barGeo.translate(0, 0.5, 0);
    const barMat = new THREE.MeshStandardMaterial({
      color: 0xff4d1a,
      emissive: 0xff3b10,
      emissiveIntensity: 1.35,
      metalness: 0.6,
      roughness: 0.25
    });
    const bars = new THREE.InstancedMesh(barGeo, barMat, N);
    bars.position.set(1.5, -4.5, 0);
    g.add(bars);

    // Reference Dashed Linear Ramp (Ghost Cyan)
    const linPts = [new THREE.Vector3(-10.5, -4.2, 2.2), new THREE.Vector3(12.5, 2.6, 2.2)];
    const linGeo = new THREE.BufferGeometry().setFromPoints(linPts);
    const linLine = new THREE.Line(
      linGeo,
      new THREE.LineBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.85 })
    );
    g.add(linLine);

    // Floating Milestone Beacons
    const beaconGeo = new THREE.OctahedronGeometry(0.42, 0);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0x38e8ff });
    const beacons = [0.15, 0.42, 0.66, 0.85].map((u) => {
      const m = new THREE.Mesh(beaconGeo, beaconMat);
      m.userData.u = u;
      g.add(m);
      return m;
    });

    const pLight = new THREE.PointLight(0xff5522, 40, 45);
    pLight.position.set(8, 8, 6);
    g.add(pLight);

    const colBar = new THREE.Color();
    controllers.push({
      setMode(isExp) { targetExp = isExp ? 1.0 : 0.0; },
      update(dt, t) {
        blend += (targetExp - blend) * Math.min(1, dt * 4.5);

        // Morph wireframe floor upward into the vertical wall
        const arr = planeGeo.attributes.position.array;
        for (let i = 0; i < arr.length; i += 3) {
          const x = basePos[i];
          const u = (x + 12) / 24; // 0..1
          const hLin = u * 6.5;
          const dist = Math.max(0.06, 1.04 - u);
          const hExp = Math.min(20.0, 0.14 / Math.pow(dist, 2.1));
          const wave = Math.sin(u * 10 - t * 2.0) * 0.12;
          arr[i + 1] = hLin * (1 - blend) + hExp * blend + wave;
        }
        planeGeo.attributes.position.needsUpdate = true;

        // Update 46 instanced monolith bars
        for (let i = 0; i < N; i++) {
          const u = i / (N - 1);
          const x = -11.2 + u * 22.4;
          const hLin = 0.25 + u * 6.5;
          const dist = Math.max(0.055, 1.035 - u);
          const hExp = Math.min(22.0, 0.13 / Math.pow(dist, 2.15));
          const h = hLin * (1 - blend) + hExp * blend;
          dummy.position.set(x, 0, 0);
          dummy.scale.set(1, Math.max(0.15, h), 1);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          bars.setMatrixAt(i, dummy.matrix);

          // Gradient color from cool slate -> molten orange -> white-hot peak
          if (blend < 0.4) {
            colBar.setHSL(0.53, 0.85, 0.45 + u * 0.2);
          } else {
            colBar.setHSL(0.03 + Math.min(0.1, h * 0.005), 0.95, 0.42 + Math.min(0.5, h * 0.025));
          }
          bars.setColorAt(i, colBar);
        }
        bars.instanceMatrix.needsUpdate = true;
        if (bars.instanceColor) bars.instanceColor.needsUpdate = true;

        // Float milestone diamonds
        beacons.forEach((b, idx) => {
          const u = b.userData.u;
          const x = 1.5 - 11.2 + u * 22.4;
          const hLin = 0.25 + u * 6.5;
          const dist = Math.max(0.055, 1.035 - u);
          const hExp = Math.min(18.0, 0.13 / Math.pow(dist, 2.15));
          const h = hLin * (1 - blend) + hExp * blend;
          b.position.set(x, -4.5 + h + 1.1 + Math.sin(t * 2.5 + idx) * 0.25, 2.2);
          b.rotation.y = t * 1.6 + idx;
        });
      }
    });
  }

  /* ========================================================================
     CHAPTER 03 — THE HARDWARE ENGINE: 400 OBISIDIAN COMPUTE MONOLITHS + ORBITAL RING
     ======================================================================== */
  {
    const g = makeGroup(2);
    let year = 2026;
    let smoothYear = 2026;

    // 20x20 Grid of 400 Obsidian Compute Towers
    const gridN = 20;
    const total = gridN * gridN;
    const towerGeo = new THREE.BoxGeometry(0.62, 1, 0.62);
    towerGeo.translate(0, 0.5, 0);
    const towerMat = new THREE.MeshStandardMaterial({
      color: 0x111520,
      emissive: 0x1b4f72,
      emissiveIntensity: 0.75,
      metalness: 0.88,
      roughness: 0.2
    });
    const towers = new THREE.InstancedMesh(towerGeo, towerMat, total);
    towers.position.set(2.5, -6.5, 0);
    g.add(towers);

    // Precompute radial distance & seed per tower
    const seeds = [];
    for (let ix = 0; ix < gridN; ix++) {
      for (let iz = 0; iz < gridN; iz++) {
        const rx = (ix - (gridN - 1) / 2) * 0.96;
        const rz = (iz - (gridN - 1) / 2) * 0.96;
        const d = Math.hypot(rx, rz);
        seeds.push({ rx, rz, d, rnd: 0.55 + Math.random() * 0.9 });
      }
    }

    // Glowing Orbital Solar Compute Rings overhead (deploy as year approaches 2030-2036)
    const orbitalGroup = new THREE.Group();
    orbitalGroup.position.set(2.5, 4.8, 0);
    g.add(orbitalGroup);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(9.5, 0.14, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0xffb020 })
    );
    ring1.rotation.x = Math.PI * 0.48;
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(12.2, 0.08, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0x38e8ff })
    );
    ring2.rotation.x = Math.PI * 0.44;
    ring2.rotation.y = 0.22;
    orbitalGroup.add(ring1, ring2);

    // Instanced orbital solar collector satellites around ring1
    const satCount = 72;
    const satGeo = new THREE.BoxGeometry(0.45, 0.06, 0.9);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xffb020, emissive: 0xff6a1a, emissiveIntensity: 1.1, metalness: 0.9, roughness: 0.15
    });
    const sats = new THREE.InstancedMesh(satGeo, satMat, satCount);
    orbitalGroup.add(sats);

    const l1 = new THREE.PointLight(0x38e8ff, 50, 40);
    l1.position.set(2.5, 8, 6);
    const l2 = new THREE.PointLight(0xff4d1a, 50, 40);
    l2.position.set(10, 2, -6);
    g.add(l1, l2);

    const cTower = new THREE.Color();
    controllers.push({
      setYear(yr) { year = yr; },
      update(dt, t) {
        smoothYear += (year - smoothYear) * Math.min(1, dt * 6);
        const u = (smoothYear - 2020) / 16; // 0..1

        // Grow compute towers dynamically with year
        for (let i = 0; i < total; i++) {
          const s = seeds[i];
          const centerBias = Math.max(0.15, 1.35 - s.d * 0.1);
          const pulse = 0.92 + 0.08 * Math.sin(t * 2.4 - s.d * 0.7);
          const h = (0.35 + Math.pow(u, 1.55) * 10.8) * centerBias * s.rnd * pulse;

          dummy.position.set(s.rx, 0, s.rz);
          dummy.scale.set(1, h, 1);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          towers.setMatrixAt(i, dummy.matrix);

          // Shift from cool silicon blue -> gigawatt molten amber
          if (s.d < 3.5 + u * 6.5) {
            cTower.setHSL(0.55 - u * 0.48, 0.9, 0.35 + centerBias * 0.25);
          } else {
            cTower.setHSL(0.58, 0.4, 0.14);
          }
          towers.setColorAt(i, cTower);
        }
        towers.instanceMatrix.needsUpdate = true;
        if (towers.instanceColor) towers.instanceColor.needsUpdate = true;

        // Deploy orbital compute rings above 2025
        const orbScale = Math.max(0.01, Math.min(1.15, (u - 0.18) * 1.45));
        orbitalGroup.scale.setScalar(orbScale);
        orbitalGroup.rotation.y = t * (0.25 + u * 0.55);

        for (let i = 0; i < satCount; i++) {
          const a = (i / satCount) * Math.PI * 2;
          dummy.position.set(Math.cos(a) * 9.5, Math.sin(a * 3 + t) * 0.25, Math.sin(a) * 9.5);
          dummy.rotation.set(0, -a, 0.25);
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          sats.setMatrixAt(i, dummy.matrix);
        }
        sats.instanceMatrix.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     CHAPTER 04 — THE IGNITION: 3D RECURSIVE TOROIDAL TOKAMAK COLLIDER
     ======================================================================== */
  {
    const g = makeGroup(3);
    let r0 = 1.15;
    let smoothR0 = 1.15;

    // Blazing GLSL Plasma Singularity Core
    const coreUniforms = {
      uTime: { value: 0 },
      uAmp: { value: 0.28 },
      uColorA: { value: new THREE.Color(0x0b2c4d) },
      uColorB: { value: new THREE.Color(0x38e8ff) },
      uColorCore: { value: new THREE.Color(0xffffff) }
    };
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.3, 5),
      new THREE.ShaderMaterial({
        uniforms: coreUniforms,
        vertexShader: PlasmaStarShader.vertexShader,
        fragmentShader: PlasmaStarShader.fragmentShader
      })
    );
    core.position.x = 3.0;
    g.add(core);

    // 3 Nested Counter-Rotating Gyroscopic Containment Rings
    const gyroGroup = new THREE.Group();
    gyroGroup.position.x = 3.0;
    g.add(gyroGroup);

    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x1a202e, emissive: 0x38e8ff, emissiveIntensity: 0.9, metalness: 0.92, roughness: 0.15
    });
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x221b18, emissive: 0xff4d1a, emissiveIntensity: 1.15, metalness: 0.92, roughness: 0.18
    });

    const gyro1 = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.18, 20, 120), ringMat1);
    const gyro2 = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.14, 16, 120), ringMat2);
    const gyro3 = new THREE.Mesh(new THREE.TorusGeometry(8.8, 0.10, 16, 120), ringMat1);
    gyroGroup.add(gyro1, gyro2, gyro3);

    // 4 Glowing Orbital Research Chambers around the outer torus
    const chamberGroup = new THREE.Group();
    chamberGroup.position.x = 3.0;
    g.add(chamberGroup);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.68, 1),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x38e8ff : 0xffb020, wireframe: true })
      );
      orb.position.set(Math.cos(a) * 8.8, Math.sin(a) * 8.8, 0);
      chamberGroup.add(orb);
    }

    // 1,200 High-Velocity Plasma Accelerator Particles
    const pCount = 1200;
    const pArr = new Float32Array(pCount * 3);
    const pMeta = [];
    for (let i = 0; i < pCount; i++) {
      const th = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 2;
      const rMinor = 0.35 + Math.random() * 1.15;
      pMeta.push({ th, phi, rMinor, sp: 0.8 + Math.random() * 1.2 });
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xff944d, size: 0.16, transparent: true, opacity: 0.92,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const stream = new THREE.Points(pGeo, pMat);
    stream.position.x = 3.0;
    g.add(stream);

    const cCalmA = new THREE.Color(0x0b2c4d), cCalmB = new THREE.Color(0x38e8ff);
    const cHotA = new THREE.Color(0x881400),  cHotB = new THREE.Color(0xff5514);

    controllers.push({
      setGain(val) { r0 = val; },
      getGain() { return r0; },
      update(dt, t) {
        smoothR0 += (r0 - smoothR0) * Math.min(1, dt * 3.5);
        const heat = Math.max(0, Math.min(1, (smoothR0 - 0.8) / 1.45));
        const speed = 0.5 + Math.pow(smoothR0, 2.6);

        coreUniforms.uTime.value = t * (1 + heat * 2.5);
        coreUniforms.uAmp.value = 0.22 + heat * 0.52;
        coreUniforms.uColorA.value.lerpColors(cCalmA, cHotA, heat);
        coreUniforms.uColorB.value.lerpColors(cCalmB, cHotB, heat);
        core.scale.setScalar(0.88 + heat * 0.42 + Math.sin(t * 7) * 0.03 * heat);

        gyro1.rotation.x += dt * 0.55 * speed;
        gyro1.rotation.y += dt * 0.32 * speed;
        gyro2.rotation.y -= dt * 0.48 * speed;
        gyro2.rotation.z += dt * 0.26 * speed;
        gyro3.rotation.x -= dt * 0.22 * speed;
        gyro3.rotation.z -= dt * 0.42 * speed;
        chamberGroup.rotation.z += dt * 0.25 * speed;

        ringMat1.emissive.setHSL(0.53 - heat * 0.48, 0.95, 0.52);
        pMat.color.setHSL(0.54 - heat * 0.50, 1.0, 0.62);

        const pos = pGeo.attributes.position.array;
        const R = 7.2;
        for (let i = 0; i < pCount; i++) {
          const m = pMeta[i];
          m.th += dt * m.sp * speed * 0.85;
          m.phi += dt * 2.2 * speed;
          const rr = R + Math.cos(m.phi) * m.rMinor;
          pos[i * 3] = Math.cos(m.th) * rr;
          pos[i * 3 + 1] = Math.sin(m.th) * rr;
          pos[i * 3 + 2] = Math.sin(m.phi) * m.rMinor;
        }
        pGeo.attributes.position.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     CHAPTER 05 — TIME DILATION: BIOLOGICAL FILAMENT VS PHOTONIC WARP TUNNEL
     ======================================================================== */
  {
    const g = makeGroup(4);
    let multiplier = 100000;

    // Left (inner): Slow Organic Biological Amber Wave Helix
    const bioPts = [];
    for (let i = 0; i < 90; i++) {
      const u = i / 89;
      bioPts.push(new THREE.Vector3(-4.5 + Math.cos(u * 12) * 1.1, (u - 0.5) * 16, Math.sin(u * 12) * 1.1));
    }
    const bioCurve = new THREE.CatmullRomCurve3(bioPts);
    const bioMesh = new THREE.Mesh(
      new THREE.TubeGeometry(bioCurve, 90, 0.14, 10, false),
      new THREE.MeshBasicMaterial({ color: 0xffb020 })
    );
    g.add(bioMesh);

    // Right: Colossal 3D Photonic Light-Speed Warp Tunnel (32 Concentric Shimmering Rings)
    const tunnelGroup = new THREE.Group();
    tunnelGroup.position.set(5.5, 0, -4);
    tunnelGroup.rotation.y = -0.35;
    g.add(tunnelGroup);

    const ringCount = 30;
    const rings = [];
    for (let i = 0; i < ringCount; i++) {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(5.2, 0.045, 8, 64),
        new THREE.MeshBasicMaterial({
          color: i % 3 === 0 ? 0xff4d1a : 0x38e8ff,
          transparent: true,
          opacity: 0.72
        })
      );
      mesh.userData.zOff = (i / ringCount) * 42;
      tunnelGroup.add(mesh);
      rings.push(mesh);
    }

    // Photonic Light-Speed Particle Beams streaking down the tunnel
    const beamCount = 900;
    const bArr = new Float32Array(beamCount * 3);
    const bMeta = [];
    for (let i = 0; i < beamCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.6 + Math.random() * 3.8;
      const z = (Math.random() - 0.5) * 42;
      bMeta.push({ a, r, z, sp: 0.7 + Math.random() * 0.9 });
    }
    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.BufferAttribute(bArr, 3));
    const beams = new THREE.Points(
      bGeo,
      new THREE.PointsMaterial({
        color: 0x38e8ff, size: 0.18, transparent: true, opacity: 0.9,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
    );
    tunnelGroup.add(beams);

    controllers.push({
      setMultiplier(m) { multiplier = m; },
      update(dt, t) {
        bioMesh.rotation.y = t * 0.25;

        const vSpeed = multiplier >= 1000000 ? 34 : multiplier >= 100000 ? 18 : 7;
        rings.forEach((r, idx) => {
          r.userData.zOff = (r.userData.zOff + dt * vSpeed) % 42;
          r.position.z = r.userData.zOff - 21;
          r.rotation.z = t * 0.4 * (idx % 2 === 0 ? 1 : -1);
          const fade = 1 - Math.abs(r.position.z) / 21;
          r.material.opacity = fade * 0.85;
          r.scale.setScalar(0.85 + 0.18 * Math.sin(r.position.z * 0.2 + t * 2));
        });

        const pos = bGeo.attributes.position.array;
        for (let i = 0; i < beamCount; i++) {
          const m = bMeta[i];
          m.z += dt * vSpeed * m.sp * 1.4;
          if (m.z > 21) m.z -= 42;
          m.a += dt * (vSpeed * 0.08);
          pos[i * 3] = Math.cos(m.a) * m.r;
          pos[i * 3 + 1] = Math.sin(m.a) * m.r;
          pos[i * 3 + 2] = m.z;
        }
        bGeo.attributes.position.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     CHAPTER 06 — THE COPY-PASTE SPECIES: 3D GEODESIC NEURAL HIVE-MIND
     ======================================================================== */
  {
    const g = makeGroup(5);
    const hiveGroup = new THREE.Group();
    hiveGroup.position.x = 3.2;
    g.add(hiveGroup);

    let mode = 'ai';
    let pulseT = 0;
    let sourceIdx = 0;

    // 84 Nodes arranged on a 3D Fibonacci sphere
    const nodeCount = 84;
    const nodePos = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const R = 7.4 + (i % 3 === 0 ? 1.4 : 0);
      nodePos.push(new THREE.Vector3(Math.cos(theta) * radius * R, y * R, Math.sin(theta) * radius * R));
    }

    const nGeo = new THREE.OctahedronGeometry(0.32, 0);
    const nMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const nodesMesh = new THREE.InstancedMesh(nGeo, nMat, nodeCount);
    hiveGroup.add(nodesMesh);

    // Synaptic Edges
    const edgeVerts = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodePos[i].distanceTo(nodePos[j]) < 4.1) {
          edgeVerts.push(nodePos[i].x, nodePos[i].y, nodePos[i].z, nodePos[j].x, nodePos[j].y, nodePos[j].z);
        }
      }
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeVerts, 3));
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.25 });
    hiveGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));

    // Expanding 3D Spherical Weight-Sync Shockwave
    const waveMat = new THREE.MeshBasicMaterial({
      color: 0x38e8ff, wireframe: true, transparent: true, opacity: 0.0,
      blending: THREE.AdditiveBlending
    });
    const waveSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), waveMat);
    hiveGroup.add(waveSphere);

    const lit = new Float32Array(nodeCount);
    const cNode = new THREE.Color();

    function fireWave() {
      pulseT = 0.001;
      sourceIdx = Math.floor(Math.random() * nodeCount);
      lit.fill(0);
    }
    fireWave();

    controllers.push({
      setMode(m) { mode = m; fireWave(); },
      trigger() { fireWave(); },
      update(dt, t) {
        hiveGroup.rotation.y = t * 0.16;
        hiveGroup.rotation.x = Math.sin(t * 0.2) * 0.15;

        pulseT += dt;
        const cycle = mode === 'ai' ? 3.2 : 5.5;
        if (pulseT > cycle) fireWave();

        const src = nodePos[sourceIdx];
        const waveR = pulseT * (mode === 'ai' ? 16.5 : 1.7);

        waveSphere.position.copy(src);
        waveSphere.scale.setScalar(Math.max(0.1, waveR));
        waveMat.color.setHex(mode === 'ai' ? 0x38e8ff : 0xffb020);
        waveMat.opacity = Math.max(0, 0.55 - waveR / 22);
        edgeMat.color.setHex(mode === 'ai' ? 0x38e8ff : 0xffb020);
        edgeMat.opacity = mode === 'ai' ? 0.28 : 0.12;

        let synced = 0;
        for (let i = 0; i < nodeCount; i++) {
          const d = nodePos[i].distanceTo(src);
          if (d <= waveR) {
            lit[i] = Math.min(1, lit[i] + dt * (mode === 'ai' ? 8 : 1.5));
            synced++;
          } else {
            lit[i] = Math.max(0, lit[i] - dt * 0.6);
          }

          dummy.position.copy(nodePos[i]);
          dummy.rotation.set(t + i, t * 0.7, 0);
          dummy.scale.setScalar(i === sourceIdx ? 2.1 : 0.7 + lit[i] * 0.9);
          dummy.updateMatrix();
          nodesMesh.setMatrixAt(i, dummy.matrix);

          if (i === sourceIdx) cNode.setHex(0xffffff);
          else if (mode === 'ai') cNode.setHSL(0.53, 0.95, 0.18 + lit[i] * 0.58);
          else cNode.setHSL(0.10, 0.95, 0.14 + lit[i] * 0.52);
          nodesMesh.setColorAt(i, cNode);
        }
        nodesMesh.instanceMatrix.needsUpdate = true;
        if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;

        const el = document.getElementById('hive-sync-stat');
        if (el) el.textContent = `${Math.round((synced / nodeCount) * 100)}%`;
      }
    });
  }

  /* ========================================================================
     CHAPTER 07 — FROM BITS TO ATOMS: SELF-ASSEMBLING 3D NANOFACTORY LATTICE
     ======================================================================== */
  {
    const g = makeGroup(6);
    const nanoGroup = new THREE.Group();
    nanoGroup.position.set(2.5, -1.5, 0);
    g.add(nanoGroup);

    // Dark Photonic Silicon Wafer Base
    const wafer = new THREE.Mesh(
      new THREE.CylinderGeometry(8.5, 8.8, 0.35, 64),
      new THREE.MeshStandardMaterial({
        color: 0x0c1018, emissive: 0x0a2838, emissiveIntensity: 0.8, metalness: 0.95, roughness: 0.12
      })
    );
    wafer.position.y = -4.2;
    nanoGroup.add(wafer);

    // Etched glowing wafer rings
    [3.2, 5.6, 7.8].forEach((r, idx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.04, 8, 96),
        new THREE.MeshBasicMaterial({ color: idx === 1 ? 0xffb020 : 0x38e8ff })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -3.98;
      nanoGroup.add(ring);
    });

    // 320 Self-Assembling Diamondoid / Gold Crystal Atoms rising into a floating geometric octahedron lattice
    const atomsCount = 320;
    const atomGeo = new THREE.OctahedronGeometry(0.28, 0);
    const atomMat = new THREE.MeshStandardMaterial({
      color: 0xffd27a, emissive: 0xff7722, emissiveIntensity: 0.65, metalness: 0.92, roughness: 0.14
    });
    const atoms = new THREE.InstancedMesh(atomGeo, atomMat, atomsCount);
    nanoGroup.add(atoms);

    // Generate target 3D diamond crystal lattice positions
    const atomData = [];
    let idx = 0;
    for (let x = -3; x <= 3; x++) {
      for (let y = -3; y <= 3; y++) {
        for (let z = -3; z <= 3; z++) {
          if (Math.abs(x) + Math.abs(y) + Math.abs(z) <= 4 && idx < atomsCount) {
            const tx = x * 1.15;
            const ty = 2.0 + y * 1.15;
            const tz = z * 1.15;
            const a = Math.random() * Math.PI * 2;
            const sr = 1.5 + Math.random() * 6.2;
            atomData.push({
              sx: Math.cos(a) * sr, sy: -3.8, sz: Math.sin(a) * sr,
              tx, ty, tz,
              phase: (y + 3) * 0.18 + Math.random() * 0.25,
              isCyan: (x + y + z) % 2 === 0
            });
            idx++;
          }
        }
      }
    }
    const usedCount = atomData.length;

    // 3 Sweeping Assembly Laser Beams
    const laserMat = new THREE.LineBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.8 });
    const laserGeo = new THREE.BufferGeometry().setFromPoints(new Array(6).fill(new THREE.Vector3()));
    const lasers = new THREE.LineSegments(laserGeo, laserMat);
    nanoGroup.add(lasers);

    const nLight = new THREE.PointLight(0xffb020, 60, 35);
    nLight.position.set(0, 6, 8);
    nanoGroup.add(nLight);

    const cAtom = new THREE.Color();
    controllers.push({
      update(dt, t) {
        nanoGroup.rotation.y = t * 0.22;
        const cycle = (Math.sin(t * 0.55) * 0.5 + 0.5); // smooth assemble / breathe

        let activeTarget = new THREE.Vector3(0, 2, 0);
        for (let i = 0; i < usedCount; i++) {
          const d = atomData[i];
          const k = Math.max(0, Math.min(1, (cycle * 1.45 - d.phase * 0.55)));
          const ease = k * k * (3 - 2 * k);
          const px = d.sx + (d.tx - d.sx) * ease;
          const py = d.sy + (d.ty - d.sy) * ease;
          const pz = d.sz + (d.tz - d.sz) * ease;

          dummy.position.set(px, py, pz);
          dummy.rotation.set(t * 0.8 + i, t * 0.5, 0);
          dummy.scale.setScalar(0.55 + ease * 0.65);
          dummy.updateMatrix();
          atoms.setMatrixAt(i, dummy.matrix);

          cAtom.setHex(d.isCyan ? 0x38e8ff : 0xffb84d);
          atoms.setColorAt(i, cAtom);

          if (i === Math.floor((t * 18) % usedCount)) activeTarget.set(px, py, pz);
        }
        atoms.instanceMatrix.needsUpdate = true;
        if (atoms.instanceColor) atoms.instanceColor.needsUpdate = true;

        // Point 3 wafer emitter lasers at the currently assembling atom
        const lp = laserGeo.attributes.position.array;
        for (let k = 0; k < 3; k++) {
          const a = (k / 3) * Math.PI * 2 + t * 0.4;
          lp[k * 6] = Math.cos(a) * 7.6;
          lp[k * 6 + 1] = -3.9;
          lp[k * 6 + 2] = Math.sin(a) * 7.6;
          lp[k * 6 + 3] = activeTarget.x;
          lp[k * 6 + 4] = activeTarget.y;
          lp[k * 6 + 5] = activeTarget.z;
        }
        laserGeo.attributes.position.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     CHAPTER 08 — COMPRESSION OF SCIENCE: 3D CELESTIAL DISCOVERY ORRERY
     ======================================================================== */
  {
    const g = makeGroup(7);
    const orrery = new THREE.Group();
    orrery.position.x = 3.6;
    g.add(orrery);

    let selectedDomain = 0;

    // Radiant Knowledge Core
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.4, 2),
      new THREE.MeshBasicMaterial({ color: 0x38e8ff, wireframe: true })
    );
    const innerGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    orrery.add(core, innerGlow);

    // 6 Inclined Orbital Rings + Glowing Domain Orbs
    const domainColors = [0x2ee6a6, 0xffb020, 0xff4d1a, 0x38e8ff, 0xc77dff, 0xffe066];
    const orbs = [];
    const rings = [];
    for (let i = 0; i < 6; i++) {
      const R = 3.2 + i * 1.15;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(R, 0.032, 8, 96),
        new THREE.MeshBasicMaterial({ color: domainColors[i], transparent: true, opacity: 0.36 })
      );
      ring.rotation.x = Math.PI * 0.42 + (i - 2.5) * 0.18;
      ring.rotation.y = i * 0.45;
      orrery.add(ring);
      rings.push(ring);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 20, 20),
        new THREE.MeshBasicMaterial({ color: domainColors[i] })
      );
      ring.add(orb);
      orbs.push({ orb, R, speed: 0.65 - i * 0.07, angle: i * 1.1 });
    }

    // Volumetric Targeting Beam from Core to Selected Domain Orb
    const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(3, 0, 0)]);
    const beam = new THREE.Line(beamGeo, new THREE.LineBasicMaterial({ color: 0xffffff }));
    orrery.add(beam);

    const wp = new THREE.Vector3();
    controllers.push({
      setDomain(idx) { selectedDomain = idx; },
      update(dt, t) {
        orrery.rotation.y = t * 0.14;
        core.rotation.x = t * 0.6;
        core.rotation.y = -t * 0.4;

        orbs.forEach((o, idx) => {
          o.angle += dt * o.speed;
          o.orb.position.set(Math.cos(o.angle) * o.R, Math.sin(o.angle) * o.R, 0);
          const isSel = idx === selectedDomain;
          o.orb.scale.setScalar(isSel ? 1.85 + Math.sin(t * 6) * 0.2 : 0.85);
          rings[idx].material.opacity = isSel ? 0.95 : 0.25;
        });

        // Aim beam at selected orb in orrery-local space
        orbs[selectedDomain].orb.getWorldPosition(wp);
        orrery.worldToLocal(wp);
        const arr = beamGeo.attributes.position.array;
        arr[3] = wp.x; arr[4] = wp.y; arr[5] = wp.z;
        beamGeo.attributes.position.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     CHAPTER 09 — ECONOMIC PHASE TRANSITION: 3D EXTRUDED GDP CLIFF + LASER CALIPER
     ======================================================================== */
  {
    const g = makeGroup(8);
    const chartGroup = new THREE.Group();
    chartGroup.position.set(2.8, -5.0, 0);
    g.add(chartGroup);

    let scrubU = 0.82;

    // 48 Terraced GDP Growth Blocks (Vermilion Hockey Stick)
    const count = 48;
    const gdpGeo = new THREE.BoxGeometry(0.38, 1, 1.8);
    gdpGeo.translate(0, 0.5, 0);
    const gdpMat = new THREE.MeshStandardMaterial({
      color: 0xff4d1a, emissive: 0xff3b10, emissiveIntensity: 1.0, metalness: 0.65, roughness: 0.22
    });
    const gdpMesh = new THREE.InstancedMesh(gdpGeo, gdpMat, count);
    chartGroup.add(gdpMesh);

    // 48 Collapsing Cognitive Cost Blocks behind (Ice Cyan)
    const costGeo = new THREE.BoxGeometry(0.34, 1, 1.2);
    costGeo.translate(0, 0.5, 0);
    const costMat = new THREE.MeshStandardMaterial({
      color: 0x38e8ff, emissive: 0x1aa8cc, emissiveIntensity: 0.9, metalness: 0.7, roughness: 0.2
    });
    const costMesh = new THREE.InstancedMesh(costGeo, costMat, count);
    costMesh.position.z = -2.2;
    chartGroup.add(costMesh);

    // Base grid platform
    const grid = new THREE.GridHelper(24, 24, 0x38e8ff, 0x1c2536);
    grid.position.y = -0.05;
    chartGroup.add(grid);

    // 3D Holographic Laser Caliper Plane
    const caliper = new THREE.Mesh(
      new THREE.PlaneGeometry(0.08, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
    );
    caliper.position.set(0, 7.5, -0.5);
    caliper.rotation.y = Math.PI / 2;
    chartGroup.add(caliper);

    const col = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const u = i / (count - 1);
      const x = -10.5 + u * 21.0;

      const gdpH = u < 0.3 ? 0.3 : u < 0.66 ? 0.8 + (u - 0.3) * 2.4 : 1.7 + Math.pow((u - 0.66) / 0.34, 2.7) * 14.0;
      dummy.position.set(x, 0, 0.4);
      dummy.scale.set(1, gdpH, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      gdpMesh.setMatrixAt(i, dummy.matrix);
      col.setHSL(0.03 + u * 0.06, 0.95, 0.35 + Math.min(0.45, gdpH * 0.03));
      gdpMesh.setColorAt(i, col);

      const costH = u < 0.6 ? 9.5 - u * 1.8 : Math.max(0.18, 8.4 * Math.pow(1 - (u - 0.6) / 0.4, 2.8));
      dummy.position.set(x, 0, 0);
      dummy.scale.set(1, costH, 1);
      dummy.updateMatrix();
      costMesh.setMatrixAt(i, dummy.matrix);
    }
    gdpMesh.instanceMatrix.needsUpdate = true;
    gdpMesh.instanceColor.needsUpdate = true;
    costMesh.instanceMatrix.needsUpdate = true;

    const eLight = new THREE.PointLight(0xff6622, 55, 40);
    eLight.position.set(8, 10, 8);
    chartGroup.add(eLight);

    controllers.push({
      setScrub(u) { scrubU = Math.max(0.02, Math.min(0.99, u)); },
      update(dt, t) {
        chartGroup.rotation.y = -0.22 + Math.sin(t * 0.35) * 0.06;
        caliper.position.x = -10.5 + scrubU * 21.0;
      }
    });
  }

  /* ========================================================================
     CHAPTER 10 — THE CONTROL HORIZON: ADVERSARIAL SPIKING CORE + CONTAINMENT CAGE
     ======================================================================== */
  {
    const g = makeGroup(9);
    const cageGroup = new THREE.Group();
    cageGroup.position.x = 3.2;
    g.add(cageGroup);

    let safety = 35; // 10..100
    let smoothSafety = 35;

    // Violently Morphing Adversarial Core (Custom GLSL)
    const coreUniforms = {
      uTime: { value: 0 },
      uChaos: { value: 0.7 }
    };
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(3.2, 5),
      new THREE.ShaderMaterial({
        uniforms: coreUniforms,
        vertexShader: AdversarialCoreShader.vertexShader,
        fragmentShader: AdversarialCoreShader.fragmentShader
      })
    );
    cageGroup.add(core);

    // Translucent Alignment Containment Cage (Dual Wireframe Icosahedra)
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x2ee6a6, wireframe: true, transparent: true, opacity: 0.72
    });
    const cageOuter = new THREE.Mesh(new THREE.IcosahedronGeometry(5.6, 1), cageMat);
    const cageInner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(4.8, 2),
      new THREE.MeshBasicMaterial({ color: 0x38e8ff, wireframe: true, transparent: true, opacity: 0.25 })
    );
    cageGroup.add(cageOuter, cageInner);

    // Warning Horizon Strobe Rings
    const warnMat = new THREE.MeshBasicMaterial({ color: 0xff2a55, transparent: true, opacity: 0.7 });
    const warnRing = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.07, 12, 96), warnMat);
    warnRing.rotation.x = Math.PI * 0.45;
    cageGroup.add(warnRing);

    controllers.push({
      setSafety(val) { safety = val; },
      update(dt, t) {
        smoothSafety += (safety - smoothSafety) * Math.min(1, dt * 4);
        const chaos = Math.max(0, Math.min(1, 1.0 - (smoothSafety - 10) / 85));

        coreUniforms.uTime.value = t;
        coreUniforms.uChaos.value = chaos;
        core.rotation.y = t * (0.4 + chaos * 1.2);
        core.scale.setScalar(0.85 + chaos * 0.48);

        // When chaos is high, cage shudders & fractures outward; when safe, locks tight in luminous emerald
        const shudder = chaos > 0.35 ? (Math.sin(t * 26) * 0.14 * chaos) : 0;
        cageOuter.scale.setScalar(1.0 + shudder);
        cageOuter.rotation.x = t * 0.28;
        cageOuter.rotation.y = -t * 0.36;
        cageInner.rotation.y = t * 0.5;

        cageMat.color.setHSL(0.44 - chaos * 0.46, 0.9, 0.52);
        warnMat.opacity = chaos > 0.2 ? (0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 8))) * chaos : 0.05;
        warnRing.rotation.z = t * 0.8;
      }
    });
  }

  /* ========================================================================
     CHAPTER 11 — KARDASHEV ESCAPE: LIVE SHADER STAR + 1,200 DYSON SWARM MIRRORS
     ======================================================================== */
  {
    const g = makeGroup(10);
    const dyson = new THREE.Group();
    dyson.position.x = 4.2;
    g.add(dyson);

    // Blazing Custom GLSL Solar Photosphere
    const starUniforms = {
      uTime: { value: 0 },
      uAmp: { value: 0.22 },
      uColorA: { value: new THREE.Color(0xd93800) },
      uColorB: { value: new THREE.Color(0xffb422) },
      uColorCore: { value: new THREE.Color(0xfffbe6) }
    };
    const star = new THREE.Mesh(
      new THREE.IcosahedronGeometry(4.2, 5),
      new THREE.ShaderMaterial({
        uniforms: starUniforms,
        vertexShader: PlasmaStarShader.vertexShader,
        fragmentShader: PlasmaStarShader.fragmentShader
      })
    );
    dyson.add(star);

    // 1,200 Instanced Hexagonal Gold-Obsidian Dyson Collector Mirrors in Inclined Keplerian Shells
    const mirrorCount = 1200;
    const hexGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.05, 6);
    hexGeo.rotateX(Math.PI / 2);
    const hexMat = new THREE.MeshStandardMaterial({
      color: 0xffc44d, emissive: 0x883808, emissiveIntensity: 0.85, metalness: 0.95, roughness: 0.14
    });
    const mirrors = new THREE.InstancedMesh(hexGeo, hexMat, mirrorCount);
    dyson.add(mirrors);

    const orbits = [];
    const shells = [7.4, 9.6, 12.2];
    const inclinations = [0.22, -0.58, 0.88, -1.15];
    for (let i = 0; i < mirrorCount; i++) {
      const sh = shells[i % shells.length] + (Math.random() - 0.5) * 0.5;
      const inc = inclinations[i % inclinations.length] + (Math.random() - 0.5) * 0.14;
      const asc = ((i % 4) * Math.PI) / 4;
      const a = Math.random() * Math.PI * 2;
      orbits.push({ sh, inc, asc, a, sp: 0.14 + 2.4 / sh });
    }

    // Hair-thin Cyan Optical Energy Beams streaming to outer Matrioshka Compute Nodes
    const beamPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const el = (Math.random() - 0.5) * 8;
      beamPts.push(new THREE.Vector3(Math.cos(a) * 7.5, el * 0.4, Math.sin(a) * 7.5));
      beamPts.push(new THREE.Vector3(Math.cos(a) * 18.0, el * 1.4, Math.sin(a) * 18.0));
    }
    const powerBeams = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(beamPts),
      new THREE.LineBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.42 })
    );
    dyson.add(powerBeams);

    const sunLight = new THREE.PointLight(0xffb844, 110, 60);
    dyson.add(sunLight);

    const q = new THREE.Quaternion();
    const euler = new THREE.Euler();
    const posV = new THREE.Vector3();
    controllers.push({
      update(dt, t) {
        starUniforms.uTime.value = t;
        star.rotation.y = t * 0.08;
        powerBeams.rotation.y = -t * 0.06;

        for (let i = 0; i < mirrorCount; i++) {
          const o = orbits[i];
          o.a += dt * o.sp;
          posV.set(Math.cos(o.a) * o.sh, 0, Math.sin(o.a) * o.sh);
          euler.set(o.inc, o.asc, 0);
          posV.applyEuler(euler);

          dummy.position.copy(posV);
          dummy.lookAt(0, 0, 0); // Every collector mirror faces the star!
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          mirrors.setMatrixAt(i, dummy.matrix);
        }
        mirrors.instanceMatrix.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     CHAPTER 12 — THE HUMAN CHOICE: INFINITE MIRROR GRID & COSMIC LIGHT MONOLITH
     ======================================================================== */
  {
    const g = makeGroup(11);

    // Infinite Obsidian Reflective Floor Grid
    const floor = new THREE.GridHelper(120, 48, 0xffb020, 0x151b28);
    floor.position.y = -3.8;
    g.add(floor);

    // Towering Radiant Vertical Light Monolith (2001 meets Event Horizon)
    const monoUniforms = {
      uTime: { value: 0 },
      uColorTop: { value: new THREE.Color(0xfff6e0) },
      uColorBot: { value: new THREE.Color(0xff9a2e) }
    };
    const monoMat = new THREE.ShaderMaterial({
      uniforms: monoUniforms,
      vertexShader: LightWallShader.vertexShader,
      fragmentShader: LightWallShader.fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const monoA = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 60), monoMat);
    monoA.position.set(0, 18, -14);
    const monoB = monoA.clone();
    monoB.rotation.y = Math.PI / 2;
    g.add(monoA, monoB);

    // Three Luminous Diverging Path Arcs (Symbiosis, Stewardship, Drift)
    const arcColors = [0x38e8ff, 0xffb020, 0xff4d1a];
    const arcs = arcColors.map((hex, i) => {
      const spread = (i - 1) * 14;
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, -3.5, 4),
        new THREE.Vector3(spread * 0.45, 5.5, -8),
        new THREE.Vector3(spread, 16, -24)
      );
      const mesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 64, 0.08, 8, false),
        new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.78 })
      );
      g.add(mesh);
      return mesh;
    });

    // Rising Golden Ascension Starlight
    const sCount = 500;
    const sArr = new Float32Array(sCount * 3);
    for (let i = 0; i < sCount; i++) {
      sArr[i * 3] = (Math.random() - 0.5) * 44;
      sArr[i * 3 + 1] = -3.5 + Math.random() * 28;
      sArr[i * 3 + 2] = -26 + Math.random() * 34;
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sArr, 3));
    const dust = new THREE.Points(
      sGeo,
      new THREE.PointsMaterial({
        color: 0xffe4ad, size: 0.14, transparent: true, opacity: 0.8,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
    );
    g.add(dust);

    controllers.push({
      update(dt, t) {
        monoUniforms.uTime.value = t;
        const arr = sGeo.attributes.position.array;
        for (let i = 0; i < sCount; i++) {
          arr[i * 3 + 1] += dt * 0.65;
          if (arr[i * 3 + 1] > 24) arr[i * 3 + 1] = -3.5;
        }
        sGeo.attributes.position.needsUpdate = true;
        arcs.forEach((a, idx) => {
          a.material.opacity = 0.58 + 0.25 * Math.sin(t * 1.4 + idx * 1.6);
        });
      }
    });
  }

  return controllers;
}
