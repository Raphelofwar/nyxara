import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";


function NyxaraPrime() {
  const coreRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);


  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.08;
    }

    if (shellRef.current) {
      shellRef.current.rotation.y -= delta * 0.035;
    }
  });


  return (
    <group>

      {/* STAR CORE */}

      <mesh ref={coreRef}>
        <sphereGeometry args={[1.55, 96, 96]} />

        <meshStandardMaterial
          color="#d8ffff"
          emissive="#42dfff"
          emissiveIntensity={6}
          roughness={0.18}
          toneMapped={false}
        />
      </mesh>


      {/* ENERGY SHELL */}

      <mesh
        ref={shellRef}
        scale={1.16}
      >
        <sphereGeometry args={[1.55, 48, 48]} />

        <meshBasicMaterial
          color="#45eaff"
          transparent
          opacity={0.1}
          wireframe
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>


      {/* OUTER CORONA */}

      <mesh scale={1.42}>
        <sphereGeometry args={[1.55, 64, 64]} />

        <meshBasicMaterial
          color="#286fff"
          transparent
          opacity={0.07}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>


      {/* STELLAR PARTICLES */}

      <Sparkles
        count={65}
        scale={4.7}
        size={5}
        speed={0.45}
        opacity={0.6}
        color="#84f4ff"
      />


      {/* STAR LIGHT */}

      <pointLight
        intensity={180}
        distance={45}
        color="#8beeff"
      />

    </group>
  );
}


export default NyxaraPrime;