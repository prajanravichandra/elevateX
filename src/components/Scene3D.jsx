import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

function Particles({ count = 900 }) {
  const ref = useRef(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#f09a6f"
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Ring({ radius, tilt, speed, color }) {
  const ref = useRef(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * speed;
  });
  return (
    <mesh ref={ref} rotation={[tilt, tilt * 0.5, 0]}>
      <torusGeometry args={[radius, 0.01, 16, 120]} />
      <meshBasicMaterial color={color} transparent opacity={0.45} />
    </mesh>
  );
}

function Blob() {
  const mesh = useRef(null);
  const wire = useRef(null);
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.15;
      const px = state.pointer.x * 0.4;
      const py = state.pointer.y * 0.4;
      mesh.current.position.x += (px - mesh.current.position.x) * 0.04;
      mesh.current.position.y += (py - mesh.current.position.y) * 0.04;
    }
    if (wire.current) wire.current.rotation.y -= delta * 0.1;
  });

  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
        <Icosahedron ref={mesh} args={[1.5, 16]}>
          <MeshDistortMaterial
            color="#e0531e"
            emissive="#7a2710"
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.45}
            distort={0.45}
            speed={1.9}
          />
        </Icosahedron>
        <Icosahedron ref={wire} args={[2.05, 1]}>
          <meshBasicMaterial
            color="#f09a6f"
            wireframe
            transparent
            opacity={0.15}
          />
        </Icosahedron>
      </Float>
      <Ring radius={2.7} tilt={1.0} speed={0.22} color="#e0531e" />
      <Ring radius={3.3} tilt={-0.5} speed={-0.16} color="#f09a6f" />
    </group>
  );
}

// Self-contained WebGL accent — no external assets, safe behind proxies.
export default function Scene3D({ className = "" }) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={2.4} color="#ffd9c4" />
        <pointLight position={[-5, -3, 2]} intensity={3.5} color="#e0531e" />
        <pointLight position={[3, -2, 4]} intensity={1.5} color="#f5f1ea" />
        <Suspense fallback={null}>
          <Blob />
          <Particles />
        </Suspense>
      </Canvas>
    </div>
  );
}
