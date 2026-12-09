# MOLT — The Living Paper

A browser-based 2D origami puzzle-platformer built with Phaser 3, JavaScript ES Modules, and Vite for CrazyGames HTML5.

## Overview

Players control **MOLT**, a living origami creature capable of folding into four distinct forms—**Origami Creature**, **Paper Ball**, **Paper Bird**, and **Paper Bridge**—across **10 themed worlds** and **36 levels** containing **125 Paper Shards**, interactive switches, moving/crumbling platforms, wind updrafts, rolling-stone puzzles, and boss encounters.

## Technology Stack

- **Game Engine**: Phaser 3 (`^3.87.0`) with Arcade Physics
- **Language**: JavaScript (ES Modules)
- **Bundler**: Vite (`^6.0.11`)
- **UI & Modal Animations**: GSAP (`^3.12.5`)
- **Audio**: Howler.js (`^2.2.4`) with synthesized WAV data URIs
- **Platform Integration**: CrazyGames HTML5 SDK v3 (`https://sdk.crazygames.com/crazygames-sdk-v3.js`)

## Requirements

- Node.js 20+ and npm 10+
- Modern Chromium-based browser (Chrome, Edge) or mobile browser

## Installation

```bash
npm install
```

## Development & Build Commands

```bash
npm run dev      # Start local Vite dev server (http://localhost:5173)
npm run build    # Create production bundle in dist/
npm run preview  # Serve dist/ locally (http://localhost:4173)
```

## Project Folder Structure

```text
├── index.html                  # Entry HTML & CrazyGames SDK v3 script tag
├── package.json                # Dependencies & npm scripts
├── vite.config.js              # Relative base ('./') & Vite build config
└── src/
    ├── main.js                 # Phaser game bootstrap
    ├── config/
    │   └── gameConfig.js       # Canvas dimensions (1280x720 FIT), physics, form metadata
    ├── data/
    │   ├── collectibles.js     # Cosmetic paper styles unlocked by Paper Shards
    │   ├── levels.js           # Aggregated level registry (36 levels)
    │   └── worlds.js           # 10 world definitions, palettes, and level metadata
    ├── entities/
    │   ├── Molt.js             # Player physics, animations, and 4-form mechanics
    │   └── TransformSystem.js  # Unlocked form cycling and selection
    ├── levels/
    │   └── world1.js .. world10.js
    ├── scenes/
    │   ├── BootScene.js
    │   ├── PreloadScene.js
    │   ├── MenuScene.js
    │   ├── WorldSelectScene.js
    │   ├── WorldTransitionScene.js
    │   ├── GameScene.js
    │   ├── PauseScene.js
    │   └── LevelCompleteScene.js
    ├── styles/
    │   └── main.css            # Paper-styled UI overlay modals
    └── systems/
        ├── ArtGenerator.js     # Procedural Canvas2D origami textures & lazy world loading
        ├── AudioManager.js     # Howler.js sound effects & 10 world ambient loops
        ├── BackgroundRenderer.js
        ├── CrazyGamesManager.js
        ├── InputManager.js     # Keyboard & mobile touch input abstraction
        ├── SaveManager.js      # LocalStorage + CrazyGames cloud save sync
        └── UIOverlayManager.js # Settings, Cosmetics, How to Play, Credits modals
```

## Asset & Audio Management

- **Procedural Textures**: `ArtGenerator` renders all character frames, interactive objects, and world-specific tiles/decorations onto Phaser `CanvasTexture`s at runtime. World-specific textures are lazy-loaded per world and unloaded when switching worlds to keep memory usage low.
- **Procedural Audio**: `AudioManager` synthesizes crisp WAV buffers in memory and plays them via Howler.js. Audio unlocks on the first user gesture to comply with browser autoplay policies.

## Game Architecture

- **Scene Flow**: `BootScene` -> `PreloadScene` -> `MenuScene` -> `WorldSelectScene` / `WorldTransitionScene` -> `GameScene` (+ `PauseScene` overlay) -> `LevelCompleteScene`.
- **Responsive Presentation**: `Phaser.Scale.FIT` with `CENTER_BOTH` at `1280x720` (16:9). Mobile touch controls render automatically on touch-capable or narrow viewports.

## Save Data & LocalStorage

- Progression, collected Paper Shards, selected cosmetic skin, seen world cinematics, and audio/graphics settings are stored under LocalStorage key `molt_living_paper_save_v1` in `SaveManager`.
- When running on CrazyGames, `CrazyGamesManager` merges and syncs the same payload with `window.CrazyGames.SDK.data`.

## CrazyGames SDK Integration

`CrazyGamesManager` wraps `window.CrazyGames.SDK` with a safe local fallback:
- `loadingStart()` / `loadingStop()` in `PreloadScene`
- `gameplayStart()` / `gameplayStop()` across active play, pause, menu, and level complete
- `happytime()` on 3-star clears and final completion
- `muteAudio` settings synchronization with Howler.js
- `ad.requestAd('midgame', ...)` between levels (pausing/resuming audio)

## Testing

1. Run `npm run build` to verify zero bundling errors.
2. Run `npm run preview` and open `http://localhost:4173` in Chrome/Edge.
3. Verify menus, all 4 transformations (`1–4` / `Shift`), level progression, audio mute/volume sliders, pause/restart, and mobile touch controls via DevTools Device Toolbar.

## Troubleshooting

- **Windows Application Control / Rollup native addon error**: `package.json` maps `rollup` to `@rollup/wasm-node` so `vite build` runs without loading unsigned native `.node` binaries.
- **No audio on load**: Browsers block Web Audio until the first click or key press; interact anywhere on the canvas to unlock audio.

## Build & Deployment

Run `npm run build` and package the contents of `dist/` (containing `index.html` and `assets/`) into a ZIP archive for CrazyGames upload. Ensure `vite.config.js` keeps `base: './'` for relative asset paths.
