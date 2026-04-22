# Vibe Puzzle Game

A sleek, dark-mode 3-level logic puzzle game built using Vanilla HTML, CSS, and JavaScript.

## Features

- **Level 1 (Color Matrix):** A 3x3 grid where you must match the required color pattern by clicking tiles.
- **Level 2 (Memory Core):** A 4x4 sequence memory game. Watch the tiles light up and repeat the sequence for 5 rounds.
- **Level 3 (Order Restored):** A 5x5 sliding puzzle. Order the tiles 1-24 by sliding them into the empty space.
- **Aesthetic:** High-quality dark-mode design with neon accents and CSS Grid layouts.

## Architecture

This game avoids large frameworks to keep things simple, lightweight, and fast.

- `index.html`: Holds the game shell and section containers for each level.
- `css/style.css`: Contains CSS variables, glassmorphism UI styles, and responsive grid rules.
- `js/app.js`: Main state orchestrator to handle switching between screens.
- `js/level1.js`: Logic for the 3x3 color grid matching.
- `js/level2.js`: Logic for the Simon-says 4x4 memory game.
- `js/level3.js`: Logic and shuffle algorithm for the 5x5 sliding puzzle.

## How to Play Locally

You can simply open `index.html` in your browser. However, for the best experience (and to avoid local file restrictions on some scripts):

1. Start a local server:
   ```bash
   npx serve .
   # OR
   python -m http.server 8000
   ```
2. Open `http://localhost:8000` or the port shown.
3. Enjoy the game!
