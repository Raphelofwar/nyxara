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

import type {
  PlanetData,
} from "../data/planets";


type WorldExplorerProps = {
  planet: PlanetData;
};


/* =========================================================
   WORLD TYPE
========================================================= */

function getWorldType(
  planetId: string
) {
  switch (planetId) {
    case "elyra":
      return 0;

    case "vulkaris":
      return 1;

    case "cyrion":
      return 2;

    case "naeris":
      return 3;

    case "oryon":
      return 4;

    default:
      return 0;
  }
}


/* =========================================================
   CAMERA
========================================================= */

function ExplorationCamera({
  planetId,
}: {
  planetId: string;
}) {
  const { camera } =
    useThree();

  useEffect(() => {
    camera.position.set(
      0,
      0.35,
      6.6
    );

    camera.lookAt(
      0,
      0,
      0
    );
  }, [
    camera,
    planetId,
  ]);

  return null;
}


/* =========================================================
   WORLD VERTEX SHADER
========================================================= */

const worldVertexShader = `
uniform float uWorldType;

varying vec3 vNormal;
varying vec3 vPosition;


float random(vec3 p) {

  return fract(
    sin(
      dot(
        p,
        vec3(
          12.9898,
          78.233,
          37.719
        )
      )
    )
    * 43758.5453
  );
}


float noise(vec3 p) {

  vec3 i =
    floor(p);

  vec3 f =
    fract(p);


  f =
    f
    * f
    * (
        3.0
        - 2.0
        * f
      );


  return mix(

    mix(

      mix(
        random(i),

        random(
          i
          + vec3(
              1.0,
              0.0,
              0.0
            )
        ),

        f.x
      ),

      mix(

        random(
          i
          + vec3(
              0.0,
              1.0,
              0.0
            )
        ),

        random(
          i
          + vec3(
              1.0,
              1.0,
              0.0
            )
        ),

        f.x
      ),

      f.y
    ),


    mix(

      mix(

        random(
          i
          + vec3(
              0.0,
              0.0,
              1.0
            )
        ),

        random(
          i
          + vec3(
              1.0,
              0.0,
              1.0
            )
        ),

        f.x
      ),

      mix(

        random(
          i
          + vec3(
              0.0,
              1.0,
              1.0
            )
        ),

        random(
          i
          + vec3(
              1.0,
              1.0,
              1.0
            )
        ),

        f.x
      ),

      f.y
    ),

    f.z
  );
}


float fbm(vec3 p) {

  float value =
    0.0;

  float amplitude =
    0.5;


  for(
    int i = 0;
    i < 5;
    i++
  ) {

    value +=
      amplitude
      * noise(p);


    p *=
      2.03;


    amplitude *=
      0.5;
  }


  return value;
}


void main() {

  float terrain =
    fbm(
      position
      * 1.35
    );


  float detail =
    fbm(
      position
      * 4.5
    );


  float strength =
    0.055;


  if(
    uWorldType > 3.5
  ) {

    strength =
      0.008;
  }


  if(
    uWorldType > 2.5
    &&
    uWorldType < 3.5
  ) {

    strength =
      0.025;
  }


  vec3 displaced =
    position

    + normal
      * (
          terrain
          * strength

          + detail
          * strength
          * 0.25
        );


  vPosition =
    displaced;


  vNormal =
    normalize(
      normalMatrix
      * normal
    );


  gl_Position =
    projectionMatrix
    * modelViewMatrix
    * vec4(
        displaced,
        1.0
      );
}
`;


/* =========================================================
   WORLD FRAGMENT SHADER
========================================================= */

const worldFragmentShader = `
uniform float uTime;
uniform float uWorldType;

uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uGlow;

varying vec3 vNormal;
varying vec3 vPosition;


float random(vec3 p) {

  return fract(
    sin(
      dot(
        p,
        vec3(
          12.9898,
          78.233,
          37.719
        )
      )
    )
    * 43758.5453
  );
}


float noise(vec3 p) {

  vec3 i =
    floor(p);

  vec3 f =
    fract(p);

  f =
    f
    * f
    * (
        3.0
        - 2.0
        * f
      );


  return mix(

    mix(

      mix(
        random(i),
        random(i + vec3(1.0, 0.0, 0.0)),
        f.x
      ),

      mix(
        random(i + vec3(0.0, 1.0, 0.0)),
        random(i + vec3(1.0, 1.0, 0.0)),
        f.x
      ),

      f.y
    ),

    mix(

      mix(
        random(i + vec3(0.0, 0.0, 1.0)),
        random(i + vec3(1.0, 0.0, 1.0)),
        f.x
      ),

      mix(
        random(i + vec3(0.0, 1.0, 1.0)),
        random(i + vec3(1.0, 1.0, 1.0)),
        f.x
      ),

      f.y
    ),

    f.z
  );
}


float fbm(vec3 p) {

  float value =
    0.0;

  float amplitude =
    0.5;


  for(
    int i = 0;
    i < 5;
    i++
  ) {

    value +=
      amplitude
      * noise(p);

    p *=
      2.0;

    amplitude *=
      0.5;
  }


  return value;
}


void main() {

  vec3 normal =
    normalize(
      vNormal
    );


  vec3 lightDirection =
    normalize(
      vec3(
        0.8,
        0.35,
        1.0
      )
    );


  float diffuse =
    max(
      dot(
        normal,
        lightDirection
      ),
      0.0
    );


  float n1 =
    fbm(
      vPosition
      * 1.45
    );


  float n2 =
    fbm(
      vPosition
      * 5.5
    );


  vec3 color =
    uColorA;


  vec3 emission =
    vec3(
      0.0
    );


  /* =====================================================
     ELYRA
  ===================================================== */

  if(
    uWorldType < 0.5
  ) {

    vec3 deepOcean =
      vec3(
        0.002,
        0.025,
        0.10
      );


    vec3 turquoiseOcean =
      vec3(
        0.00,
        0.38,
        0.48
      );


    vec3 forest =
      vec3(
        0.008,
        0.23,
        0.09
      );


    vec3 luminousForest =
      vec3(
        0.06,
        0.72,
        0.31
      );


    float land =
      smoothstep(
        0.49,
        0.56,
        n1
      );


    vec3 ocean =
      mix(
        deepOcean,
        turquoiseOcean,
        n2
      );


    vec3 terrain =
      mix(
        forest,
        luminousForest,
        n2
      );


    color =
      mix(
        ocean,
        terrain,
        land
      );


    float ice =
      smoothstep(
        0.72,
        0.94,
        abs(
          normal.y
        )
      );


    color =
      mix(
        color,

        vec3(
          0.70,
          0.95,
          1.0
        ),

        ice
        * 0.75
      );


    float bio =
      smoothstep(
        0.78,
        0.9,

        fbm(
          vPosition
          * 9.0

          + vec3(
              uTime
              * 0.035,
              0.0,
              0.0
            )
        )
      );


    emission +=
      uGlow
      * bio
      * land
      * 2.5;
  }


  /* =====================================================
     VULKARIS
  ===================================================== */

  else if(
    uWorldType < 1.5
  ) {

    vec3 blackRock =
      vec3(
        0.006,
        0.003,
        0.002
      );


    vec3 volcanicRock =
      vec3(
        0.22,
        0.025,
        0.008
      );


    color =
      mix(
        blackRock,
        volcanicRock,
        n1
      );


    float lavaNoise =
      fbm(
        vPosition
        * 4.8

        + vec3(
            uTime
            * 0.018,
            0.0,
            0.0
          )
      );


    float cracks =
      1.0
      - smoothstep(
          0.0,
          0.05,

          abs(
            lavaNoise
            - 0.52
          )
        );


    emission +=
      vec3(
        1.0,
        0.09,
        0.005
      )
      * cracks
      * 6.0;
  }


  /* =====================================================
     CYRION
  ===================================================== */

  else if(
    uWorldType < 2.5
  ) {

    float facets =
      floor(
        n2
        * 10.0
      )
      / 10.0;


    color =
      mix(

        vec3(
          0.025,
          0.005,
          0.10
        ),

        vec3(
          0.62,
          0.12,
          1.0
        ),

        facets
      );


    float crystalGlow =
      pow(
        n2,
        7.0
      );


    emission +=
      vec3(
        0.75,
        0.20,
        1.0
      )
      * crystalGlow
      * 5.0;
  }


  /* =====================================================
     NAERIS
  ===================================================== */

  else if(
    uWorldType < 3.5
  ) {

    float waves =
      sin(
        vPosition.y
        * 18.0

        + n1
        * 6.0

        + uTime
        * 0.28
      )
      * 0.5
      + 0.5;


    color =
      mix(

        vec3(
          0.0,
          0.018,
          0.13
        ),

        vec3(
          0.0,
          0.48,
          0.72
        ),

        waves
        * 0.62

        + n2
        * 0.38
      );


    float storm =
      smoothstep(
        0.76,
        0.91,
        n2
      );


    emission +=
      vec3(
        0.0,
        0.65,
        1.0
      )
      * storm
      * 2.3;
  }


  /* =====================================================
     ORYON
  ===================================================== */

  else {

    float bands =
      sin(
        vPosition.y
        * 14.0

        + n1
        * 3.5

        + uTime
        * 0.035
      )
      * 0.5
      + 0.5;


    color =
      mix(

        vec3(
          0.07,
          0.015,
          0.17
        ),

        vec3(
          0.82,
          0.30,
          0.88
        ),

        bands
      );


    color =
      mix(
        color,

        vec3(
          0.95,
          0.58,
          0.82
        ),

        n2
        * 0.24
      );


    float storm =
      smoothstep(
        0.84,
        0.94,
        n2
      );


    emission +=
      uGlow
      * storm
      * 1.2;
  }


  /* =====================================================
     LIGHT
  ===================================================== */

  float lighting =
    0.18
    + diffuse
    * 1.0;


  color *=
    lighting;


  /* =====================================================
     ATMOSPHERIC RIM
  ===================================================== */

  vec3 viewDirection =
    normalize(
      cameraPosition
      - vPosition
    );


  float rim =
    1.0
    - max(
        dot(
          normal,
          viewDirection
        ),
        0.0
      );


  rim =
    pow(
      rim,
      3.0
    );


  emission +=
    uGlow
    * rim
    * 0.75;


  gl_FragColor =
    vec4(
      color
      + emission,
      1.0
    );
}
`;


/* =========================================================
   CLOUD SHADER
========================================================= */

const cloudVertexShader = `
varying vec3 vPosition;

void main() {

  vPosition =
    position;


  gl_Position =
    projectionMatrix
    * modelViewMatrix
    * vec4(
        position,
        1.0
      );
}
`;


const cloudFragmentShader = `
uniform float uTime;
uniform float uWorldType;
uniform vec3 uColor;

varying vec3 vPosition;


float random(vec3 p) {

  return fract(
    sin(
      dot(
        p,
        vec3(
          12.9898,
          78.233,
          37.719
        )
      )
    )
    * 43758.5453
  );
}


float noise(vec3 p) {

  vec3 i =
    floor(p);

  vec3 f =
    fract(p);


  f =
    f
    * f
    * (
        3.0
        - 2.0
        * f
      );


  return mix(

    mix(

      mix(
        random(i),
        random(i + vec3(1.0, 0.0, 0.0)),
        f.x
      ),

      mix(
        random(i + vec3(0.0, 1.0, 0.0)),
        random(i + vec3(1.0, 1.0, 0.0)),
        f.x
      ),

      f.y
    ),

    mix(

      mix(
        random(i + vec3(0.0, 0.0, 1.0)),
        random(i + vec3(1.0, 0.0, 1.0)),
        f.x
      ),

      mix(
        random(i + vec3(0.0, 1.0, 1.0)),
        random(i + vec3(1.0, 1.0, 1.0)),
        f.x
      ),

      f.y
    ),

    f.z
  );
}


float fbm(vec3 p) {

  float value =
    0.0;

  float amplitude =
    0.5;


  for(
    int i = 0;
    i < 4;
    i++
  ) {

    value +=
      amplitude
      * noise(p);


    p *=
      2.0;


    amplitude *=
      0.5;
  }


  return value;
}


void main() {

  vec3 p =
    vPosition
    * 2.4;


  p.x +=
    uTime
    * 0.035;


  float cloud =
    fbm(p);


  float density =
    smoothstep(
      0.56,
      0.72,
      cloud
    );


  if(
    uWorldType > 2.5
    &&
    uWorldType < 3.5
  ) {

    density *=
      1.35;
  }


  if(
    uWorldType > 3.5
  ) {

    density *=
      0.55;
  }


  gl_FragColor =
    vec4(
      uColor,
      density
      * 0.34
    );
}
`;


/* =========================================================
   SURFACE FEATURES
========================================================= */

function SurfaceSpikes({
  color,
  count,
  radius,
  height,
}: {
  color: string;
  count: number;
  radius: number;
  height: number;
}) {

  const points =
    useMemo(
      () => {

        const result = [];

        const up =
          new THREE.Vector3(
            0,
            1,
            0
          );


        for(
          let i = 0;
          i < count;
          i++
        ) {

          const y =
            1
            - (
                i
                / (
                    count
                    - 1
                  )
              )
            * 2;


          const radial =
            Math.sqrt(
              1
              - y
              * y
            );


          const phi =
            i
            * 2.399963;


          const direction =
            new THREE.Vector3(

              Math.cos(phi)
              * radial,

              y,

              Math.sin(phi)
              * radial
            );


          const position =
            direction
              .clone()
              .multiplyScalar(
                radius
              );


          const quaternion =
            new THREE.Quaternion()
              .setFromUnitVectors(
                up,
                direction
              );


          result.push({

            position: [
              position.x,
              position.y,
              position.z,
            ] as [
              number,
              number,
              number
            ],


            quaternion: [
              quaternion.x,
              quaternion.y,
              quaternion.z,
              quaternion.w,
            ] as [
              number,
              number,
              number,
              number
            ],


            scale:
              0.75
              + (
                  i
                  % 6
                )
                * 0.07,
          });
        }


        return result;
      },

      [
        count,
        radius,
      ]
    );


  return (

    <>

      {points.map(
        (
          point,
          index
        ) => (

          <mesh
            key={
              index
            }

            position={
              point.position
            }

            quaternion={
              point.quaternion
            }

            scale={
              point.scale
            }
          >

            <coneGeometry
              args={[
                height
                * 0.17,

                height,

                5,
              ]}
            />


            <meshStandardMaterial
              color={
                color
              }

              emissive={
                color
              }

              emissiveIntensity={
                1.35
              }

              roughness={
                0.55
              }

              toneMapped={
                false
              }
            />

          </mesh>
        )
      )}

    </>
  );
}


/* =========================================================
   DISTANT STAR
========================================================= */

function DistantNyxaraPrime() {

  const groupRef =
    useRef<THREE.Group>(
      null
    );


  useFrame(
    (
      _,
      delta
    ) => {

      if(
        groupRef.current
      ) {

        groupRef.current.rotation.y +=
          delta
          * 0.05;
      }
    }
  );


  return (

    <group
      ref={
        groupRef
      }

      position={[
        -9,
        5,
        -12,
      ]}
    >

      <mesh>

        <sphereGeometry
          args={[
            0.65,
            48,
            48,
          ]}
        />


        <meshStandardMaterial
          color="#e0ffff"

          emissive="#51eaff"

          emissiveIntensity={
            9
          }

          toneMapped={
            false
          }
        />

      </mesh>


      <mesh
        scale={
          1.45
        }
      >

        <sphereGeometry
          args={[
            0.65,
            32,
            32,
          ]}
        />


        <meshBasicMaterial
          color="#55cfff"

          transparent

          opacity={
            0.12
          }

          side={
            THREE.BackSide
          }

          blending={
            THREE.AdditiveBlending
          }

          depthWrite={
            false
          }
        />

      </mesh>


      <Sparkles
        count={
          30
        }

        scale={
          2.7
        }

        size={
          4
        }

        speed={
          0.3
        }

        opacity={
          0.55
        }

        color="#8af3ff"
      />

    </group>
  );
}


/* =========================================================
   EXPLORATION MOONS
========================================================= */

function ExplorationMoons({
  planet,
}: {
  planet: PlanetData;
}) {

  const groupRef =
    useRef<THREE.Group>(
      null
    );


  useFrame(
    (
      _,
      delta
    ) => {

      if(
        groupRef.current
      ) {

        groupRef.current.rotation.y +=
          delta
          * 0.06;
      }
    }
  );


  if(
    planet.moons
    === 0
  ) {

    return null;
  }


  const visibleMoons =
    Math.min(
      planet.moons,
      3
    );


  return (

    <group
      ref={
        groupRef
      }
    >

      {Array.from({
        length:
          visibleMoons,
      }).map(
        (
          _,
          index
        ) => {

          const angle =
            (
              index
              / visibleMoons
            )
            * Math.PI
            * 2;


          const distance =
            3.3
            + index
            * 0.75;


          return (

            <mesh
              key={
                index
              }

              position={[
                Math.cos(
                  angle
                )
                * distance,

                0.4
                + index
                * 0.25,

                Math.sin(
                  angle
                )
                * distance,
              ]}
            >

              <sphereGeometry
                args={[
                  0.15
                  + index
                  * 0.035,

                  32,
                  32,
                ]}
              />


              <meshStandardMaterial
                color={
                  index
                  === 0

                    ? "#b4bcc8"

                    : "#6f7f93"
                }

                roughness={
                  0.95
                }
              />

            </mesh>
          );
        }
      )}

    </group>
  );
}


/* =========================================================
   CLOUD LAYER
========================================================= */

function CloudLayer({
  planet,
  radius,
}: {
  planet: PlanetData;
  radius: number;
}) {

  const cloudRef =
    useRef<THREE.Mesh>(
      null
    );


  const materialRef =
    useRef<THREE.ShaderMaterial>(
      null
    );


  const worldType =
    getWorldType(
      planet.id
    );


  const uniforms =
    useMemo(
      () => ({

        uTime: {
          value:
            0,
        },


        uWorldType: {
          value:
            worldType,
        },


        uColor: {
          value:
            new THREE.Color(
              planet.id
              === "vulkaris"

                ? "#ff5a25"

                : planet.id
                  === "oryon"

                    ? "#f0b5ff"

                    : "#c8f8ff"
            ),
        },

      }),

      [
        planet,
        worldType,
      ]
    );


  useFrame(
    (
      state,
      delta
    ) => {

      if(
        cloudRef.current
      ) {

        cloudRef.current.rotation.y +=
          delta
          * (
              planet.id
              === "naeris"

                ? 0.09

                : 0.045
            );
      }


      if(
        materialRef.current
      ) {

        materialRef.current.uniforms.uTime.value =
          state.clock.elapsedTime;
      }
    }
  );


  return (

    <mesh
      ref={
        cloudRef
      }

      scale={
        1.025
      }
    >

      <sphereGeometry
        args={[
          radius,
          96,
          96,
        ]}
      />


      <shaderMaterial
        ref={
          materialRef
        }

        vertexShader={
          cloudVertexShader
        }

        fragmentShader={
          cloudFragmentShader
        }

        uniforms={
          uniforms
        }

        transparent

        depthWrite={
          false
        }
      />

    </mesh>
  );
}


/* =========================================================
   EXPLORATION WORLD
========================================================= */

function ExplorationWorld({
  planet,
}: {
  planet: PlanetData;
}) {

  const worldRef =
    useRef<THREE.Group>(
      null
    );


  const materialRef =
    useRef<THREE.ShaderMaterial>(
      null
    );


  const worldType =
    getWorldType(
      planet.id
    );


  const uniforms =
    useMemo(
      () => ({

        uTime: {
          value:
            0,
        },


        uWorldType: {
          value:
            worldType,
        },


        uColorA: {
          value:
            new THREE.Color(
              planet.colorA
            ),
        },


        uColorB: {
          value:
            new THREE.Color(
              planet.colorB
            ),
        },


        uGlow: {
          value:
            new THREE.Color(
              planet.glow
            ),
        },

      }),

      [
        planet,
        worldType,
      ]
    );


  useFrame(
    (
      state,
      delta
    ) => {

      if(
        worldRef.current
      ) {

        worldRef.current.rotation.y +=
          delta
          * 0.04;
      }


      if(
        materialRef.current
      ) {

        materialRef.current.uniforms.uTime.value =
          state.clock.elapsedTime;
      }
    }
  );


  const radius =
    2.05;


  return (

    <group
      ref={
        worldRef
      }

      rotation={[
        0.08,
        0,
        -0.15,
      ]}
    >


      {/* MAIN WORLD */}

      <mesh>

        <sphereGeometry
          args={[
            radius,
            160,
            160,
          ]}
        />


        <shaderMaterial
          ref={
            materialRef
          }

          vertexShader={
            worldVertexShader
          }

          fragmentShader={
            worldFragmentShader
          }

          uniforms={
            uniforms
          }

          toneMapped={
            false
          }
        />

      </mesh>


      {/* CLOUDS */}

      {
        planet.id
        !== "cyrion"
        && (

          <CloudLayer
            planet={
              planet
            }

            radius={
              radius
            }
          />
        )
      }


      {/* INNER ATMOSPHERE */}

      <mesh
        scale={
          1.055
        }
      >

        <sphereGeometry
          args={[
            radius,
            96,
            96,
          ]}
        />


        <meshBasicMaterial
          color={
            planet.glow
          }

          transparent

          opacity={
            planet.id
            === "oryon"

              ? 0.035

              : 0.06
          }

          blending={
            THREE.AdditiveBlending
          }

          side={
            THREE.BackSide
          }

          depthWrite={
            false
          }
        />

      </mesh>


      {/* OUTER ATMOSPHERIC HALO */}

      <mesh
        scale={
          1.12
        }
      >

        <sphereGeometry
          args={[
            radius,
            72,
            72,
          ]}
        />


        <meshBasicMaterial
          color={
            planet.glow
          }

          transparent

          opacity={
            0.025
          }

          blending={
            THREE.AdditiveBlending
          }

          side={
            THREE.BackSide
          }

          depthWrite={
            false
          }
        />

      </mesh>


      {/* ELYRA VEGETATION */}

      {
        planet.id
        === "elyra"
        && (

          <SurfaceSpikes
            color="#40ffc0"
            count={
              75
            }
            radius={
              2.12
            }
            height={
              0.16
            }
          />
        )
      }


      {/* CYRION CRYSTALS */}

      {
        planet.id
        === "cyrion"
        && (

          <SurfaceSpikes
            color="#cb72ff"
            count={
              48
            }
            radius={
              2.12
            }
            height={
              0.31
            }
          />
        )
      }


      {/* ORYON RINGS */}

      {
        planet.id
        === "oryon"
        && (

          <>

            <mesh
              rotation={[
                Math.PI
                / 2.35,

                0,

                0.28,
              ]}
            >

              <ringGeometry
                args={[
                  radius
                  * 1.22,

                  radius
                  * 2.15,

                  256,
                ]}
              />


              <meshBasicMaterial
                color="#d89cff"

                transparent

                opacity={
                  0.3
                }

                side={
                  THREE.DoubleSide
                }

                depthWrite={
                  false
                }
              />

            </mesh>


            <mesh
              rotation={[
                Math.PI
                / 2.35,

                0,

                0.28,
              ]}
            >

              <ringGeometry
                args={[
                  radius
                  * 1.42,

                  radius
                  * 1.55,

                  256,
                ]}
              />


              <meshBasicMaterial
                color="#ffffff"

                transparent

                opacity={
                  0.2
                }

                side={
                  THREE.DoubleSide
                }

                depthWrite={
                  false
                }
              />

            </mesh>


            <mesh
              rotation={[
                Math.PI
                / 2.35,

                0,

                0.28,
              ]}
            >

              <ringGeometry
                args={[
                  radius
                  * 1.7,

                  radius
                  * 1.78,

                  256,
                ]}
              />


              <meshBasicMaterial
                color="#8f63bb"

                transparent

                opacity={
                  0.3
                }

                side={
                  THREE.DoubleSide
                }

                depthWrite={
                  false
                }
              />

            </mesh>

          </>
        )
      }

    </group>
  );
}


/* =========================================================
   WORLD-SPECIFIC PARTICLES
========================================================= */

function WorldParticles({
  planet,
}: {
  planet: PlanetData;
}) {

  if(
    planet.id
    === "vulkaris"
  ) {

    return (

      <Sparkles
        count={
          240
        }

        scale={
          9
        }

        size={
          4
        }

        speed={
          0.75
        }

        opacity={
          0.6
        }

        color="#ff5120"
      />
    );
  }


  if(
    planet.id
    === "cyrion"
  ) {

    return (

      <Sparkles
        count={
          150
        }

        scale={
          10
        }

        size={
          3
        }

        speed={
          0.14
        }

        opacity={
          0.55
        }

        color="#c679ff"
      />
    );
  }


  if(
    planet.id
    === "naeris"
  ) {

    return (

      <Sparkles
        count={
          170
        }

        scale={
          11
        }

        size={
          2
        }

        speed={
          0.3
        }

        opacity={
          0.45
        }

        color="#20dfff"
      />
    );
  }


  return (

    <Sparkles
      count={
        120
      }

      scale={
        12
      }

      size={
        2
      }

      speed={
        0.16
      }

      opacity={
        0.4
      }

      color={
        planet.glow
      }
    />
  );
}


/* =========================================================
   MAIN EXPLORER
========================================================= */

function WorldExplorer({
  planet,
}: WorldExplorerProps) {

  return (

    <>

      {/* CAMERA */}

      <ExplorationCamera
        planetId={
          planet.id
        }
      />


      {/* DEEP SPACE */}

      <Stars
        radius={
          120
        }

        depth={
          80
        }

        count={
          9500
        }

        factor={
          4
        }

        saturation={
          0.4
        }

        fade

        speed={
          0.09
        }
      />


      {/* DISTANT STAR */}

      <DistantNyxaraPrime />


      {/* WORLD PARTICLES */}

      <WorldParticles
        planet={
          planet
        }
      />


      {/* LIGHT */}

      <ambientLight
        intensity={
          0.16
        }
      />


      <directionalLight
        position={[
          5,
          3,
          6,
        ]}

        intensity={
          2.9
        }

        color="#b9f4ff"
      />


      <pointLight
        position={[
          -5,
          -2,
          -4,
        ]}

        intensity={
          planet.id
          === "vulkaris"

            ? 28

            : 16
        }

        distance={
          18
        }

        color={
          planet.glow
        }
      />


      {/* WORLD */}

      <ExplorationWorld
        planet={
          planet
        }
      />


      {/* MOONS */}

      <ExplorationMoons
        planet={
          planet
        }
      />


      {/* CAMERA CONTROL */}

      <OrbitControls

        enablePan={
          false
        }

        enableDamping

        dampingFactor={
          0.045
        }

        minDistance={
          3.7
        }

        maxDistance={
          9
        }

        rotateSpeed={
          0.5
        }

        zoomSpeed={
          0.7
        }
      />


      {/* CINEMATIC EFFECT */}

      <EffectComposer>

        <Bloom
          intensity={
            planet.id
            === "vulkaris"

              ? 1.5

              : planet.id
                === "cyrion"

                  ? 1.35

                  : 1.15
          }

          luminanceThreshold={
            0.42
          }

          luminanceSmoothing={
            0.85
          }

          mipmapBlur
        />

      </EffectComposer>

    </>
  );
}


export default WorldExplorer;