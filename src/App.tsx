import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  Canvas,
} from "@react-three/fiber";

import * as THREE from "three";

import CreatorSignature from "./components/CreatorSignature";
import IntroScreen from "./components/IntroScreen";
import NyxaraSystem from "./components/NyxaraSystem";
import WorldExplorer from "./components/WorldExplorer";

import {
  planets,
} from "./data/planets";

import type {
  PlanetData,
} from "./data/planets";

import {
  translations,
} from "./data/translations";

import type {
  Language,
} from "./data/translations";


type AppMode =
  | "intro"
  | "system"
  | "explore";


/* =========================================================
   METER
========================================================= */

function Meter({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="meter">

      <div className="meter-header">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>

      <div
        className="meter-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <div
          className="meter-value"
          style={{
            width: `${value}%`,
          }}
        />
      </div>

    </div>
  );
}


/* =========================================================
   LANGUAGE SELECTOR
========================================================= */

function LanguageSelector({
  language,
  onChange,
}: {
  language: Language;

  onChange: (
    language: Language
  ) => void;
}) {
  return (
    <div
      className="language-selector"
      aria-label="Language selector"
    >

      <span className="language-label">
        {
          translations[
            language
          ].hud.language
        }
      </span>

      <button
        type="button"
        aria-label="Use English"
        aria-pressed={
          language === "en"
        }
        className={
          language === "en"
            ? "language-option active"
            : "language-option"
        }
        onClick={() =>
          onChange("en")
        }
      >
        EN
      </button>

      <span
        className="language-divider"
        aria-hidden="true"
      >
        /
      </span>

      <button
        type="button"
        aria-label="Usar español"
        aria-pressed={
          language === "es"
        }
        className={
          language === "es"
            ? "language-option active"
            : "language-option"
        }
        onClick={() =>
          onChange("es")
        }
      >
        ES
      </button>

    </div>
  );
}


/* =========================================================
   APP
========================================================= */

function App() {

  const [
    language,
    setLanguage,
  ] =
    useState<Language>(
      () => {

        const savedLanguage =
          localStorage.getItem(
            "nyxara-language"
          );

        if (
          savedLanguage === "es"
          ||
          savedLanguage === "en"
        ) {
          return savedLanguage;
        }

        return "en";
      }
    );


  const [
    mode,
    setMode,
  ] =
    useState<AppMode>(
      "intro"
    );


  const [
    selectedPlanet,
    setSelectedPlanet,
  ] =
    useState<PlanetData | null>(
      null
    );


  const [
    focusPoint,
    setFocusPoint,
  ] =
    useState<THREE.Vector3 | null>(
      null
    );


  const [
    transitioning,
    setTransitioning,
  ] =
    useState(false);


  const t =
    translations[
      language
    ];


  /* =======================================================
     SAVE LANGUAGE
  ======================================================= */

  useEffect(
    () => {

      localStorage.setItem(
        "nyxara-language",
        language
      );

      document.documentElement.lang =
        language;

    },
    [
      language,
    ]
  );


  /* =======================================================
     DOCUMENT TITLE
  ======================================================= */

  useEffect(
    () => {

      if (
        mode === "explore"
        &&
        selectedPlanet
      ) {

        document.title =
          `${selectedPlanet.name} | NYXARA`;

        return;
      }

      document.title =
        "NYXARA | Beyond the Known Universe";

    },
    [
      mode,
      selectedPlanet,
    ]
  );


  /* =======================================================
     LANGUAGE
  ======================================================= */

  function changeLanguage(
    newLanguage: Language
  ) {
    setLanguage(
      newLanguage
    );
  }


  /* =======================================================
     CINEMATIC TRANSITION
  ======================================================= */

  const cinematicTransition =
    useCallback(
      (
        callback: () => void
      ) => {

        if (
          transitioning
        ) {
          return;
        }

        setTransitioning(
          true
        );

        window.setTimeout(
          () => {

            callback();

            window.setTimeout(
              () => {

                setTransitioning(
                  false
                );

              },
              420
            );

          },
          450
        );
      },
      [
        transitioning,
      ]
    );


  /* =======================================================
     ENTER NYXARA
  ======================================================= */

  function enterNyxara() {

    cinematicTransition(
      () => {
        setMode(
          "system"
        );
      }
    );
  }


  /* =======================================================
     SELECT WORLD
  ======================================================= */

  function selectPlanet(
    planet: PlanetData,
    position: THREE.Vector3
  ) {

    if (
      transitioning
    ) {
      return;
    }

    setSelectedPlanet(
      planet
    );

    setFocusPoint(
      position.clone()
    );
  }


  /* =======================================================
     EXPLORE
  ======================================================= */

  function exploreWorld() {

    if (
      !selectedPlanet
      ||
      transitioning
    ) {
      return;
    }

    cinematicTransition(
      () => {

        setMode(
          "explore"
        );

        setFocusPoint(
          null
        );
      }
    );
  }


  /* =======================================================
     RETURN SYSTEM
  ======================================================= */

  const returnToSystem =
    useCallback(
      () => {

        cinematicTransition(
          () => {

            setMode(
              "system"
            );

            setSelectedPlanet(
              null
            );

            setFocusPoint(
              null
            );

            document.body.style.cursor =
              "default";
          }
        );

      },
      [
        cinematicTransition,
      ]
    );


  /* =======================================================
     KEYBOARD
  ======================================================= */

  useEffect(
    () => {

      function handleKeyDown(
        event: KeyboardEvent
      ) {

        if (
          event.key !== "Escape"
        ) {
          return;
        }

        if (
          mode === "intro"
          ||
          transitioning
        ) {
          return;
        }

        if (
          mode === "explore"
          ||
          selectedPlanet !== null
        ) {
          returnToSystem();
        }
      }

      window.addEventListener(
        "keydown",
        handleKeyDown
      );

      return () => {

        window.removeEventListener(
          "keydown",
          handleKeyDown
        );
      };

    },
    [
      mode,
      selectedPlanet,
      transitioning,
      returnToSystem,
    ]
  );


  /* =======================================================
     CURRENT STATE
  ======================================================= */

  const isExploring =
    mode === "explore"
    &&
    selectedPlanet !== null;


  const translatedPlanet =
    selectedPlanet
      ? t.planets[
          selectedPlanet.id
        ]
      : null;


  /* =======================================================
     INTRO
  ======================================================= */

  if (
    mode === "intro"
  ) {
    return (
      <>

        <IntroScreen
          onEnter={
            enterNyxara
          }
          language={
            language
          }
          onLanguageChange={
            changeLanguage
          }
        />

        <div
          className={
            transitioning
              ? "cinematic-transition active"
              : "cinematic-transition"
          }
          aria-hidden="true"
        >
          <div className="transition-symbol">
            NX
          </div>
        </div>

      </>
    );
  }


  /* =======================================================
     MAIN EXPERIENCE
  ======================================================= */

  return (
    <main className="nyxara-app">

      <Canvas
        camera={{
          position: [
            0,
            10,
            22,
          ],
          fov: 48,
        }}

        gl={{
          antialias: true,
          alpha: false,
          powerPreference:
            "high-performance",
        }}

        dpr={[
          1,
          1.5,
        ]}
      >

        <color
          attach="background"
          args={[
            "#010106",
          ]}
        />

        {
          isExploring
            ? (
              <WorldExplorer
                key={
                  selectedPlanet.id
                }
                planet={
                  selectedPlanet
                }
              />
            )
            : (
              <NyxaraSystem
                selectedPlanet={
                  selectedPlanet
                }
                focusPoint={
                  focusPoint
                }
                onSelectPlanet={
                  selectPlanet
                }
              />
            )
        }

      </Canvas>


      <div className="interface">

        <LanguageSelector
          language={
            language
          }
          onChange={
            changeLanguage
          }
        />


        {/* BRAND */}

        <div className="brand">

          <span className="brand-code">
            {
              isExploring
                ? t.hud.exploration
                : t.hud.archive
            }
          </span>

          <h1>
            NYXARA
          </h1>

          <p>
            {
              t.hud.tagline
            }
          </p>

        </div>


        {/* SYSTEM */}

        {
          !isExploring
          &&
          !selectedPlanet
          &&
          (
            <div className="system-intro">

              <span>
                {
                  t.hud.systemIdentified
                }
              </span>

              <h2>
                NYXARA PRIME
              </h2>

              <p>
                {
                  t.hud.fiveWorlds
                }
              </p>

              <div className="system-line">
                {
                  t.hud.selectPlanet
                }
              </div>

            </div>
          )
        }


        {/* ANALYSIS */}

        {
          !isExploring
          &&
          selectedPlanet
          &&
          translatedPlanet
          &&
          (
            <aside
              className="planet-panel"
              aria-label={
                `${selectedPlanet.name} analysis`
              }
            >

              <div className="planet-panel-code">
                {
                  t.hud.worldAnalysis
                }
              </div>

              <h2>
                {
                  selectedPlanet.name
                }
              </h2>

              <div className="planet-class">
                {
                  translatedPlanet.className
                }
              </div>

              <p className="planet-description">
                {
                  translatedPlanet.description
                }
              </p>


              <div className="planet-specs">

                <div>
                  <span>
                    {t.hud.class}
                  </span>

                  <strong>
                    {selectedPlanet.code}
                  </strong>
                </div>

                <div>
                  <span>
                    {t.hud.atmosphere}
                  </span>

                  <strong>
                    {selectedPlanet.atmosphere}
                  </strong>
                </div>

                <div>
                  <span>
                    {t.hud.temperature}
                  </span>

                  <strong>
                    {selectedPlanet.temperature}
                  </strong>
                </div>

                <div>
                  <span>
                    {t.hud.gravity}
                  </span>

                  <strong>
                    {selectedPlanet.gravity}
                  </strong>
                </div>

                <div>
                  <span>
                    {t.hud.moons}
                  </span>

                  <strong>
                    {selectedPlanet.moons}
                  </strong>
                </div>

              </div>


              <div className="meters">

                <Meter
                  label={
                    t.hud.habitability
                  }
                  value={
                    selectedPlanet.habitability
                  }
                />

                <Meter
                  label={
                    t.hud.biologicalActivity
                  }
                  value={
                    selectedPlanet.life
                  }
                />

                <Meter
                  label={
                    t.hud.dangerIndex
                  }
                  value={
                    selectedPlanet.danger
                  }
                />

              </div>


              <button
                type="button"
                className="explore-button"
                aria-label={
                  `${t.hud.exploreWorld}: ${selectedPlanet.name}`
                }
                onClick={
                  exploreWorld
                }
              >
                {
                  t.hud.exploreWorld
                } →
              </button>


              <button
                type="button"
                className="return-button"
                onClick={
                  returnToSystem
                }
              >
                ← {
                  t.hud.returnSystem
                }
              </button>

            </aside>
          )
        }


        {/* EXPLORATION */}

        {
          isExploring
          &&
          selectedPlanet
          &&
          translatedPlanet
          &&
          (
            <aside
              className="explorer-panel"
              aria-label={
                `${selectedPlanet.name} orbital exploration`
              }
            >

              <div className="planet-panel-code">
                {
                  t.hud.orbitalExploration
                }
              </div>

              <div className="exploration-badge">
                {
                  t.hud.liveScan
                }
              </div>

              <h2>
                {
                  selectedPlanet.name
                }
              </h2>

              <div className="planet-class">
                {
                  translatedPlanet.className
                }
              </div>

              <p className="planet-description">
                {
                  t.hud.scanDescription
                }
              </p>


              <div className="exploration-section">

                <span>
                  {
                    t.hud.detectedEnvironments
                  }
                </span>

                <div className="biome-list">

                  {
                    translatedPlanet.biomes.map(
                      (
                        biome,
                        index
                      ) => (
                        <div
                          key={
                            biome
                          }
                        >
                          <strong>
                            0{
                              index + 1
                            }
                          </strong>

                          {biome}
                        </div>
                      )
                    )
                  }

                </div>

              </div>


              <div className="exploration-section">

                <span>
                  {
                    t.hud.sensorReadings
                  }
                </span>

                <div className="explorer-readings">

                  <div>
                    <small>
                      {t.hud.atmosphere}
                    </small>

                    <strong>
                      {selectedPlanet.atmosphere}
                    </strong>
                  </div>

                  <div>
                    <small>
                      {t.hud.surfaceTemp}
                    </small>

                    <strong>
                      {selectedPlanet.temperature}
                    </strong>
                  </div>

                  <div>
                    <small>
                      {t.hud.gravity}
                    </small>

                    <strong>
                      {selectedPlanet.gravity}
                    </strong>
                  </div>

                </div>

              </div>


              <button
                type="button"
                className="return-button explorer-return"
                onClick={
                  returnToSystem
                }
              >
                ← {
                  t.hud.exitExploration
                }
              </button>

            </aside>
          )
        }


        {/* CONTROLS */}

        <div className="controls-help">

          <span>
            {t.hud.drag}
          </span>

          <p>
            {
              isExploring
                ? t.hud.rotatePlanet
                : t.hud.rotateView
            }
          </p>

          <span>
            {t.hud.scroll}
          </span>

          <p>
            {
              isExploring
                ? t.hud.orbitalZoom
                : t.hud.deepZoom
            }
          </p>

          {
            !isExploring
            &&
            (
              <>
                <span>
                  {t.hud.click}
                </span>

                <p>
                  {t.hud.analyzeWorld}
                </p>
              </>
            )
          }

          {
            (
              selectedPlanet
              ||
              isExploring
            )
            &&
            (
              <>
                <span>
                  ESC
                </span>

                <p>
                  {t.hud.returnSystem}
                </p>
              </>
            )
          }

        </div>


        {/* STATUS */}

        <div className="status">
          {
            isExploring
              ? t.hud.scanActive
              : t.hud.systemOnline
          }
        </div>


        {/* PLANET INDEX */}

        {
          !isExploring
          &&
          (
            <div className="planet-index">

              {
                planets.map(
                  (
                    planet,
                    index
                  ) => (
                    <div
                      key={
                        planet.id
                      }
                      className={
                        selectedPlanet?.id
                        === planet.id
                          ? "planet-index-item active"
                          : "planet-index-item"
                      }
                    >
                      <span>
                        0{
                          index + 1
                        }
                      </span>

                      {planet.name}
                    </div>
                  )
                )
              }

            </div>
          )
        }


        <CreatorSignature />

      </div>


      <div
        className={
          transitioning
            ? "cinematic-transition active"
            : "cinematic-transition"
        }
        aria-hidden="true"
      >

        <div className="transition-lines" />

        <div className="transition-symbol">
          NX
        </div>

      </div>

    </main>
  );
}


export default App;