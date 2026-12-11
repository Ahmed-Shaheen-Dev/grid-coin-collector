# Grid Coin Collector

**Live Demo:** [grid-coin-collector.onrender.com](https://grid-coin-collector.onrender.com) *(hosted on Render free tier; first load after inactivity may take ~30-50s)*

An interactive pathfinding workbench and state-space search visualizer comparing **Breadth-First Search (BFS)** and **Uniform Cost Search (UCS)** on a weighted 8x8 grid.

Built with a decoupled **Python / Flask** backend for search execution and a zero-dependency **HTML5 / CSS3 / JavaScript** frontend for real-time visualization, manual play, and head-to-head algorithm comparison.

![Grid Coin Collector BFS vs UCS](docs/screenshot.jpg)

## Features

- **BFS vs. UCS Search Engine:** Pure Python implementation with immutable state hashing, parent-pointer path reconstruction, and terrain-weighted transitions.
- **Live Head-to-Head Modes:** Race **BFS vs. UCS** side-by-side with 3x movement slowdown on mud tiles, or clear a level manually and race **Your Solution vs. Optimal UCS**.
- **Interactive Level Editor:** Paint coins (up to 5), mud tiles (cost 3), walls, and start origin, generate solvable random mazes, or export/import 8x8 ASCII grids.
- **Step-by-Step Inspection:** Pause/resume playback, step backward and forward through completed AI routes, and inspect cell discovery order and coordinates.
- **Manual Play & Hints:** Full keyboard controls (`Arrows` / `WASD`), move undo (`Z`), mid-game optimal hints (`H`), and synthesized Web Audio feedback with an independent Music/SFX mixer.

## Problem Formulation

Collecting multiple coins on a grid cannot be solved by tracking `(row, col)` alone because the agent may need to revisit cells after picking up a coin in a dead-end corridor.

- **State Representation:** `(row, col, collected_coins)` where `collected_coins` is an immutable `frozenset` of `(row, col)` coordinates.
- **Initial State:** `(start_row, start_col, frozenset())` (or the player's current mid-game state when requesting a hint).
- **Actions:** `UP`, `DOWN`, `LEFT`, `RIGHT` within grid bounds, excluding wall tiles (`#`).
- **Step Cost Model:**
  - Normal floor (`.`), start (`S`), or coin (`C`): cost = `1`
  - Mud terrain (`~`): cost = `3`
- **Goal Test:** `state.collected_coins == all_coins_on_grid`.
- **State-Space Complexity:** $O(N \times 2^K)$, where $N$ is the number of walkable cells ($N \le 64$) and $K$ is the number of coins ($K \le 5$, capped at $2^5 = 32$ coin subsets for instant responsiveness).

## Benchmark: Mud Trap Scenario

On the built-in **Mud Trap** map, a direct corridor passes through 4 mud tiles while a longer corridor stays on normal floor:

| Algorithm | Optimization Target | Steps | Total Cost | Expanded Nodes | Behavior |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **BFS** | Fewest steps | 9 | 17 | 26 | Cuts directly through mud tiles |
| **UCS** | Lowest cumulative cost | 13 | 13 | 35 | Detours around mud, saving 4 cost |

## Project Structure

```text
grid-coin-collector/
├── backend/
│   ├── ai/
│   │   ├── __init__.py
│   │   ├── state.py          # Immutable hashable GameState
│   │   ├── problem.py        # Grid rules, transitions, costs, goal check
│   │   └── algorithms.py     # BFS and UCS implementations
│   ├── app.py                # Flask REST API and static frontend host
│   └── requirements.txt
├── frontend/
│   ├── index.html            # Application layout
│   ├── style.css             # Light/dark themes and animations
│   └── app.js                # Grid renderer, race engine, Web Audio synth
├── tests/
│   └── test_algorithms.py    # Unit and API tests
├── .gitignore
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10 or higher

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/Ahmed-Shaheen-Dev/grid-coin-collector.git
cd grid-coin-collector

# 2. (Optional) Create and activate a virtual environment
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS / Linux:
source .venv/bin/activate

# 3. Install dependencies
pip install -r backend/requirements.txt

# 4. Start the local server
python backend/app.py
```

Open `http://127.0.0.1:5000` in your browser.

### Running Tests

```bash
python -m unittest discover -s tests -v
```

## API Reference

### `POST /api/solve`

Evaluates a grid using either `BFS` or `UCS`.

**Request Body:**

```json
{
  "algorithm": "UCS",
  "grid": [
    ["S", "~", "~", "C"],
    [".", ".", ".", "."]
  ],
  "current_state": {
    "row": 0,
    "col": 0,
    "collected_coins": []
  }
}
```

> `current_state` is optional and defaults to the `S` tile with no coins collected.

**Response (`200 OK`):**

```json
{
  "found": true,
  "algorithm": "UCS",
  "actions": ["DOWN", "RIGHT", "RIGHT", "RIGHT", "UP"],
  "path": [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [0, 3]],
  "visited_order": [[0, 0], [1, 0], [1, 1]],
  "total_cost": 5,
  "expanded_count": 7
}
```

## Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `Arrow Keys` / `WASD` | Move robot manually |
| `Z` | Undo last manual move |
| `H` | Request 1-step AI hint |
| `R` | Reset current board |
| `M` | Generate random solvable maze |
| `Space` | Pause / Resume AI playback |
| `Esc` | Close active modal |

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

