from backend.ai.state import GameState


class CoinCollectorProblem:
    """Defines the grid environment, valid moves, step costs, and goal condition.

    Grid legend:
        '.' : Normal floor (step cost = 1)
        '~' : Mud / rough terrain (step cost = 3)
        '#' : Wall (impassable)
        'S' : Robot starting position (step cost = 1)
        'C' : Coin to collect (step cost = 1)
    """

    ACTIONS: dict[str, tuple[int, int]] = {
        "UP": (-1, 0),
        "DOWN": (1, 0),
        "LEFT": (0, -1),
        "RIGHT": (0, 1),
    }

    def __init__(
        self,
        grid: list[list[str]],
        initial_state: GameState | None = None,
    ) -> None:
        self.grid: list[list[str]] = grid
        self.rows: int = len(grid)
        self.cols: int = len(grid[0]) if self.rows > 0 else 0

        start_pos: tuple[int, int] | None = None
        coins: set[tuple[int, int]] = set()

        for r in range(self.rows):
            for c in range(self.cols):
                cell = self.grid[r][c]
                if cell == "S":
                    start_pos = (r, c)
                elif cell == "C":
                    coins.add((r, c))

        self.target_coins: frozenset[tuple[int, int]] = frozenset(coins)

        if initial_state is not None:
            self.initial_state = initial_state
        else:
            if start_pos is None:
                raise ValueError("Grid must contain a starting position 'S'.")
            self.initial_state = GameState(start_pos[0], start_pos[1], ())

    def is_goal(self, state: GameState) -> bool:
        """Returns True when all coins on the grid have been collected."""
        return state.collected_coins == self.target_coins

    def get_successors(self, state: GameState) -> list[tuple[str, GameState, int]]:
        """Generates all valid next states from the current state.

        Returns:
            A list of tuples: (action_name, next_state, step_cost).
        """
        successors: list[tuple[str, GameState, int]] = []

        for action_name, (dr, dc) in self.ACTIONS.items():
            new_r = state.row + dr
            new_c = state.col + dc

            if not (0 <= new_r < self.rows and 0 <= new_c < self.cols):
                continue

            cell = self.grid[new_r][new_c]
            if cell == "#":
                continue

            step_cost = 3 if cell == "~" else 1

            updated_coins = set(state.collected_coins)
            if (new_r, new_c) in self.target_coins:
                updated_coins.add((new_r, new_c))

            next_state = GameState(new_r, new_c, updated_coins)
            successors.append((action_name, next_state, step_cost))

        return successors
