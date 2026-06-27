import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const NetworkParticles = () => {
  const pointsRef = useRef();
  const particleCount = 800;

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.5 + Math.random() * 2;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      pointsRef.current.rotation.z = state.clock.elapsedTime * 0.02;
      
      // Mouse parallax
      pointsRef.current.rotation.x += (state.pointer.y * 0.3 - pointsRef.current.rotation.x) * 0.05;
      pointsRef.current.rotation.y += (state.pointer.x * 0.3 - pointsRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#14F195" size={0.03} sizeAttenuation={true} depthWrite={false} opacity={0.8} />
    </Points>
  );
};

export default function Hero3D() {
  const globeRef = useRef();
  const ringsRef = useRef();

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.003;
      // Mouse parallax for globe
      globeRef.current.rotation.x = THREE.MathUtils.lerp(globeRef.current.rotation.x, state.pointer.y * 0.2, 0.05);
      globeRef.current.rotation.y = THREE.MathUtils.lerp(globeRef.current.rotation.y, state.pointer.x * 0.2 + state.clock.elapsedTime * 0.05, 0.05);
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.x = Math.PI / 2;
      ringsRef.current.scale.x = ringsRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 10]} intensity={2} color="#00F5FF" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#7B2EFF" />
      
      {/* Core Globe */}
      <group ref={globeRef}>
        <Sphere args={[2, 64, 64]}>
          <meshPhongMaterial 
            color="#0B1120" 
            emissive="#001133" 
            wireframe 
            transparent 
            opacity={0.3} 
          />
        </Sphere>
        
        {/* Security Shield */}
        <Sphere args={[2.2, 32, 32]}>
          <meshBasicMaterial 
            color="#00F5FF" 
            wireframe 
            transparent 
            opacity={0.05} 
            blending={THREE.AdditiveBlending}
          />
        </Sphere>
      </group>

      {/* Radar Ring */}
      <mesh ref={ringsRef}>
        <ringGeometry args={[2.4, 2.45, 64]} />
        <meshBasicMaterial color="#7B2EFF" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      <NetworkParticles />
    </group>
  );
}
