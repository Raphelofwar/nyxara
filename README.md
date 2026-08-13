# NYXARA

### Beyond the Known Universe

NYXARA is an interactive 3D space exploration experience built around a completely fictional alien planetary system.

Users can travel through the Nyxara system, analyze five unique worlds and enter orbital exploration mode to study their atmospheres, environments, moons, planetary characteristics and procedurally generated surfaces.

The project combines real-time 3D graphics, procedural shaders, cinematic UI design and interactive storytelling directly inside the browser.

---

## Live Demo

Deployment coming soon.

---

## Created By

**Designed & Developed by Rafael Gutierrez**  
Venezuela 🇻🇪  
2026

---

# The Nyxara System

At the center of the system lies **Nyxara Prime**, surrounded by five classified alien worlds.

### ELYRA — AETHER-7

Living Ocean World

A biological sanctuary filled with:

- Turquoise oceans
- Luminous forests
- Floating ecosystems
- Polar crystal fields
- Bioluminescent surface activity
- Two moons

Habitability: **94%**

---

### VULKARIS — IGNIS-4

Volcanic Inferno

A hostile fractured world dominated by:

- Magma oceans
- Obsidian highlands
- Electrical wastelands
- Sulfur basins
- Volcanic particles
- Lava fissures

Danger Index: **98%**

---

### CYRION — CRYSTAL-9

Crystalline World

A violet planet containing:

- Giant crystal structures
- Crystal valleys
- Photon fields
- Subsurface caverns
- Luminous mineral formations

---

### NAERIS — ABYSS-2

Abyssal Water World

A massive ocean planet featuring:

- Abyssal oceans
- Permanent storm belts
- Bioluminescent trenches
- Floating ice fields
- Dynamic cloud layers
- Three visible orbital moons

Biological Activity: **88%**

---

### ORYON — TITAN-1

Ringed Gas Giant

The largest planet in the Nyxara system.

Features include:

- Atmospheric gas bands
- Methane storms
- Multiple luminous ring layers
- Magnetic polar regions
- Ring debris fields
- Seven classified moons

---

# Features

### Interactive 3D Planetary System

Explore a complete fictional planetary system rendered in real time.

### Procedural Planet Generation

Planet surfaces are generated using custom GLSL shaders and procedural noise.

### Five Unique Worlds

Each planet has its own:

- Visual identity
- Colors
- Atmosphere
- Surface characteristics
- Environment
- Planetary statistics
- Hazard level
- Biological activity
- Moons and rings

### Orbital Exploration Mode

Select a planet and enter a dedicated close-up exploration environment.

### Cinematic Camera System

Smooth camera transitions move between the planetary system and individual worlds.

### Procedural Atmospheres

Atmospheric glow, cloud layers and planetary effects are generated in real time.

### Dynamic Worlds

The planets include effects such as:

- Lava fissures
- Alien vegetation
- Crystal structures
- Ocean bands
- Atmospheric storms
- Bioluminescence
- Gas bands
- Planetary rings

### Moons

Multiple moons orbit selected planets.

### Nyxara Prime

A luminous alien star sits at the center of the planetary system and remains visible from planetary exploration environments.

### Cinematic Interface

The project uses a custom science-fiction HUD inspired by deep-space exploration interfaces.

### Intro Experience

NYXARA begins with a dedicated cinematic archive access screen before entering the planetary system.

### English / Spanish

The entire interface supports:

- English
- Spanish

Language preference is stored locally in the browser.

### Responsive Design

The interface adapts to desktop, tablet and mobile layouts.

### Keyboard Navigation

Press:

`ESC`

to leave planetary analysis or orbital exploration and return to the Nyxara system.

### Accessibility

Includes:

- Keyboard focus states
- Accessible labels
- ARIA attributes
- Progress bar semantics
- Reduced-motion support

---

# Technologies

NYXARA was developed with:

- TypeScript
- React
- Vite
- Three.js
- React Three Fiber
- Drei
- React Postprocessing
- GLSL
- CSS3
- WebGL
- Git
- GitHub

---

# Technical Highlights

## React Three Fiber

React Three Fiber is used as the React renderer for Three.js scenes.

It allows the planetary system to be structured using reusable React components while maintaining real-time WebGL rendering.

---

## Three.js

Three.js provides the underlying 3D engine used for:

- Cameras
- Geometry
- Materials
- Lighting
- Transformations
- Vector mathematics
- WebGL rendering

---

## GLSL Shaders

Custom GLSL vertex and fragment shaders generate many of NYXARA's planetary effects.

Procedural shader techniques are used for:

- Terrain variation
- Oceans
- Planetary coloration
- Lava
- Crystal effects
- Atmospheric glow
- Bioluminescence
- Gas bands
- Storm patterns

This means the planets do not rely primarily on traditional photographic planet textures.

---

## Postprocessing

Bloom postprocessing creates the luminous visual appearance of:

- Nyxara Prime
- Alien energy
- Lava
- Crystal formations
- Atmospheric effects
- Bioluminescence

---

# Project Architecture

```text
nyxara/
│
├── public/
│   └── nyxara.svg
│
├── src/
│   │
│   ├── components/
│   │   ├── CreatorSignature.tsx
│   │   ├── IntroScreen.tsx
│   │   ├── NyxaraPrime.tsx
│   │   ├── NyxaraSystem.tsx
│   │   └── WorldExplorer.tsx
│   │
│   ├── data/
│   │   ├── planets.ts
│   │   └── translations.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md