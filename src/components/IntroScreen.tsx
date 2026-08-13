import CreatorSignature from "./CreatorSignature";

import type {
  Language,
} from "../data/translations";

import {
  translations,
} from "../data/translations";


type IntroScreenProps = {
  onEnter: () => void;

  language: Language;

  onLanguageChange: (
    language: Language
  ) => void;
};


function IntroScreen({
  onEnter,
  language,
  onLanguageChange,
}: IntroScreenProps) {

  const t =
    translations[
      language
    ].intro;


  return (
    <section className="intro-screen">

      <div
        className="intro-stars intro-stars-one"
        aria-hidden="true"
      />

      <div
        className="intro-stars intro-stars-two"
        aria-hidden="true"
      />

      <div
        className="intro-grid"
        aria-hidden="true"
      />


      {/* ===============================================
          LANGUAGE
      =============================================== */}

      <div
        className="intro-language"
        aria-label="Language selector"
      >

        <span>
          LANGUAGE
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
            onLanguageChange(
              "en"
            )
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
            onLanguageChange(
              "es"
            )
          }
        >
          ES
        </button>

      </div>


      {/* ===============================================
          CORNERS
      =============================================== */}

      <div className="intro-corner intro-corner-top-left">
        {
          t.archiveAccess
        }
      </div>


      <div className="intro-corner intro-corner-top-right">
        {
          t.universeUnknown
        }
      </div>


      {/* ===============================================
          CONTENT
      =============================================== */}

      <div className="intro-content">

        <div
          className="intro-symbol"
          aria-hidden="true"
        >

          <div className="intro-orbit orbit-one" />

          <div className="intro-orbit orbit-two" />

          <div className="intro-core" />

        </div>


        <span className="intro-pretitle">
          {
            t.pretitle
          }
        </span>


        <h1>
          NYXARA
        </h1>


        <p className="intro-tagline">
          {
            t.tagline
          }
        </p>


        <div
          className="intro-separator"
          aria-hidden="true"
        />


        <p className="intro-description">
          {
            t.description
          }
        </p>


        <div className="intro-data">

          <div>

            <span>
              {
                t.starSystem
              }
            </span>

            <strong>
              NX-4721
            </strong>

          </div>


          <div>

            <span>
              {
                t.worlds
              }
            </span>

            <strong>
              05
            </strong>

          </div>


          <div>

            <span>
              {
                t.status
              }
            </span>

            <strong>
              {
                t.unexplored
              }
            </strong>

          </div>

        </div>


        <button
          type="button"

          className="intro-enter-button"

          aria-label={
            t.enter
          }

          onClick={
            onEnter
          }
        >

          <span>
            {
              t.enter
            }
          </span>

          <strong
            aria-hidden="true"
          >
            →
          </strong>

        </button>


        <div className="intro-warning">

          <span
            className="intro-warning-dot"
            aria-hidden="true"
          />

          {
            t.protocol
          }

        </div>

      </div>


      {/* ===============================================
          FOOTER
      =============================================== */}

      <div className="intro-footer">

        <span>
          {
            t.archive
          }
        </span>

        <span>
          {
            t.signal
          }
        </span>

      </div>


      {/* ===============================================
          CREATOR
      =============================================== */}

      <CreatorSignature />

    </section>
  );
}


export default IntroScreen;