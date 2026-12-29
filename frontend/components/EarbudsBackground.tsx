'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF } from '@react-three/drei';
import { useReducedMotion, useScroll } from 'framer-motion';
import * as THREE from 'three';

const MODEL = '/models/earbuds-case.glb';

// Tune these
const TURNS = 1; // full rotations over the whole page
const START_ANGLE = -0.45; // angle at the top of the page (radians)
const OPEN_FROM = 0.04; // scroll progress where the lid starts to open
const OPEN_TO = 0.55; // scroll progress where the buds are fully out
const SCALE_CLOSED = 0.62;
const SCALE_OPEN = 0.46;

// Facts about this model: the clip opens from 0.5s to 2.5s, then closes again
const CLIP_START = 0.5;
const CLIP_END = 2.5;
const CENTER_X = 1.435;
const CENTER_Y_CLOSED = -0.54;
const CENTER_Y_OPEN = 1.75;

const { clamp, lerp } = THREE.MathUtils;

function EarbudsCase() {
  const root = useRef<THREE.Group>(null);
  const offset = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(MODEL);
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const invalidate = useThree((s) => s.invalidate);
  const narrow = useThree((s) => s.size.width < s.size.height);

  const mixer = useMemo(() => {
    const m = new THREE.AnimationMixer(scene);
    m.clipAction(animations[0]).play();
    return m;
  }, [scene, animations]);

  // Redraw only when the scroll position changes
  useEffect(
    () => scrollYProgress.on('change', () => invalidate()),
    [scrollYProgress, invalidate]
  );

  // The pose depends only on scroll position: no time, no autoplay
  useFrame(() => {
    if (!root.current || !offset.current) return;
    const p = reduced ? OPEN_TO : scrollYProgress.get();
    const open = clamp((p - OPEN_FROM) / (OPEN_TO - OPEN_FROM), 0, 1);

    mixer.setTime(lerp(CLIP_START, CLIP_END, open));
    root.current.rotation.y =
      START_ANGLE + (reduced ? 0 : p * Math.PI * 2 * TURNS);
    root.current.scale.setScalar(
      lerp(SCALE_CLOSED, SCALE_OPEN, open) * (narrow ? 0.55 : 1)
    );
    offset.current.position.set(
      -CENTER_X,
      -lerp(CENTER_Y_CLOSED, CENTER_Y_OPEN, open),
      0
    );
  });

  return (
    <group rotation-x={0.18}>
      <group ref={root}>
        <group ref={offset}>
          <primitive object={scene} />
        </group>
      </group>
    </group>
  );
}

// Light mode needs darker lighting so white case stands out
function Lights({ isLight }: { isLight: boolean }) {
  if (isLight) {
    return (
      <>
        <directionalLight position={[4, 5, 6]} intensity={0.6} />
        <directionalLight position={[-5, 2, -4]} intensity={1.5} color="#E91E63" />
        <ambientLight intensity={0.3} />
      </>
    );
  }
  return (
    <>
      <directionalLight position={[4, 5, 6]} intensity={1.2} />
      <directionalLight position={[-5, 2, -4]} intensity={3} color="#FF2D55" />
    </>
  );
}

export default function EarbudsBackground() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      setIsLight(document.documentElement.getAttribute('data-theme') === 'light');
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {/* @ts-expect-error - monorepo @types/react version mismatch */}
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 35 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Lights isLight={isLight} />
        <Suspense fallback={null}>
          <EarbudsCase />
<Environment resolution={256} frames={1}>
            {/* @ts-expect-error - monorepo @types/react version mismatch */}
            <Lightformer intensity={isLight ? 1 : 2} position={[0, 5, 2]} scale={[8, 3, 1]} rotation-x={Math.PI / 2} />
            {/* @ts-expect-error - monorepo @types/react version mismatch */}
            <Lightformer intensity={isLight ? 0.6 : 1.2} position={[5, 1, 4]} scale={[3, 6, 1]} target={[0, 0, 0]} />
            {/* @ts-expect-error - monorepo @types/react version mismatch */}
            <Lightformer intensity={isLight ? 0.3 : 0.6} position={[-5, 0, 4]} scale={[3, 6, 1]} target={[0, 0, 0]} />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL);
