"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 18;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xe89ba2, 3, 50);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x8e243f, 4, 50);
    pointLight2.position.set(-10, -10, 5);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0xe2ba84, 2, 50);
    pointLight3.position.set(0, 15, -5);
    scene.add(pointLight3);

    // 5. Create 3D Geometric Mesh (Sculptural Torus Knot + Wireframe outer shell)
    const geometry = new THREE.TorusKnotGeometry(3.2, 0.85, 128, 32, 2, 3);

    // Main glassy metallic material
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x4a121e,
      emissive: 0x22050b,
      roughness: 0.2,
      metalness: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      wireframe: false,
      transparent: true,
      opacity: 0.88,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Outer wireframe shell for extra depth & luxury feel
    const wireframeGeometry = new THREE.IcosahedronGeometry(5.8, 2);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0xe89ba2,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    scene.add(wireframeMesh);

    // Background floating subtle sparkles/dust
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 35;
      positions[i + 1] = (Math.random() - 0.5) * 35;
      positions[i + 2] = (Math.random() - 0.5) * 20;
    }
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0xe89ba2,
      transparent: true,
      opacity: 0.4,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 6. Scroll animation tracking
    let targetScroll = 0;
    let currentScroll = 0;

    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // 7. Resize handling
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);

      // Adjust scale for mobile screens
      if (window.innerWidth < 768) {
        mesh.scale.set(0.65, 0.65, 0.65);
        wireframeMesh.scale.set(0.65, 0.65, 0.65);
      } else {
        mesh.scale.set(1, 1, 1);
        wireframeMesh.scale.set(1, 1, 1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // 8. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth lerp for scroll position
      currentScroll += (targetScroll - currentScroll) * 0.05;

      // Base rotation
      mesh.rotation.x = elapsedTime * 0.2 + currentScroll * Math.PI * 2;
      mesh.rotation.y = elapsedTime * 0.25 + currentScroll * Math.PI * 3;

      wireframeMesh.rotation.x = -elapsedTime * 0.1 - currentScroll * Math.PI;
      wireframeMesh.rotation.y = elapsedTime * 0.15 + currentScroll * Math.PI;

      particles.rotation.y = elapsedTime * 0.03;

      // Move the 3D shape across screen as user scrolls down
      // From top-right towards bottom-left gracefully
      mesh.position.x = 4 - currentScroll * 8;
      mesh.position.y = currentScroll * 3 - 1;
      mesh.position.z = Math.sin(currentScroll * Math.PI) * 2;

      wireframeMesh.position.x = mesh.position.x;
      wireframeMesh.position.y = mesh.position.y;
      wireframeMesh.position.z = mesh.position.z;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      wireframeGeometry.dispose();
      wireframeMaterial.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-80"
      aria-hidden="true"
    />
  );
}
