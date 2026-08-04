import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Hero3DCanvasProps {
  interactive?: boolean;
}

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ interactive = true }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLowPower, setIsLowPower] = useState(false);
  const [canvasError, setCanvasError] = useState(false);

  useEffect(() => {
    // Check if device prefers reduced motion or is small mobile
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isMobile = window.innerWidth < 768;
    if (mediaQuery.matches || (isMobile && navigator.maxTouchPoints > 2)) {
      setIsLowPower(true);
    }

    const container = containerRef.current;
    if (!container) return;

    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let renderer: THREE.WebGLRenderer;
    let animationFrameId: number;
    let phoneGroup: THREE.Group;
    let particleSystem: THREE.Points;
    let ringGroup: THREE.Group;
    let spheres: THREE.Mesh[] = [];

    // Mouse coordinates target
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      if (!interactive) return;
      const { innerWidth, innerHeight } = window;
      targetX = (event.clientX / innerWidth - 0.5) * 0.8;
      targetY = (event.clientY / innerHeight - 0.5) * 0.8;
    };

    try {
      const width = container.clientWidth || 400;
      const height = container.clientHeight || 450;

      // 1. Scene setup
      scene = new THREE.Scene();

      // 2. Camera setup
      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(0, 0, 8.5);

      // 3. Renderer setup
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      container.appendChild(renderer.domElement);

      // 4. Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
      scene.add(ambientLight);

      const mainLight = new THREE.DirectionalLight(0x4285f4, 3.5);
      mainLight.position.set(5, 8, 5);
      mainLight.castShadow = true;
      scene.add(mainLight);

      const fillLight = new THREE.DirectionalLight(0x34a853, 2.5);
      fillLight.position.set(-5, -4, 4);
      scene.add(fillLight);

      const rimLight = new THREE.PointLight(0xea4335, 3, 20);
      rimLight.position.set(0, 4, -4);
      scene.add(rimLight);

      // 5. Build 3D Smartphone Model Group
      phoneGroup = new THREE.Group();

      // Phone Body
      const bodyGeometry = new THREE.BoxGeometry(2.4, 4.8, 0.2, 4, 4, 4);
      const bodyMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x18181b,
        metalness: 0.85,
        roughness: 0.2,
        clearcoat: 0.8,
        clearcoatRoughness: 0.1,
      });
      const phoneBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
      phoneBody.castShadow = true;
      phoneBody.receiveShadow = true;
      phoneGroup.add(phoneBody);

      // Outer Metallic Rim
      const rimGeometry = new THREE.BoxGeometry(2.48, 4.88, 0.22);
      const rimMaterial = new THREE.MeshStandardMaterial({
        color: 0x3f3f46,
        metalness: 0.9,
        roughness: 0.1,
      });
      const phoneRim = new THREE.Mesh(rimGeometry, rimMaterial);
      phoneGroup.add(phoneRim);

      // Screen Glass Layer (Glowing Display)
      const screenGeometry = new THREE.PlaneGeometry(2.2, 4.5);
      const screenMaterial = new THREE.MeshBasicMaterial({
        color: 0x09090b,
      });
      const phoneScreen = new THREE.Mesh(screenGeometry, screenMaterial);
      phoneScreen.position.z = 0.11;
      phoneGroup.add(phoneScreen);

      // Display App UI Elements on Phone Screen
      // Header Bar
      const headerGeo = new THREE.PlaneGeometry(2.0, 0.35);
      const headerMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
      const headerMesh = new THREE.Mesh(headerGeo, headerMat);
      headerMesh.position.set(0, 1.9, 0.12);
      phoneGroup.add(headerMesh);

      // Camera Punch hole
      const cameraGeo = new THREE.CircleGeometry(0.06, 16);
      const cameraMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
      const cameraMesh = new THREE.Mesh(cameraGeo, cameraMat);
      cameraMesh.position.set(0, 2.0, 0.13);
      phoneGroup.add(cameraMesh);

      // App Icon Cards on Screen
      const cardColors = [0x4285f4, 0xea4335, 0xfbbc04, 0x34a853];
      cardColors.forEach((col, idx) => {
        const cardGeo = new THREE.PlaneGeometry(0.85, 0.85);
        const cardMat = new THREE.MeshStandardMaterial({
          color: col,
          roughness: 0.3,
          metalness: 0.2,
        });
        const cardMesh = new THREE.Mesh(cardGeo, cardMat);
        const x = (idx % 2 === 0 ? -0.5 : 0.5);
        const y = idx < 2 ? 1.0 : -0.1;
        cardMesh.position.set(x, y, 0.12);
        phoneGroup.add(cardMesh);
      });

      // Target API 35 Badge on Screen
      const badgeGeo = new THREE.PlaneGeometry(1.8, 0.6);
      const badgeMat = new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        roughness: 0.2,
        metalness: 0.5,
      });
      const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
      badgeMesh.position.set(0, -1.4, 0.12);
      phoneGroup.add(badgeMesh);

      phoneGroup.rotation.y = -0.25;
      phoneGroup.rotation.x = 0.15;
      scene.add(phoneGroup);

      // 6. Orbiting Google Play Colored Spheres (Blue, Red, Yellow, Green)
      const sphereColors = [0x4285f4, 0xea4335, 0xfbbc04, 0x34a853];
      sphereColors.forEach((color, i) => {
        const sphereGeo = new THREE.SphereGeometry(0.22, 24, 24);
        const sphereMat = new THREE.MeshStandardMaterial({
          color: color,
          roughness: 0.2,
          metalness: 0.6,
          emissive: color,
          emissiveIntensity: 0.2,
        });
        const sphere = new THREE.Mesh(sphereGeo, sphereMat);
        spheres.push(sphere);
        scene.add(sphere);
      });

      // 7. Orbiting Tech Rings
      ringGroup = new THREE.Group();
      const ringGeo = new THREE.TorusGeometry(3.2, 0.02, 16, 100);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.4,
      });
      const ring1 = new THREE.Mesh(ringGeo, ringMat);
      ring1.rotation.x = Math.PI / 3;
      ringGroup.add(ring1);

      const ring2 = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
        color: 0x10b981,
        transparent: true,
        opacity: 0.3,
      }));
      ring2.rotation.y = Math.PI / 4;
      ringGroup.add(ring2);

      scene.add(ringGroup);

      // 8. Particles Background
      const particleCount = 200;
      const particleGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 16;
        positions[i + 1] = (Math.random() - 0.5) * 16;
        positions[i + 2] = (Math.random() - 0.5) * 10 - 2;

        colors[i] = 0.3 + Math.random() * 0.4;
        colors[i + 1] = 0.5 + Math.random() * 0.5;
        colors[i + 2] = 0.9 + Math.random() * 0.1;
      }

      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
      });

      particleSystem = new THREE.Points(particleGeo, particleMat);
      scene.add(particleSystem);

      // Event listener for mouse movement
      window.addEventListener('mousemove', handleMouseMove);

      // 9. Animation Loop
      let clock = new THREE.Clock();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        // Smooth Interpolation for Mouse Parallax
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;

        // Rotate Phone Group
        phoneGroup.rotation.y = -0.25 + Math.sin(elapsedTime * 0.8) * 0.1 + currentX * 0.5;
        phoneGroup.rotation.x = 0.15 + Math.cos(elapsedTime * 0.6) * 0.05 - currentY * 0.5;
        phoneGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.15;

        // Rotate Rings
        if (ringGroup) {
          ringGroup.rotation.z = elapsedTime * 0.15;
          ringGroup.rotation.x = Math.sin(elapsedTime * 0.1) * 0.5;
        }

        // Rotate Particles
        if (particleSystem) {
          particleSystem.rotation.y = elapsedTime * 0.03;
        }

        // Orbit Spheres
        spheres.forEach((sphere, i) => {
          const angle = elapsedTime * 1.2 + (i * Math.PI) / 2;
          const radius = 2.8;
          sphere.position.x = Math.cos(angle) * radius;
          sphere.position.y = Math.sin(angle * 1.5) * 0.8;
          sphere.position.z = Math.sin(angle) * radius;
        });

        renderer.render(scene, camera);
      };

      animate();

      // Resize Handler
      const handleResize = () => {
        if (!container) return;
        const newW = container.clientWidth;
        const newH = container.clientHeight;
        if (newW > 0 && newH > 0) {
          camera.aspect = newW / newH;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
        }
      };

      const resizeObserver = new ResizeObserver(() => {
        handleResize();
      });
      resizeObserver.observe(container);

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('mousemove', handleMouseMove);
        resizeObserver.disconnect();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      };
    } catch (err) {
      console.warn('WebGL initialization fallback triggered:', err);
      setCanvasError(true);
    }
  }, [interactive]);

  if (isLowPower || canvasError) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center relative select-none">
        {/* CSS 3D Fallback Card */}
        <div className="relative w-64 h-96 bg-zinc-900 border border-zinc-700/80 rounded-3xl p-4 shadow-2xl flex flex-col justify-between transform hover:rotate-2 transition-transform duration-500 overflow-hidden">
          <div className="w-16 h-4 bg-zinc-800 rounded-full mx-auto" />
          <div className="text-center my-auto space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-emerald-500 to-amber-500 p-0.5 mx-auto shadow-lg shadow-blue-500/30">
              <div className="w-full h-full bg-zinc-950 rounded-[14px] flex items-center justify-center text-xl font-bold text-white">
                35
              </div>
            </div>
            <h4 className="text-white font-bold text-lg">Google Play 2026</h4>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30">
              16 KB Page Aligned
            </span>
          </div>
          <div className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-center text-xs">
            100% Release Ready
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-[380px] sm:h-[450px] relative flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible pointer-events-auto"
      aria-label="Interactive 3D Android Smartphone Model"
    />
  );
};
