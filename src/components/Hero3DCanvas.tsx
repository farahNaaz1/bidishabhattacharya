import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Hero3DCanvasProps {
  onLoaded?: () => void;
}

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ onLoaded }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check WebGL availability
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      console.warn('WebGL initialization failed, falling back to atmospheric CSS', e);
      if (onLoaded) onLoaded();
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = !isMobile;
    if (!isMobile) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x171416, 0.045);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 11 : 9);

    // --- Atmospheric Lights ---
    const ambientLight = new THREE.AmbientLight(0x512536, 1.2);
    scene.add(ambientLight);

    const goldKeyLight = new THREE.DirectionalLight(0xC6A46A, isMobile ? 1.8 : 2.5);
    goldKeyLight.position.set(5, 6, 6);
    if (!isMobile) goldKeyLight.castShadow = true;
    scene.add(goldKeyLight);

    const burgundyFill = new THREE.PointLight(0x7A2846, 2.5, 15);
    burgundyFill.position.set(-6, -2, 4);
    scene.add(burgundyFill);

    const rimLight = new THREE.PointLight(0xF4EFE6, 1.2, 12);
    rimLight.position.set(0, 5, -2);
    scene.add(rimLight);

    // --- Particle System (Golden Dust & Embers) ---
    const particleCount = isMobile ? 80 : 200;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      scales[i] = Math.random() * 0.04 + 0.015;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    // Simple circle particle texture
    const particleCanvas = document.createElement('canvas');
    particleCanvas.width = 32;
    particleCanvas.height = 32;
    const pctx = particleCanvas.getContext('2d');
    if (pctx) {
      const grad = pctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255, 230, 180, 1)');
      grad.addColorStop(0.4, 'rgba(198, 164, 106, 0.8)');
      grad.addColorStop(1, 'rgba(81, 37, 54, 0)');
      pctx.fillStyle = grad;
      pctx.fillRect(0, 0, 32, 32);
    }
    const particleTexture = new THREE.CanvasTexture(particleCanvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xC6A46A
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // --- Floating 3D Books with Leather/Parchment Textures ---
    const createBookMesh = (
      width: number,
      height: number,
      depth: number,
      coverColor: number,
      spineColor: number
    ) => {
      const bookGroup = new THREE.Group();

      // Cover
      const coverGeo = new THREE.BoxGeometry(width, height, depth);
      const coverMat = new THREE.MeshStandardMaterial({
        color: coverColor,
        roughness: 0.45,
        metalness: 0.15,
      });

      // Gold spine edge details
      const spineGeo = new THREE.BoxGeometry(depth * 1.05, height * 1.02, depth * 0.2);
      const goldMat = new THREE.MeshStandardMaterial({
        color: spineColor || 0xC6A46A,
        roughness: 0.3,
        metalness: 0.8,
      });

      // Pages
      const pagesGeo = new THREE.BoxGeometry(width * 0.94, height * 0.95, depth * 0.88);
      const pagesMat = new THREE.MeshStandardMaterial({
        color: 0xE7DDCC,
        roughness: 0.9,
      });

      const coverMesh = new THREE.Mesh(coverGeo, coverMat);
      coverMesh.castShadow = true;
      coverMesh.receiveShadow = true;

      const pagesMesh = new THREE.Mesh(pagesGeo, pagesMat);
      pagesMesh.position.x = width * 0.02;

      const spineMesh = new THREE.Mesh(spineGeo, goldMat);
      spineMesh.position.x = -width * 0.49;

      bookGroup.add(coverMesh);
      bookGroup.add(pagesMesh);
      bookGroup.add(spineMesh);

      return bookGroup;
    };

    // Book 1: Left floating volume
    const book1 = createBookMesh(1.5, 2.2, 0.35, 0x32141F, 0xC6A46A);
    book1.position.set(-4.6, 1.2, -1.5);
    book1.rotation.set(0.3, 0.6, -0.2);
    scene.add(book1);

    // Book 2: Right floating volume
    const book2 = createBookMesh(1.4, 2.0, 0.3, 0x512536, 0xC6A46A);
    book2.position.set(4.8, -1.5, -2.0);
    book2.rotation.set(-0.4, -0.5, 0.3);
    scene.add(book2);

    // Book 3: Top subtle hovering book
    const book3 = createBookMesh(1.2, 1.8, 0.25, 0x1E1418, 0xC6A46A);
    book3.position.set(-3.2, -2.6, -3);
    book3.rotation.set(0.5, 0.2, 0.4);
    scene.add(book3);

    // --- Floating Open Pages ---
    const pageGeo = new THREE.PlaneGeometry(0.7, 0.9, 10, 10);
    // Curl the page slightly
    const pos = pageGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      pos.setZ(i, Math.sin(x * 3) * 0.08);
    }
    pageGeo.computeVertexNormals();

    const pageMat = new THREE.MeshStandardMaterial({
      color: 0xE7DDCC,
      roughness: 0.8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    });

    const floatingPages: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const page = new THREE.Mesh(pageGeo, pageMat);
      page.position.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4
      );
      page.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      scene.add(page);
      floatingPages.push(page);
    }

    // --- Mouse Parallax Tracking ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 1.5;
      targetY = -y * 1.5;
    };

    window.addEventListener('mousemove', onMouseMove);

    // --- Resize Handler ---
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', onResize);

    // --- Animation Loop ---
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth camera interpolation
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;
      camera.position.x = mouseX * 0.8;
      camera.position.y = mouseY * 0.8;
      camera.lookAt(0, 0, 0);

      // Book 1 motion
      book1.rotation.y = 0.6 + Math.sin(elapsedTime * 0.5) * 0.15;
      book1.position.y = 1.2 + Math.cos(elapsedTime * 0.7) * 0.2;

      // Book 2 motion
      book2.rotation.y = -0.5 + Math.cos(elapsedTime * 0.6) * 0.18;
      book2.position.y = -1.5 + Math.sin(elapsedTime * 0.8) * 0.25;

      // Book 3 motion
      book3.rotation.z = 0.4 + Math.sin(elapsedTime * 0.4) * 0.1;
      book3.position.y = -2.6 + Math.sin(elapsedTime * 0.6) * 0.15;

      // Pages gentle drifting
      floatingPages.forEach((p, idx) => {
        p.rotation.x += 0.003 * (idx % 2 === 0 ? 1 : -1);
        p.rotation.y += 0.005;
        p.position.y += Math.sin(elapsedTime + idx) * 0.003;
      });

      // Slowly rotate particle field
      particles.rotation.y = elapsedTime * 0.03;
      particles.rotation.x = Math.sin(elapsedTime * 0.02) * 0.05;

      renderer.render(scene, camera);
    };

    animate();
    if (onLoaded) onLoaded();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onLoaded]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ opacity: 0.95 }}
    />
  );
};
