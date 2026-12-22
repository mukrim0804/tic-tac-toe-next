import {
  getPlayerName,
  type GameEvaluation,
  type IconTheme,
  type Player,
  type Scoreboard as ScoreboardState,
} from "@/lib/game";
import { PlayerMark } from "./MarkIcon";

interface ScoreboardProps {
  scores: ScoreboardState;
  currentPlayer: Player;
  evaluation: GameEvaluation;
  iconTheme: IconTheme;
  isBotMode: boolean;
  humanSide: Player;
}

export function Scoreboard({
  scores,
  currentPlayer,
  evaluation,
  iconTheme,
  isBotMode,
  humanSide,
}: ScoreboardProps) {
  const copActive =
    (evaluation.status === "playing" && currentPlayer === "X") ||
    evaluation.winner === "X";
  const robberActive =
    (evaluation.status === "playing" && currentPlayer === "O") ||
    evaluation.winner === "O";
  const drawActive = evaluation.status === "draw";

  const xLabel = getPlayerName("X", iconTheme);
  const oLabel = getPlayerName("O", iconTheme);

  const xTag = isBotMode ? (humanSide === "X" ? "You" : "Bot") : "P1";
  const oTag = isBotMode ? (humanSide === "O" ? "You" : "Bot") : "P2";

  return (
    <section
      aria-label="Scoreboard"
      className="grid grid-cols-3 gap-2.5 sm:gap-3"
    >
      {/* Cop / X Score */}
      <div
        className={`flex flex-col items-center justify-center rounded-2xl border px-3 py-2.5 transition-all duration-200 ${
          copActive
            ? "border-[#1D4ED8]/50 bg-[#EFF6FF] shadow-xs dark:border-[#60A5FA]/50 dark:bg-[#172554]/45"
            : "border-[#E5E3DC] bg-white/80 dark:border-[#26303D] dark:bg-[#151B23]"
        }`}
      >
        <div className="flex items-center gap-1.5">
          <PlayerMark player="X" theme={iconTheme} className="h-5 w-5" />
          <span className="text-xs font-semibold tracking-tight text-[#1E3A8A] dark:text-[#93C5FD]">
            {xLabel}
          </span>
          <span className="rounded bg-[#DBEAFE] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#1D4ED8] dark:bg-[#1E3A8A]/60 dark:text-[#BFDBFE]">
            {xTag}
          </span>
        </div>
        <span
          data-testid="score-x"
          className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]"
        >
          {scores.X}
        </span>
      </div>

      {/* Draws Score */}
      <div
        className={`flex flex-col items-center justify-center rounded-2xl border px-3 py-2.5 transition-all duration-200 ${
          drawActive
            ? "border-[#64748B]/50 bg-[#F1F5F9] shadow-xs dark:border-[#94A3B8]/50 dark:bg-[#1E293B]"
            : "border-[#E5E3DC] bg-white/80 dark:border-[#26303D] dark:bg-[#151B23]"
        }`}
      >
        <span className="text-xs font-semibold tracking-tight text-[#475569] dark:text-[#94A3B8]">
          {iconTheme === "cops-robbers" ? "Standoff" : "Draws"}
        </span>
        <span
          data-testid="score-draws"
          className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#334155] dark:text-[#CBD5E1]"
        >
          {scores.draws}
        </span>
      </div>

      {/* Robber / O Score */}
      <div
        className={`flex flex-col items-center justify-center rounded-2xl border px-3 py-2.5 transition-all duration-200 ${
          robberActive
            ? "border-[#DC2626]/50 bg-[#FEF2F2] shadow-xs dark:border-[#F87171]/50 dark:bg-[#450A0A]/45"
            : "border-[#E5E3DC] bg-white/80 dark:border-[#26303D] dark:bg-[#151B23]"
        }`}
      >
        <div className="flex items-center gap-1.5">
          <PlayerMark player="O" theme={iconTheme} className="h-5 w-5" />
          <span className="text-xs font-semibold tracking-tight text-[#991B1B] dark:text-[#FCA5A5]">
            {oLabel}
          </span>
          <span className="rounded bg-[#FEE2E2] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#DC2626] dark:bg-[#7F1D1D]/60 dark:text-[#FECACA]">
            {oTag}
          </span>
        </div>
        <span
          data-testid="score-o"
          className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]"
        >
          {scores.O}
        </span>
      </div>
    </section>
  );
}
