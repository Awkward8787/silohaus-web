import { useId } from "react";
type MarkProps = { size?: number; className?: string };

/**
 * Silohaus mark: a precise house outline holding three isolated silo chambers.
 * The taller centre silo carries the scheme gradient accent. Colours follow the theme tokens.
 *
 * Hover/focus and entrance light come from the Border Beam (mono) port in styles.css
 * (.brand-mark-wrap::after), masked to this house outline so the beam rides the mark
 * itself. Source: /workspace/animation-libraries/components/Libraries.dev/packages/border-beam
 * MIT License, Copyright (c) 2026 Jakub Antalik.
 */
export function SilohausMark({ size = 28, className = "" }: MarkProps) {
  const gid = "sh-logo-" + useId().replace(/:/g, "");
  return (
    <span className={`brand-mark-wrap ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="brand-mark"
      >
        <path
          className="brand-house"
          d="M4 14.6 16 4.2 28 14.6V28H4Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path className="brand-silo brand-silo-side" d="M8.2 24.6v-5.2a2.1 2.1 0 0 1 4.2 0v5.2Z" fill="currentColor" />
        <path className="brand-silo brand-silo-mid" d="M13.9 24.6V14.4a2.1 2.1 0 0 1 4.2 0v10.2Z" fill={`url(#${gid})`} />
        <path className="brand-silo brand-silo-side" d="M19.6 24.6v-5.2a2.1 2.1 0 0 1 4.2 0v5.2Z" fill="currentColor" />
        <defs>
          <linearGradient id={gid} x1="16" y1="12" x2="16" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--sh-logo-accent)" />
            <stop offset="1" stopColor="var(--sh-logo-accent-2)" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

export function SilohausWordmark() {
  return (
    <span className="brand-word" aria-hidden="true">
      Silohaus
    </span>
  );
}
