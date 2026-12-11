from pathlib import Path
import sys
from typing import Any

from flask import Flask, Response, jsonify, request

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from backend.ai.algorithms import bfs, ucs
from backend.ai.problem import CoinCollectorProblem
from backend.ai.state import GameState

FRONTEND_DIR = ROOT_DIR / "frontend"
MAX_COINS = 5

app = Flask(__name__, static_folder=str(FRONTEND_DIR), static_url_path="")


@app.get("/")
def serve_index() -> Response:
    """Serves the main frontend GUI page."""
    return app.send_static_file("index.html")


@app.post("/api/solve")
def solve_grid() -> tuple[Response, int]:
    """Receives a grid configuration and algorithm name, and returns the AI solution."""
    data: dict[str, Any] | None = request.get_json(silent=True)
    if not data or "grid" not in data:
        return jsonify({"error": "Request body must contain a valid 'grid'."}), 400

    grid: list[list[str]] = data["grid"]
    if not isinstance(grid, list) or len(grid) == 0 or not isinstance(grid[0], list):
        return jsonify({"error": "Grid must be a non-empty 2D list."}), 400

    coin_count = sum(row.count("C") for row in grid)
    if coin_count > MAX_COINS:
        return jsonify({"error": f"Maximum {MAX_COINS} coins allowed per grid."}), 400

    initial_state: GameState | None = None
    raw_state = data.get("current_state")
    if isinstance(raw_state, dict):
        collected = [
            (int(coord[0]), int(coord[1]))
            for coord in raw_state.get("collected_coins", [])
        ]
        initial_state = GameState(
            row=int(raw_state["row"]),
            col=int(raw_state["col"]),
            collected_coins=collected,
        )

    try:
        problem = CoinCollectorProblem(grid=grid, initial_state=initial_state)
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400

    algorithm = str(data.get("algorithm", "UCS")).strip().upper()
    if algorithm == "BFS":
        result = bfs(problem)
    elif algorithm == "UCS":
        result = ucs(problem)
    else:
        return jsonify({"error": f"Unsupported algorithm '{algorithm}'. Use BFS or UCS."}), 400

    return jsonify(result), 200


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
