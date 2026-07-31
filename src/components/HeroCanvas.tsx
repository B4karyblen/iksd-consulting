import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Brand-tinted environment map generated on-device from a 16x128 gradient.
 * Replaces drei's <Environment preset>, which downloads a ~1-2MB HDR from a
 * third-party CDN (raw.githack.com) on every page load.
 */
function useBrandEnvMap() {
  const gl = useThree((s) => s.gl);

  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "#ffd9a0");
    grad.addColorStop(0.35, "#f5a83f");
    grad.addColorStop(0.7, "#0c7d84");
    grad.addColorStop(1, "#04262a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const tex = new THREE.CanvasTexture(canvas);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;

    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromEquirectangular(tex).texture;
    pmrem.dispose();
    tex.dispose();
    return env;
  }, [gl]);
}

function GlassShape() {
  const ref = useRef<THREE.Mesh>(null);
  const target = useRef(new THREE.Vector2(0, 0));
  // Reused each frame — allocating a Vector2 inside useFrame churned the GC 60x/s.
  const pointer = useRef(new THREE.Vector2(0, 0));
  const envMap = useBrandEnvMap();

  useEffect(() => {
    return () => envMap?.dispose();
  }, [envMap]);

  useFrame((state, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;

    pointer.current.set(state.pointer.x, state.pointer.y);
    target.current.lerp(pointer.current, 0.06);

    mesh.rotation.y += delta * 0.15 + target.current.x * 0.02;
    // Drifting rotation/bob, inlined instead of pulling in drei's <Float>.
    mesh.rotation.x = target.current.y * 0.4 + Math.sin(t * 0.7) * 0.08;
    mesh.rotation.z = Math.cos(t * 0.5) * 0.06;
    mesh.position.x = target.current.x * 0.3;
    mesh.position.y = target.current.y * 0.2 + Math.sin(t * 0.9) * 0.12;
  });

  return (
    // No pointer handlers: they force r3f to raycast this mesh on every
    // pointermove, and nothing sits behind it to receive the event.
    <mesh ref={ref} scale={1.6}>
      {/* 128x24 segments instead of 220x32 — ~4x fewer triangles, no visible
          difference at this size. */}
      <torusKnotGeometry args={[1, 0.32, 128, 24]} />
      {/* three's built-in physical material. drei's MeshTransmissionMaterial
          rendered the scene to an offscreen buffer several times per frame
          (backside + samples); this is a single pass. */}
      <meshPhysicalMaterial
        color="#0c7d84"
        envMap={envMap}
        envMapIntensity={1.4}
        transmission={0.92}
        thickness={1.1}
        ior={1.4}
        roughness={0.08}
        metalness={0}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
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

export function HeroCanvas({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      // Pause the render loop entirely once the hero scrolls away, instead of
      // burning GPU at 60fps for the rest of the page.
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <Lights />
      <GlassShape />
    </Canvas>
  );
}

export default HeroCanvas;
