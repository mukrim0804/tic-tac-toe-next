"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useSyncExternalStore,
} from "react";
import {
  applyMove,
  chooseBotMove,
  createEmptyBoard,
  evaluateBoard,
  getOpponent,
  type Board,
  type GameMode,
  type IconTheme,
  type Player,
  type Scoreboard,
} from "@/lib/game";
import { playSound } from "@/lib/sound";

const STORAGE_KEY_DARK = "cvr-ttt-dark-mode";
const STORAGE_KEY_THEME = "cvr-ttt-icon-theme";
const STORAGE_KEY_SOUND = "cvr-ttt-sound";

const INITIAL_SCORES: Scoreboard = { X: 0, O: 0, draws: 0 };

interface GameState {
  readonly history: readonly Board[];
  readonly mode: GameMode;
  readonly humanSide: Player;
  readonly scores: Scoreboard;
  readonly roundNumber: number;
  readonly lastMoveIndex: number | null;
}

type GameAction =
  | { type: "PLAY_MOVE"; index: number; player: Player }
  | { type: "NEW_GAME" }
  | { type: "RESET_SCORES" }
  | { type: "UNDO" }
  | { type: "SET_MODE"; mode: GameMode }
  | { type: "SET_HUMAN_SIDE"; side: Player };

const INITIAL_STATE: GameState = {
  history: [createEmptyBoard()],
  mode: "pvp",
  humanSide: "X",
  scores: INITIAL_SCORES,
  roundNumber: 1,
  lastMoveIndex: null,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "PLAY_MOVE": {
      const currentBoard = state.history[state.history.length - 1];
      if (!currentBoard) return state;

      const nextBoard = applyMove(currentBoard, action.index, action.player);
      if (!nextBoard) return state;

      const nextEval = evaluateBoard(nextBoard);
      let nextScores = state.scores;
      if (nextEval.status === "won" && nextEval.winner) {
        nextScores = {
          ...state.scores,
          [nextEval.winner]: state.scores[nextEval.winner] + 1,
        };
      } else if (nextEval.status === "draw") {
        nextScores = {
          ...state.scores,
          draws: state.scores.draws + 1,
        };
      }

      return {
        ...state,
        history: [...state.history, nextBoard],
        scores: nextScores,
        lastMoveIndex: action.index,
      };
    }

    case "NEW_GAME":
      return {
        ...state,
        history: [createEmptyBoard()],
        roundNumber: state.roundNumber + 1,
        lastMoveIndex: null,
      };

    case "RESET_SCORES":
      return {
        ...state,
        history: [createEmptyBoard()],
        scores: INITIAL_SCORES,
        roundNumber: 1,
        lastMoveIndex: null,
      };

    case "UNDO": {
      const stepsBack = state.mode === "pvp" ? 1 : 2;
      if (state.history.length <= stepsBack) return state;
      return {
        ...state,
        history: state.history.slice(0, state.history.length - stepsBack),
        lastMoveIndex: null,
      };
    }

    case "SET_MODE":
      if (action.mode === state.mode) return state;
      return {
        ...state,
        mode: action.mode,
        history: [createEmptyBoard()],
        scores: INITIAL_SCORES,
        roundNumber: 1,
        lastMoveIndex: null,
      };

    case "SET_HUMAN_SIDE":
      if (action.side === state.humanSide) return state;
      return {
        ...state,
        humanSide: action.side,
        history: [createEmptyBoard()],
        lastMoveIndex: null,
      };
  }
}

// Lightweight browser preference subscription without setState-in-effect.
const prefListeners = new Set<() => void>();

function subscribePrefs(listener: () => void): () => void {
  prefListeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", listener);
  }
  return () => {
    prefListeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", listener);
    }
  };
}

function notifyPrefs(): void {
  for (const listener of prefListeners) {
    listener();
  }
}

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode errors.
  }
  notifyPrefs();
}

function getDarkModeSnapshot(): boolean {
  const saved = readStorage(STORAGE_KEY_DARK);
  if (saved === "true") return true;
  if (saved === "false") return false;
  return false;
}

function getIconThemeSnapshot(): IconTheme {
  const saved = readStorage(STORAGE_KEY_THEME);
  return saved === "classic" ? "classic" : "cops-robbers";
}

function getSoundSnapshot(): boolean {
  return readStorage(STORAGE_KEY_SOUND) !== "false";
}

export function useTicTacToe() {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);

  const darkMode = useSyncExternalStore(
    subscribePrefs,
    getDarkModeSnapshot,
    () => false
  );
  const iconTheme = useSyncExternalStore(
    subscribePrefs,
    getIconThemeSnapshot,
    () => "cops-robbers" as IconTheme
  );
  const soundEnabled = useSyncExternalStore(
    subscribePrefs,
    getSoundSnapshot,
    () => true
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const board = state.history[state.history.length - 1] ?? createEmptyBoard();
  const moveCount = state.history.length - 1;
  const currentPlayer: Player = moveCount % 2 === 0 ? "X" : "O";
  const evaluation = useMemo(() => evaluateBoard(board), [board]);

  const isBotMode = state.mode !== "pvp";
  const botSide: Player = getOpponent(state.humanSide);
  const isBotTurn =
    isBotMode && evaluation.status === "playing" && currentPlayer === botSide;

  const playMoveWithSound = useCallback(
    (index: number, player: Player) => {
      const nextBoard = applyMove(board, index, player);
      if (!nextBoard) return;

      const nextEval = evaluateBoard(nextBoard);
      if (nextEval.status === "won") {
        playSound("win", soundEnabled);
      } else if (nextEval.status === "draw") {
        playSound("draw", soundEnabled);
      } else {
        playSound(player === "X" ? "cop-move" : "robber-move", soundEnabled);
      }

      dispatch({ type: "PLAY_MOVE", index, player });
    },
    [board, soundEnabled]
  );

  useEffect(() => {
    if (!isBotTurn) return;

    const difficulty =
      state.mode === "bot-unbeatable" ? "unbeatable" : "casual";
    const timer = window.setTimeout(() => {
      const move = chooseBotMove(board, botSide, difficulty);
      if (move !== null) {
        playMoveWithSound(move, botSide);
      }
    }, 360);

    return () => window.clearTimeout(timer);
  }, [isBotTurn, board, botSide, state.mode, playMoveWithSound]);

  const handleCellClick = useCallback(
    (index: number) => {
      if (isBotTurn || evaluation.status !== "playing" || board[index] !== null) {
        return;
      }
      playMoveWithSound(index, currentPlayer);
    },
    [isBotTurn, evaluation.status, board, playMoveWithSound, currentPlayer]
  );

  const handleNewGame = useCallback(() => {
    dispatch({ type: "NEW_GAME" });
    playSound("reset", soundEnabled);
  }, [soundEnabled]);

  const handleResetScores = useCallback(() => {
    dispatch({ type: "RESET_SCORES" });
    playSound("reset", soundEnabled);
  }, [soundEnabled]);

  const canUndo = useMemo(() => {
    if (evaluation.status !== "playing" || isBotTurn) return false;
    if (!isBotMode) return moveCount >= 1;
    const minMovesForHuman = state.humanSide === "X" ? 2 : 3;
    return moveCount >= minMovesForHuman;
  }, [evaluation.status, isBotTurn, isBotMode, moveCount, state.humanSide]);

  const handleUndo = useCallback(() => {
    if (!canUndo) return;
    dispatch({ type: "UNDO" });
    playSound("reset", soundEnabled);
  }, [canUndo, soundEnabled]);

  const handleModeChange = useCallback((nextMode: GameMode) => {
    dispatch({ type: "SET_MODE", mode: nextMode });
  }, []);

  const handleHumanSideChange = useCallback((nextSide: Player) => {
    dispatch({ type: "SET_HUMAN_SIDE", side: nextSide });
  }, []);

  const handleToggleIconTheme = useCallback(() => {
    writeStorage(
      STORAGE_KEY_THEME,
      iconTheme === "cops-robbers" ? "classic" : "cops-robbers"
    );
  }, [iconTheme]);

  const handleToggleSound = useCallback(() => {
    writeStorage(STORAGE_KEY_SOUND, String(!soundEnabled));
  }, [soundEnabled]);

  const handleToggleDarkMode = useCallback(() => {
    writeStorage(STORAGE_KEY_DARK, String(!darkMode));
  }, [darkMode]);

  const hasActivity =
    moveCount > 0 ||
    state.scores.X > 0 ||
    state.scores.O > 0 ||
    state.scores.draws > 0;

  return {
    board,
    moveCount,
    currentPlayer,
    evaluation,
    mode: state.mode,
    isBotMode,
    humanSide: state.humanSide,
    botSide,
    isBotTurn,
    iconTheme,
    scores: state.scores,
    roundNumber: state.roundNumber,
    soundEnabled,
    darkMode,
    lastMoveIndex: state.lastMoveIndex,
    canUndo,
    hasActivity,
    handleCellClick,
    handleNewGame,
    handleResetScores,
    handleUndo,
    handleModeChange,
    handleHumanSideChange,
    handleToggleIconTheme,
    handleToggleSound,
    handleToggleDarkMode,
  };
}
