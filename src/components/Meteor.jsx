import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import meteorModelUrl from '../../assets/meteor.glb?url';

/* ---------- SETTINGS: change these ---------- */
const CONFIG = {
  modelUrl: meteorModelUrl, // fh-web/assets/meteor.glb. Leave empty to use imageUrl or rock.
  modelSize: 3.2,           // size of the 3D model in scene units
  imageUrl: '',             // e.g. './meteor.png'. Leave empty to use the low-poly rock.
  imageBlend: 'normal',     // 'normal' = transparent PNG/WebP. 'additive' = image on a pure black background.
  imageSize: 3.8,           // height of the image in scene units (bigger = larger meteor)
  imageRotateDeg: 0,        // rotate the image so the meteor head points toward the bottom-right
  offsetX: 0,               // nudge the meteor left or right relative to its anchor
  embers: 80,               // number of sparks spread across the hero
};

function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.Texture();

  // Palette-matched radial glow (--ink -> --amber -> --link -> --primary transparent)
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255, 244, 232, 0.9)');
  grad.addColorStop(0.28, 'rgba(253, 168, 58, 0.7)');
  grad.addColorStop(0.6, 'rgba(243, 111, 33, 0.28)');
  grad.addColorStop(1, 'rgba(229, 55, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function Meteor({ anchorRef, className = '' }) {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(40) / 2);
    camera.position.z = 8.5;

    const glowTexture = createGlowTexture();

    // Meteor body & halo group (anchored in the right column)
    const meteorGroup = new THREE.Group();
    scene.add(meteorGroup);

    // Subtle glow behind the meteor
    const haloMat = new THREE.SpriteMaterial({
      map: glowTexture,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(4.8, 4.8, 1);
    halo.renderOrder = 0;
    meteorGroup.add(halo);

    // Meteor body (GLB model, image plane, or low-poly rock fallback)
    let body = null;
    let bodyGeo = null;
    let bodyMat = null;
    let cracksGeo = null;
    let cracksMat = null;
    let loadedImgTex = null;
    let loadedModel = null;
    let isImage = false;
    let disposed = false;

    const renderFrame = () => {
      if (!disposed) {
        renderer.render(scene, camera);
      }
    };

    function disposeObject3D(root) {
      root.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((mat) => {
            Object.keys(mat).forEach((key) => {
              const val = mat[key];
              if (val && typeof val.dispose === 'function' && val.isTexture) {
                val.dispose();
              }
            });
            mat.dispose();
          });
        }
      });
    }

    function buildModel(url) {
      new GLTFLoader().load(
        url,
        (gltf) => {
          if (disposed) {
            disposeObject3D(gltf.scene);
            return;
          }
          const model = gltf.scene;
          const box3 = new THREE.Box3().setFromObject(model);
          const size = box3.getSize(new THREE.Vector3());
          const center = box3.getCenter(new THREE.Vector3());
          model.position.sub(center);

          const pivot = new THREE.Group();
          pivot.add(model);
          const maxAxis = Math.max(size.x, size.y, size.z) || 1;
          pivot.scale.setScalar(CONFIG.modelSize / maxAxis);

          body = pivot;
          loadedModel = pivot;
          isImage = false;
          meteorGroup.add(pivot);
          renderFrame();
        },
        undefined,
        () => buildRock()
      );
    }

    function buildRock() {
      if (disposed) return;
      const geo = new THREE.IcosahedronGeometry(1.6, 2);
      const posAttr = geo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        const z = posAttr.getZ(i);
        const d =
          1 +
          0.18 * Math.sin(x * 3.1 + 1.3) * Math.sin(y * 2.7 + 0.7) * Math.sin(z * 3.3) +
          0.08 * Math.sin(x * 7 + y * 5 + z * 6);
        posAttr.setXYZ(i, x * d, y * d, z * d);
      }
      geo.computeVertexNormals();

      const rockMat = new THREE.MeshStandardMaterial({
        color: 0x262220, // --faint
        roughness: 0.9,
        metalness: 0.1,
        flatShading: true,
        emissive: 0x3a0d02,
        emissiveIntensity: 0.7,
      });

      const rock = new THREE.Mesh(geo, rockMat);
      cracksGeo = new THREE.EdgesGeometry(geo, 22);
      cracksMat = new THREE.LineBasicMaterial({
        color: 0xf36f21, // --link
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending,
      });
      rock.add(new THREE.LineSegments(cracksGeo, cracksMat));
      rock.renderOrder = 1;

      bodyGeo = geo;
      bodyMat = rockMat;
      body = rock;
      isImage = false;
      meteorGroup.add(rock);
      renderFrame();
    }

    function buildImage(url) {
      new THREE.TextureLoader().load(
        url,
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          loadedImgTex = tex;
          tex.colorSpace = THREE.SRGBColorSpace;
          const aspect = tex.image && tex.image.height ? tex.image.width / tex.image.height : 1;
          const mat = new THREE.MeshBasicMaterial({
            map: tex,
            transparent: true,
            depthWrite: false,
            blending: CONFIG.imageBlend === 'additive' ? THREE.AdditiveBlending : THREE.NormalBlending,
          });
          const geo = new THREE.PlaneGeometry(CONFIG.imageSize * aspect, CONFIG.imageSize);
          const plane = new THREE.Mesh(geo, mat);
          plane.renderOrder = 1;
          plane.rotation.z = THREE.MathUtils.degToRad(CONFIG.imageRotateDeg);

          bodyGeo = geo;
          bodyMat = mat;
          body = plane;
          isImage = true;
          meteorGroup.add(plane);
          renderFrame();
        },
        undefined,
        () => buildRock()
      );
    }

    CONFIG.modelUrl
      ? buildModel(CONFIG.modelUrl)
      : CONFIG.imageUrl
        ? buildImage(CONFIG.imageUrl)
        : buildRock();

    // Lights (used by the 3D model and low-poly rock)
    const ambient = new THREE.AmbientLight(0xfff4e8, 1.6);
    const pointLight = new THREE.PointLight(0xf36f21, 4.0, 24);
    pointLight.position.set(-1, 3, 4);
    const rimLight = new THREE.DirectionalLight(0xfda83a, 1.6);
    rimLight.position.set(-3, 3, -2);
    const keyLight = new THREE.DirectionalLight(0xfff4e8, 1.4);
    keyLight.position.set(3, 4, 5);
    scene.add(ambient, pointLight, rimLight, keyLight);

    // Viewport world metrics + anchor alignment
    let halfW = 5.5;
    let halfH = 3.1;
    let anchorX = 0;
    let anchorY = 0;

    const updateAnchorAndView = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      if (!w || !h) return;

      const aspect = w / h;
      const neededVisibleHeight = Math.max(6.2, 4.8 / Math.max(aspect, 0.25));
      camera.aspect = aspect;
      camera.position.z = neededVisibleHeight / (2 * tanHalfFov);
      camera.updateProjectionMatrix();

      halfH = neededVisibleHeight / 2;
      halfW = halfH * aspect;

      const isDesktop = window.innerWidth >= 1024;

      if (anchorRef && anchorRef.current) {
        const boxRect = box.getBoundingClientRect();
        const anchorRect = anchorRef.current.getBoundingClientRect();
        const cx = anchorRect.left + anchorRect.width / 2 - boxRect.left;
        const cy = anchorRect.top + anchorRect.height / 2 - boxRect.top;
        const ndcX = (cx / w) * 2 - 1;
        const ndcY = -((cy / h) * 2 - 1);
        anchorX = ndcX * halfW + CONFIG.offsetX;
        // On desktop, anchor the meteor on the hero's vertical middle line while keeping its horizontal column position
        anchorY = isDesktop ? 0 : ndcY * halfH;
      } else {
        anchorX = CONFIG.offsetX;
        anchorY = 0;
      }

      pointLight.position.set(anchorX - 3, anchorY + 2, 4);
    };

    // Full-screen embers particle system (subtle intensity, spread across entire hero)
    const count = CONFIG.embers;
    const positions = new Float32Array(count * 3);
    const velocities = [];

    const seedAllEmbers = () => {
      for (let i = 0; i < count; i++) {
        resetEmber(i, true);
      }
    };

    function resetEmber(i, first) {
      if (first) {
        // Initial spread throughout the entire visible screen
        positions[i * 3] = (Math.random() - 0.5) * halfW * 2.1;
        positions[i * 3 + 1] = (Math.random() - 0.5) * halfH * 2.1;
      } else {
        // Respawn either near the meteor (trail) or entering along the right/bottom edges
        const fromMeteor = Math.random() < 0.65;
        if (fromMeteor) {
          const a = Math.random() * 6.28;
          const r = 1.1 + Math.random() * 1.4;
          positions[i * 3] = anchorX + Math.cos(a) * r;
          positions[i * 3 + 1] = anchorY + Math.sin(a) * r;
        } else {
          const fromRight = Math.random() < 0.55;
          positions[i * 3] = fromRight ? halfW + 0.5 : (Math.random() - 0.3) * halfW * 2;
          positions[i * 3 + 1] = fromRight ? (Math.random() - 0.5) * halfH * 2 : -halfH - 0.5;
        }
      }
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.8;
      velocities[i] = [
        -(0.011 + Math.random() * 0.02),
        0.005 + Math.random() * 0.012,
      ];
    }

    const embersGeo = new THREE.BufferGeometry();
    embersGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const embersMat = new THREE.PointsMaterial({
      size: 0.13,
      map: glowTexture,
      color: 0xfda83a, // --amber
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const embers = new THREE.Points(embersGeo, embersMat);
    embers.renderOrder = 2;
    scene.add(embers);

    // Interaction, resizing & reduced-motion handling
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = motionQuery.matches;
    let mx = 0;
    let my = 0;
    let t = 0;
    let rafId = 0;

    const handlePointerMove = (e) => {
      if (reduceMotion) return;
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const handleResize = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      updateAnchorAndView();
      if (reduceMotion) {
        meteorGroup.position.set(anchorX, anchorY, 0);
        renderFrame();
      }
    };

    const tick = () => {
      if (disposed || reduceMotion) return;
      rafId = window.requestAnimationFrame(tick);

      const s = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
      t += 0.01;

      if (body && !isImage) {
        body.rotation.y += 0.004 + s * 0.03;
        body.rotation.x = Math.sin(t * 0.5) * 0.2;
      }
      if (body && isImage) {
        body.position.y = Math.sin(t) * 0.08;
        body.rotation.z = THREE.MathUtils.degToRad(CONFIG.imageRotateDeg) + Math.sin(t * 0.4) * 0.04;
      }

      for (let i = 0; i < count; i++) {
        positions[i * 3] += velocities[i][0];
        positions[i * 3 + 1] += velocities[i][1];
        if (positions[i * 3] < -halfW - 1 || positions[i * 3 + 1] > halfH + 1) {
          resetEmber(i, false);
        }
      }
      embersGeo.attributes.position.needsUpdate = true;

      if (cracksMat) cracksMat.opacity = 0.72 + 0.22 * Math.sin(t * 3);
      haloMat.opacity = 0.25 + 0.05 * Math.sin(t * 2.3);

      meteorGroup.position.x = anchorX;
      meteorGroup.position.y = anchorY + s * 1.2;
      meteorGroup.scale.setScalar(1 + s * 0.5);
      meteorGroup.rotation.y += (mx * 0.35 - meteorGroup.rotation.y) * 0.05;
      meteorGroup.rotation.x += (my * 0.25 - meteorGroup.rotation.x) * 0.05;

      // Subtle atmospheric drift on full-screen embers
      embers.position.x += (-mx * 0.25 - embers.position.x) * 0.03;
      embers.position.y += (-my * 0.15 - embers.position.y) * 0.03;

      renderFrame();
    };

    const applyMotionPreference = () => {
      reduceMotion = motionQuery.matches;
      window.cancelAnimationFrame(rafId);

      if (reduceMotion) {
        mx = 0;
        my = 0;
        meteorGroup.position.set(anchorX, anchorY, 0);
        meteorGroup.scale.setScalar(1);
        meteorGroup.rotation.set(0, 0, 0);
        embers.position.set(0, 0, 0);
        if (cracksMat) cracksMat.opacity = 0.82;
        haloMat.opacity = 0.28;
        renderFrame();
      } else {
        tick();
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(box);
    if (anchorRef && anchorRef.current) {
      resizeObserver.observe(anchorRef.current);
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    motionQuery.addEventListener('change', applyMotionPreference);

    handleResize();
    seedAllEmbers();
    embersGeo.attributes.position.needsUpdate = true;
    applyMotionPreference();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      motionQuery.removeEventListener('change', applyMotionPreference);

      glowTexture.dispose();
      haloMat.dispose();
      embersGeo.dispose();
      embersMat.dispose();
      if (bodyGeo) bodyGeo.dispose();
      if (bodyMat) bodyMat.dispose();
      if (cracksGeo) cracksGeo.dispose();
      if (cracksMat) cracksMat.dispose();
      if (loadedImgTex) loadedImgTex.dispose();
      if (loadedModel) disposeObject3D(loadedModel);
      renderer.dispose();
    };
  }, [anchorRef]);

  return (
    <div
      id="meteor"
      ref={boxRef}
      className={`relative w-full h-full pointer-events-none ${className}`.trim()}
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D meteor"
        className="absolute inset-0 block w-full h-full touch-pan-y pointer-events-none"
      />
    </div>
  );
}
