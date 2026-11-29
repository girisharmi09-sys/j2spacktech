import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows, RoundedBox, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

function StandUpPouch3D({ position, rotation, color = '#246BFE', metalness = 0.35, roughness = 0.22 }) {
  const meshRef = useRef();
  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={meshRef} position={position} rotation={rotation}>
        {/* Main pouch body */}
        <RoundedBox args={[1.35, 1.95, 0.38]} radius={0.08} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial
            color={color}
            metalness={metalness}
            roughness={roughness}
            envMapIntensity={1.2}
          />
        </RoundedBox>
        {/* Top seal strip */}
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[1.32, 0.14, 0.06]} />
          <meshStandardMaterial color="#D9DEE5" metalness={0.6} roughness={0.25} />
        </mesh>
        {/* Label accent band */}
        <mesh position={[0, 0.05, 0.195]}>
          <planeGeometry args={[1.05, 0.72]} />
          <meshStandardMaterial color="#FFFFFF" metalness={0.1} roughness={0.4} />
        </mesh>
        {/* Accent stripe */}
        <mesh position={[0, -0.45, 0.195]}>
          <planeGeometry args={[1.05, 0.12]} />
          <meshStandardMaterial color="#246BFE" metalness={0.3} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

function PackagingRoll3D({ position, rotation }) {
  return (
    <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.35}>
      <group position={position} rotation={rotation}>
        {/* Outer film roll */}
        <Cylinder args={[0.52, 0.52, 1.6, 36]} castShadow receiveShadow>
          <meshStandardMaterial
            color="#D9DEE5"
            metalness={0.75}
            roughness={0.18}
            envMapIntensity={1.4}
          />
        </Cylinder>
        {/* Inner core */}
        <Cylinder args={[0.2, 0.2, 1.64, 24]}>
          <meshStandardMaterial color="#171B24" roughness={0.7} />
        </Cylinder>
      </group>
    </Float>
  );
}

function PPWovenBag3D({ position, rotation }) {
  return (
    <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.4}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[1.55, 2.05, 0.48]} radius={0.07} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial
            color="#F4F6F9"
            metalness={0.08}
            roughness={0.68}
          />
        </RoundedBox>
        {/* Woven top stitched seam */}
        <mesh position={[0, 0.96, 0]}>
          <boxGeometry args={[1.52, 0.1, 0.12]} />
          <meshStandardMaterial color="#246BFE" roughness={0.5} />
        </mesh>
        {/* Brand print band */}
        <mesh position={[0, 0.15, 0.245]}>
          <planeGeometry args={[1.18, 0.82]} />
          <meshStandardMaterial color="#101D35" roughness={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

function SceneRig({ isMobile }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    if (!isMobile) {
      const targetX = state.pointer.x * 0.22;
      const targetY = state.pointer.y * 0.12;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, 0.05);
    } else {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Centerpiece Metallic Stand-Up Pouch */}
      <StandUpPouch3D
        position={[0, 0.1, 0.3]}
        rotation={[0.05, -0.18, 0.03]}
        color="#192B4D"
        metalness={0.65}
        roughness={0.2}
      />

      {/* Right Matte/Glossy Pouch */}
      {!isMobile && (
        <StandUpPouch3D
          position={[1.75, -0.2, -0.45]}
          rotation={[-0.06, -0.45, -0.05]}
          color="#246BFE"
          metalness={0.25}
          roughness={0.18}
        />
      )}

      {/* Left PP Woven Bag */}
      <PPWovenBag3D
        position={isMobile ? [-1.15, -0.25, -0.4] : [-1.75, -0.15, -0.35]}
        rotation={[0.04, 0.38, 0.04]}
      />

      {/* Top-Right Flexible Packaging Roll */}
      {!isMobile && (
        <PackagingRoll3D
          position={[1.45, 1.35, -0.85]}
          rotation={[0.45, 0.3, Math.PI / 2.4]}
        />
      )}
    </group>
  );
}

function StaticFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="relative w-64 h-80 rounded-2xl bg-gradient-to-br from-navy-light via-navy to-charcoal border border-white/15 shadow-2xl flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-32 rounded-xl bg-gradient-to-tr from-electric to-blue-400 shadow-glow mb-4 flex items-center justify-center">
          <span className="text-white font-extrabold text-xl tracking-tight">J2S</span>
        </div>
        <p className="text-white font-semibold text-sm">Custom Flexible &amp; PP Woven Packaging</p>
        <p className="text-silver/70 text-xs mt-1">Glossy • Matte • Metallic • Holographic</p>
      </div>
    </div>
  );
}

export default function ThreeDHero() {
  const [webglSupported, setWebglSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!webglSupported) {
    return <StaticFallback />;
  }

  return (
    <div className="w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[520px]">
      <Suspense fallback={<StaticFallback />}>
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.25] : [1, 2]}
          camera={{ position: [0, 0.2, 5.4], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight
            position={[5, 6, 5]}
            intensity={1.5}
            castShadow={!isMobile}
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight position={[-4, -2, 3]} intensity={0.8} color="#246BFE" />
          <Environment preset="city" />
          <SceneRig isMobile={isMobile} />
          {!isMobile && (
            <ContactShadows
              position={[0, -1.65, 0]}
              opacity={0.42}
              scale={10}
              blur={2.4}
              far={4}
            />
          )}
        </Canvas>
      </Suspense>
    </div>
  );
}
