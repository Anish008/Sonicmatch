'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ScrollHeadphones() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    headphones: THREE.Group;
    animationId?: number;
  } | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Setup scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create headphones group
    const headphones = new THREE.Group();

    // Materials
    const metalMaterial = new THREE.MeshStandardMaterial({
      color: 0x2c2c2c,
      metalness: 0.8,
      roughness: 0.2,
    });

    const cushionMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.1,
      roughness: 0.9,
    });

    const cableMaterial = new THREE.MeshStandardMaterial({
      color: 0x111111,
      metalness: 0.3,
      roughness: 0.7,
    });

    // Headband (arc)
    const headbandCurve = new THREE.EllipseCurve(
      0, 0,
      1.2, 1.2,
      Math.PI * 0.15, Math.PI * 0.85,
      false, 0
    );
    const headbandPoints = headbandCurve.getPoints(50);
    const headbandGeometry = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(
        headbandPoints.map(p => new THREE.Vector3(p.x, p.y, 0))
      ),
      50,
      0.06,
      8,
      false
    );
    const headband = new THREE.Mesh(headbandGeometry, metalMaterial);
    headphones.add(headband);

    // Left ear cup
    const leftCup = new THREE.Group();
    const cupGeometry = new THREE.CylinderGeometry(0.45, 0.45, 0.15, 32);
    const cupOuter = new THREE.Mesh(cupGeometry, metalMaterial);
    cupOuter.rotation.z = Math.PI / 2;
    leftCup.add(cupOuter);

    const cushionGeometry = new THREE.TorusGeometry(0.35, 0.08, 16, 32);
    const leftCushion = new THREE.Mesh(cushionGeometry, cushionMaterial);
    leftCushion.rotation.y = Math.PI / 2;
    leftCup.add(leftCushion);

    leftCup.position.set(-1.1, -0.3, 0);
    headphones.add(leftCup);

    // Right ear cup (mirror of left)
    const rightCup = leftCup.clone();
    rightCup.position.set(1.1, -0.3, 0);
    headphones.add(rightCup);

    // Connecting arms
    const armGeometry = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 8);

    const leftArm = new THREE.Mesh(armGeometry, metalMaterial);
    leftArm.position.set(-1.1, 0.3, 0);
    headphones.add(leftArm);

    const rightArm = new THREE.Mesh(armGeometry, metalMaterial);
    rightArm.position.set(1.1, 0.3, 0);
    headphones.add(rightArm);

    // Wired cable (coiled)
    const cablePoints: THREE.Vector3[] = [];
    const cableStart = new THREE.Vector3(-1.1, -0.6, 0);
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const angle = t * Math.PI * 6; // 3 full rotations
      const x = cableStart.x + Math.cos(angle) * 0.1;
      const y = cableStart.y - t * 1.5;
      const z = Math.sin(angle) * 0.1;
      cablePoints.push(new THREE.Vector3(x, y, z));
    }

    const cableCurve = new THREE.CatmullRomCurve3(cablePoints);
    const cableGeometry = new THREE.TubeGeometry(cableCurve, 80, 0.02, 8, false);
    const cable = new THREE.Mesh(cableGeometry, cableMaterial);
    headphones.add(cable);

    // Add jack plug at the end
    const jackGeometry = new THREE.CylinderGeometry(0.03, 0.04, 0.15, 8);
    const jack = new THREE.Mesh(jackGeometry, metalMaterial);
    const lastPoint = cablePoints[cablePoints.length - 1];
    jack.position.copy(lastPoint);
    jack.position.y -= 0.1;
    headphones.add(jack);

    scene.add(headphones);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const frontLight = new THREE.DirectionalLight(0xacff46, 1);
    frontLight.position.set(2, 2, 5);
    scene.add(frontLight);

    const backLight = new THREE.DirectionalLight(0xff2d55, 0.5);
    backLight.position.set(-2, -1, -3);
    scene.add(backLight);

    const topLight = new THREE.PointLight(0xffffff, 0.8);
    topLight.position.set(0, 3, 0);
    scene.add(topLight);

    // Store refs
    sceneRef.current = { scene, camera, renderer, headphones };

    // Handle scroll
    const handleScroll = () => {
      if (!sceneRef.current) return;
      const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      const rotation = scrollProgress * Math.PI * 4; // 2 full rotations
      sceneRef.current.headphones.rotation.y = rotation;
      sceneRef.current.headphones.rotation.x = Math.sin(rotation * 0.5) * 0.2;
    };

    window.addEventListener('scroll', handleScroll);

    // Handle resize
    const handleResize = () => {
      if (!canvasRef.current || !sceneRef.current) return;
      const width = canvasRef.current.clientWidth;
      const height = canvasRef.current.clientHeight;
      sceneRef.current.camera.aspect = width / height;
      sceneRef.current.camera.updateProjectionMatrix();
      sceneRef.current.renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    const animate = () => {
      if (!sceneRef.current) return;
      sceneRef.current.animationId = requestAnimationFrame(animate);
      sceneRef.current.renderer.render(sceneRef.current.scene, sceneRef.current.camera);
    };
    animate();

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (sceneRef.current?.animationId) {
        cancelAnimationFrame(sceneRef.current.animationId);
      }
      sceneRef.current?.renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
    </div>
  );
}
