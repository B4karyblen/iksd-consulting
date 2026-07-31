import { Suspense, useRef } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Environment, MeshTransmissionMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

function GlassShape() {
  const ref = useRef<THREE.Mesh>(null);
  const target = useRef(new THREE.Vector2(0, 0));

  useFrame((state, delta) => {
    if (!ref.current) return;
    const { x, y } = state.pointer;
    target.current.lerp(new THREE.Vector2(x, y), 0.06);
    ref.current.rotation.y += delta * 0.15 + target.current.x * 0.02;
    ref.current.rotation.x = target.current.y * 0.4;
    ref.current.position.x = target.current.x * 0.3;
    ref.current.position.y = target.current.y * 0.2;
  });

  const onPointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
  };

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={ref} onPointerOver={onPointerOver} scale={1.6}>
        <torusKnotGeometry args={[1, 0.32, 220, 32]} />
        <MeshTransmissionMaterial
          backside
          samples={6}
          thickness={0.6}
          chromaticAberration={0.18}
          anisotropy={0.4}
          distortion={0.4}
          distortionScale={0.4}
          temporalDistortion={0.1}
          ior={1.4}
          roughness={0.05}
          color={"#0c7d84"}
        />
      </mesh>
    </Float>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#f5a83f" />
      <directionalLight position={[-5, -3, -2]} intensity={0.8} color="#0c7d84" />
    </>
  );
}

export function HeroCanvas() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <Lights />
        <GlassShape />
        <Environment preset="sunset" />
      </Suspense>
    </Canvas>
  );
}
