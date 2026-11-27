import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Sparkles, BookOpen, ChevronRight } from 'lucide-react';

export const Scene02Transition: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activePage, setActivePage] = useState(1);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = !isMobile;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 8.5 : 7.5);

    // Atmospheric lighting
    const ambientLight = new THREE.AmbientLight(0x512536, 1.4);
    scene.add(ambientLight);

    const goldSpot = new THREE.SpotLight(0xC6A46A, 3.5, 20, Math.PI / 4, 0.4);
    goldSpot.position.set(0, 6, 6);
    scene.add(goldSpot);

    const wineBack = new THREE.PointLight(0x7A2846, 2, 10);
    wineBack.position.set(0, -3, -2);
    scene.add(wineBack);

    // Book Group
    const bookGroup = new THREE.Group();
    scene.add(bookGroup);

    // Materials
    const coverMaterial = new THREE.MeshStandardMaterial({
      color: 0x32141F,
      roughness: 0.35,
      metalness: 0.2
    });

    const pageMaterial = new THREE.MeshStandardMaterial({
      color: 0xF4EFE6,
      roughness: 0.85,
      side: THREE.DoubleSide
    });

    // Left Page Leaf
    const leafGeo = new THREE.BoxGeometry(2.2, 3.0, 0.08);
    leafGeo.translate(-1.1, 0, 0); // pivot at spine

    const leftCover = new THREE.Mesh(leafGeo, coverMaterial);
    const rightCover = new THREE.Mesh(leafGeo, coverMaterial);
    rightCover.scale.x = -1; // pivot other way

    // Left and Right inner pages
    const pageThicknessGeo = new THREE.BoxGeometry(2.1, 2.9, 0.12);
    pageThicknessGeo.translate(-1.05, 0, 0.06);

    const leftPages = new THREE.Mesh(pageThicknessGeo, pageMaterial);
    const rightPages = new THREE.Mesh(pageThicknessGeo, pageMaterial);
    rightPages.scale.x = -1;

    leftCover.add(leftPages);
    rightCover.add(rightPages);

    bookGroup.add(leftCover);
    bookGroup.add(rightCover);

    // Golden Particles emanating from spine
    const particleCount = isMobile ? 60 : 140;
    const particleGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(particleCount * 3);
    const vels: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.4;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2.5;
      pos[i * 3 + 2] = Math.random() * 0.5;
      vels.push({
        x: (Math.random() - 0.5) * 0.02,
        y: Math.random() * 0.03 + 0.01,
        z: Math.random() * 0.03 + 0.015
      });
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0xC6A46A,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particleSystem = new THREE.Points(particleGeo, pMat);
    bookGroup.add(particleSystem);

    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Gentle floating hover
      bookGroup.position.y = Math.sin(time * 1.2) * 0.12;
      bookGroup.rotation.y = Math.sin(time * 0.8) * 0.15;
      bookGroup.rotation.x = 0.15 + Math.cos(time * 0.9) * 0.05;

      // Book open target angle (approx 65 degrees each side)
      const targetAngle = isOpen ? -1.15 : -0.2;
      leftCover.rotation.y += (targetAngle - leftCover.rotation.y) * 0.08;
      rightCover.rotation.y += (-targetAngle - rightCover.rotation.y) * 0.08;

      // Animate particles outward
      const positions = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += vels[i].x;
        positions[i * 3 + 1] += vels[i].y;
        positions[i * 3 + 2] += vels[i].z;

        // Reset if too far
        if (positions[i * 3 + 2] > 3 || positions[i * 3 + 1] > 3) {
          positions[i * 3] = (Math.random() - 0.5) * 0.3;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 2.0;
          positions[i * 3 + 2] = 0;
        }
      }
      particleGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationId);
      if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isOpen]);

  const quotes = [
    {
      page: 1,
      quote: "To write is to construct a sanctuary where the restless soul finally unpacks its grief, its wonder, and its untamed dreams.",
      theme: "The Author’s Philosophy"
    },
    {
      page: 2,
      quote: "A single drop of water can harbor the whispers of a thousand unforgotten nights.",
      theme: "From Whispers In The Water"
    },
    {
      page: 3,
      quote: "In seventeen syllables, the universe contracts, breathes, and mirrors your quietest heartbeat.",
      theme: "From Haiku Love"
    }
  ];

  return (
    <section
      id="transition-scene"
      className="relative min-h-[90vh] py-20 w-full flex items-center justify-center bg-gradient-to-b from-[#171416] via-[#32141F] to-[#171416] overflow-hidden"
    >
      {/* 3D Canvas Background for Floating Open Book */}
      <div
        ref={mountRef}
        className="absolute inset-0 pointer-events-none z-10 opacity-75"
      />

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Subtle Ornamental Header */}
        <div className="flex items-center gap-3 text-[#C6A46A] mb-4">
          <span className="w-12 h-[1px] bg-[#C6A46A]/40" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] font-semibold">
            SCENE II • THE LITERARY TRANSITION
          </span>
          <span className="w-12 h-[1px] bg-[#C6A46A]/40" />
        </div>

        <h2 className="font-cinzel text-3xl sm:text-5xl font-bold text-[#F4EFE6] tracking-tight mb-4">
          Open The Gate of Imagination
        </h2>

        <p className="font-editorial italic text-lg sm:text-2xl text-[#E7DDCC] max-w-2xl mx-auto leading-relaxed mb-8">
          "Every open book is a door into another universe. Turn the page to discover the storyteller behind these words."
        </p>

        {/* Interactive Illuminated Parchment Page */}
        <div className="w-full max-w-xl mx-auto p-8 rounded-xl bg-[#E7DDCC] text-[#171416] shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_40px_rgba(198,164,106,0.3)] border-4 border-[#C6A46A] relative mb-8 transform hover:scale-[1.01] transition-transform duration-500">
          
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-2 left-2 text-[#C6A46A] text-lg select-none">❧</div>
          <div className="absolute top-2 right-2 text-[#C6A46A] text-lg select-none">☙</div>
          <div className="absolute bottom-2 left-2 text-[#C6A46A] text-lg select-none">☙</div>
          <div className="absolute bottom-2 right-2 text-[#C6A46A] text-lg select-none">❧</div>

          <div className="text-left font-editorial space-y-4">
            <div className="flex items-center justify-between border-b border-[#171416]/20 pb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#512536] font-semibold">
                {quotes[activePage - 1].theme}
              </span>
              <span className="font-mono text-xs text-[#171416]/60">
                Folio 0{activePage} / 03
              </span>
            </div>

            <p className="text-xl sm:text-2xl italic leading-relaxed text-[#171416] pt-2">
              “{quotes[activePage - 1].quote}”
            </p>

            <div className="text-right pt-2 text-xs font-mono uppercase tracking-widest text-[#512536]">
              — Bidisha Bhattacharyya
            </div>
          </div>

          {/* Page Turn Interactive Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-[#171416]/15 mt-6">
            <button
              onClick={() => setActivePage((prev) => (prev > 1 ? prev - 1 : 3))}
              className="text-xs font-mono tracking-widest uppercase text-[#512536] hover:text-[#171416] font-bold transition-colors"
            >
              ← Previous Folio
            </button>

            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  onClick={() => setActivePage(num)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    activePage === num ? 'bg-[#512536] w-6' : 'bg-[#171416]/30'
                  }`}
                  aria-label={`Go to page ${num}`}
                />
              ))}
            </div>

            <button
              onClick={() => setActivePage((prev) => (prev < 3 ? prev + 1 : 1))}
              className="text-xs font-mono tracking-widest uppercase text-[#512536] hover:text-[#171416] font-bold transition-colors flex items-center gap-1"
            >
              <span>Next Folio</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 3D Open Toggle & Navigation CTA */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#512536] hover:bg-[#682f45] border border-[#C6A46A] text-[#F4EFE6] text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(198,164,106,0.3)]"
          >
            <BookOpen className="w-4 h-4 text-[#C6A46A]" />
            <span>{isOpen ? 'Close 3D Volume' : 'Unfurl 3D Volume'}</span>
          </button>

          <a
            href="#about"
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-transparent hover:bg-white/5 border border-white/20 text-[#E7DDCC] text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300"
          >
            <span>Enter The Storyteller’s Realm</span>
            <ChevronRight className="w-4 h-4 text-[#C6A46A]" />
          </a>
        </div>
      </div>
    </section>
  );
};
