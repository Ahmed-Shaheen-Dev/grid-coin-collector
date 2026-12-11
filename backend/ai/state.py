from typing import Iterable


class GameState:
    """Represents an immutable snapshot of the robot's state in the grid.

    Attributes:
        row: Current row index of the robot (0-indexed).
        col: Current column index of the robot (0-indexed).
        collected_coins: Frozen set of (row, col) coordinates for coins collected so far.
    """

    def __init__(
        self,
        row: int,
        col: int,
        collected_coins: Iterable[tuple[int, int]] = (),
    ) -> None:
        self.row: int = row
        self.col: int = col
        self.collected_coins: frozenset[tuple[int, int]] = frozenset(collected_coins)

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, GameState):
            return False
        return (
            self.row == other.row
            and self.col == other.col
            and self.collected_coins == other.collected_coins
        )

    def __hash__(self) -> int:
        return hash((self.row, self.col, self.collected_coins))

    def __repr__(self) -> str:
        coins_list = sorted(self.collected_coins)
        return f"GameState(pos=({self.row}, {self.col}), collected={coins_list})"
