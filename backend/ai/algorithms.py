from __future__ import annotations

from collections import deque
import heapq
from typing import Any

from backend.ai.problem import CoinCollectorProblem
from backend.ai.state import GameState


class SearchNode:
    """Wraps a GameState with tree metadata needed to reconstruct the solution path."""

    def __init__(
        self,
        state: GameState,
        parent: SearchNode | None = None,
        action: str | None = None,
        cost: int = 0,
    ) -> None:
        self.state = state
        self.parent = parent
        self.action = action
        self.cost = cost


def _reconstruct_path(node: SearchNode) -> tuple[list[str], list[list[int]]]:
    """Traces parent pointers backwards from the goal node to build the solution path."""
    actions: list[str] = []
    positions: list[list[int]] = []

    current: SearchNode | None = node
    while current is not None:
        positions.append([current.state.row, current.state.col])
        if current.action is not None:
            actions.append(current.action)
        current = current.parent

    actions.reverse()
    positions.reverse()
    return actions, positions


def bfs(problem: CoinCollectorProblem) -> dict[str, Any]:
    """Breadth-First Search: guarantees fewest steps, ignoring terrain costs."""
    start_node = SearchNode(state=problem.initial_state, cost=0)
    visited_order: list[list[int]] = []

    if problem.is_goal(start_node.state):
        actions, positions = _reconstruct_path(start_node)
        return {
            "found": True,
            "algorithm": "BFS",
            "actions": actions,
            "path": positions,
            "visited_order": [[start_node.state.row, start_node.state.col]],
            "total_cost": 0,
            "expanded_count": 0,
        }

    frontier: deque[SearchNode] = deque([start_node])
    frontier_states: set[GameState] = {start_node.state}
    explored: set[GameState] = set()

    while frontier:
        current = frontier.popleft()
        frontier_states.remove(current.state)
        explored.add(current.state)
        visited_order.append([current.state.row, current.state.col])

        for action, next_state, step_cost in problem.get_successors(current.state):
            if next_state in explored or next_state in frontier_states:
                continue

            child_node = SearchNode(
                state=next_state,
                parent=current,
                action=action,
                cost=current.cost + step_cost,
            )

            if problem.is_goal(next_state):
                visited_order.append([next_state.row, next_state.col])
                actions, positions = _reconstruct_path(child_node)
                return {
                    "found": True,
                    "algorithm": "BFS",
                    "actions": actions,
                    "path": positions,
                    "visited_order": visited_order,
                    "total_cost": child_node.cost,
                    "expanded_count": len(explored),
                }

            frontier.append(child_node)
            frontier_states.add(next_state)

    return {
        "found": False,
        "algorithm": "BFS",
        "actions": [],
        "path": [],
        "visited_order": visited_order,
        "total_cost": 0,
        "expanded_count": len(explored),
    }


def ucs(problem: CoinCollectorProblem) -> dict[str, Any]:
    """Uniform Cost Search: guarantees lowest cumulative terrain cost."""
    start_node = SearchNode(state=problem.initial_state, cost=0)
    frontier: list[tuple[int, int, SearchNode]] = []
    counter = 0
    heapq.heappush(frontier, (0, counter, start_node))

    best_cost: dict[GameState, int] = {start_node.state: 0}
    explored: set[GameState] = set()
    visited_order: list[list[int]] = []

    while frontier:
        current_cost, _, current = heapq.heappop(frontier)

        if current.state in explored:
            continue

        explored.add(current.state)
        visited_order.append([current.state.row, current.state.col])

        if problem.is_goal(current.state):
            actions, positions = _reconstruct_path(current)
            return {
                "found": True,
                "algorithm": "UCS",
                "actions": actions,
                "path": positions,
                "visited_order": visited_order,
                "total_cost": current_cost,
                "expanded_count": len(explored),
            }

        for action, next_state, step_cost in problem.get_successors(current.state):
            if next_state in explored:
                continue

            new_cost = current_cost + step_cost
            if next_state not in best_cost or new_cost < best_cost[next_state]:
                best_cost[next_state] = new_cost
                counter += 1
                child_node = SearchNode(
                    state=next_state,
                    parent=current,
                    action=action,
                    cost=new_cost,
                )
                heapq.heappush(frontier, (new_cost, counter, child_node))

    return {
        "found": False,
        "algorithm": "UCS",
        "actions": [],
        "path": [],
        "visited_order": visited_order,
        "total_cost": 0,
        "expanded_count": len(explored),
    }
