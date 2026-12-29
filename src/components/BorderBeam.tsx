import type { CSSProperties, ReactNode } from "react";

/**
 * BorderBeam — source port of the MIT "Border Beam" effect by Jakub Antalik
 * (https://libraries.dev/beam, vendored at /workspace/animation-libraries/components/Libraries.dev/packages/border-beam).
 *
 * Ported pieces: the rotating conic-gradient mask over a masked border ring (::after),
 * the inner glow layer (::before), the @property --beam-angle spin, and fade-in.
 * Adapted: "mono" palette only (achromatic), a single shared stylesheet instead of
 * per-instance <style> injection, and prefers-reduced-motion disables the travel.
 *
 * MIT License, Copyright (c) 2026 Jakub Antalik.
 */
export function BorderBeam({
  children,
  className = "",
  radius = 8,
  duration = 9,
  strength = 0.7,
  mode = "spin",
}: {
  children: ReactNode;
  className?: string;
  radius?: number;
  duration?: number;
  strength?: number;
  mode?: "spin" | "hover";
}) {
  return (
    <div
      className={`lib-beam ${className}`}
      data-beam-mode={mode}
      style={
        {
          "--beam-radius": `${radius}px`,
          "--beam-duration": `${duration}s`,
          "--beam-strength": strength,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
