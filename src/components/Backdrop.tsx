import type React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle ambient shift: warm amber/red tension in Scenes 1-2 (0..660),
  // transitioning cleanly to emerald confidence in Scenes 3-5 (660..1800)
  const warmOpacity = interpolate(frame, [0, 620, 700], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const coolOpacity = interpolate(frame, [620, 700, 1800], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gridShiftY = interpolate(frame, [0, 1800], [0, -120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      {/* Subtle architectural dot/grid texture */}
      <div
        style={{
          position: "absolute",
          inset: -160,
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "48px 48px",
          translate: `0px ${gridShiftY}px`,
          opacity: 0.45,
        }}
      />

      {/* Warm alert ambient glow (Scenes 1-2) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: warmOpacity,
          background:
            "radial-gradient(circle at 50% 34%, rgba(245, 158, 11, 0.16) 0%, rgba(239, 68, 68, 0.09) 34%, rgba(11, 12, 14, 0) 70%)",
        }}
      />

      {/* Emerald solution ambient glow (Scenes 3-5) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: coolOpacity,
          background:
            "radial-gradient(circle at 50% 42%, rgba(16, 185, 129, 0.18) 0%, rgba(16, 185, 129, 0.05) 38%, rgba(11, 12, 14, 0) 72%)",
        }}
      />

      {/* Edge vignette for crisp foreground contrast */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(5, 6, 8, 0.72) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
