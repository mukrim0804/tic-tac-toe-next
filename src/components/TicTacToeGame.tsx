"use client";

import { getPlayerName, type GameMode } from "@/lib/game";
import { useTicTacToe } from "@/hooks/useTicTacToe";
import { GameBoard } from "./GameBoard";
import { CopIcon, PlayerMark, RobberIcon } from "./MarkIcon";
import { Scoreboard } from "./Scoreboard";

const MODE_OPTIONS: readonly { readonly id: GameMode; readonly label: string }[] = [
  { id: "pvp", label: "2 Players" },
  { id: "bot-casual", label: "vs Bot · Casual" },
  { id: "bot-unbeatable", label: "vs Bot · Unbeatable" },
];

export function TicTacToeGame() {
  const {
    board,
    currentPlayer,
    evaluation,
    mode,
    isBotMode,
    humanSide,
    isBotTurn,
    iconTheme,
    scores,
    roundNumber,
    soundEnabled,
    darkMode,
    lastMoveIndex,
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
  } = useTicTacToe();

  const isCopsTheme = iconTheme === "cops-robbers";
  const isFinished = evaluation.status !== "playing";

  const statusHeading = (() => {
    if (evaluation.status === "won" && evaluation.winner) {
      if (isCopsTheme) {
        return evaluation.winner === "X"
          ? "Busted! Cop Wins"
          : "Clean Getaway! Robber Wins";
      }
      return `${getPlayerName(evaluation.winner, iconTheme)} Wins!`;
    }
    if (evaluation.status === "draw") {
      return isCopsTheme ? "Standoff — It's a Draw" : "It's a Draw";
    }
    if (isBotTurn) {
      const botName = getPlayerName(currentPlayer, iconTheme);
      return isCopsTheme && currentPlayer === "O"
        ? "Robber is plotting…"
        : `${botName} is thinking…`;
    }
    return `${getPlayerName(currentPlayer, iconTheme)}'s Turn`;
  })();

  const statusToneClass = (() => {
    if (evaluation.status === "won") {
      return evaluation.winner === "X"
        ? "border-[#1D4ED8]/45 bg-[#EFF6FF] text-[#1E3A8A] dark:border-[#60A5FA]/50 dark:bg-[#172554]/60 dark:text-[#DBEAFE]"
        : "border-[#DC2626]/45 bg-[#FEF2F2] text-[#991B1B] dark:border-[#F87171]/50 dark:bg-[#450A0A]/60 dark:text-[#FEE2E2]";
    }
    if (evaluation.status === "draw") {
      return "border-[#64748B]/40 bg-[#F1F5F9] text-[#334155] dark:border-[#64748B]/50 dark:bg-[#1E293B] dark:text-[#E2E8F0]";
    }
    return "border-[#E5E3DC] bg-white text-[#0F172A] dark:border-[#26303D] dark:bg-[#151B23] dark:text-[#F1F5F9]";
  })();

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[468px] flex-col justify-between px-4 py-5 sm:py-7">
      {/* Header Bar */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center -space-x-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] shadow-2xs dark:border-[#1E3A8A] dark:bg-[#172554]/70">
              <CopIcon className="h-7 w-7" />
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] shadow-2xs dark:border-[#7F1D1D] dark:bg-[#450A0A]/70">
              <RobberIcon className="h-7 w-7" />
            </span>
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] sm:text-lg">
              {isCopsTheme ? "Cops vs Robbers" : "Tic-Tac-Toe"}
            </h1>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
              {isCopsTheme ? "Tic-Tac-Toe · 3×3" : "Classic Mode · 3×3"}
            </p>
          </div>
        </div>

        {/* Utility Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleIconTheme}
            aria-label={
              isCopsTheme
                ? "Switch to Classic X and O icons"
                : "Switch to Cops vs Robbers icons"
            }
            title={
              isCopsTheme
                ? "Switch to Classic X/O"
                : "Switch to Cops vs Robbers"
            }
            className="cursor-pointer rounded-xl border border-[#E5E3DC] bg-white px-2.5 py-2 text-xs font-semibold text-[#334155] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] dark:border-[#26303D] dark:bg-[#151B23] dark:text-[#CBD5E1] dark:hover:border-[#3B4A5E] dark:hover:bg-[#1C2430]"
          >
            {isCopsTheme ? "X / O" : "Cops"}
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
            aria-pressed={soundEnabled}
            title={soundEnabled ? "Sound On" : "Sound Off"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E5E3DC] bg-white text-[#334155] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] dark:border-[#26303D] dark:bg-[#151B23] dark:text-[#CBD5E1] dark:hover:border-[#3B4A5E] dark:hover:bg-[#1C2430]"
          >
            {soundEnabled ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="22" y1="9" x2="16" y2="15" />
                <line x1="16" y1="9" x2="22" y2="15" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={handleToggleDarkMode}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={darkMode}
            title={darkMode ? "Light Mode" : "Dark Mode"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E5E3DC] bg-white text-[#334155] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] dark:border-[#26303D] dark:bg-[#151B23] dark:text-[#CBD5E1] dark:hover:border-[#3B4A5E] dark:hover:bg-[#1C2430]"
          >
            {darkMode ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Main Game Stage */}
      <main className="my-4 flex flex-col gap-3.5 sm:my-5 sm:gap-4">
        {/* Mode Selector */}
        <div className="flex flex-col gap-2">
          <div
            role="tablist"
            aria-label="Game mode"
            className="grid grid-cols-3 rounded-2xl border border-[#E5E3DC] bg-[#EFECE6] p-1 dark:border-[#26303D] dark:bg-[#151B23]"
          >
            {MODE_OPTIONS.map((option) => {
              const selected = mode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleModeChange(option.id)}
                  className={`cursor-pointer rounded-xl px-2 py-2 text-xs font-semibold transition-all duration-150 ${
                    selected
                      ? "bg-white text-[#0F172A] shadow-xs dark:bg-[#232D3B] dark:text-[#F8FAFC]"
                      : "text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#E2E8F0]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {isBotMode ? (
            <div className="flex items-center justify-between rounded-xl border border-[#E5E3DC] bg-white/80 px-3 py-1.5 text-xs dark:border-[#26303D] dark:bg-[#151B23]">
              <span className="font-medium text-[#64748B] dark:text-[#94A3B8]">
                Play as
              </span>
              <div className="flex items-center gap-1.5">
                {(["X", "O"] as const).map((side) => {
                  const active = humanSide === side;
                  return (
                    <button
                      key={side}
                      type="button"
                      onClick={() => handleHumanSideChange(side)}
                      aria-pressed={active}
                      className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                        active
                          ? side === "X"
                            ? "bg-[#EFF6FF] text-[#1D4ED8] ring-1 ring-[#1D4ED8]/35 dark:bg-[#172554] dark:text-[#93C5FD]"
                            : "bg-[#FEF2F2] text-[#DC2626] ring-1 ring-[#DC2626]/35 dark:bg-[#450A0A] dark:text-[#FCA5A5]"
                          : "text-[#64748B] hover:bg-[#F4F3EF] dark:text-[#94A3B8] dark:hover:bg-[#1C2430]"
                      }`}
                    >
                      <PlayerMark player={side} theme={iconTheme} className="h-4 w-4" />
                      <span>{getPlayerName(side, iconTheme)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>

        {/* Scoreboard */}
        <Scoreboard
          scores={scores}
          currentPlayer={currentPlayer}
          evaluation={evaluation}
          iconTheme={iconTheme}
          isBotMode={isBotMode}
          humanSide={humanSide}
        />

        {/* Turn / Outcome Status Pill */}
        <div
          role="status"
          aria-live="polite"
          data-testid="game-status"
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-colors duration-200 ${statusToneClass}`}
        >
          <div className="flex items-center gap-2.5">
            {evaluation.status === "draw" ? (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#CBD5E1]/70 font-mono text-xs font-bold text-[#334155] dark:bg-[#334155] dark:text-[#E2E8F0]">
                =
              </span>
            ) : (
              <PlayerMark
                player={evaluation.winner ?? currentPlayer}
                theme={iconTheme}
                className="h-6 w-6 shrink-0"
              />
            )}
            <span className="text-sm font-semibold tracking-tight">
              {statusHeading}
            </span>
          </div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider opacity-70">
            Round {roundNumber}
          </span>
        </div>

        {/* 3x3 Board */}
        <GameBoard
          board={board}
          currentPlayer={currentPlayer}
          evaluation={evaluation}
          iconTheme={iconTheme}
          isBotTurn={isBotTurn}
          lastMoveIndex={lastMoveIndex}
          onCellClick={handleCellClick}
        />

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            data-testid="new-game-btn"
            onClick={handleNewGame}
            className={`flex-1 cursor-pointer rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-150 active:scale-[0.99] ${
              evaluation.winner === "X"
                ? "bg-[#1D4ED8] text-white shadow-sm hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
                : evaluation.winner === "O"
                  ? "bg-[#DC2626] text-white shadow-sm hover:bg-[#B91C1C] dark:bg-[#DC2626] dark:hover:bg-[#EF4444]"
                  : isFinished
                    ? "bg-[#334155] text-white shadow-sm hover:bg-[#1E293B] dark:bg-[#E2E8F0] dark:text-[#0F172A] dark:hover:bg-white"
                    : "bg-[#0F172A] text-white hover:bg-[#1E293B] dark:bg-[#F8FAFC] dark:text-[#0F172A] dark:hover:bg-[#E2E8F0]"
            }`}
          >
            New Game
          </button>

          <button
            type="button"
            data-testid="undo-btn"
            onClick={handleUndo}
            disabled={!canUndo}
            className="cursor-pointer rounded-2xl border border-[#E5E3DC] bg-white px-4 py-3 text-sm font-semibold text-[#334155] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#26303D] dark:bg-[#151B23] dark:text-[#CBD5E1] dark:hover:border-[#3B4A5E] dark:hover:bg-[#1C2430]"
          >
            Undo
          </button>

          <button
            type="button"
            data-testid="reset-score-btn"
            onClick={handleResetScores}
            disabled={!hasActivity}
            className="cursor-pointer rounded-2xl border border-[#E5E3DC] bg-white px-3.5 py-3 text-sm font-semibold text-[#64748B] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#26303D] dark:bg-[#151B23] dark:text-[#94A3B8] dark:hover:border-[#3B4A5E] dark:hover:text-[#F8FAFC]"
          >
            Reset
          </button>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="text-center font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
        React 19 · Next.js · Tailwind CSS — Built by Mukrim
      </footer>
    </div>
  );
}
