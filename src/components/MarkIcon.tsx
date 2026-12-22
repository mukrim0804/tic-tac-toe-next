import type { IconTheme, Player } from "@/lib/game";

interface MarkIconProps {
  player: Player;
  theme: IconTheme;
  className?: string;
}

export function CopIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Head base */}
      <circle
        cx="32"
        cy="39.5"
        r="14.5"
        className="fill-[#FDE6C4] stroke-[#1E3A8A] dark:stroke-[#93C5FD]"
        strokeWidth="2.4"
      />

      {/* Police peaked cap crown */}
      <path
        d="M14.5 26.5L19.5 12.5C27.5 9.2 36.5 9.2 44.5 12.5L49.5 26.5H14.5Z"
        className="fill-[#1D4ED8] stroke-[#1E3A8A] dark:fill-[#2563EB] dark:stroke-[#93C5FD]"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Cap ribbon */}
      <rect
        x="15.5"
        y="22.5"
        width="33"
        height="4.5"
        rx="1.5"
        className="fill-[#1E3A8A] dark:fill-[#1D4ED8]"
      />

      {/* Visor brim */}
      <path
        d="M13 27.2C25 31.8 39 31.8 51 27.2C48.5 31.4 40.8 33.4 32 33.4C23.2 33.4 15.5 31.4 13 27.2Z"
        className="fill-[#0F172A] dark:fill-[#0B1120]"
      />

      {/* Gold shield badge emblem on cap */}
      <path
        d="M32 13L36 14.8V17.8C36 20 34.3 21.6 32 22.4C29.7 21.6 28 20 28 17.8V14.8L32 13Z"
        className="fill-[#FBBF24] stroke-[#92400E]"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="17.4" r="1.25" className="fill-[#FFFBEB]" />

      {/* Classic patrol aviator sunglasses */}
      <path
        d="M20.2 36H30.3V39.6C30.3 42.6 28 44.5 25.25 44.5C22.5 44.5 20.2 42.6 20.2 39.6V36Z"
        className="fill-[#0F172A]"
      />
      <path
        d="M33.7 36H43.8V39.6C43.8 42.6 41.5 44.5 38.75 44.5C36 44.5 33.7 42.6 33.7 39.6V36Z"
        className="fill-[#0F172A]"
      />
      <path
        d="M29.8 37.4H34.2"
        className="stroke-[#0F172A]"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Lens glint */}
      <path
        d="M22.5 38L24.5 40.2M36 38L38 40.2"
        className="stroke-[#93C5FD]"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Confident smile */}
      <path
        d="M28 47.6C29.6 49.4 34.4 49.4 36 47.6"
        className="stroke-[#1E3A8A]"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RobberIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Head base */}
      <circle
        cx="32"
        cy="39.5"
        r="14.5"
        className="fill-[#FDE6C4] stroke-[#7F1D1D] dark:stroke-[#FCA5A5]"
        strokeWidth="2.4"
      />

      {/* Beanie top pom */}
      <circle
        cx="32"
        cy="12.5"
        r="3.2"
        className="fill-[#DC2626] stroke-[#7F1D1D] dark:fill-[#EF4444] dark:stroke-[#FCA5A5]"
        strokeWidth="2"
      />

      {/* Knit beanie dome */}
      <path
        d="M16 28.5C16 15.2 48 15.2 48 28.5H16Z"
        className="fill-[#DC2626] stroke-[#7F1D1D] dark:fill-[#EF4444] dark:stroke-[#FCA5A5]"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Beanie knit ribs */}
      <path
        d="M25.5 18.2V25M32 16.5V25M38.5 18.2V25"
        className="stroke-[#991B1B] dark:stroke-[#B91C1C]"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Folded beanie cuff */}
      <rect
        x="14.5"
        y="24"
        width="35"
        height="6.2"
        rx="3.1"
        className="fill-[#B91C1C] stroke-[#7F1D1D] dark:fill-[#DC2626] dark:stroke-[#FCA5A5]"
        strokeWidth="2.1"
      />

      {/* Classic black domino eye mask */}
      <path
        d="M17.2 37.2C17.2 34 21.4 33.2 26.2 33.8C29.2 34.2 30.8 35.3 32 35.9C33.2 35.3 34.8 34.2 37.8 33.8C42.6 33.2 46.8 34 46.8 37.2V40.2C46.8 43.2 42.8 44.2 38.2 43.7C35.2 43.3 33.3 41.8 32 40.6C30.7 41.8 28.8 43.3 25.8 43.7C21.2 44.2 17.2 43.2 17.2 40.2V37.2Z"
        className="fill-[#18181B]"
      />

      {/* Mask eye cutouts & sneaky side-glance pupils */}
      <ellipse cx="25.6" cy="38.7" rx="3.3" ry="2.2" className="fill-white" />
      <ellipse cx="38.4" cy="38.7" rx="3.3" ry="2.2" className="fill-white" />
      <circle cx="26.5" cy="38.7" r="1.35" className="fill-[#18181B]" />
      <circle cx="39.3" cy="38.7" r="1.35" className="fill-[#18181B]" />

      {/* Cheeky heist smirk */}
      <path
        d="M27.8 48.2C31.2 49.4 35.2 48.6 37.2 46.6"
        className="stroke-[#7F1D1D]"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ClassicXIcon({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 16L48 48M48 16L16 48"
        className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ClassicOIcon({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="32"
        cy="32"
        r="17"
        className="stroke-[#DC2626] dark:stroke-[#F87171]"
        strokeWidth="7.5"
      />
    </svg>
  );
}

export function PlayerMark({ player, theme, className }: MarkIconProps) {
  if (theme === "cops-robbers") {
    return player === "X" ? (
      <CopIcon className={className} />
    ) : (
      <RobberIcon className={className} />
    );
  }
  return player === "X" ? (
    <ClassicXIcon className={className} />
  ) : (
    <ClassicOIcon className={className} />
  );
}
