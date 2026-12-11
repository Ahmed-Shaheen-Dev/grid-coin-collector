import unittest

from backend.ai.algorithms import bfs, ucs
from backend.ai.problem import CoinCollectorProblem
from backend.ai.state import GameState
from backend.app import app


class TestCoinCollectorAlgorithms(unittest.TestCase):
    """Unit tests for BFS, UCS, problem validation, and the Flask API."""

    def test_ucs_avoids_mud_while_bfs_takes_fewer_steps(self) -> None:
        grid = [
            ["S", "~", "~", "C"],
            [".", ".", ".", "."],
            ["#", "#", "#", "#"],
        ]
        problem = CoinCollectorProblem(grid)

        bfs_result = bfs(problem)
        ucs_result = ucs(problem)

        self.assertTrue(bfs_result["found"])
        self.assertEqual(len(bfs_result["actions"]), 3)
        self.assertEqual(bfs_result["total_cost"], 7)

        self.assertTrue(ucs_result["found"])
        self.assertEqual(len(ucs_result["actions"]), 5)
        self.assertEqual(ucs_result["total_cost"], 5)

    def test_revisiting_cell_after_collecting_coin(self) -> None:
        grid = [
            ["#", "C", "#"],
            ["S", ".", "C"],
        ]
        problem = CoinCollectorProblem(grid)

        bfs_result = bfs(problem)
        ucs_result = ucs(problem)

        self.assertTrue(bfs_result["found"])
        self.assertTrue(ucs_result["found"])
        self.assertEqual(bfs_result["total_cost"], 4)
        self.assertEqual(ucs_result["total_cost"], 4)

    def test_unreachable_coin_returns_not_found(self) -> None:
        grid = [
            ["S", ".", "#", "C"],
            [".", ".", "#", "."],
        ]
        problem = CoinCollectorProblem(grid)

        self.assertFalse(bfs(problem)["found"])
        self.assertFalse(ucs(problem)["found"])

    def test_initial_state_already_goal(self) -> None:
        grid = [
            ["S", "."],
            [".", "."],
        ]
        problem = CoinCollectorProblem(grid)

        bfs_result = bfs(problem)
        ucs_result = ucs(problem)

        self.assertTrue(bfs_result["found"])
        self.assertEqual(bfs_result["total_cost"], 0)
        self.assertEqual(bfs_result["expanded_count"], 0)
        self.assertTrue(ucs_result["found"])
        self.assertEqual(ucs_result["total_cost"], 0)

    def test_midgame_hint_initial_state(self) -> None:
        grid = [
            ["S", "C", ".", "C"],
        ]
        mid_state = GameState(row=0, col=1, collected_coins=[(0, 1)])
        problem = CoinCollectorProblem(grid, initial_state=mid_state)

        result = ucs(problem)
        self.assertTrue(result["found"])
        self.assertEqual(result["actions"], ["RIGHT", "RIGHT"])
        self.assertEqual(result["total_cost"], 2)

    def test_api_solve_and_coin_cap(self) -> None:
        client = app.test_client()

        valid_resp = client.post(
            "/api/solve",
            json={"grid": [["S", "~", "C"], [".", ".", "."]], "algorithm": "UCS"},
        )
        self.assertEqual(valid_resp.status_code, 200)
        self.assertEqual(valid_resp.get_json()["total_cost"], 4)

        too_many_coins = client.post(
            "/api/solve",
            json={"grid": [["S", "C", "C", "C", "C", "C", "C"]], "algorithm": "BFS"},
        )
        self.assertEqual(too_many_coins.status_code, 400)

    def test_api_rejects_malformed_state(self) -> None:
        client = app.test_client()

        bad_state = client.post(
            "/api/solve",
            json={
                "grid": [["S", "C"]],
                "algorithm": "UCS",
                "current_state": {"row": 99, "col": 0, "collected_coins": []},
            },
        )
        self.assertEqual(bad_state.status_code, 400)


if __name__ == "__main__":
    unittest.main()
