import type { CSSProperties } from "react";

type CompassProps = {
  className?: string;
  /** Needle heading in degrees (0 = north). Omit for the idle sway. */
  heading?: number | null;
  /** Ring/tick colour (any CSS colour). Defaults to currentColor. */
  tone?: string;
  /** Needle north-tip colour. */
  accent?: string;
  title?: string;
  style?: CSSProperties;
  /** Outer ring thickness in viewBox units; match it to the type weight. */
  ringWidth?: number;
};

/**
 * The Capital Corp compass. Drawn as a full rose so it can sit in for the
 * "O" in the hero headline; the needle swings toward whichever sector is
 * active, echoing the logo's idea of navigating to an investment objective.
 */
export function Compass({
  className,
  heading,
  tone = "currentColor",
  accent = "var(--color-sky)",
  title,
  style,
  ringWidth = 6,
}: CompassProps) {
  const ticks = Array.from({ length: 32 }, (_, i) => i);
  const idle = heading === null || heading === undefined;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={style}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <circle cx="50" cy="50" r="46" fill="none" stroke={tone} strokeWidth={ringWidth} />
      <circle cx="50" cy="50" r="36.5" fill="none" stroke={tone} strokeWidth="1.2" opacity="0.55" />
      {ticks.map((i) => {
        const major = i % 8 === 0;
        const mid = i % 4 === 0;
        const len = major ? 6 : mid ? 4 : 2;
        return (
          <line
            key={i}
            x1="50"
            y1={13.5}
            x2="50"
            y2={13.5 + len}
            stroke={tone}
            strokeWidth={major ? 2 : 1}
            strokeLinecap="round"
            opacity={major ? 1 : 0.6}
            transform={`rotate(${i * 11.25} 50 50)`}
          />
        );
      })}
      <g
        style={{
          transformOrigin: "50px 50px",
          transform: idle ? undefined : `rotate(${heading}deg)`,
          transition: "transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1)",
          animation: idle ? "needle-idle 6s ease-in-out infinite" : undefined,
        }}
      >
        <path d="M50 18 L57 50 L50 50 Z" fill={accent} />
        <path d="M50 18 L43 50 L50 50 Z" fill={accent} opacity="0.75" />
        <path d="M50 82 L57 50 L50 50 Z" fill={tone} opacity="0.85" />
        <path d="M50 82 L43 50 L50 50 Z" fill={tone} opacity="0.55" />
      </g>
      <circle cx="50" cy="50" r="4.2" fill={tone} />
      <circle cx="50" cy="50" r="1.8" fill={accent} />
    </svg>
  );
}
