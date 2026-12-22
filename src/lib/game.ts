export type Player = "X" | "O";
export type CellValue = Player | null;
export type Board = readonly CellValue[];
export type GameMode = "pvp" | "bot-casual" | "bot-unbeatable";
export type IconTheme = "cops-robbers" | "classic";

export interface WinLine {
  readonly indices: readonly [number, number, number];
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
}

export interface GameEvaluation {
  readonly status: "playing" | "won" | "draw";
  readonly winner: Player | null;
  readonly winLine: WinLine | null;
}

export interface Scoreboard {
  readonly X: number;
  readonly O: number;
  readonly draws: number;
}

export const BOARD_SIZE = 9;

// Coordinates align to centers of a 3x3 grid inside a 300x300 SVG overlay.
export const WIN_LINES: readonly WinLine[] = [
  { indices: [0, 1, 2], x1: 24, y1: 50, x2: 276, y2: 50 },
  { indices: [3, 4, 5], x1: 24, y1: 150, x2: 276, y2: 150 },
  { indices: [6, 7, 8], x1: 24, y1: 250, x2: 276, y2: 250 },
  { indices: [0, 3, 6], x1: 50, y1: 24, x2: 50, y2: 276 },
  { indices: [1, 4, 7], x1: 150, y1: 24, x2: 150, y2: 276 },
  { indices: [2, 5, 8], x1: 250, y1: 24, x2: 250, y2: 276 },
  { indices: [0, 4, 8], x1: 28, y1: 28, x2: 272, y2: 272 },
  { indices: [2, 4, 6], x1: 272, y1: 28, x2: 28, y2: 272 },
];

export function createEmptyBoard(): Board {
  return Array<CellValue>(BOARD_SIZE).fill(null);
}

export function getOpponent(player: Player): Player {
  return player === "X" ? "O" : "X";
}

export function getAvailableMoves(board: Board): number[] {
  const moves: number[] = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      moves.push(i);
    }
  }
  return moves;
}

export function evaluateBoard(board: Board): GameEvaluation {
  for (const line of WIN_LINES) {
    const [a, b, c] = line.indices;
    const mark = board[a];
    if (mark !== null && mark === board[b] && mark === board[c]) {
      return {
        status: "won",
        winner: mark,
        winLine: line,
      };
    }
  }

  const isBoardFull = board.every((cell) => cell !== null);
  if (isBoardFull) {
    return {
      status: "draw",
      winner: null,
      winLine: null,
    };
  }

  return {
    status: "playing",
    winner: null,
    winLine: null,
  };
}

export function applyMove(
  board: Board,
  index: number,
  player: Player
): Board | null {
  if (index < 0 || index >= BOARD_SIZE) {
    return null;
  }
  if (board[index] !== null) {
    return null;
  }
  if (evaluateBoard(board).status !== "playing") {
    return null;
  }

  const nextBoard = [...board];
  nextBoard[index] = player;
  return nextBoard;
}

function findImmediateWinningMove(board: Board, player: Player): number | null {
  for (const line of WIN_LINES) {
    const [a, b, c] = line.indices;
    const cells = [board[a], board[b], board[c]];
    const playerCount = cells.filter((cell) => cell === player).length;
    const emptyCount = cells.filter((cell) => cell === null).length;

    if (playerCount === 2 && emptyCount === 1) {
      if (board[a] === null) return a;
      if (board[b] === null) return b;
      return c;
    }
  }
  return null;
}

function minimax(
  board: CellValue[],
  depth: number,
  isMaximizing: boolean,
  botPlayer: Player,
  humanPlayer: Player,
  alpha: number,
  beta: number
): number {
  const evaluation = evaluateBoard(board);
  if (evaluation.status === "won") {
    return evaluation.winner === botPlayer ? 10 - depth : depth - 10;
  }
  if (evaluation.status === "draw") {
    return 0;
  }

  let currentAlpha = alpha;
  let currentBeta = beta;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < BOARD_SIZE; i++) {
      if (board[i] !== null) continue;
      board[i] = botPlayer;
      const score = minimax(
        board,
        depth + 1,
        false,
        botPlayer,
        humanPlayer,
        currentAlpha,
        currentBeta
      );
      board[i] = null;
      if (score > bestScore) bestScore = score;
      if (score > currentAlpha) currentAlpha = score;
      if (currentBeta <= currentAlpha) break;
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (let i = 0; i < BOARD_SIZE; i++) {
    if (board[i] !== null) continue;
    board[i] = humanPlayer;
    const score = minimax(
      board,
      depth + 1,
      true,
      botPlayer,
      humanPlayer,
      currentAlpha,
      currentBeta
    );
    board[i] = null;
    if (score < bestScore) bestScore = score;
    if (score < currentBeta) currentBeta = score;
    if (currentBeta <= currentAlpha) break;
  }
  return bestScore;
}

export function chooseBotMove(
  board: Board,
  botPlayer: Player,
  difficulty: "casual" | "unbeatable",
  random: () => number = Math.random
): number | null {
  if (evaluateBoard(board).status !== "playing") {
    return null;
  }

  const available = getAvailableMoves(board);
  if (available.length === 0) {
    return null;
  }

  const humanPlayer = getOpponent(botPlayer);

  if (difficulty === "casual") {
    const winMove = findImmediateWinningMove(board, botPlayer);
    if (winMove !== null && random() < 0.8) {
      return winMove;
    }
    const blockMove = findImmediateWinningMove(board, humanPlayer);
    if (blockMove !== null && random() < 0.55) {
      return blockMove;
    }
    const randomIndex = Math.floor(random() * available.length);
    return available[randomIndex] ?? available[0];
  }

  // Opening heuristic: center or corners are optimal on an empty board.
  if (available.length === BOARD_SIZE) {
    const openings = [0, 2, 4, 6, 8];
    const picked = Math.floor(random() * openings.length);
    return openings[picked] ?? 4;
  }

  const mutableBoard: CellValue[] = [...board];
  let bestScore = -Infinity;
  let bestMoves: number[] = [];

  for (const move of available) {
    mutableBoard[move] = botPlayer;
    const score = minimax(
      mutableBoard,
      0,
      false,
      botPlayer,
      humanPlayer,
      -Infinity,
      Infinity
    );
    mutableBoard[move] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }

  const chosenIndex = Math.floor(random() * bestMoves.length);
  return bestMoves[chosenIndex] ?? bestMoves[0] ?? null;
}

export function getPlayerName(player: Player, theme: IconTheme): string {
  if (theme === "cops-robbers") {
    return player === "X" ? "Cop" : "Robber";
  }
  return player === "X" ? "Player X" : "Player O";
}
