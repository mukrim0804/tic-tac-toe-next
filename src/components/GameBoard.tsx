import {
  getPlayerName,
  type Board,
  type GameEvaluation,
  type IconTheme,
  type Player,
} from "@/lib/game";
import { PlayerMark } from "./MarkIcon";

interface GameBoardProps {
  board: Board;
  currentPlayer: Player;
  evaluation: GameEvaluation;
  iconTheme: IconTheme;
  isBotTurn: boolean;
  lastMoveIndex: number | null;
  onCellClick: (index: number) => void;
}

export function GameBoard({
  board,
  currentPlayer,
  evaluation,
  iconTheme,
  isBotTurn,
  lastMoveIndex,
  onCellClick,
}: GameBoardProps) {
  const winningSet = new Set(evaluation.winLine?.indices ?? []);
  const isFinished = evaluation.status !== "playing";

  const strikeColorClass =
    evaluation.winner === "X"
      ? "stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
      : "stroke-[#DC2626] dark:stroke-[#F87171]";

  return (
    <div className="relative rounded-3xl border border-[#E5E3DC] bg-white p-3.5 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.14)] dark:border-[#26303D] dark:bg-[#151B23] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)] sm:p-4">
      <div
        role="grid"
        aria-label="Tic-Tac-Toe 3 by 3 board"
        className="relative grid aspect-square grid-cols-3 grid-rows-3 gap-2.5 sm:gap-3"
      >
        {board.map((cell, index) => {
          const row = Math.floor(index / 3) + 1;
          const col = (index % 3) + 1;
          const isWinningCell = winningSet.has(index);
          const isDimmed =
            evaluation.status === "won" && !isWinningCell && cell !== null;
          const isInteractive = !isFinished && !isBotTurn && cell === null;
          const isLastMove = lastMoveIndex === index && cell !== null;

          const occupantLabel = cell
            ? getPlayerName(cell, iconTheme)
            : "empty";

          let tileClasses =
            "border-[#E6E4DD] bg-[#F4F3EF] dark:border-[#26303D] dark:bg-[#1C2430]";

          if (isWinningCell && evaluation.winner === "X") {
            tileClasses =
              "border-[#1D4ED8]/60 bg-[#EFF6FF] ring-2 ring-[#1D4ED8]/20 dark:border-[#60A5FA]/70 dark:bg-[#172554]/60 dark:ring-[#60A5FA]/20";
          } else if (isWinningCell && evaluation.winner === "O") {
            tileClasses =
              "border-[#DC2626]/60 bg-[#FEF2F2] ring-2 ring-[#DC2626]/20 dark:border-[#F87171]/70 dark:bg-[#450A0A]/60 dark:ring-[#F87171]/20";
          } else if (isInteractive) {
            tileClasses =
              "border-[#E6E4DD] bg-[#F4F3EF] hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:bg-white hover:shadow-sm active:translate-y-0 active:scale-[0.98] dark:border-[#26303D] dark:bg-[#1C2430] dark:hover:border-[#3B4A5E] dark:hover:bg-[#232D3B]";
          }

          return (
            <button
              key={index}
              type="button"
              data-testid={`cell-${index}`}
              aria-label={`Row ${row}, Column ${col}, ${occupantLabel}`}
              disabled={!isInteractive}
              onClick={() => onCellClick(index)}
              className={`group relative flex items-center justify-center rounded-2xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#151B23] ${tileClasses} ${
                isInteractive ? "cursor-pointer" : "cursor-default"
              }`}
            >
              {cell ? (
                <span
                  className={`relative z-20 flex items-center justify-center transition-opacity duration-200 ${
                    isDimmed ? "opacity-40" : "opacity-100"
                  } ${isLastMove ? "animate-mark-pop" : ""}`}
                >
                  <PlayerMark
                    player={cell}
                    theme={iconTheme}
                    className="h-16 w-16 sm:h-[74px] sm:w-[74px]"
                  />
                </span>
              ) : isInteractive ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none relative z-20 opacity-0 transition-opacity duration-150 group-hover:opacity-20 group-focus-visible:opacity-20"
                >
                  <PlayerMark
                    player={currentPlayer}
                    theme={iconTheme}
                    className="h-14 w-14 sm:h-16 sm:w-16"
                  />
                </span>
              ) : null}
            </button>
          );
        })}

        {/* Animated winning strike-through SVG overlay (above tile surface, behind marks) */}
        {evaluation.winLine ? (
          <svg
            viewBox="0 0 300 300"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          >
            <line
              x1={evaluation.winLine.x1}
              y1={evaluation.winLine.y1}
              x2={evaluation.winLine.x2}
              y2={evaluation.winLine.y2}
              strokeWidth="8"
              strokeLinecap="round"
              pathLength={100}
              className={`animate-strike-draw opacity-65 ${strikeColorClass}`}
            />
          </svg>
        ) : null}
      </div>
    </div>
  );
}
