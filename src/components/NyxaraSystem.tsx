import {
  useEffect,
  useMemo,
  useRef,
} from "react";

import {
  useFrame,
  useThree,
} from "@react-three/fiber";

import {
  OrbitControls,
  Sparkles,
  Stars,
} from "@react-three/drei";

import {
  Bloom,
  EffectComposer,
} from "@react-three/postprocessing";

import * as THREE from "three";

import NyxaraPrime from "./NyxaraPrime";

import {
  planets,
} from "../data/planets";

import type {
  PlanetData,
} from "../data/planets";


type NyxaraSystemProps = {
  selectedPlanet: PlanetData | null;

  focusPoint: THREE.Vector3 | null;

  onSelectPlanet: (
    planet: PlanetData,
    position: THREE.Vector3
  ) => void;
};


/* =========================================================
   CAMERA START
========================================================= */

function SystemCameraSetup() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(
      0,
      10,
      22
    );

    camera.lookAt(
      0,
      0,
      0
    );
  }, [camera]);

  return null;
}


/* =========================================================
   ORBIT RING
========================================================= */

function OrbitRing({
  radius,
}: {
  radius: number;
}) {
  return (
    <mesh
      rotation={[
        -Math.PI / 2,
        0,
        0,
      ]}
    >
      <ringGeometry
        args={[
          radius - 0.008,
          radius + 0.008,
          256,
        ]}
      />

      <meshBasicMaterial
        color="#5aa4b6"
        transparent
        opacity={0.16}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}


/* =========================================================
   MOONS
========================================================= */

function PlanetMoons({
  count,
  planetSize,
}: {
  count: number;
  planetSize: number;
}) {
  const groupRef =
    useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y +=
        delta * 0.32;
    }
  });

  if (count === 0) {
    return null;
  }

  const visibleMoons =
    Math.min(count, 3);

  return (
    <group ref={groupRef}>
      {Array.from({
        length: visibleMoons,
      }).map((_, index) => {
        const angle =
          (index / visibleMoons) *
          Math.PI *
          2;

        const distance =
          planetSize *
          (
            1.7 +
            index * 0.38
          );

        return (
          <mesh
            key={index}
            position={[
              Math.cos(angle) *
                distance,

              index * 0.1,

              Math.sin(angle) *
                distance,
            ]}
          >
            <sphereGeometry
              args={[
                planetSize *
                  (
                    0.1 +
                    index * 0.014
                  ),

                24,
                24,
              ]}
            />

            <meshStandardMaterial
              color="#abb5c4"
              roughness={0.95}
            />
          </mesh>
        );
      })}
    </group>
  );
}


/* =========================================================
   PLANET BODY - SYSTEM VIEW
========================================================= */

function PlanetBody({
  planet,
  onSelect,
}: {
  planet: PlanetData;

  onSelect: (
    planet: PlanetData,
    position: THREE.Vector3
  ) => void;
}) {
  const meshRef =
    useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y +=
        delta *
        planet.rotationSpeed;
    }
  });

  return (
    <group>

      <mesh
        ref={meshRef}

        onClick={(event) => {
          event.stopPropagation();

          if (!meshRef.current) {
            return;
          }

          const worldPosition =
            new THREE.Vector3();

          meshRef.current.getWorldPosition(
            worldPosition
          );

          onSelect(
            planet,
            worldPosition
          );
        }}

        onPointerOver={() => {
          document.body.style.cursor =
            "pointer";
        }}

        onPointerOut={() => {
          document.body.style.cursor =
            "default";
        }}
      >
        <sphereGeometry
          args={[
            planet.size,
            64,
            64,
          ]}
        />

        <meshStandardMaterial
          color={planet.colorB}
          emissive={planet.glow}
          emissiveIntensity={0.25}
          roughness={0.72}
          metalness={0.06}
        />
      </mesh>


      {/* ATMOSPHERE */}

      <mesh scale={1.08}>
        <sphereGeometry
          args={[
            planet.size,
            48,
            48,
          ]}
        />

        <meshBasicMaterial
          color={planet.glow}
          transparent
          opacity={0.055}
          side={THREE.BackSide}
          blending={
            THREE.AdditiveBlending
          }
          depthWrite={false}
        />
      </mesh>


      {/* RINGS */}

      {planet.rings && (
        <>
          <mesh
            rotation={[
              Math.PI / 2.3,
              0,
              0.25,
            ]}
          >
            <ringGeometry
              args={[
                planet.size * 1.35,
                planet.size * 2.15,
                160,
              ]}
            />

            <meshBasicMaterial
              color="#e4c1ff"
              transparent
              opacity={0.32}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>

          <mesh
            rotation={[
              Math.PI / 2.3,
              0,
              0.25,
            ]}
          >
            <ringGeometry
              args={[
                planet.size * 1.55,
                planet.size * 1.72,
                160,
              ]}
            />

            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.13}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </>
      )}


      <PlanetMoons
        count={planet.moons}
        planetSize={planet.size}
      />

    </group>
  );
}


/* =========================================================
   ORBITING PLANET
========================================================= */

function OrbitingPlanet({
  planet,
  paused,
  onSelect,
}: {
  planet: PlanetData;

  paused: boolean;

  onSelect: (
    planet: PlanetData,
    position: THREE.Vector3
  ) => void;
}) {
  const orbitRef =
    useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (
      orbitRef.current &&
      !paused
    ) {
      orbitRef.current.rotation.y +=
        delta *
        planet.orbitSpeed;
    }
  });

  return (
    <>
      <OrbitRing
        radius={planet.orbitRadius}
      />

      <group
        ref={orbitRef}
        rotation={[
          0,
          planet.initialAngle,
          0,
        ]}
      >
        <group
          position={[
            planet.orbitRadius,
            0,
            0,
          ]}
        >
          <PlanetBody
            planet={planet}
            onSelect={onSelect}
          />
        </group>
      </group>
    </>
  );
}


/* =========================================================
   CAMERA FOCUS
========================================================= */

function CameraRig({
  focusPoint,
}: {
  focusPoint: THREE.Vector3 | null;
}) {
  const { camera } =
    useThree();

  const overview =
    useMemo(
      () =>
        new THREE.Vector3(
          0,
          10,
          22
        ),
      []
    );

  const origin =
    useMemo(
      () =>
        new THREE.Vector3(
          0,
          0,
          0
        ),
      []
    );

  const wasFocused =
    useRef(false);

  const returning =
    useRef(false);

  useFrame(() => {
    if (focusPoint) {
      wasFocused.current = true;
      returning.current = false;

      const direction =
        focusPoint
          .clone()
          .normalize();

      const targetCamera =
        focusPoint
          .clone()
          .add(
            direction.multiplyScalar(
              4.8
            )
          )
          .add(
            new THREE.Vector3(
              0,
              1.2,
              0
            )
          );

      camera.position.lerp(
        targetCamera,
        0.05
      );

      camera.lookAt(
        focusPoint
      );

      return;
    }

    if (wasFocused.current) {
      returning.current = true;
      wasFocused.current = false;
    }

    if (returning.current) {
      camera.position.lerp(
        overview,
        0.055
      );

      camera.lookAt(
        origin
      );

      if (
        camera.position.distanceTo(
          overview
        ) < 0.08
      ) {
        camera.position.copy(
          overview
        );

        camera.lookAt(
          origin
        );

        returning.current =
          false;
      }
    }
  });

  return null;
}


/* =========================================================
   SYSTEM
========================================================= */

function NyxaraSystem({
  selectedPlanet,
  focusPoint,
  onSelectPlanet,
}: NyxaraSystemProps) {
  return (
    <>
      <SystemCameraSetup />


      {/* SPACE */}

      <Stars
        radius={150}
        depth={90}
        count={10000}
        factor={4}
        saturation={0.35}
        fade
        speed={0.12}
      />

      <Sparkles
        count={150}
        scale={38}
        size={2}
        speed={0.12}
        opacity={0.32}
        color="#7fdfff"
      />


      {/* LIGHT */}

      <ambientLight
        intensity={0.13}
      />


      {/* STAR */}

      <NyxaraPrime />


      {/* PLANETS */}

      {planets.map(
        (planet) => (
          <OrbitingPlanet
            key={planet.id}
            planet={planet}
            paused={
              selectedPlanet !== null
            }
            onSelect={
              onSelectPlanet
            }
          />
        )
      )}


      {/* CAMERA */}

      <OrbitControls
        enabled={
          focusPoint === null
        }

        enableDamping
        dampingFactor={0.045}
        enablePan={false}

        minDistance={4}
        maxDistance={40}

        rotateSpeed={0.45}
        zoomSpeed={0.7}
      />

      <CameraRig
        focusPoint={focusPoint}
      />


      {/* POSTPROCESSING */}

      <EffectComposer>
        <Bloom
          intensity={1.05}
          luminanceThreshold={0.5}
          luminanceSmoothing={0.85}
          mipmapBlur
        />
      </EffectComposer>

    </>
  );
}


export default NyxaraSystem;