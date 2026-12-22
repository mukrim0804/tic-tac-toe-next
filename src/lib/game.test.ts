import test from "node:test";
import assert from "node:assert/strict";
import {
  WIN_LINES,
  applyMove,
  chooseBotMove,
  createEmptyBoard,
  evaluateBoard,
  getAvailableMoves,
  type Board,
  type CellValue,
  type Player,
} from "./game.ts";

test("createEmptyBoard returns 9 null cells and playing status", () => {
  const board = createEmptyBoard();
  assert.equal(board.length, 9);
  assert.ok(board.every((cell) => cell === null));
  assert.deepEqual(evaluateBoard(board), {
    status: "playing",
    winner: null,
    winLine: null,
  });
});

test("evaluateBoard detects all 8 winning lines for X and O", () => {
  for (const player of ["X", "O"] as const) {
    for (const line of WIN_LINES) {
      const board: CellValue[] = Array(9).fill(null);
      for (const index of line.indices) {
        board[index] = player;
      }
      const evaluation = evaluateBoard(board);
      assert.equal(evaluation.status, "won");
      assert.equal(evaluation.winner, player);
      assert.deepEqual(evaluation.winLine?.indices, line.indices);
    }
  }
});

test("evaluateBoard detects a draw on a full board without a winner", () => {
  const drawBoard: Board = ["X", "O", "X", "X", "O", "O", "O", "X", "X"];
  const evaluation = evaluateBoard(drawBoard);
  assert.equal(evaluation.status, "draw");
  assert.equal(evaluation.winner, null);
  assert.equal(evaluation.winLine, null);
});

test("applyMove is immutable and rejects invalid, occupied, or post-win moves", () => {
  const start = createEmptyBoard();
  const afterFirst = applyMove(start, 4, "X");
  assert.ok(afterFirst !== null);
  assert.equal(start[4], null);
  assert.equal(afterFirst[4], "X");

  // Occupied square rejected
  assert.equal(applyMove(afterFirst, 4, "O"), null);
  // Out of bounds rejected
  assert.equal(applyMove(afterFirst, -1, "O"), null);
  assert.equal(applyMove(afterFirst, 9, "O"), null);

  // Move on already won board rejected
  const wonBoard: Board = ["X", "X", "X", "O", "O", null, null, null, null];
  assert.equal(applyMove(wonBoard, 5, "O"), null);
});

test("unbeatable bot takes immediate winning move and blocks immediate threats", () => {
  const winSetup: Board = ["O", "O", null, "X", "X", null, null, null, null];
  assert.equal(chooseBotMove(winSetup, "O", "unbeatable", () => 0), 2);

  const blockSetup: Board = ["X", "X", null, "O", null, null, null, null, null];
  assert.equal(chooseBotMove(blockSetup, "O", "unbeatable", () => 0), 2);
});

test("unbeatable bot never loses against any human move sequence", () => {
  function assertBotNeverLoses(
    board: Board,
    currentTurn: Player,
    botPlayer: Player
  ): void {
    const evaluation = evaluateBoard(board);
    if (evaluation.status === "won") {
      assert.notEqual(
        evaluation.winner,
        botPlayer === "X" ? "O" : "X",
        `Unbeatable bot (${botPlayer}) lost on board: ${board.join(",")}`
      );
      return;
    }
    if (evaluation.status === "draw") {
      return;
    }

    if (currentTurn === botPlayer) {
      const botMove = chooseBotMove(board, botPlayer, "unbeatable", () => 0);
      assert.ok(botMove !== null);
      const next = applyMove(board, botMove, botPlayer);
      assert.ok(next !== null);
      assertBotNeverLoses(next, botPlayer === "X" ? "O" : "X", botPlayer);
      return;
    }

    // Try every possible human response
    for (const humanMove of getAvailableMoves(board)) {
      const next = applyMove(board, humanMove, currentTurn);
      assert.ok(next !== null);
      assertBotNeverLoses(next, botPlayer, botPlayer);
    }
  }

  // Bot plays second (O) against every possible opening by X
  assertBotNeverLoses(createEmptyBoard(), "X", "O");
  // Bot plays first (X) against every possible reply by O
  assertBotNeverLoses(createEmptyBoard(), "X", "X");
});

test("casual bot always chooses a legal open square", () => {
  const partial: Board = ["X", null, "O", null, "X", null, null, "O", null];
  const move = chooseBotMove(partial, "O", "casual", () => 0.99);
  assert.ok(move !== null);
  assert.equal(partial[move], null);
});
