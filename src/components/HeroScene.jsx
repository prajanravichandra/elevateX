import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

/* Drifting particle shell — fully procedural, no external assets. */
function Particles({ count = 1400 }) {
  const ref = useRef(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // distribute in a spherical shell for depth
      const r = 3.2 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
    ref.current.rotation.x += delta * 0.01;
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
        size={0.035}
        color="#f09a6f"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* Thin orbiting ring */
function Ring({ radius = 2.4, tilt = 0, color = "#e0531e", speed = 0.3 }) {
  const ref = useRef(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * speed;
  });
  return (
    <mesh ref={ref} rotation={[tilt, tilt * 0.6, 0]}>
      <torusGeometry args={[radius, 0.012, 16, 120]} />
      <meshBasicMaterial color={color} transparent opacity={0.5} />
    </mesh>
  );
}

/* Small light orbiting the core */
function Orbiter({ radius = 2.4, speed = 0.6, offset = 0, color = "#f5f1ea" }) {
  const ref = useRef(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offset;
    if (ref.current) {
      ref.current.position.set(
        Math.cos(t) * radius,
        Math.sin(t * 1.3) * radius * 0.4,
        Math.sin(t) * radius
      );
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.07, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
      />
    </mesh>
  );
}

function CrystalCluster() {
  const group = useRef(null);
  const wire = useRef(null);

  useFrame((state, delta) => {
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.12;
      wire.current.rotation.x += delta * 0.05;
    }
    if (group.current) {
      // smooth parallax toward pointer
      const tx = state.pointer.y * 0.25;
      const ty = state.pointer.x * 0.4;
      group.current.rotation.x += (tx - group.current.rotation.x) * 0.05;
      group.current.rotation.y += (ty - group.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.1}>
        {/* solid morphing core */}
        <Icosahedron args={[1.35, 16]}>
          <MeshDistortMaterial
            color="#e0531e"
            emissive="#7a2710"
            emissiveIntensity={0.5}
            roughness={0.2}
            metalness={0.5}
            distort={0.45}
            speed={2}
          />
        </Icosahedron>
        {/* wireframe shell */}
        <Icosahedron ref={wire} args={[1.95, 1]}>
          <meshBasicMaterial
            color="#f09a6f"
            wireframe
            transparent
            opacity={0.18}
          />
        </Icosahedron>
      </Float>

      <Ring radius={2.5} tilt={1.1} color="#e0531e" speed={0.25} />
      <Ring radius={3.1} tilt={-0.6} color="#f09a6f" speed={-0.18} />
      <Orbiter radius={2.5} speed={0.7} offset={0} color="#f5f1ea" />
      <Orbiter radius={3.1} speed={-0.5} offset={2} color="#e0531e" />
    </group>
  );
}

export default function HeroScene({ className = "" }) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={2.4} color="#ffd9c4" />
        <pointLight position={[-6, -2, 3]} intensity={4} color="#e0531e" />
        <pointLight position={[4, 3, 5]} intensity={2} color="#f5f1ea" />
        <Suspense fallback={null}>
          <CrystalCluster />
          <Particles />
        </Suspense>
      </Canvas>
    </div>
  );
}
