/* ==========================================================================
   THE LAST BORING SLIDE — 11 Full-Stage 3D Cinema Worlds + 80-Shard Slide Shatter
   Every scene has its OWN distinct composition, scale, color language & drama.
   ========================================================================== */

import * as THREE from 'three';
import {
  PlasmaStarShader,
  AdversarialCoreShader,
  LightWallShader
} from './shaders.js?v=lbs3';

// Spatial world coordinates & distinct camera compositions for all 11 3D worlds
// Index 0 = Rupture Chamber (behind the corporate Office slides!)
export const WORLD_POSES = [
  { anchor: [0, 0, 0],         cam: [0, 0, 22],          look: [0, 0, 0],           bloom: 1.25 }, // 0: Rupture / Shatter Chamber
  { anchor: [0, 6, -130],      cam: [0, 3.8, -104],      look: [0, 7.2, -138],      bloom: 1.15 }, // 1: Vertical Curve Rollercoaster
  { anchor: [0, -14, -270],    cam: [0, -10.5, -234],    look: [0, -12.5, -285],    bloom: 1.22 }, // 2: Symmetrical Compute Cathedral
  { anchor: [64, 8, -410],     cam: [64, 8.5, -384],     look: [64, 8.0, -415],     bloom: 1.12 }, // 3: 50/50 Split Time Dilation
  { anchor: [-58, 12, -550],   cam: [-58, 13.5, -524],   look: [-58, 12.0, -550],   bloom: 1.18 }, // 4: Crystal Mitosis Hive-Mind
  { anchor: [56, -12, -690],   cam: [56, -13.5, -666],   look: [56, -9.5, -690],    bloom: 1.05 }, // 5: Macro Matter Compiler
  { anchor: [-64, 18, -830],   cam: [-64, 21.0, -802],   look: [-64, 18.0, -830],   bloom: 1.08 }, // 6: Celestial Science Armillary
  { anchor: [82, -6, -970],    cam: [71, 7.5, -942],     look: [85, -3.5, -972],    bloom: 1.05 }, // 7: Tectonic Golden Economy Cliff
  { anchor: [-46, -10, -1110], cam: [-46, -10.0, -1086], look: [-46, -10.0, -1110], bloom: 1.28 }, // 8: HAL-9000 Alignment Core
  { anchor: [42, 16, -1260],   cam: [28, 21.5, -1222],   look: [35, 16.0, -1260],   bloom: 1.24 }, // 9: Kardashev II Dyson Swarm (hero right)
  { anchor: [0, 0, -1420],     cam: [0, 3.8, -1388],     look: [0, 5.2, -1420],     bloom: 1.20 }  // 10: Sublime Finale Horizon
];

export function buildAllWorlds(scene) {
  const worlds = [];
  const dummy = new THREE.Object3D();

  function makeGroup(idx) {
    const g = new THREE.Group();
    g.position.set(...WORLD_POSES[idx].anchor);
    scene.add(g);
    return g;
  }

  /* ========================================================================
     WORLD 0 — THE RUPTURE CHAMBER (80-Shard 3D PowerPoint Slide Explosion + Void Light)
     ======================================================================== */
  {
    const g = makeGroup(0);

    // Towering Blinding Vertical Light Blade shining BEHIND the shattering PowerPoint slide
    const wallU = {
      uTime: { value: 0 },
      uColorTop: { value: new THREE.Color(0x48ecff) },
      uColorBot: { value: new THREE.Color(0xff511c) }
    };
    const wallMat = new THREE.ShaderMaterial({
      uniforms: wallU,
      vertexShader: LightWallShader.vertexShader,
      fragmentShader: LightWallShader.fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const blade1 = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 58), wallMat);
    blade1.position.z = -12;
    const blade2 = blade1.clone();
    blade2.rotation.y = Math.PI / 2;
    g.add(blade1, blade2);

    // 1,600 Radiant Post-Shatter Embers bursting outward
    const eCount = 1600;
    const ePos = new Float32Array(eCount * 3);
    const eCol = new Float32Array(eCount * 3);
    const eVel = [];
    const c1 = new THREE.Color(0x48ecff);
    const c2 = new THREE.Color(0xff6b2b);
    for (let i = 0; i < eCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.5 + Math.random() * 14;
      ePos[i * 3] = Math.cos(a) * r;
      ePos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      ePos[i * 3 + 2] = -6 + (Math.random() - 0.5) * 14;
      eVel.push({
        vx: Math.cos(a) * (0.4 + Math.random() * 2.5),
        vy: (Math.random() - 0.5) * 2.2,
        vz: 0.6 + Math.random() * 3.8
      });
      const c = Math.random() > 0.45 ? c1 : c2;
      eCol[i * 3] = c.r; eCol[i * 3 + 1] = c.g; eCol[i * 3 + 2] = c.b;
    }
    const eGeo = new THREE.BufferGeometry();
    eGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
    eGeo.setAttribute('color', new THREE.BufferAttribute(eCol, 3));
    const embers = new THREE.Points(eGeo, new THREE.PointsMaterial({
      size: 0.16, vertexColors: true, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    g.add(embers);

    // 80 REAL 3D SHARD MESHES (10x8 grid of triangular/jagged PowerPoint slide shards!)
    const shardGroup = new THREE.Group();
    shardGroup.position.z = 4.5;
    g.add(shardGroup);

    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.22,
      metalness: 0.15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1.0
    });

    const cols = 10, rows = 8;
    const planeW = 24.5, planeH = 13.8;
    const cellW = planeW / cols, cellH = planeH / rows;
    const shards = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Split each grid cell into 2 sharp diagonal shards (160 triangles or 80 jagged quads)
        const x0 = -planeW / 2 + c * cellW;
        const y0 = -planeH / 2 + r * cellH;
        const cx = x0 + cellW * 0.5;
        const cy = y0 + cellH * 0.5;

        const geo = new THREE.BufferGeometry();
        const jx = (Math.random() - 0.5) * cellW * 0.25;
        const jy = (Math.random() - 0.5) * cellH * 0.25;
        const verts = new Float32Array([
          -cellW * 0.52, -cellH * 0.52, 0,
           cellW * 0.52 + jx, -cellH * 0.48, 0,
           cellW * 0.50,  cellH * 0.52 + jy, 0,
          -cellW * 0.52, -cellH * 0.52, 0,
           cellW * 0.50,  cellH * 0.52 + jy, 0,
          -cellW * 0.48 + jx,  cellH * 0.50, 0
        ]);
        const u0 = c / cols, u1 = (c + 1) / cols;
        const v0 = r / rows, v1 = (r + 1) / rows;
        const uvs = new Float32Array([
          u0, v0, u1, v0, u1, v1,
          u0, v0, u1, v1, u0, v1
        ]);
        geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
        geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
        geo.computeVertexNormals();

        const m = new THREE.Mesh(geo, shardMat);
        m.position.set(cx, cy, 0);
        const distFromBurst = Math.hypot(cx - 2.0, cy - 0.5);
        const ang = Math.atan2(cy - 0.5, cx - 2.0) + (Math.random() - 0.5) * 0.45;
        const force = 5.0 + Math.max(0, 12.0 - distFromBurst * 0.65) + Math.random() * 6.5;

        shards.push({
          mesh: m,
          bx: cx, by: cy,
          vx: Math.cos(ang) * force * 0.72,
          vy: Math.sin(ang) * force * 0.65 + (Math.random() - 0.35) * 3.0,
          vz: 5.5 + Math.random() * 14.0,
          rx: (Math.random() - 0.5) * 6.5,
          ry: (Math.random() - 0.5) * 7.5,
          rz: (Math.random() - 0.5) * 4.5
        });
        shardGroup.add(m);
      }
    }
    shardGroup.visible = false;

    let shattered = false;
    let shatterTime = 0;

    const rLight = new THREE.PointLight(0xff8844, 80, 45);
    rLight.position.set(0, 0, 14);
    g.add(rLight);

    worlds.push({
      shatterFromCanvas(srcCanvas) {
        if (srcCanvas) {
          const tex = new THREE.CanvasTexture(srcCanvas);
          tex.colorSpace = THREE.SRGBColorSpace;
          shardMat.map = tex;
          shardMat.needsUpdate = true;
        }
        shattered = true;
        shatterTime = 0;
        shardGroup.visible = true;
        shardMat.opacity = 1.0;
        shards.forEach((s) => {
          s.mesh.position.set(s.bx, s.by, 0);
          s.mesh.rotation.set(0, 0, 0);
        });
      },
      resetShatter() {
        shattered = false;
        shatterTime = 0;
        shardGroup.visible = false;
      },
      update(dt, t) {
        wallU.uTime.value = t;
        if (shattered) {
          shatterTime += dt;
          const fade = Math.max(0, 1 - Math.max(0, shatterTime - 1.6) * 0.45);
          shardMat.opacity = fade;
          shards.forEach((s) => {
            s.mesh.position.x += s.vx * dt;
            s.mesh.position.y += s.vy * dt;
            s.mesh.position.z += s.vz * dt;
            s.mesh.rotation.x += s.rx * dt;
            s.mesh.rotation.y += s.ry * dt;
            s.mesh.rotation.z += s.rz * dt;
          });
          if (fade <= 0.01) shardGroup.visible = false;
        }
        const arr = eGeo.attributes.position.array;
        for (let i = 0; i < eCount; i++) {
          const v = eVel[i];
          arr[i * 3] += v.vx * dt * 0.5;
          arr[i * 3 + 1] += v.vy * dt * 0.5;
          arr[i * 3 + 2] += v.vz * dt * 0.8;
          if (arr[i * 3 + 2] > 18) {
            arr[i * 3] = (Math.random() - 0.5) * 10;
            arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
            arr[i * 3 + 2] = -14;
          }
        }
        eGeo.attributes.position.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     WORLD 1 — THE KNEE OF THE CURVE (Full-Stage 3D Vertical Rollercoaster Highway)
     ======================================================================== */
  {
    const g = makeGroup(1);

    // Sweeping 3D Exponential Spine Curve: flat floor stretching forward -> 90° vertical blast into sky!
    const pts = [];
    for (let i = 0; i <= 70; i++) {
      const u = i / 70;
      const z = 22 - u * 44; // comes toward viewer then shoots away
      const dist = Math.max(0.055, 1.03 - u);
      const y = -5.5 + Math.min(36, 0.14 / Math.pow(dist, 2.25));
      pts.push(new THREE.Vector3(0, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);

    // Twin Glowing Luminous Rails + Center Energy Ribbon
    const centerRibbon = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 140, 0.24, 12, false),
      new THREE.MeshBasicMaterial({ color: 0xff511c })
    );
    const railL = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 140, 0.07, 8, false),
      new THREE.MeshBasicMaterial({ color: 0x48ecff })
    );
    railL.position.x = -3.6;
    const railR = railL.clone();
    railR.position.x = 3.6;
    g.add(centerRibbon, railL, railR);

    // 45 Luminous Cross-Gates / Historical Epoch Ribbons curving up into the sky
    const gateCount = 45;
    const gateGeo = new THREE.BoxGeometry(7.8, 0.08, 0.14);
    const gateMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const gates = new THREE.InstancedMesh(gateGeo, gateMat, gateCount);
    g.add(gates);

    const cGate = new THREE.Color();
    const pOnCurve = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const mat4 = new THREE.Matrix4();

    // Infinite dark wireframe floor grid underneath the flat historical era
    const grid = new THREE.GridHelper(90, 45, 0x224466, 0x0d1522);
    grid.position.set(0, -5.8, 0);
    g.add(grid);

    // Racing photon particles hurtling along the curve and launching into the sky!
    const pCount = 900;
    const pArr = new Float32Array(pCount * 3);
    const pPhase = Array.from({ length: pCount }, () => ({
      u: Math.random(),
      xOff: (Math.random() - 0.5) * 7.2,
      sp: 0.18 + Math.random() * 0.28
    }));
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
    const racers = new THREE.Points(pGeo, new THREE.PointsMaterial({
      color: 0xffba38, size: 0.22, transparent: true, opacity: 0.92,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    g.add(racers);

    worlds.push({
      update(dt, t) {
        for (let i = 0; i < gateCount; i++) {
          const u = ((i / gateCount) + t * 0.06) % 1;
          curve.getPointAt(u, pOnCurve);
          curve.getTangentAt(u, tangent);
          dummy.position.copy(pOnCurve);
          dummy.lookAt(pOnCurve.clone().add(tangent));
          dummy.scale.set(1 + u * 0.4, 1, 1);
          dummy.updateMatrix();
          gates.setMatrixAt(i, dummy.matrix);

          cGate.setHSL(0.54 - Math.pow(u, 2.2) * 0.50, 0.95, 0.42 + u * 0.45);
          gates.setColorAt(i, cGate);
        }
        gates.instanceMatrix.needsUpdate = true;
        if (gates.instanceColor) gates.instanceColor.needsUpdate = true;

        const arr = pGeo.attributes.position.array;
        for (let i = 0; i < pCount; i++) {
          const p = pPhase[i];
          p.u = (p.u + dt * p.sp * (0.6 + p.u * 2.2)) % 1;
          curve.getPointAt(p.u, pOnCurve);
          arr[i * 3] = pOnCurve.x + p.xOff;
          arr[i * 3 + 1] = pOnCurve.y + 0.35;
          arr[i * 3 + 2] = pOnCurve.z;
        }
        pGeo.attributes.position.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     WORLD 2 — RECURSIVE IGNITION CATHEDRAL (Symmetrical Kubrick Corridor + Singularity Core)
     ======================================================================== */
  {
    const g = makeGroup(2);
    let r0 = 0.85;
    let smoothR0 = 0.85;

    // 180 Towering Brutalist Obsidian Compute Monoliths flanking BOTH sides of a grand cathedral aisle
    const monCount = 180;
    const monGeo = new THREE.BoxGeometry(1.4, 1, 1.4);
    monGeo.translate(0, 0.5, 0);
    const monMat = new THREE.MeshStandardMaterial({
      color: 0x0a0d16, emissive: 0x164a6a, emissiveIntensity: 0.9, metalness: 0.92, roughness: 0.16
    });
    const monoliths = new THREE.InstancedMesh(monGeo, monMat, monCount);
    g.add(monoliths);

    const monMeta = [];
    for (let i = 0; i < monCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const row = Math.floor(i / 2);
      const col = row % 3;
      const depth = Math.floor(row / 3);
      const x = side * (8.5 + col * 3.8);
      const z = 24 - depth * 2.6;
      const baseH = 6 + (col * 3.5) + Math.random() * 10;
      monMeta.push({ x, z, baseH, phase: depth * 0.3 });
    }

    // Symmetrical Blazing Plasma Tokamak Core dead-center at the vanishing point
    const coreU = {
      uTime: { value: 0 },
      uAmp: { value: 0.25 },
      uColorA: { value: new THREE.Color(0x0a2b4c) },
      uColorB: { value: new THREE.Color(0x48ecff) },
      uColorCore: { value: new THREE.Color(0xffffff) }
    };
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(3.2, 5),
      new THREE.ShaderMaterial({
        uniforms: coreU,
        vertexShader: PlasmaStarShader.vertexShader,
        fragmentShader: PlasmaStarShader.fragmentShader
      })
    );
    core.position.set(0, 2.5, -18);
    g.add(core);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0x48ecff, wireframe: false });
    const g1 = new THREE.Mesh(new THREE.TorusGeometry(6.2, 0.14, 16, 120), ringMat);
    const g2 = new THREE.Mesh(new THREE.TorusGeometry(8.4, 0.10, 14, 120), new THREE.MeshBasicMaterial({ color: 0xff511c }));
    const g3 = new THREE.Mesh(new THREE.TorusGeometry(10.8, 0.08, 12, 120), ringMat);
    g1.position.copy(core.position);
    g2.position.copy(core.position);
    g3.position.copy(core.position);
    g.add(g1, g2, g3);

    // Reflective aisle floor lines
    const floor = new THREE.GridHelper(110, 40, 0x48ecff, 0x0c1320);
    floor.position.set(0, -6.5, -10);
    g.add(floor);

    const catLight = new THREE.PointLight(0x48ecff, 120, 70);
    catLight.position.set(0, 4, -12);
    g.add(catLight);

    const cCalmA = new THREE.Color(0x0a2b4c), cCalmB = new THREE.Color(0x48ecff);
    const cHotA = new THREE.Color(0x881200),  cHotB = new THREE.Color(0xff5514);
    const cMon = new THREE.Color();

    worlds.push({
      setGain(val) { r0 = val; },
      update(dt, t) {
        smoothR0 += (r0 - smoothR0) * Math.min(1, dt * 3.5);
        const heat = Math.max(0, Math.min(1, (smoothR0 - 0.85) / 1.4));
        const speed = 0.5 + Math.pow(smoothR0, 2.6);

        coreU.uTime.value = t * (1 + heat * 2.8);
        coreU.uAmp.value = 0.22 + heat * 0.6;
        coreU.uColorA.value.lerpColors(cCalmA, cHotA, heat);
        coreU.uColorB.value.lerpColors(cCalmB, cHotB, heat);
        core.scale.setScalar(0.9 + heat * 0.45 + Math.sin(t * 9) * 0.03 * heat);

        g1.rotation.x += dt * 0.6 * speed;
        g1.rotation.y += dt * 0.4 * speed;
        g2.rotation.y -= dt * 0.5 * speed;
        g2.rotation.z += dt * 0.3 * speed;
        g3.rotation.x -= dt * 0.28 * speed;
        g3.rotation.z -= dt * 0.45 * speed;
        ringMat.color.setHSL(0.53 - heat * 0.48, 1.0, 0.56);
        catLight.color.setHSL(0.53 - heat * 0.48, 1.0, 0.55);

        for (let i = 0; i < monCount; i++) {
          const m = monMeta[i];
          const surge = 1 + heat * 0.65 + Math.sin(t * (2 + heat * 6) - m.phase) * 0.14;
          dummy.position.set(m.x, -6.5, m.z);
          dummy.scale.set(1, m.baseH * surge, 1);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          monoliths.setMatrixAt(i, dummy.matrix);

          cMon.setHSL(0.55 - heat * 0.49, 0.9, 0.22 + heat * 0.32);
          monoliths.setColorAt(i, cMon);
        }
        monoliths.instanceMatrix.needsUpdate = true;
        if (monoliths.instanceColor) monoliths.instanceColor.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     WORLD 3 — TIME DILATION (50/50 Split Reality: Frozen Amber Biology vs Light-Speed Tunnel)
     ======================================================================== */
  {
    const g = makeGroup(3);
    let mult = 1000;

    // Center razor-thin glowing vertical divider blade
    const divLine = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 36, 0.05),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })
    );
    g.add(divLine);

    // LEFT HALF: Slow Organic Golden-Amber Biological Neuron Helix + Suspended Floating Dust
    const bioGroup = new THREE.Group();
    bioGroup.position.set(-8.2, 0, -2);
    g.add(bioGroup);

    const bioPts = [];
    for (let i = 0; i < 100; i++) {
      const u = i / 99;
      bioPts.push(new THREE.Vector3(Math.cos(u * 14) * 2.2, (u - 0.5) * 18, Math.sin(u * 14) * 2.2));
    }
    const bioHelix = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bioPts), 100, 0.16, 10, false),
      new THREE.MeshBasicMaterial({ color: 0xffba38 })
    );
    const bioPulse = new THREE.Mesh(
      new THREE.SphereGeometry(0.7, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0xffe4a0 })
    );
    bioGroup.add(bioHelix, bioPulse);

    // RIGHT HALF: Blistering 40-Ring 3D Photonic Hyperspace Warp Tunnel
    const warpGroup = new THREE.Group();
    warpGroup.position.set(8.2, 0, -8);
    g.add(warpGroup);

    const rings = [];
    for (let i = 0; i < 38; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(6.0, 0.055, 8, 64),
        new THREE.MeshBasicMaterial({
          color: i % 4 === 0 ? 0xff511c : 0x48ecff,
          transparent: true,
          opacity: 0.8
        })
      );
      ring.userData.zOff = (i / 38) * 52;
      warpGroup.add(ring);
      rings.push(ring);
    }

    const sCount = 1200;
    const sArr = new Float32Array(sCount * 3);
    const sMeta = Array.from({ length: sCount }, () => ({
      a: Math.random() * Math.PI * 2,
      r: 1.5 + Math.random() * 4.6,
      z: (Math.random() - 0.5) * 52,
      sp: 0.8 + Math.random() * 1.1
    }));
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sArr, 3));
    warpGroup.add(new THREE.Points(sGeo, new THREE.PointsMaterial({
      color: 0x48ecff, size: 0.2, transparent: true, opacity: 0.92,
      blending: THREE.AdditiveBlending, depthWrite: false
    })));

    worlds.push({
      setMultiplier(m) { mult = m; },
      update(dt, t) {
        // Ultra-slow sleepy biological drift
        bioGroup.rotation.y = t * 0.16;
        const bioY = ((t * 0.45) % 1) * 18 - 9;
        bioPulse.position.set(Math.cos(((bioY + 9) / 18) * 14) * 2.2, bioY, Math.sin(((bioY + 9) / 18) * 14) * 2.2);

        // Relativistic photonic hyper-acceleration
        const vSpeed = mult >= 1000000 ? 46 : 12;
        rings.forEach((r, idx) => {
          r.userData.zOff = (r.userData.zOff + dt * vSpeed) % 52;
          r.position.z = r.userData.zOff - 26;
          r.rotation.z = t * 0.6 * (idx % 2 === 0 ? 1 : -1);
          r.material.opacity = (1 - Math.abs(r.position.z) / 26) * 0.9;
        });

        const arr = sGeo.attributes.position.array;
        for (let i = 0; i < sCount; i++) {
          const m = sMeta[i];
          m.z += dt * vSpeed * m.sp * 1.4;
          if (m.z > 26) m.z -= 52;
          m.a += dt * vSpeed * 0.06;
          arr[i * 3] = Math.cos(m.a) * m.r;
          arr[i * 3 + 1] = Math.sin(m.a) * m.r;
          arr[i * 3 + 2] = m.z;
        }
        sGeo.attributes.position.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     WORLD 4 — THE COPY-PASTE SPECIES (1 Solitary Crystal -> 1,800-Mind Explosive Mitosis!)
     ======================================================================== */
  {
    const g = makeGroup(4);
    let expanded = 0.0;
    let targetExp = 0.0;

    // 1,800 Crystalline Minds exploding out of a single central mind into a colossal geodesic cathedral sphere
    const count = 1800;
    const geo = new THREE.OctahedronGeometry(0.22, 0);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const swarm = new THREE.InstancedMesh(geo, mat, count);
    g.add(swarm);

    const golden = Math.PI * (3 - Math.sqrt(5));
    const targets = [];
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      const shell = i < 400 ? 6.5 : i < 1100 ? 10.5 : 14.8;
      targets.push({
        x: Math.cos(th) * rad * shell,
        y: y * shell,
        z: Math.sin(th) * rad * shell,
        delay: (i / count) * 0.35
      });
    }

    // Center Prime Mind Prism (glowing alabaster)
    const prime = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.6, 0),
      new THREE.MeshBasicMaterial({ color: 0xfff6e5, wireframe: false })
    );
    g.add(prime);

    // Expanding Cyan Weight-Delta Shockwave Mesh
    const shockMat = new THREE.MeshBasicMaterial({
      color: 0x48ecff, wireframe: true, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending
    });
    const shock = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), shockMat);
    g.add(shock);

    let shockT = 10;
    const cNode = new THREE.Color();

    worlds.push({
      setMitosis(isHive) {
        targetExp = isHive ? 1.0 : 0.0;
        if (isHive) shockT = 0;
      },
      update(dt, t) {
        expanded += (targetExp - expanded) * Math.min(1, dt * 3.2);
        g.rotation.y = t * (0.14 + expanded * 0.16);
        prime.rotation.y = -t * 0.8;
        prime.rotation.x = t * 0.4;
        prime.scale.setScalar(1.0 - expanded * 0.45);

        shockT += dt;
        if (expanded > 0.5 && shockT > 3.0) shockT = 0;
        const sr = shockT * 14;
        shock.scale.setScalar(Math.max(0.1, sr));
        shockMat.opacity = expanded > 0.2 ? Math.max(0, 0.55 - sr / 22) : 0;

        for (let i = 0; i < count; i++) {
          const tgt = targets[i];
          const k = Math.max(0, Math.min(1, (expanded * 1.35 - tgt.delay)));
          const ease = 1 - Math.pow(1 - k, 3);
          const breathe = 1 + Math.sin(t * 2.2 + i * 0.05) * 0.04 * ease;

          dummy.position.set(tgt.x * ease * breathe, tgt.y * ease * breathe, tgt.z * ease * breathe);
          dummy.rotation.set(t + i * 0.1, t * 0.6, 0);
          dummy.scale.setScalar(0.1 + ease * 0.95);
          dummy.updateMatrix();
          swarm.setMatrixAt(i, dummy.matrix);

          const distWave = Math.abs(Math.hypot(tgt.x, tgt.y, tgt.z) - sr);
          const flash = expanded > 0.5 && distWave < 2.4 ? 1.0 : 0.0;
          if (expanded < 0.2) cNode.setHex(0xffba38);
          else cNode.setHSL(0.53 - flash * 0.04, 0.95, 0.42 + flash * 0.52);
          swarm.setColorAt(i, cNode);
        }
        swarm.instanceMatrix.needsUpdate = true;
        if (swarm.instanceColor) swarm.instanceColor.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     WORLD 5 — MATTER COMPILER (Macro Low-Angle 3D Nanofactory & 6 Assembly Lasers)
     ======================================================================== */
  {
    const g = makeGroup(5);

    const wafer = new THREE.Mesh(
      new THREE.CylinderGeometry(11, 11.4, 0.45, 72),
      new THREE.MeshStandardMaterial({
        color: 0x090c14, emissive: 0x0b2a3c, emissiveIntensity: 0.9, metalness: 0.96, roughness: 0.1
      })
    );
    wafer.position.y = -4.5;
    g.add(wafer);

    [4.0, 7.0, 10.0].forEach((r, idx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.05, 8, 96),
        new THREE.MeshBasicMaterial({ color: idx === 1 ? 0xffba38 : 0x48ecff })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -4.22;
      g.add(ring);
    });

    // 360 Floating Metallic Gold & Diamondoid Crystal Atoms compiling a floating architectural octahedron
    const atomData = [];
    for (let x = -3; x <= 3; x++) {
      for (let y = -3; y <= 3; y++) {
        for (let z = -3; z <= 3; z++) {
          if (Math.abs(x) + Math.abs(y) + Math.abs(z) <= 4) {
            const a = Math.random() * Math.PI * 2;
            const sr = 1.8 + Math.random() * 7.8;
            atomData.push({
              sx: Math.cos(a) * sr, sy: -4.1, sz: Math.sin(a) * sr,
              tx: x * 1.45, ty: 2.6 + y * 1.45, tz: z * 1.45,
              phase: (y + 3) * 0.16 + Math.random() * 0.22,
              cyan: (x + y + z) % 2 === 0
            });
          }
        }
      }
    }
    const atoms = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(0.34, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffd27a, emissive: 0xff7722, emissiveIntensity: 0.72, metalness: 0.94, roughness: 0.12
      }),
      atomData.length
    );
    g.add(atoms);

    // 6 Volumetric Assembly Lasers converging on active atoms
    const laserGeo = new THREE.BufferGeometry().setFromPoints(new Array(12).fill(new THREE.Vector3()));
    const lasers = new THREE.LineSegments(
      laserGeo,
      new THREE.LineBasicMaterial({ color: 0x48ecff, transparent: true, opacity: 0.85 })
    );
    g.add(lasers);

    const nLight = new THREE.PointLight(0xffba38, 90, 45);
    nLight.position.set(0, 8, 8);
    g.add(nLight);

    const cAtom = new THREE.Color();
    worlds.push({
      update(dt, t) {
        g.rotation.y = t * 0.18;
        const cycle = Math.sin(t * 0.55) * 0.5 + 0.5;
        let activeP = new THREE.Vector3(0, 2.6, 0);

        for (let i = 0; i < atomData.length; i++) {
          const d = atomData[i];
          const k = Math.max(0, Math.min(1, cycle * 1.5 - d.phase * 0.5));
          const ease = k * k * (3 - 2 * k);
          const px = d.sx + (d.tx - d.sx) * ease;
          const py = d.sy + (d.ty - d.sy) * ease;
          const pz = d.sz + (d.tz - d.sz) * ease;
          dummy.position.set(px, py, pz);
          dummy.rotation.set(t + i, t * 0.6, 0);
          dummy.scale.setScalar(0.55 + ease * 0.7);
          dummy.updateMatrix();
          atoms.setMatrixAt(i, dummy.matrix);
          cAtom.setHex(d.cyan ? 0x48ecff : 0xffba38);
          atoms.setColorAt(i, cAtom);
          if (i === Math.floor((t * 22) % atomData.length)) activeP.set(px, py, pz);
        }
        atoms.instanceMatrix.needsUpdate = true;
        if (atoms.instanceColor) atoms.instanceColor.needsUpdate = true;

        const lp = laserGeo.attributes.position.array;
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2 + t * 0.35;
          lp[k * 6] = Math.cos(a) * 9.8;
          lp[k * 6 + 1] = -4.2;
          lp[k * 6 + 2] = Math.sin(a) * 9.8;
          lp[k * 6 + 3] = activeP.x;
          lp[k * 6 + 4] = activeP.y;
          lp[k * 6 + 5] = activeP.z;
        }
        laserGeo.attributes.position.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     WORLD 6 — CELESTIAL SCIENCE ARMILLARY (Centered Rotating Discovery Orrery)
     ======================================================================== */
  {
    const g = makeGroup(6);
    let sel = 0;

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.9, 2),
      new THREE.MeshBasicMaterial({ color: 0x48ecff, wireframe: true })
    );
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    g.add(core, sun);

    const colors = [0x34f0b0, 0xffba38, 0xff511c, 0x48ecff, 0xc77dff, 0xffe066];
    const orbs = [];
    const rings = [];
    for (let i = 0; i < 6; i++) {
      const R = 4.2 + i * 1.45;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(R, 0.04, 10, 120),
        new THREE.MeshBasicMaterial({ color: colors[i], transparent: true, opacity: 0.4 })
      );
      ring.rotation.x = Math.PI * 0.42 + (i - 2.5) * 0.22;
      ring.rotation.y = i * 0.5;
      g.add(ring);
      rings.push(ring);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.58, 20, 20),
        new THREE.MeshBasicMaterial({ color: colors[i] })
      );
      ring.add(orb);
      orbs.push({ orb, R, speed: 0.62 - i * 0.06, a: i * 1.2 });
    }

    const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(4, 0, 0)]);
    const beam = new THREE.Line(beamGeo, new THREE.LineBasicMaterial({ color: 0xffffff }));
    g.add(beam);

    const wp = new THREE.Vector3();
    worlds.push({
      setDomain(i) { sel = i; },
      update(dt, t) {
        g.rotation.y = t * 0.14;
        core.rotation.x = t * 0.5;
        core.rotation.y = -t * 0.4;
        orbs.forEach((o, idx) => {
          o.a += dt * o.speed;
          o.orb.position.set(Math.cos(o.a) * o.R, Math.sin(o.a) * o.R, 0);
          const isSel = idx === sel;
          o.orb.scale.setScalar(isSel ? 1.9 + Math.sin(t * 6) * 0.22 : 0.85);
          rings[idx].material.opacity = isSel ? 0.95 : 0.24;
        });
        orbs[sel].orb.getWorldPosition(wp);
        g.worldToLocal(wp);
        const arr = beamGeo.attributes.position.array;
        arr[3] = wp.x; arr[4] = wp.y; arr[5] = wp.z;
        beamGeo.attributes.position.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     WORLD 7 — TECTONIC ECONOMIC SHOCKWAVE (Liquid-Gold Exponential Cliff + Cost Collapse)
     ======================================================================== */
  {
    const g = makeGroup(7);
    let scrub = 0.45;
    let smoothScrub = 0.45;

    const cols = 44, rows = 8;
    const total = cols * rows;
    const bGeo = new THREE.BoxGeometry(0.45, 1, 0.9);
    bGeo.translate(0, 0.5, 0);
    const bMat = new THREE.MeshStandardMaterial({
      color: 0xffba38, emissive: 0xff4d1a, emissiveIntensity: 0.9, metalness: 0.85, roughness: 0.18
    });
    const cliff = new THREE.InstancedMesh(bGeo, bMat, total);
    cliff.position.set(2, -7.5, 0);
    g.add(cliff);

    const col = new THREE.Color();
    let idx = 0;
    for (let x = 0; x < cols; x++) {
      const u = x / (cols - 1);
      const px = -12 + u * 24;
      const baseH = u < 0.35 ? 0.35 : u < 0.65 ? 0.8 + (u - 0.35) * 2.5 : 1.55 + Math.pow((u - 0.65) / 0.35, 2.75) * 18.5;
      for (let z = 0; z < rows; z++) {
        const pz = (z - rows / 2) * 1.15;
        const h = baseH * (0.85 + Math.sin(z * 1.1 + x * 0.4) * 0.15);
        dummy.position.set(px, 0, pz);
        dummy.scale.set(1, h, 1);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        cliff.setMatrixAt(idx, dummy.matrix);
        col.setHSL(0.06 + (1 - u) * 0.04, 0.95, 0.25 + Math.min(0.55, h * 0.032));
        cliff.setColorAt(idx, col);
        idx++;
      }
    }
    cliff.instanceMatrix.needsUpdate = true;
    cliff.instanceColor.needsUpdate = true;

    // Sweeping Holographic Laser Caliper Plane
    const caliper = new THREE.Mesh(
      new THREE.PlaneGeometry(11, 22),
      new THREE.MeshBasicMaterial({ color: 0x48ecff, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
    );
    caliper.rotation.y = Math.PI / 2;
    caliper.position.set(2, 2.5, 0);
    g.add(caliper);

    const eLight = new THREE.PointLight(0xffba38, 95, 50);
    eLight.position.set(10, 12, 10);
    g.add(eLight);

    worlds.push({
      setScrub(u) { scrub = u; },
      update(dt, t) {
        smoothScrub += (scrub - smoothScrub) * Math.min(1, dt * 3.5);
        caliper.position.x = 2 - 12 + smoothScrub * 24;
        g.rotation.y = Math.sin(t * 0.25) * 0.08;
      }
    });
  }

  /* ========================================================================
     WORLD 8 — THE RAZOR'S EDGE (HAL-9000 Dead-Center Crimson Superintelligence Core)
     ======================================================================== */
  {
    const g = makeGroup(8);
    let safety = 20;
    let smoothSafety = 20;

    const coreU = { uTime: { value: 0 }, uChaos: { value: 0.85 } };
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(4.4, 5),
      new THREE.ShaderMaterial({
        uniforms: coreU,
        vertexShader: AdversarialCoreShader.vertexShader,
        fragmentShader: AdversarialCoreShader.fragmentShader
      })
    );
    g.add(core);

    const cageMat = new THREE.MeshBasicMaterial({ color: 0xff2e58, wireframe: true, transparent: true, opacity: 0.72 });
    const cage1 = new THREE.Mesh(new THREE.IcosahedronGeometry(7.2, 1), cageMat);
    const cage2 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(6.0, 2),
      new THREE.MeshBasicMaterial({ color: 0x48ecff, wireframe: true, transparent: true, opacity: 0.25 })
    );
    const strobeMat = new THREE.MeshBasicMaterial({ color: 0xff2e58, transparent: true, opacity: 0.8 });
    const strobe = new THREE.Mesh(new THREE.TorusGeometry(9.6, 0.08, 12, 120), strobeMat);
    strobe.rotation.x = Math.PI * 0.45;
    g.add(cage1, cage2, strobe);

    worlds.push({
      setSafety(v) { safety = v; },
      update(dt, t) {
        smoothSafety += (safety - smoothSafety) * Math.min(1, dt * 3.5);
        const chaos = Math.max(0, Math.min(1, 1 - (smoothSafety - 15) / 80));

        coreU.uTime.value = t;
        coreU.uChaos.value = chaos;
        core.rotation.y = t * (0.4 + chaos * 1.4);
        core.scale.setScalar(0.86 + chaos * 0.45);

        const shudder = chaos > 0.3 ? Math.sin(t * 28) * 0.16 * chaos : 0;
        cage1.scale.setScalar(1 + shudder);
        cage1.rotation.x = t * 0.25;
        cage1.rotation.y = -t * 0.35;
        cage2.rotation.y = t * 0.55;
        cageMat.color.setHSL(0.44 - chaos * 0.46, 0.92, 0.52);
        strobeMat.opacity = chaos > 0.2 ? (0.3 + 0.65 * (0.5 + 0.5 * Math.sin(t * 9))) * chaos : 0.04;
        strobe.rotation.z = t * 0.9;
      }
    });
  }

  /* ========================================================================
     WORLD 9 — KARDASHEV II: THE DYSON SWARM (2,200 Keplerian Mirrors Around a Live Star)
     ======================================================================== */
  {
    const g = makeGroup(9);

    // Tiny Pale Blue Dot (Earth) dwarfed in the foreground left
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0x48b8ff })
    );
    earth.position.set(-13.5, -2.5, 16);
    g.add(earth);

    // Colossal Blazing Custom-GLSL Solar Photosphere
    const starU = {
      uTime: { value: 0 },
      uAmp: { value: 0.28 },
      uColorA: { value: new THREE.Color(0xd93800) },
      uColorB: { value: new THREE.Color(0xffb422) },
      uColorCore: { value: new THREE.Color(0xfffbe6) }
    };
    const star = new THREE.Mesh(
      new THREE.IcosahedronGeometry(5.2, 5),
      new THREE.ShaderMaterial({
        uniforms: starU,
        vertexShader: PlasmaStarShader.vertexShader,
        fragmentShader: PlasmaStarShader.fragmentShader
      })
    );
    star.position.x = 5.0;
    g.add(star);

    // 2,200 Instanced Hexagonal Gold-Obsidian Dyson Collector Mirrors
    const mCount = 2200;
    const hexGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.05, 6);
    hexGeo.rotateX(Math.PI / 2);
    const hexMat = new THREE.MeshStandardMaterial({
      color: 0xffc852, emissive: 0x883808, emissiveIntensity: 0.9, metalness: 0.96, roughness: 0.14
    });
    const mirrors = new THREE.InstancedMesh(hexGeo, hexMat, mCount);
    mirrors.position.x = 5.0;
    g.add(mirrors);

    const orbits = [];
    const shells = [8.6, 11.2, 14.4, 17.5];
    const incs = [0.22, -0.56, 0.92, -1.24, 0.45];
    for (let i = 0; i < mCount; i++) {
      const sh = shells[i % shells.length] + (Math.random() - 0.5) * 0.6;
      const inc = incs[i % incs.length] + (Math.random() - 0.5) * 0.16;
      const asc = ((i % 5) * Math.PI) / 5;
      orbits.push({ sh, inc, asc, a: Math.random() * Math.PI * 2, sp: 0.12 + 2.6 / sh });
    }

    // Cyan Optical Power Beams radiating outward
    const bPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const el = (Math.random() - 0.5) * 10;
      bPts.push(new THREE.Vector3(Math.cos(a) * 8.8, el * 0.4, Math.sin(a) * 8.8));
      bPts.push(new THREE.Vector3(Math.cos(a) * 24, el * 1.5, Math.sin(a) * 24));
    }
    const beams = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(bPts),
      new THREE.LineBasicMaterial({ color: 0x48ecff, transparent: true, opacity: 0.45 })
    );
    beams.position.x = 5.0;
    g.add(beams);

    const sunL = new THREE.PointLight(0xffb844, 150, 75);
    sunL.position.x = 5.0;
    g.add(sunL);

    const euler = new THREE.Euler();
    const posV = new THREE.Vector3();
    worlds.push({
      update(dt, t) {
        starU.uTime.value = t;
        star.rotation.y = t * 0.08;
        beams.rotation.y = -t * 0.06;
        for (let i = 0; i < mCount; i++) {
          const o = orbits[i];
          o.a += dt * o.sp;
          posV.set(Math.cos(o.a) * o.sh, 0, Math.sin(o.a) * o.sh);
          euler.set(o.inc, o.asc, 0);
          posV.applyEuler(euler);
          dummy.position.copy(posV);
          dummy.lookAt(0, 0, 0);
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          mirrors.setMatrixAt(i, dummy.matrix);
        }
        mirrors.instanceMatrix.needsUpdate = true;
      }
    });
  }

  /* ========================================================================
     WORLD 10 — SUBLIME FINALE HORIZON (Kubrick Mirror Plane + Radiant Vertical Light Blade)
     ======================================================================== */
  {
    const g = makeGroup(10);

    const floor = new THREE.GridHelper(140, 56, 0xffba38, 0x141a28);
    floor.position.y = -4.2;
    g.add(floor);

    const monoU = {
      uTime: { value: 0 },
      uColorTop: { value: new THREE.Color(0xfff8e6) },
      uColorBot: { value: new THREE.Color(0xff9b2f) }
    };
    const monoMat = new THREE.ShaderMaterial({
      uniforms: monoU,
      vertexShader: LightWallShader.vertexShader,
      fragmentShader: LightWallShader.fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const monoA = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 66), monoMat);
    monoA.position.set(0, 20, -16);
    const monoB = monoA.clone();
    monoB.rotation.y = Math.PI / 2;
    g.add(monoA, monoB);

    const arcCols = [0x48ecff, 0xffba38, 0xff511c];
    const arcs = arcCols.map((hex, i) => {
      const spread = (i - 1) * 16;
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, -3.8, 6),
        new THREE.Vector3(spread * 0.45, 6, -8),
        new THREE.Vector3(spread, 18, -26)
      );
      const mesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 64, 0.085, 8, false),
        new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.78 })
      );
      g.add(mesh);
      return mesh;
    });

    const dCount = 700;
    const dArr = new Float32Array(dCount * 3);
    for (let i = 0; i < dCount; i++) {
      dArr[i * 3] = (Math.random() - 0.5) * 52;
      dArr[i * 3 + 1] = -4 + Math.random() * 32;
      dArr[i * 3 + 2] = -30 + Math.random() * 40;
    }
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute('position', new THREE.BufferAttribute(dArr, 3));
    g.add(new THREE.Points(dGeo, new THREE.PointsMaterial({
      color: 0xffe4ad, size: 0.15, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false
    })));

    worlds.push({
      update(dt, t) {
        monoU.uTime.value = t;
        const arr = dGeo.attributes.position.array;
        for (let i = 0; i < dCount; i++) {
          arr[i * 3 + 1] += dt * 0.7;
          if (arr[i * 3 + 1] > 28) arr[i * 3 + 1] = -4;
        }
        dGeo.attributes.position.needsUpdate = true;
        arcs.forEach((a, idx) => { a.material.opacity = 0.56 + 0.25 * Math.sin(t * 1.4 + idx * 1.5); });
      }
    });
  }

  return worlds;
}
