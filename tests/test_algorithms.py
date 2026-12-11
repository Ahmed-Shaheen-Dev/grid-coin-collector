import unittest

from backend.ai.algorithms import bfs, ucs
from backend.ai.problem import CoinCollectorProblem


class TestCoinCollectorAlgorithms(unittest.TestCase):
    """Unit tests verifying BFS and UCS behavior across key edge cases."""

    def test_ucs_avoids_mud_while_bfs_takes_fewer_steps(self) -> None:
        """UCS should detour around mud (~) for lower cost; BFS should go straight."""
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
        """Robot must be able to re-enter a dead-end corridor after grabbing a coin."""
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
        """Both algorithms must cleanly report failure when a coin is walled off."""
        grid = [
            ["S", ".", "#", "C"],
            [".", ".", "#", "."],
        ]
        problem = CoinCollectorProblem(grid)

        self.assertFalse(bfs(problem)["found"])
        self.assertFalse(ucs(problem)["found"])

    def test_initial_state_already_goal(self) -> None:
        """Edge case: grid has zero coins, so starting state is immediately the goal."""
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


if __name__ == "__main__":
    unittest.main()
